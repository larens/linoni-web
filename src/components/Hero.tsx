import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Pause, Play } from 'lucide-react';
import { HERO } from '../data/site';
import { PrimaryDownloadLink } from './DownloadButton';

const NARROW_QUERY = '(max-width: 980px)';
const REDUCE_QUERY = '(prefers-reduced-motion: reduce)';

// 首屏图：桌面端用与视频同一帧的 still，窄屏/reduced-motion 用办公桌版静帧。
const STILL = {
  wide: {
    jpg: '/assets/hero/hero-poster_1920x960.jpg',
    srcSet: '/assets/hero/hero-poster_1280x640.jpg 1280w, /assets/hero/hero-poster_1920x960.jpg 1920w',
  },
  narrow: {
    jpg: '/assets/hero/hero-desk_1920x960.jpg',
    srcSet: '/assets/hero/hero-desk_1280x640.jpg 1280w, /assets/hero/hero-desk_1920x960.jpg 1920w',
  },
};

type NetworkInformation = { saveData?: boolean; effectiveType?: string };

// 点播放后这段时间内，指针拖动不把播放抢回去
const SCRUB_GUARD_MS = 2500;
// 每帧向目标靠拢的比例：0.15 大约 200ms 收住，看起来像「转头」而不是跳帧
const SEEK_LERP = 0.15;
// 往复版是 30fps 编码，写入比 30fps 更密也只会被解码器丢掉
const VIDEO_FRAME_MS = 1000 / 30;
// 半帧以内不再写 currentTime
const SEEK_EPSILON = 1 / 60;

const readConnection = (): NetworkInformation => {
  const nav = navigator as Navigator & { connection?: NetworkInformation };
  return nav.connection ?? {};
};

// 视频只在：宽屏 + 允许动效 + 非省流量 + 非 2G/3G 时加载（规范 4.8）
const canLoadVideo = (): boolean => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  if (window.matchMedia(NARROW_QUERY).matches) return false;
  if (window.matchMedia(REDUCE_QUERY).matches) return false;
  const { saveData, effectiveType } = readConnection();
  if (saveData) return false;
  if (effectiveType === 'slow-2g' || effectiveType === '2g' || effectiveType === '3g') return false;
  return true;
};

// LCP 之后再注入视频源：poster 先承担 LCP，视频不抢首屏带宽
const afterLcp = (callback: () => void): (() => void) => {
  let fired = false;
  let timer = 0;
  const fire = () => {
    if (fired) return;
    fired = true;
    timer = window.setTimeout(callback, 300);
  };

  let observer: PerformanceObserver | null = null;
  try {
    observer = new PerformanceObserver((list) => {
      if (list.getEntries().length > 0) fire();
    });
    observer.observe({ type: 'largest-contentful-paint', buffered: true } as PerformanceObserverInit);
  } catch {
    observer = null;
  }

  const fallback = window.setTimeout(fire, 2000);
  window.addEventListener('load', () => window.setTimeout(fire, 300), { once: true });

  return () => {
    observer?.disconnect();
    window.clearTimeout(timer);
    window.clearTimeout(fallback);
  };
};

