import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Download, Apple, Monitor } from 'lucide-react';
import { DownloadButton, type DownloadOption } from './DownloadButton';

// Sensitivity coefficient for mouse-to-video-seek mapping
const SENSITIVITY = 0.8;

const DOWNLOAD_LINKS = {
  macOS: {
    apple: 'https://download.linoni.cn/%E7%81%B5%E7%BB%92%E9%99%AA%E4%BC%B4%E7%B2%BE%E7%81%B5-3.0.1-mac-arm64.zip',
    intel: 'https://download.linoni.cn/%E7%81%B5%E7%BB%92%E9%99%AA%E4%BC%B4%E7%B2%BE%E7%81%B5-3.0.1-mac-x64.zip',
  },
  windows: {
    intel: 'https://download.linoni.cn/%E7%81%B5%E7%BB%92%E9%99%AA%E4%BC%B4%E7%B2%BE%E7%81%B5-3.0.1-win-x64-portable.exe',
    arm: 'https://download.linoni.cn/%E7%81%B5%E7%BB%92%E9%99%AA%E4%BC%B4%E7%B2%BE%E7%81%B5-3.0.1-win-x64-portable.exe',
  },
};

const getInitialMacChipType = (): 'apple' | 'intel' => {
  if (typeof navigator === 'undefined') return 'apple';
  const platform = navigator.platform.toLowerCase();
  const ua = navigator.userAgent.toLowerCase();
  if (platform.includes('mac')) {
    const isAppleSilicon = platform.includes('arm') || ua.includes('apple silicon');
    return isAppleSilicon ? 'apple' : 'intel';
  }
  return 'apple';
};

const getInitialWinArch = (): 'intel' | 'arm' => {
  if (typeof navigator === 'undefined') return 'intel';
  const platform = navigator.platform.toLowerCase();
  const ua = navigator.userAgent.toLowerCase();
  if (platform.includes('win')) {
    const isArm = ua.includes('arm64') || ua.includes('aarch64') || platform.includes('arm');
    return isArm ? 'arm' : 'intel';
  }
  return 'intel';
};

const Hero: React.FC = () => {
  const [macChipType, setMacChipType] = useState<'apple' | 'intel'>(getInitialMacChipType);
  const [winArch, setWinArch] = useState<'intel' | 'arm'>(getInitialWinArch);

  const macOptions: DownloadOption[] = [
    { id: 'apple', label: 'Apple 版本', subLabel: 'M1/M2/M3/M4 芯片', url: DOWNLOAD_LINKS.macOS.apple },
    { id: 'intel', label: 'Intel 版本', subLabel: 'Core i5/i7/i9 处理器', url: DOWNLOAD_LINKS.macOS.intel }
  ];

  const winOptions: DownloadOption[] = [
    { id: 'intel', label: 'Intel 版本', subLabel: 'x64 架构', url: DOWNLOAD_LINKS.windows.intel },
    { id: 'arm', label: 'ARM 版本', subLabel: 'ARM64 架构', url: DOWNLOAD_LINKS.windows.arm }
  ];

  // Video seek control refs
  const videoRef = useRef<HTMLVideoElement>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);

  // Seek queue processor: prevents seek-flooding by queuing jumps via onseeked
  const processSeekQueue = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const currentTime = video.currentTime;
    const target = targetTimeRef.current;

    // Only seek if target has actually changed
    if (Math.abs(currentTime - target) > 0.01) {
      isSeekingRef.current = true;
      video.currentTime = target;
    } else {
      isSeekingRef.current = false;
    }
  }, []);

  // Handle seeked event to process next queued target
  const handleSeeked = useCallback(() => {
    isSeekingRef.current = false;
    // Check if targetTime changed during the seek, if so process again
    const video = videoRef.current;
    if (video && Math.abs(video.currentTime - targetTimeRef.current) > 0.01) {
      processSeekQueue();
    }
  }, [processSeekQueue]);

  // Loaded metadata: set initial target time to middle of video
  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (video) {
      targetTimeRef.current = video.duration / 2;
      processSeekQueue();
    }
  }, [processSeekQueue]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const video = videoRef.current;
      if (!video || !video.duration || isNaN(video.duration)) return;

      const currentX = e.clientX;
      const prevX = prevXRef.current;

      // Initialize prevX on first move
      if (prevX === null) {
        prevXRef.current = currentX;
        return;
      }

      // Calculate horizontal delta
      const delta = currentX - prevX;
      prevXRef.current = currentX;

      // Convert delta to time offset
      const timeDelta = (delta / window.innerWidth) * SENSITIVITY * video.duration;

      // Update and clamp target time
      let newTarget = targetTimeRef.current + timeDelta;
      newTarget = Math.max(0, Math.min(video.duration, newTarget));
      targetTimeRef.current = newTarget;

      // Trigger seek if not currently seeking
      if (!isSeekingRef.current) {
        processSeekQueue();
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [processSeekQueue]);

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-white dark:bg-gray-900">
      {/* Video Background */}
      <video
        ref={videoRef}
        muted
        playsInline
        preload="auto"
        onSeeked={handleSeeked}
        onLoadedMetadata={handleLoadedMetadata}
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/bj.mp4" type="video/mp4" />
      </video>

      {/* Overlay gradient for readability */}
      <div className="absolute top-0 left-0 w-full h-full z-[1] bg-gradient-to-r from-white/80 via-white/60 to-white/40 dark:from-gray-900/90 dark:via-gray-900/70 dark:to-gray-800/50 pointer-events-none">
      </div>

      <div className="max-w-[1200px] mx-auto px-6 z-10 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-left"
        >
          <div className="inline-block px-4 py-1.5 mb-6 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-sm font-semibold tracking-wide">
            全新 AI 桌面宠物体验
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300">
            灵绒陪伴精灵
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 font-light italic">
            "我不拯救世界，我只守护你。"
          </p>
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-10 leading-relaxed max-w-lg">
            基于 MBTI 性格模型的智能桌面伙伴。它不仅仅是一个电子宠物，更是一个懂你、陪伴你的灵魂伴侣。
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <DownloadButton
              platformName="macOS"
              Icon={Apple}
              currentOptionId={macChipType}
              options={macOptions}
              onOptionSelect={(id) => setMacChipType(id as 'apple' | 'intel')}
              variant="dark"
            />
            
            <DownloadButton
              platformName="Windows"
              Icon={Monitor}
              currentOptionId={winArch}
              options={winOptions}
              onOptionSelect={(id) => setWinArch(id as 'intel' | 'arm')}
              variant="primary"
            />
          </div>
          
          <div className="mt-8 text-sm text-gray-400 flex items-center gap-4">
            <span className="flex items-center gap-1"><Download size={14} /> 10k+ Downloads</span>
            <span>•</span>
            <span>v1.0.0 Stable</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-200 to-purple-200 rounded-full opacity-30 dark:opacity-10 blur-2xl" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
