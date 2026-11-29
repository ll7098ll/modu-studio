import {
  ArrowRight,
  Code2,
  GitBranch,
  HardDrive,
  Keyboard,
  LayoutGrid,
  Palette,
  Search,
  ShieldCheck,
  Wand2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import {
  btnPrimary,
  btnSecondary,
  inputBase,
  pageLead,
  pageTitle,
  sectionTitle,
  siteContainer,
} from '@/components/layout/siteUi';
import { SHORTCUT_GROUPS } from '@/constants/shortcuts';
import { ALL_CATALOG_ITEMS } from '@/registry/catalog';
import { THEME_PRESETS } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';

const SIX_STAGES = [
  {
    num: '01',
    title: '기획 · 60초 마법사',
    icon: Wand2,
    summary:
      `앱 유형, ${THEME_PRESETS.length}종 디자인 시스템, 포함할 화면(로그인·대시보드·상세·결제·설정)을 고르면 멀티스크린 앱과 기본 플로우가 즉시 생성됩니다.`,
  },
  {
    num: '02',
    title: '디자인 시스템 조율',
    icon: Palette,
    summary:
      'OKLCH 브랜드 컬러 피커와 밀도·곡률·입체감·모션 4대 다이얼로 전체 화면의 톤앤매너를 일관되게 맞춥니다.',
  },
  {
    num: '03',
    title: '블록 조립 & 인라인 편집',
    icon: LayoutGrid,
    summary:
      `${ALL_CATALOG_ITEMS.length}종 블록을 끌어다 놓으면 호환 슬롯에 자석처럼 결합됩니다. 글자는 더블 클릭으로 바로 수정하고, −/+ 버튼으로 카드·컬럼 개수를 조절합니다.`,
  },
  {
    num: '04',
    title: '멀티스크린 플로우 & Play',
    icon: GitBranch,
    summary:
      'Shift+F로 플로우 맵을 열어 버튼과 다음 화면을 연결하고, 상단 프리뷰(Play) 모드에서 실제 앱처럼 화면 전환을 눌러 검증합니다.',
  },
  {
    num: '05',
    title: '오프라인 UX 자동 검수',
    icon: ShieldCheck,
    summary:
      'WCAG 명암비, 8px 그리드 정렬, 고립된 화면, 로딩/빈화면 예외 상태 누락을 자동 진단하고 원클릭으로 교정합니다.',
  },
  {
    num: '06',
    title: 'Set-of-Mark 캡처 & AI 내보내기',
    icon: Code2,
    summary:
      '요소마다 [B-01] 번호가 찍힌 캡처 이미지와 구조화된 프롬프트, 실행 가능한 React 스타터 코드, Agent Skill을 ZIP 또는 클립보드로 추출합니다.',
  },
];

const AI_MODES = [
  {
    target: 'Coding Agent',
    bestFor: 'Antigravity · Claude Code · Cursor',
    includes:
      'Set-of-Mark [B-XX] 번호 매핑, 레이아웃 추론 트리, 인터랙션 규칙, .agent/skills 패키지',
    tip: 'SoM 캡처 PNG를 함께 첨부하면 AI가 정확한 위치와 계층을 오차 없이 구현합니다.',
  },
  {
    target: 'DESIGN.md',
    bestFor: 'Google Stitch · 팀 디자인 시스템 문서',
    includes: 'YAML Front Matter + 팔레트·타이포·다이얼·Do/Don’t 8개 표준 섹션',
    tip: '프로젝트 저장소 루트에 두어 여러 화면을 만들 때도 스타일 일관성을 유지하세요.',
  },
  {
    target: 'v0 / Lovable',
    bestFor: 'AI 프론트엔드 UI 생성기',
    includes: 'shadcn/ui 컴포넌트 명칭과 섹션별 핵심 카피를 간결하게 정리한 프롬프트',
    tip: '긴 페이지는 스마트 슬라이싱 옵션을 켜면 섹션별로 끊겨 더 선명하게 전달됩니다.',
  },
  {
    target: 'React 코드 내보내기',
    bestFor: '로컬 개발 즉시 시작',
    includes: '실행 가능한 Vite + React 19 + Tailwind v4 멀티스크린 라우팅 스타터 파일',
    tip: 'AI 스펙 모달 우측 상단 [React 코드] 탭에서 파일별 소스를 확인하고 ZIP으로 받으세요.',
  },
];

const STORAGE_FAQ = [
  {
    q: '작업 내용은 어디에 저장되나요?',
    a: '별도 서버나 로그인 없이 사용 중인 브라우저의 IndexedDB(BlockSpecStudioDB)에 자동 저장됩니다. 네트워크가 끊긴 오프라인 환경에서도 안전하게 작업할 수 있습니다.',
  },
  {
    q: '다른 PC나 팀원과 프로젝트를 공유하려면?',
    a: '스튜디오 상단 Modu 메뉴 또는 [내 프로젝트] 페이지에서 .modu.json 파일로 내보낸 뒤, 상대방 브라우저에서 가져오기 하면 화면·플로우·테마가 그대로 복원됩니다.',
  },
  {
    q: '참고 스크린샷을 보면서 작업할 수 있나요?',
    a: '스튜디오 캔버스에서 Ctrl/Cmd+V로 클립보드 이미지를 붙여넣으면 아트보드 옆 레퍼런스 보드로 바로 배치됩니다. 투명도를 조절해 트레이싱 용도로도 활용할 수 있습니다.',
  },
];

export function GuidePage() {
  const setKickoffWizardOpen = useCanvasSessionStore((s) => s.setKickoffWizardOpen);
  const [shortcutQuery, setShortcutQuery] = useState('');

  useEffect(() => {
    document.title = '사용 가이드 · Modu';
  }, []);

  const filteredShortcuts = useMemo(() => {
    const q = shortcutQuery.trim().toLowerCase();
    if (!q) return SHORTCUT_GROUPS;
    return SHORTCUT_GROUPS.map((grp) => ({
      ...grp,
      items: grp.items.filter(
        ([k, desc]) => k.toLowerCase().includes(q) || desc.toLowerCase().includes(q),
      ),
    })).filter((grp) => grp.items.length > 0);
  }, [shortcutQuery]);

  return (
    <div className="py-10 md:py-14">
      <div className={siteContainer}>
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--studio-border)] pb-8 lg:flex-row lg:items-end">
          <div>
            <h1 className={pageTitle}>사용 가이드</h1>
            <p className={pageLead}>
              처음 여는 분도 5분 안에 화면을 조립하고 AI 코딩 에이전트에 넘길 수 있도록 6단계 흐름,
              출력 포맷 가이드, 단축키를 한곳에 정리했습니다.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setKickoffWizardOpen(true)}
              className={btnSecondary}
            >
              <Wand2 className="h-4 w-4 text-[var(--studio-component)]" />
              <span>60초 마법사 체험</span>
            </button>
            <Link to="/studio" className={btnPrimary}>
              <span>스튜디오 열기</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* 6-Stage Quick Start */}
        <section className="border-b border-[var(--studio-border)] py-12">
          <h2 className={sectionTitle}>5분 빠른 시작 (6단계 워크플로우)</h2>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SIX_STAGES.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.num}
                  className="rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12.5px] font-semibold text-[var(--studio-accent)]">
                      {st.num}
                    </span>
                    <Icon className="h-4 w-4 text-[var(--studio-text-muted)]" />
                  </div>
                  <h3 className="mt-3 text-[15.5px] font-bold text-[var(--studio-text)]">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-[1.65] text-[var(--studio-text-secondary)]">
                    {st.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* AI Handoff Modes */}
        <section className="border-b border-[var(--studio-border)] py-12">
          <h2 className={sectionTitle}>AI 코딩 도구별 추천 내보내기 포맷</h2>
          <p className="mt-2 max-w-[60ch] text-[14px] text-[var(--studio-text-secondary)]">
            스튜디오 우측 상단 [AI 스펙] 버튼에서 대상 도구에 맞는 탭을 고르면 최적화된 프롬프트와
            파일을 자동으로 생성합니다.
          </p>

          <div className="mt-7 overflow-hidden rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)]">
            <div className="divide-y divide-[var(--studio-border)]">
              {AI_MODES.map((m) => (
                <div
                  key={m.target}
                  className="grid gap-3 p-5 md:grid-cols-[200px_1fr_1fr] md:items-start"
                >
                  <div>
                    <div className="font-mono text-[14px] font-bold text-[var(--studio-text)]">
                      {m.target}
                    </div>
                    <div className="mt-1 text-[12px] text-[var(--studio-accent)]">{m.bestFor}</div>
                  </div>
                  <div className="text-[13px] leading-relaxed text-[var(--studio-text-secondary)]">
                    <span className="font-semibold text-[var(--studio-text)]">포함 내용: </span>
                    {m.includes}
                  </div>
                  <div className="text-[13px] leading-relaxed text-[var(--studio-text-secondary)]">
                    <span className="font-semibold text-[var(--studio-text)]">활용 팁: </span>
                    {m.tip}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Searchable Keyboard Shortcuts */}
        <section id="shortcuts" className="border-b border-[var(--studio-border)] py-12">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className={`${sectionTitle} inline-flex items-center gap-2`}>
                <Keyboard className="h-5 w-5 text-[var(--studio-accent)]" />
                <span>키보드 단축키</span>
              </h2>
              <p className="mt-2 text-[14px] text-[var(--studio-text-secondary)]">
                스튜디오 캔버스에서 바로 사용할 수 있는 Figma · Adobe XD 스타일 단축키입니다.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[var(--studio-text-muted)]" />
              <input
                value={shortcutQuery}
                onChange={(e) => setShortcutQuery(e.target.value)}
                placeholder="단축키 또는 기능 검색"
                aria-label="단축키 검색"
                className={`${inputBase} h-9 pr-8 pl-9 text-[13px]`}
              />
              {shortcutQuery && (
                <button
                  type="button"
                  onClick={() => setShortcutQuery('')}
                  aria-label="검색어 지우기"
                  className="absolute top-2 right-2 rounded p-1 text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {filteredShortcuts.length === 0 ? (
            <p className="mt-6 text-[13.5px] text-[var(--studio-text-muted)]">
              일치하는 단축키가 없습니다.
            </p>
          ) : (
            <div className="mt-7 grid gap-5 lg:grid-cols-3">
              {filteredShortcuts.map((group) => (
                <div
                  key={group.id}
                  className="rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-5"
                >
                  <h3 className="text-[14px] font-bold text-[var(--studio-text)]">{group.title}</h3>
                  <div className="mt-3 divide-y divide-[var(--studio-border)]">
                    {group.items.map(([keys, desc]) => (
                      <div
                        key={keys}
                        className="flex items-center justify-between gap-3 py-2 text-[12.5px]"
                      >
                        <span className="text-[var(--studio-text-secondary)]">{desc}</span>
                        <kbd className="shrink-0 rounded-[5px] border border-[var(--studio-border-strong)] bg-[var(--studio-elevated)] px-2 py-0.5 font-mono text-[11px] text-[var(--studio-text)]">
                          {keys}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Local Storage & Backup FAQ */}
        <section id="storage" className="pt-12">
          <h2 className={`${sectionTitle} inline-flex items-center gap-2`}>
            <HardDrive className="h-5 w-5 text-[var(--studio-socket)]" />
            <span>저장과 백업 안내</span>
          </h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {STORAGE_FAQ.map((item) => (
              <div
                key={item.q}
                className="rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-5"
              >
                <h3 className="text-[14.5px] font-bold text-[var(--studio-text)]">{item.q}</h3>
                <p className="mt-2 text-[13px] leading-[1.68] text-[var(--studio-text-secondary)]">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
