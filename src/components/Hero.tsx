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
// 目标与当前差值小于这个值就不写 currentTime，避免无意义的 seek
const SEEK_EPSILON = 0.03;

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

  // 指针横向拖动 = 逐帧定位：进入首屏暂停并定位，移出恢复循环播放。
  // 只写 currentTime（精确到帧），不用 fastSeek：往复版关键帧是 0.5s 一格，
  // fastSeek 会吸附到关键帧，暂停态在部分浏览器上还不重绘，看起来就是「不跟手」。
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
    let pending: number | null = null;

    const totalTime = () => {
      const value = video.duration;
      return Number.isFinite(value) && value > 0 ? value : 0;
    };

    const flush = () => {
      frame = 0;
      if (pending === null) return;
      // metadata 没到就先留着，等 loadeddata / canplay 再来一次
      if (video.readyState < 1) return;
      // 上一帧的精确定位还没走完：目标留到 seeked 之后再落，避免 seek 堆积
      if (video.seeking) return;
      const next = pending;
      pending = null;
      if (Math.abs(video.currentTime - next) < SEEK_EPSILON) return;
      video.currentTime = next;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(flush);
    };

    // 横向位置按比例映射到整条 9.533s 时间轴（往复版里正播与倒播各占一半）
    const seekToPointer = (clientX: number) => {
      const total = totalTime();
      if (!total) return;
      const rect = section.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
      pending = ratio * total;
      schedule();
    };

    const onEnter = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      // 刚点过播放：先让它播完这两秒半
      if (performance.now() < resumeGuardRef.current) return;
      video.pause();
      seekToPointer(event.clientX);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      if (performance.now() < resumeGuardRef.current) return;
      if (!video.paused && !userPausedRef.current) video.pause();
      seekToPointer(event.clientX);
    };

    const onLeave = () => {
      pending = null;
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      // 用户自己按的暂停要保住；刚点播放的也不打断
      if (userPausedRef.current) return;
      if (performance.now() < resumeGuardRef.current) return;
      void video.play().catch(() => setIsPlaying(false));
    };

    const onSeeked = () => {
      if (pending !== null) schedule();
    };

    const onLoaded = () => {
      if (pending !== null) schedule();
    };

    section.addEventListener('pointerenter', onEnter);
    section.addEventListener('pointermove', onMove, { passive: true });
    section.addEventListener('pointerleave', onLeave);
    video.addEventListener('seeked', onSeeked);
    video.addEventListener('loadeddata', onLoaded);
    video.addEventListener('canplay', onLoaded);

    return () => {
      section.removeEventListener('pointerenter', onEnter);
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('loadeddata', onLoaded);
      video.removeEventListener('canplay', onLoaded);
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
