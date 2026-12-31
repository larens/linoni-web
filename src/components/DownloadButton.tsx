import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DOWNLOADS } from '../data/downloads';

type DownloadMenuProps = {
  align?: 'left' | 'right';
  className?: string;
};

// 全站常驻的下载入口：点击展开两项（下载 APK / 怎么装）。
export const DownloadMenu: React.FC<DownloadMenuProps> = ({ align = 'right', className = '' }) => {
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
        className="flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-[14px] font-medium text-white transition-colors hover:bg-[#2A2D34]"
      >
        下载
        <ChevronDown
          size={15}
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className={`absolute top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-line bg-white shadow-lg animate-fade-in ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {DOWNLOADS.map((item) => (
            <Link
              key={item.id}
              to={item.href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block border-b border-line px-4 py-3 last:border-b-0 hover:bg-canvas"
            >
              <span className="block text-[14px] font-medium text-ink">{item.label}</span>
              <span className="mt-0.5 block text-[12px] text-ink-3">{item.subLabel}</span>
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
};

// Hero / 页尾使用的主下载按钮：直接进入下载页，前面先说清前置条件。
export const PrimaryDownloadLink: React.FC<PrimaryDownloadLinkProps> = ({
  className = '',
  label = '下载 Android 版',
}) => (
  <Link
    to="/download"
    className={`inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-[15px] font-medium text-white transition-colors hover:bg-[#2A2D34] ${className}`}
  >
    {label}
  </Link>
);

export default DownloadMenu;
