import React, { useState } from 'react';
import { Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND, FOOTER_COLUMNS } from '../data/site';
import { RELEASE } from '../data/downloads';

const WechatIcon = ({ size = 22, className = '' }: { size?: number; className?: string }) => (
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
    <footer className="border-t border-line bg-canvas py-14">
      <div className="mx-auto max-w-shell px-6">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.2fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <div className="flex items-center gap-2">
              <img src={BRAND.logo} alt="" className="h-6 w-6" />
              <span className="text-[15px] font-semibold text-ink">
                {BRAND.name}
                <span className="ml-1.5 text-[12px] font-normal text-ink-3">{BRAND.latin}</span>
              </span>
            </div>
            <p className="mt-3 max-w-[240px] text-[13px] leading-6 text-ink-3">
              {BRAND.full}：说一句目标，它把事办完再回来。装在你自己的机器上。
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a
                href={RELEASE.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub 仓库"
                className="text-ink-3 transition-colors hover:text-ink"
              >
                <Github size={20} />
              </a>
              <div className="relative">
                <button
                  type="button"
                  aria-label="微信二维码"
                  className="text-ink-3 transition-colors hover:text-ink"
                  onClick={() => setShowPreview((value) => !value)}
                  onMouseEnter={() => setShowPreview(true)}
                  onMouseLeave={() => setShowPreview(false)}
                >
                  <WechatIcon />
                </button>
                {showPreview && (
                  <div className="absolute bottom-full left-1/2 z-50 mb-3 w-[168px] -translate-x-1/2 rounded-lg border border-line bg-white p-2 shadow-lg">
                    <img
                      src="/images/wechat-qr.jpeg"
                      alt="微信扫码入群"
                      className="h-[144px] w-full object-cover"
                    />
                    <p className="mt-1.5 text-center text-[11px] text-ink-3">微信扫码入群</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="text-[12px] uppercase tracking-wide text-ink-3">{column.title}</p>
              <ul className="mt-3 space-y-1.5">
                {column.links.map((link) =>
                  'external' in link && link.external ? (
                    <li key={link.label}>
                      <a
                        href={link.to}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13px] text-ink-2 hover:text-brand"
                      >
                        {link.label}
                      </a>
                    </li>
                  ) : (
                    <li key={link.label}>
                      <Link to={link.to} className="text-[13px] text-ink-2 hover:text-brand">
                        {link.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-[12px] text-ink-3 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Larens · {RELEASE.license} 许可
          </p>
          <a
            href="https://beian.miit.gov.cn/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink-2"
          >
            津ICP备2026002115号-2
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
