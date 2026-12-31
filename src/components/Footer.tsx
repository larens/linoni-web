import React, { useState } from 'react';
import { Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND, FOOTER_COLUMNS } from '../data/site';
import { RELEASE } from '../data/downloads';

const WechatIcon = ({ size = 20, className = '' }: { size?: number; className?: string }) => (
  <span
    className={`inline-block bg-current ${className}`}
    style={{
      width: size,
      height: size,
      mask: 'url(/assets/icons/wechat-line.svg) no-repeat center / contain',
      WebkitMask: 'url(/assets/icons/wechat-line.svg) no-repeat center / contain',
    }}
  />
);

const Footer: React.FC = () => {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <footer className="is-night bg-night pb-10 pt-14 text-ink-2">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <span className="flex items-center gap-[9px] text-[15px] text-ink">
              <img src={BRAND.logo} alt="" className="h-[18px] w-[18px]" />
              {BRAND.name} {BRAND.latin}
            </span>
            <p className="mt-2.5 max-w-[240px] text-xs leading-[1.9] text-ink-4">
              {BRAND.full}：说一句目标，它把事办完再回来。装在你自己的机器上。
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={RELEASE.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub 仓库"
                className="text-ink-3 transition-colors duration-[180ms] hover:text-ink"
              >
                <Github size={18} />
              </a>
              <div className="relative">
                <button
                  type="button"
                  aria-label="微信二维码"
                  className="text-ink-3 transition-colors duration-[180ms] hover:text-ink"
                  onClick={() => setShowPreview((value) => !value)}
                  onMouseEnter={() => setShowPreview(true)}
                  onMouseLeave={() => setShowPreview(false)}
                >
                  <WechatIcon />
                </button>
                {showPreview && (
                  <div className="absolute bottom-full left-1/2 z-50 mb-3 w-[168px] -translate-x-1/2 rounded-tag bg-paper p-2 shadow-sh2">
                    <img
                      src="/images/wechat-qr.jpeg"
                      alt="微信扫码入群"
                      className="h-[144px] w-full object-cover"
                    />
                    <p className="mt-1.5 text-center text-xs text-ink-3">微信扫码入群</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <h5 className="mb-3.5 text-tag font-medium tracking-[0.1em] text-ink-4">
                {column.title}
              </h5>
              <ul>
                {column.links.map((link) =>
                  'external' in link && link.external ? (
                    <li key={link.label}>
                      <a
                        href={link.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block text-s leading-[2.1] text-ink-3 transition-colors duration-[180ms] hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  ) : (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="block text-s leading-[2.1] text-ink-3 transition-colors duration-[180ms] hover:text-ink"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>

        {/* 版权行保持原文，一字不动（含备案号）；只调整排版与颜色 */}
        <div className="mt-11 border-t border-line pt-5 text-xs text-ink-4">
          <p>
            © {new Date().getFullYear()} Larens. All rights reserved.
            <a
              href="https://beian.miit.gov.cn/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-ink-4 transition-colors duration-[180ms] hover:text-ink-2"
            >
              <span>（津ICP备2026002115号-2）</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
