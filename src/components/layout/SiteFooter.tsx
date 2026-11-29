import { Link } from 'react-router';
import { ModuLogoMark } from '@/components/brand/ModuLogo';
import { siteContainer } from './siteUi';

const FOOTER_GROUPS = [
  {
    title: '만들기',
    links: [
      { to: '/studio', label: '스튜디오' },
      { to: '/projects', label: '내 프로젝트' },
      { to: '/templates', label: '템플릿' },
    ],
  },
  {
    title: '살펴보기',
    links: [
      { to: '/components', label: '컴포넌트 도감' },
      { to: '/themes', label: '디자인 시스템 랩' },
    ],
  },
  {
    title: '도움말',
    links: [
      { to: '/guide', label: '사용 가이드' },
      { to: '/guide#shortcuts', label: '키보드 단축키' },
      { to: '/guide#storage', label: '저장과 백업' },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-[var(--studio-border)] bg-[var(--studio-surface-subtle)]">
      <div className={`${siteContainer} grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]`}>
        <div className="max-w-xs">
          <Link to="/" className="inline-flex items-center gap-2" aria-label="Modu 홈">
            <ModuLogoMark size={24} />
            <span className="text-[15px] font-bold tracking-[-0.03em] text-[var(--studio-text)]">
              Modu
            </span>
          </Link>
          <p className="mt-3 text-[13px] leading-relaxed text-[var(--studio-text-muted)]">
            블록을 조립해 화면을 만들고, AI가 바로 구현할 수 있는 스펙으로 넘기는 브라우저 스튜디오.
            작업은 이 기기의 브라우저에만 저장됩니다.
          </p>
        </div>
        {FOOTER_GROUPS.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <h2 className="text-[13px] font-semibold text-[var(--studio-text)]">{group.title}</h2>
            <ul className="mt-3 space-y-2">
              {group.links.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[13px] text-[var(--studio-text-secondary)] transition-colors hover:text-[var(--studio-accent)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-[var(--studio-border)]">
        <div
          className={`${siteContainer} flex flex-col gap-1 py-4 text-[12px] text-[var(--studio-text-muted)] sm:flex-row sm:items-center sm:justify-between`}
        >
          <span>Modu 스튜디오 v0.4</span>
          <span>서버 없이 로컬에서 동작합니다</span>
        </div>
      </div>
    </footer>
  );
}
