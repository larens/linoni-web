import React, { useEffect, useState } from 'react';
import { Github, Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { BRAND, NAV } from '../data/site';
import { RELEASE } from '../data/downloads';
import { DownloadMenu } from './DownloadButton';
import { useScenarioStatus } from './site/scenarioStatus';

const Header: React.FC = () => {
  const location = useLocation();
  const { activeTime } = useScenarioStatus();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lastPath, setLastPath] = useState(location.pathname);

  // 路由变化时收起菜单（在渲染期对齐状态，不放到 effect 里）
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setIsMobileMenuOpen(false);
    setOpenMenu(null);
  }

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isCurrent = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        isScrolled || isMobileMenuOpen
          ? 'border-b border-line bg-white/90 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-shell items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <img src={BRAND.logo} alt="" className="h-7 w-7" />
          <span className="text-[17px] font-semibold tracking-tight text-ink">
            {BRAND.name}
            <span className="ml-1.5 text-[13px] font-normal text-ink-3">{BRAND.latin}</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
          {NAV.map((item) => (
            <div key={item.label} className="relative">
              {item.children ? (
                <>
                  <button
                    type="button"
                    onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                    aria-expanded={openMenu === item.label}
                    aria-haspopup="menu"
                    className={`flex items-center gap-1 rounded-lg px-3 py-2 text-[14px] transition-colors ${
                      isCurrent(item.to)
                        ? 'text-brand'
                        : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    {item.label}
                    {activeTime && <span className="font-mono text-[12px]">· {activeTime}</span>}
                    <ChevronDown
                      size={14}
                      className={`transition-transform ${
                        openMenu === item.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openMenu === item.label && (
                    <div
                      role="menu"
                      className="absolute left-0 top-full mt-1 w-60 overflow-hidden rounded-xl border border-line bg-white p-1 shadow-lg animate-fade-in"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          role="menuitem"
                          className="block rounded-lg px-3 py-2 text-[14px] text-ink-2 hover:bg-canvas hover:text-ink"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  to={item.to}
                  className={`rounded-lg px-3 py-2 text-[14px] transition-colors ${
                    isCurrent(item.to) ? 'text-brand' : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={RELEASE.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub 仓库"
            className="hidden rounded-lg p-2 text-ink-3 transition-colors hover:text-ink sm:block"
          >
            <Github size={19} />
          </a>
          <div className="hidden md:block">
            <DownloadMenu />
          </div>
          <button
            type="button"
            className="rounded-lg p-2 text-ink-2 md:hidden"
            onClick={() => setIsMobileMenuOpen((value) => !value)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? '关闭菜单' : '打开菜单'}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-16 z-40 flex flex-col bg-white md:hidden">
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {NAV.map((item) => (
              <div key={item.label} className="border-b border-line py-4 last:border-b-0">
                <Link to={item.to} className="block text-[16px] font-medium text-ink">
                  {item.label}
                </Link>
                {item.children && (
                  <div className="mt-2 grid gap-1 pl-2">
                    {item.children.slice(1).map((child) => (
                      <Link key={child.to} to={child.to} className="py-1 text-[14px] text-ink-3">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="grid gap-2 border-t border-line px-6 py-4">
            <Link
              to="/download"
              className="rounded-full bg-ink py-3 text-center text-[15px] font-medium text-white"
            >
              下载 Android 版
            </Link>
            <Link
              to="/self-host"
              className="rounded-full border border-line py-3 text-center text-[15px] text-ink-2"
            >
              怎么装
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
