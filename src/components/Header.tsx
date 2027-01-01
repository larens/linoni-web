import React, { useEffect, useState } from 'react';
import { Github, Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { BRAND, NAV } from '../data/site';
import { RELEASE } from '../data/downloads';
import { DownloadMenu } from './DownloadButton';

const Header: React.FC = () => {
  const location = useLocation();
  const [isStuck, setIsStuck] = useState(false);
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
    const handleScroll = () => setIsStuck(window.scrollY > 80);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // /self-host 首屏是深色整幅，未吸顶时导航要换成浅色，否则墨字压暗底看不见
  const overNight = location.pathname === '/self-host' && !isStuck && !isMobileMenuOpen;

  const isCurrent = (to: string) =>
    to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);

  return (
    <header className={`site-header ${isStuck || isMobileMenuOpen ? 'is-stuck' : ''}`}>
      <div className="shell flex items-center gap-10">
        <Link to="/" className="flex shrink-0 items-center gap-[9px]">
          <img src={BRAND.logo} alt="" className="h-5 w-5" />
          <span
            className={`font-display font-semibold text-[15px] leading-none tracking-[0.01em] ${
              overNight ? 'text-white' : 'text-ink'
            }`}
          >
            {BRAND.name}
            <span
              className={`ml-1.5 font-sans text-xs font-medium tracking-[0.08em] ${
                overNight ? 'text-white/50' : 'text-ink-4'
              }`}
            >
              {BRAND.latin}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-[30px] lg:flex" aria-label="主导航">
          {NAV.map((item) => (
            <div key={item.label} className="relative">
              {item.children ? (
                <>
                  <button
                    type="button"
                    onClick={() => setOpenMenu(openMenu === item.label ? null : item.label)}
                    aria-expanded={openMenu === item.label}
                    aria-haspopup="menu"
                    className={`flex items-center gap-1 text-s transition-colors duration-[180ms] ${
                      overNight
                        ? 'text-white/75 hover:text-white'
                        : isCurrent(item.to)
                          ? 'text-ink'
                          : 'text-ink-2 hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      size={13}
                      className={`transition-transform ${openMenu === item.label ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openMenu === item.label && (
                    <div
                      role="menu"
                      className="absolute left-0 top-full mt-3 w-60 overflow-hidden rounded-card bg-paper p-1 shadow-sh2 animate-fade-in"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.to}
                          to={child.to}
                          role="menuitem"
                          className="block rounded-tag px-3 py-2 text-s text-ink-2 transition-colors hover:bg-paper-2 hover:text-ink"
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
                  className={`text-s transition-colors duration-[180ms] ${
                    overNight
                      ? 'text-white/75 hover:text-white'
                      : isCurrent(item.to)
                        ? 'text-ink'
                        : 'text-ink-2 hover:text-ink'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <a
            href={RELEASE.repo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub 仓库"
            className={`hidden transition-colors lg:block ${
              overNight ? 'text-white/60 hover:text-white' : 'text-ink-3 hover:text-ink'
            }`}
          >
            <Github size={18} />
          </a>
          {/* 移动端也常驻下载入口：不再藏进汉堡菜单 */}
          <DownloadMenu night={overNight} />
          <button
            type="button"
            className={`rounded-tag p-2 lg:hidden ${overNight ? 'text-white/80' : 'text-ink-2'}`}
            onClick={() => setIsMobileMenuOpen((value) => !value)}
            aria-expanded={isMobileMenuOpen}
            aria-label={isMobileMenuOpen ? '关闭菜单' : '打开菜单'}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="fixed inset-x-0 bottom-0 top-[68px] z-40 flex flex-col bg-paper lg:hidden">
          <div className="flex-1 overflow-y-auto px-6 py-6">
            {NAV.map((item) => (
              <div key={item.label} className="border-b border-line py-4 last:border-b-0">
                <Link to={item.to} className="block text-lead text-ink">
                  {item.label}
                </Link>
                {item.children && (
                  <div className="mt-2 grid gap-1 pl-2">
                    {item.children.slice(1).map((child) => (
                      <Link key={child.to} to={child.to} className="py-1 text-s text-ink-3">
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="grid gap-3 border-t border-line px-6 py-4">
            <Link to="/download" className="btn btn-primary">
              下载 Android 版
            </Link>
            <Link to="/self-host" className="btn btn-ghost">
              怎么装
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
