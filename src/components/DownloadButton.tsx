import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DOWNLOADS } from '../data/downloads';

type DownloadMenuProps = {
  align?: 'left' | 'right';
  className?: string;
  // 深色首屏上把胶囊反过来，保证对比度
  night?: boolean;
};

// 全站常驻的下载入口：点击展开两项（下载 APK / 怎么装）。
export const DownloadMenu: React.FC<DownloadMenuProps> = ({
  align = 'right',
  className = '',
  night = false,
}) => {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClick = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className={`relative ${className}`}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        className={`btn btn-sm ${night ? 'bg-white text-[#17140F]' : 'btn-primary'}`}
      >
        下载
        <ChevronDown size={13} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute top-full z-50 mt-3 w-60 overflow-hidden rounded-card bg-paper p-1 shadow-sh2 animate-fade-in ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {DOWNLOADS.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block rounded-tag px-3 py-2.5 transition-colors hover:bg-paper-2"
            >
              <span className="block text-s font-medium text-ink">{item.label}</span>
              <span className="mt-0.5 block text-xs text-ink-3">{item.subLabel}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

type PrimaryDownloadLinkProps = {
  className?: string;
  label?: string;
  ghost?: boolean;
};

// Hero / 页尾使用的主下载按钮：直接进入下载页，前面先说清前置条件。
export const PrimaryDownloadLink: React.FC<PrimaryDownloadLinkProps> = ({
  className = '',
  label = '下载 Android 版',
  ghost = false,
}) => (
  <Link to="/download" className={`btn ${ghost ? 'btn-ghost' : 'btn-primary'} ${className}`}>
    {label}
  </Link>
);

export default DownloadMenu;
