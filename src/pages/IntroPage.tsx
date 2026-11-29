import {
  ArrowRight,
  Clock,
  Code2,
  Cpu,
  GitBranch,
  HardDrive,
  Layers,
  Palette,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router';
import { LiveMiniStudioDemo } from '@/components/intro/LiveMiniStudioDemo';
import {
  btnPrimary,
  btnSecondary,
  formatRelativeTime,
  sectionTitle,
  siteContainer,
} from '@/components/layout/siteUi';
import { ArtboardThumbnail } from '@/components/preview/StaticArtboard';
import {
  countBlocks,
  getEntryArtboard,
  getTemplatePreviewProject,
} from '@/components/preview/templatePreview';
import { ALL_CATALOG_ITEMS, SHADCN_PRIMITIVE_CATALOG } from '@/registry/catalog';
import { SECTION_RECIPES } from '@/registry/sections/sectionRecipes';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { THEME_PRESETS } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

const FEATURED_TEMPLATE_IDS = [
  'saas-multipage-flow',
  'mobile-commerce-flow',
  'ai-workspace',
  'mobile-fintech',
];

const WORKFLOW_STEPS = [
  {
    num: '01',
    title: '블록과 소켓으로 조립',
    desc: `${ALL_CATALOG_ITEMS.length}종 UI/UX 블록과 shadcn/ui ${SHADCN_PRIMITIVE_CATALOG.length}종 기본 요소를 드래그해 배치합니다. 호환되는 슬롯에 가까이 가져가면 자동으로 결합되고, 더블 클릭만으로 글자를 바로 고칠 수 있습니다.`,
    linkTo: '/components',
    linkLabel: '컴포넌트 도감 보기',
    icon: Layers,
  },
  {
    num: '02',
    title: '멀티스크린 플로우와 자동 검수',
    desc: '로그인부터 대시보드·상세·결제까지 여러 화면을 한 캔버스에서 연결하고 Play 모드에서 직접 눌러봅니다. 오프라인 UX Lint가 명암비·그리드·고립 화면을 점검해 원클릭으로 교정합니다.',
    linkTo: '/themes',
    linkLabel: '디자인 시스템 랩 열기',
    icon: GitBranch,
  },
  {
    num: '03',
    title: 'Set-of-Mark 캡처와 AI 코드 추출',
    desc: '화면 위 각 요소에 [B-01] 번호를 붙인 이미지와 구조화된 스펙을 함께 내보냅니다. 실행 가능한 React+Tailwind 스타터 앱, Google Stitch DESIGN.md, AI 에이전트 스킬 패키지를 한 번에 얻습니다.',
    linkTo: '/guide',
    linkLabel: 'AI 핸드오프 가이드',
    icon: Code2,
  },
];

const AGENT_TARGETS = [
  { name: 'Antigravity', format: 'Agent Skill + SoM PNG' },
  { name: 'Claude Code', format: 'Coding Agent Spec' },
  { name: 'Cursor', format: 'React + Tailwind Starter' },
  { name: 'Google Stitch', format: 'DESIGN.md 표준' },
  { name: 'v0 / Lovable', format: 'UI 생성 최적화 프롬프트' },
  { name: 'JSON IR', format: '기계 판독 스키마' },
];

export function IntroPage() {
  const navigate = useNavigate();
  const savedProjects = useStudioStore((s) => s.savedProjects);
  const createNewProject = useStudioStore((s) => s.createNewProject);

  useEffect(() => {
    document.title = 'Modu — 블록처럼 조립하는 UI/UX 스튜디오';
  }, []);

  const latestProject = savedProjects[0];
  const setInstantDesignModalOpen = useCanvasSessionStore((s) => s.setInstantDesignModalOpen);

  const featuredTemplates = useMemo(
    () =>
      FEATURED_TEMPLATE_IDS.map((id) => STARTER_TEMPLATES.find((t) => t.id === id))
        .filter((t): t is NonNullable<typeof t> => Boolean(t))
        .map((tpl) => {
          const proj = getTemplatePreviewProject(tpl.id);
          return {
            tpl,
            proj,
            entry: proj ? getEntryArtboard(proj) : undefined,
            screenCount: proj ? Object.keys(proj.artboards).length : 1,
            blockCount: proj ? countBlocks(proj) : 0,
          };
        }),
    [],
  );

  const handleStartTemplate = async (templateId: string) => {
    const id = await createNewProject({ templateId });
    navigate(`/studio/${id}`);
  };

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[var(--studio-border)] pt-12 pb-14 md:pt-16 md:pb-20">
        <div className={siteContainer}>
          <div className="max-w-3xl">
            {latestProject && (
              <Link
                to={`/studio/${latestProject.id}`}
                className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] py-1 pr-3 pl-2.5 text-[12.5px] text-[var(--studio-text-secondary)] transition-colors hover:border-[var(--studio-accent)] hover:text-[var(--studio-text)]"
              >
                <Clock className="h-3.5 w-3.5 text-[var(--studio-accent)]" />
                <span>
                  최근 작업 이어서 열기:{' '}
                  <strong className="text-[var(--studio-text)]">{latestProject.name}</strong>
                </span>
                <span className="text-[var(--studio-text-muted)]">
                  ({formatRelativeTime(latestProject.updatedAt)})
                </span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}

            <h1 className="text-[clamp(2.2rem,5vw,3.4rem)] font-bold leading-[1.1] tracking-[-0.035em] text-[var(--studio-text)]">
              템플릿과 섹션을 레고처럼 조합하고,
              <br />
              클릭 한 번으로 완성하는 UI/UX 스튜디오.
            </h1>

            <p className="mt-5 max-w-[58ch] text-[16px] leading-[1.68] text-[var(--studio-text-secondary)]">
              복잡한 피그마 지식 없이 {STARTER_TEMPLATES.length}종 템플릿과 {SECTION_RECIPES.length}
              종 레고 섹션을 조합하세요. 브랜드·업종 카피 자동 채우기, 이미지 1장 색상 추출, 모바일
              자동 변환, React 코드·AI 스펙 추출까지 브라우저 안에서 바로 끝납니다.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setInstantDesignModalOpen(true)}
                className={`${btnPrimary} h-11 px-5 text-[14.5px]`}
              >
                <Sparkles className="h-4 w-4" />
                <span>한 줄로 시안 4안 자동 조합</span>
              </button>
              <Link to="/studio" className={`${btnSecondary} h-11 px-5 text-[14.5px]`}>
                <Wand2 className="h-4 w-4 text-[var(--studio-accent)]" />
                <span>간편 스튜디오 열기</span>
              </Link>
              <Link
                to="/templates"
                className="inline-flex h-11 items-center gap-1.5 px-3 text-[14px] font-medium text-[var(--studio-text-secondary)] transition-colors hover:text-[var(--studio-text)]"
              >
                <span>템플릿 {STARTER_TEMPLATES.length}종 보기</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Live Interactive Modu Stage */}
          <div className="mt-10 md:mt-12">
            <LiveMiniStudioDemo />
          </div>
        </div>
      </section>

      {/* 3-Step Workflow Sequence */}
      <section className="border-b border-[var(--studio-border)] py-16 md:py-20">
        <div className={siteContainer}>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className={sectionTitle}>기획에서 구현 핸드오프까지 세 단계</h2>
              <p className="mt-2.5 max-w-[56ch] text-[14.5px] leading-relaxed text-[var(--studio-text-secondary)]">
                복잡한 벡터 툴을 배우지 않아도, 실제 프론트엔드 구조를 유지한 채 화면을 설계할 수
                있습니다.
              </p>
            </div>
            <Link
              to="/guide"
              className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[var(--studio-accent)] hover:underline"
            >
              <span>5분 사용 가이드 읽기</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid divide-y divide-[var(--studio-border)] border-y border-[var(--studio-border)] md:grid-cols-3 md:divide-x md:divide-y-0">
            {WORKFLOW_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.num}
                  className="flex flex-col justify-between py-7 md:px-7 md:first:pl-0 md:last:pr-0"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[13px] font-semibold text-[var(--studio-accent)]">
                        {step.num}
                      </span>
                      <Icon className="h-4 w-4 text-[var(--studio-text-muted)]" />
                    </div>
                    <h3 className="mt-4 text-[18px] font-bold tracking-[-0.02em] text-[var(--studio-text)]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.68] text-[var(--studio-text-secondary)]">
                      {step.desc}
                    </p>
                  </div>
                  <div className="mt-6">
                    <Link
                      to={step.linkTo}
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--studio-text)] transition-colors hover:text-[var(--studio-accent)]"
                    >
                      <span>{step.linkLabel}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Starter Templates */}
      <section className="border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] py-16 md:py-20">
        <div className={siteContainer}>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className={sectionTitle}>바로 열어 수정하는 스타터 템플릿</h2>
              <p className="mt-2.5 max-w-[54ch] text-[14.5px] leading-relaxed text-[var(--studio-text-secondary)]">
                단일 화면부터 4화면 멀티스크린 앱 플로우까지 {STARTER_TEMPLATES.length}종의 실무
                템플릿을 준비했습니다. 클릭하면 새 프로젝트로 복제되어 스튜디오가 열립니다.
              </p>
            </div>
            <Link to="/templates" className={btnSecondary}>
              <span>전체 {STARTER_TEMPLATES.length}종 보기</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredTemplates.map(({ tpl, proj, entry, screenCount, blockCount }) => (
              <div
                key={tpl.id}
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] transition-colors hover:border-[var(--studio-border-strong)]"
              >
                <div className="border-b border-[var(--studio-border)] bg-[var(--studio-canvas)]">
                  {proj && entry ? (
                    <ArtboardThumbnail
                      artboard={entry}
                      designSystem={proj.designSystem}
                      aspect={0.68}
                    />
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-[5px] bg-[var(--studio-elevated)] px-2 py-0.5 text-[11px] font-semibold text-[var(--studio-text-secondary)]">
                        {tpl.badge}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--studio-text-muted)]">
                        {screenCount}화면 · {blockCount}블록
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-[15px] font-bold tracking-[-0.015em] text-[var(--studio-text)]">
                      {tpl.koName}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[var(--studio-text-secondary)]">
                      {tpl.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleStartTemplate(tpl.id)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-[7px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface-subtle)] py-2 text-[12.5px] font-semibold text-[var(--studio-text)] transition-colors hover:border-[var(--studio-accent)] hover:bg-[var(--studio-accent)] hover:text-white"
                  >
                    <span>이 템플릿으로 시작</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Compatibility & Local-First Strip */}
      <section className="py-16 md:py-20">
        <div className={siteContainer}>
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-start">
            <div>
              <h2 className={sectionTitle}>
                쓰던 AI 코딩 도구에
                <br />
                그대로 붙여넣는 출력 포맷
              </h2>
              <p className="mt-3 max-w-[52ch] text-[14.5px] leading-[1.68] text-[var(--studio-text-secondary)]">
                계정 가입이나 클라우드 업로드 없이 브라우저 IndexedDB에 자동 저장됩니다. 완성한
                프로젝트는{' '}
                <code className="rounded bg-[var(--studio-elevated)] px-1.5 py-0.5 font-mono text-[12.5px]">
                  .modu.json
                </code>{' '}
                파일로 팀원과 주고받거나 ZIP 패키지로 내려받을 수 있습니다.
              </p>

              <div className="mt-6 flex flex-wrap gap-6 border-t border-[var(--studio-border)] pt-6 text-[13px] text-[var(--studio-text-secondary)]">
                <div className="flex items-center gap-2">
                  <HardDrive className="h-4 w-4 text-[var(--studio-socket)]" />
                  <span>로컬 IndexedDB 자동 저장</span>
                </div>
                <div className="flex items-center gap-2">
                  <Palette className="h-4 w-4 text-[var(--studio-accent)]" />
                  <span>{THEME_PRESETS.length}종 OKLCH 디자인 시스템</span>
                </div>
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[var(--studio-component)]" />
                  <span>오프라인 WCAG · UX 검수</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-border)] sm:grid-cols-3">
              {AGENT_TARGETS.map((item) => (
                <div key={item.name} className="bg-[var(--studio-surface)] p-4">
                  <div className="text-[14px] font-bold text-[var(--studio-text)]">{item.name}</div>
                  <div className="mt-1 text-[12px] text-[var(--studio-text-muted)]">
                    {item.format}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
