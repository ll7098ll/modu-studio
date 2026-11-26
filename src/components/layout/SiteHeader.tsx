import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { ModuLogoMark } from '@/components/brand/ModuLogo';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { btnPrimary, iconButton, siteContainer } from './siteUi';

export const SITE_NAV = [
  { to: '/projects', label: '내 프로젝트' },
  { to: '/templates', label: '템플릿' },
  { to: '/components', label: '컴포넌트' },
  { to: '/themes', label: '디자인 시스템' },
  { to: '/guide', label: '가이드' },
] as const;

function navLinkClass({ isActive }: { isActive: boolean }): string {
  return `relative rounded-[7px] px-3 py-1.5 text-[13.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--studio-accent)] ${
    isActive
      ? 'text-[var(--studio-text)] bg-[var(--studio-elevated)]'
      : 'text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)] hover:bg-[var(--studio-hover)]'
  }`;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const studioTheme = useCanvasSessionStore((s) => s.studioTheme);
  const toggleStudioTheme = useCanvasSessionStore((s) => s.toggleStudioTheme);

  // Close the mobile menu whenever the route changes
  useEffect(() => {
    if (pathname) setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const themeLabel = studioTheme === 'dark' ? '라이트 테마로 전환' : '다크 테마로 전환';

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--studio-border)] bg-[var(--studio-canvas)]/88 backdrop-blur-md">
      <div className={`${siteContainer} flex h-14 items-center justify-between gap-4`}>
        <Link
          to="/"
          className="flex items-center gap-2 rounded-[7px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--studio-accent)]"
          aria-label="Modu 홈"
        >
          <ModuLogoMark size={26} />
          <span className="text-[16px] font-bold tracking-[-0.03em] text-[var(--studio-text)]">
            Modu
          </span>
        </Link>

        <nav aria-label="주요 메뉴" className="hidden items-center gap-0.5 md:flex">
          {SITE_NAV.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleStudioTheme}
            aria-label={themeLabel}
            title={themeLabel}
            className={iconButton}
          >
            {studioTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Link
            to="/studio"
            className={`${btnPrimary} hidden h-9 px-3.5 text-[13px] sm:inline-flex`}
          >
            스튜디오 열기
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-menu"
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            className={`${iconButton} md:hidden`}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="site-mobile-menu"
          aria-label="모바일 메뉴"
          className="border-t border-[var(--studio-border)] bg-[var(--studio-canvas)] md:hidden"
        >
          <div className={`${siteContainer} flex flex-col gap-1 py-3`}>
            {SITE_NAV.map((item) => (
              <NavLink key={item.to} to={item.to} className={navLinkClass}>
                {item.label}
              </NavLink>
            ))}
            <Link to="/studio" className={`${btnPrimary} mt-2 w-full`}>
              스튜디오 열기
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