const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isNarrow, setIsNarrow] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= 980,
  );
  // 首帧就按环境判定能不能播视频，避免在 effect 里同步 setState 造成二次渲染
  const [withVideo] = useState(() => canLoadVideo());
  const [videoSrc, setVideoSrc] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  // 视频可见性只看「有没有解出画面」：暂停或定格都不能退回静帧
  const [videoReady, setVideoReady] = useState(false);

  // 用户点过暂停 / 点过播放的时间戳：拖动与按钮共用同一套状态
  const userPausedRef = useRef(false);
  const resumeGuardRef = useRef(0);

  const still = isNarrow ? STILL.narrow : STILL.wide;

  useEffect(() => {
    const onResize = () => setIsNarrow(window.innerWidth <= 980);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // 入场：只在首帧打一次 class，滚回去不重播
  useEffect(() => {
    const frame = requestAnimationFrame(() => sectionRef.current?.classList.add('is-hero-ready'));
    return () => cancelAnimationFrame(frame);
  }, []);

  // 视频：LCP 之后再注入源，不抢首屏带宽
  useEffect(() => {
    if (!withVideo) return;
    return afterLcp(() => setVideoSrc(true));
  }, [withVideo]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;
    const onPlaying = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    const onFrame = () => setVideoReady(true);
    video.addEventListener('playing', onPlaying);
    video.addEventListener('pause', onPause);
    video.addEventListener('loadeddata', onFrame);
    video.addEventListener('canplay', onFrame);
    void video.play().then(
      () => setIsPlaying(true),
      () => setIsPlaying(false),
    );
    return () => {
      video.removeEventListener('playing', onPlaying);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('loadeddata', onFrame);
      video.removeEventListener('canplay', onFrame);
    };
  }, [videoSrc]);

  // 指针横向拖动 = 逐帧定位：进入首屏暂停并接管，移出恢复循环播放。
  // 不直接写目标时间，而是用 rAF 把「显示时间」lerp 向目标靠拢，
  // 每帧最多写一次 currentTime（按 30fps 限频），看起来才是连续转头而不是跳帧。
  // 也不用 fastSeek：往复版关键帧是 0.5s 一格，会被吸附成大跳。
  useEffect(() => {
    if (!withVideo || !videoSrc) return;
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    if (typeof window.matchMedia !== 'function') return;
    // pointer:coarse 不绑定；reduced-motion 走静帧路径，这里也不绑定
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia(REDUCE_QUERY).matches) return;

    let frame = 0;
    let engaged = false;
    // target：指针算出来的时间；shown：这一帧要显示的时间
    let target = 0;
    let shown = 0;
    let lastWrite = 0;
    let lastWritten = -1;

    const totalTime = () => {
      const value = video.duration;
      return Number.isFinite(value) && value > 0 ? value : 0;
    };

    const step = () => {
      frame = 0;
      if (!engaged) return;
      // 线性插值逼近目标：差值越小步长越小，视觉上就是平滑转头
      shown += (target - shown) * SEEK_LERP;
      const rest = Math.abs(target - shown);
      if (rest < 0.002) shown = target;

      const now = performance.now();
      // seek 没结束就不叠新的；写入频率按视频真实帧率封顶
      if (
        !video.seeking &&
        now - lastWrite >= VIDEO_FRAME_MS &&
        Math.abs(shown - lastWritten) >= SEEK_EPSILON
      ) {
        video.currentTime = shown;
        lastWrite = now;
        lastWritten = shown;
      }

      if (rest > 0.001) frame = requestAnimationFrame(step);
    };

    const aim = (clientX: number) => {
      const total = totalTime();
      if (!total) return;
      const rect = section.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      target = ratio * total;
      if (!frame) frame = requestAnimationFrame(step);
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      // 刚点过播放：先让它播完这两秒半
      if (performance.now() < resumeGuardRef.current) return;
      video.pause();
      // 从当前播放位置平滑接管，进入时不跳帧
      engaged = true;
      shown = video.currentTime;
      lastWritten = shown;
      lastWrite = performance.now();
      aim(event.clientX);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      if (performance.now() < resumeGuardRef.current) return;
      if (!engaged) {
        onEnter(event);
        return;
      }
      if (!video.paused && !userPausedRef.current) video.pause();
      aim(event.clientX);
    };

    const onLeave = () => {
      // 停在最后一帧再接着播，退出时不回跳
      engaged = false;
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      // 用户自己按的暂停要保住；刚点播放的也不打断
      if (userPausedRef.current) return;
      if (performance.now() < resumeGuardRef.current) return;
      void video.play().catch(() => setIsPlaying(false));
    };

    section.addEventListener('pointerenter', onEnter);
    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave);

    return () => {
      section.removeEventListener('pointerenter', onEnter);
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [withVideo, videoSrc]);

  // 三层指针视差：仅 (hover:hover) and (pointer:fine)，阻尼 lerp，停止输入即停 rAF
  useEffect(() => {
    const media = mediaRef.current;
    if (!media) return;
    if (typeof window.matchMedia !== 'function') return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia(REDUCE_QUERY).matches) return;

    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    let run = 0;
    // 变量写在区块上，媒体层与文案层（兄弟节点）才能一起吃掉这组值
    const host = sectionRef.current ?? media;

    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      host.style.setProperty('--mx', cx.toFixed(4));
      host.style.setProperty('--my', cy.toFixed(4));
      run = Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(loop) : 0;
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = media.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1));
      if (!run) run = requestAnimationFrame(loop);
    };

    const onLeave = () => {
      tx = 0;
      ty = 0;
      if (!run) run = requestAnimationFrame(loop);
    };

    const section = sectionRef.current;
    window.addEventListener('pointermove', onMove, { passive: true });
    section?.addEventListener('pointerleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      section?.removeEventListener('pointerleave', onLeave);
      if (run) cancelAnimationFrame(run);
    };
  }, []);

  // 滚动视差：照片 ≤70px，文案 0–620px 线性淡出；回调里不读布局
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    if (window.matchMedia(REDUCE_QUERY).matches) return;

    let raf = 0;
    const tick = () => {
      raf = 0;
      if (window.innerWidth < 1024) return;
      const y = window.scrollY;
      mediaRef.current?.style.setProperty('--py', Math.min(y * 0.12, 70).toFixed(1));
      const inner = innerRef.current;
      if (inner) {
        const progress = Math.min(y / 620, 1);
        inner.style.transform = `translate3d(0,${(progress * -34).toFixed(1)}px,0)`;
        inner.style.opacity = String(1 - progress * 0.85);
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      // 手动播放后 2.5 秒内，指针拖动不把播放抢回去
      resumeGuardRef.current = performance.now() + SCRUB_GUARD_MS;
      void video.play().then(() => setIsPlaying(true), () => setIsPlaying(false));
    } else {
      userPausedRef.current = true;
      // 显式暂停是更新的意图，撤掉播放保护窗，拖动立刻能翻帧
      resumeGuardRef.current = 0;
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section className="hero" ref={sectionRef}>
      <div className="hero-media" ref={mediaRef}>
        <div className="hero-shift">
          <picture>
            <source type="image/webp" srcSet={still.srcSet.replace(/\.jpg/g, '.webp')} sizes="100vw" />
            <img
              src={still.jpg}
              srcSet={still.srcSet}
              sizes="100vw"
              alt="灵绒坐在窗边的木桌上，旁边是一台闲置的小主机"
              width={1920}
              height={960}
              fetchPriority="high"
              decoding="async"
              className="hero-zoom"
            />
          </picture>

          {withVideo && (
            <video
              ref={videoRef}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[700ms] ${
                videoReady ? 'opacity-100' : 'opacity-0'
              }`}
              muted
              loop
              playsInline
              preload="none"
              aria-label="灵绒坐在草地上，窗光在它身后"
              tabIndex={-1}
            >
              {videoSrc && (
                // 首尾相接的往复版：正播 + 倒播已拼成一条，浏览器只需老实循环（不支持负 playbackRate）
                <source src="/assets/hero/hero-2x1-1080-h264-loop.mp4" type="video/mp4" />
              )}
            </video>
          )}
        </div>

        <span className="hero-glow" aria-hidden="true" />

        {withVideo && videoSrc && (
          <button
            type="button"
            onClick={togglePlayback}
            className="hero-pause"
            aria-label={isPlaying ? '暂停背景视频' : '播放背景视频'}
          >
            {isPlaying ? <Pause size={13} /> : <Play size={13} />}
          </button>
        )}
      </div>

      <div className="shell hero-inner" ref={innerRef}>
        <div className="hero-copy">
          <span className="pill rise d1">
            <span className="pill-dot" aria-hidden="true" />
            {HERO.kicker}
          </span>
          <h1 className="mt-6 text-d1 text-ink rise d2">{HERO.title}</h1>
          <p className="mt-[22px] max-w-[24em] text-b text-ink-2 rise d3">{HERO.subtitle}</p>
          <div className="mt-[34px] flex flex-wrap items-center gap-3 rise d4">
            <PrimaryDownloadLink className="w-full sm:w-auto" label={HERO.primaryCta} />
            <Link to="/how-it-works" className="btn btn-ghost w-full sm:w-auto">
              {HERO.secondaryCta}
            </Link>
          </div>
          <p className="mt-[22px] text-tag text-ink-4 rise d5">{HERO.footnote}</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
