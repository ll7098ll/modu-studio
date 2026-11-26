import { Suspense } from 'react';
import { Outlet } from 'react-router';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

function PageFallback() {
  return (
    <div role="status" className="flex min-h-[50vh] items-center justify-center">
      <span className="text-[13px] text-[var(--studio-text-muted)]">불러오는 중입니다</span>
    </div>
  );
}

/** Shared layout for every page except the full-screen studio workbench. */
export function SiteShell() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--studio-canvas)] text-[var(--studio-text)]">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-[var(--studio-accent)] px-3 py-2 text-[13px] font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        본문으로 건너뛰기
      </a>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Suspense fallback={<PageFallback />}>
          <Outlet />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}
