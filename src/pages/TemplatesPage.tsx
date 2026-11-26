import { getChoseong } from 'es-hangul';
import {
  ArrowRight,
  Eye,
  GitBranch,
  Layers,
  Monitor,
  Search,
  Smartphone,
  Wand2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { SiteDialog } from '@/components/layout/SiteDialog';
import {
  btnPrimary,
  btnSecondary,
  chip,
  inputBase,
  pageLead,
  pageTitle,
  siteContainer,
  TECH_STACK_LABELS,
} from '@/components/layout/siteUi';
import { ArtboardThumbnail } from '@/components/preview/StaticArtboard';
import {
  countBlocks,
  getEntryArtboard,
  getOrderedArtboards,
  getTemplatePreviewProject,
  type TemplateFacet,
  templateMatchesFacet,
} from '@/components/preview/templatePreview';
import { STARTER_TEMPLATES, type StarterTemplate } from '@/registry/templates/starterTemplates';
import { getThemePreset } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

const FACETS: Array<{ id: TemplateFacet; label: string }> = [
  { id: 'all', label: '전체' },
  { id: 'flow', label: '멀티스크린 플로우' },
  { id: 'desktop', label: '데스크톱 웹앱' },
  { id: 'mobile', label: '모바일 (390px)' },
  { id: 'ai-dev', label: 'AI · 개발자' },
  { id: 'industry', label: '커머스 · 헬스 · 여행' },
];

const CHOSEONG_ONLY = /^[ㄱ-ㅎ]+$/;

export function TemplatesPage() {
  const navigate = useNavigate();
  const createNewProject = useStudioStore((s) => s.createNewProject);
  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);
  const setKickoffWizardOpen = useCanvasSessionStore((s) => s.setKickoffWizardOpen);

  const [facet, setFacet] = useState<TemplateFacet>('all');
  const [query, setQuery] = useState('');
  const [previewTpl, setPreviewTpl] = useState<StarterTemplate | null>(null);
  const [previewScreenIdx, setPreviewScreenIdx] = useState(0);

  useEffect(() => {
    document.title = '템플릿 갤러리 · Modu';
  }, []);

  const facetCounts = useMemo(() => {
    const map = new Map<TemplateFacet, number>();
    for (const f of FACETS) {
      map.set(f.id, STARTER_TEMPLATES.filter((t) => templateMatchesFacet(t, f.id)).length);
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim();
    const qLower = q.toLowerCase();
    const compact = q.replace(/\s+/g, '');
    const isChoseong = compact.length > 0 && CHOSEONG_ONLY.test(compact);

    return STARTER_TEMPLATES.filter((tpl) => {
      if (!templateMatchesFacet(tpl, facet)) return false;
      if (!q) return true;
      const haystack = `${tpl.koName} ${tpl.name} ${tpl.description} ${tpl.badge}`;
      if (isChoseong) {
        return getChoseong(haystack).replace(/\s+/g, '').includes(compact);
      }
      return haystack.toLowerCase().includes(qLower);
    });
  }, [facet, query]);

  const previewProject = useMemo(
    () => (previewTpl ? getTemplatePreviewProject(previewTpl.id) : null),
    [previewTpl],
  );
  const previewScreens = useMemo(
    () => (previewProject ? getOrderedArtboards(previewProject) : []),
    [previewProject],
  );
  const activePreviewScreen = previewScreens[previewScreenIdx] ?? previewScreens[0];

  const handleUseTemplate = async (tpl: StarterTemplate) => {
    const proj = getTemplatePreviewProject(tpl.id);
    const screenCount = proj ? Object.keys(proj.artboards).length : 1;
    const newId = await createNewProject({ templateId: tpl.id });
    setCanvasViewMode(screenCount > 1 ? 'flow-map' : 'focus');
    setPreviewTpl(null);
    toast.success(`"${tpl.koName}" 템플릿으로 새 프로젝트를 만들었습니다.`);
    navigate(`/studio/${newId}`);
  };

  return (
    <div className="py-10 md:py-14">
      <div className={siteContainer}>
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--studio-border)] pb-8 lg:flex-row lg:items-end">
          <div>
            <h1 className={pageTitle}>템플릿 갤러리</h1>
            <p className={pageLead}>
              단일 화면 스타터부터 화면 흐름이 연결된 멀티스크린 앱까지 {STARTER_TEMPLATES.length}
              종의 템플릿을 비교하고, 클릭 한 번으로 새 프로젝트를 시작하세요.
            </p>
          </div>
          <button type="button" onClick={() => setKickoffWizardOpen(true)} className={btnSecondary}>
            <Wand2 className="h-4 w-4 text-[var(--studio-component)]" />
            <span>직접 조합하기 (60초 마법사)</span>
          </button>
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-6 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="toolbar"
            aria-label="템플릿 유형"
          >
            {FACETS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFacet(f.id)}
                aria-pressed={facet === f.id}
                className={chip(facet === f.id)}
              >
                <span>{f.label}</span>
                <span className="font-mono text-[11px] opacity-75">
                  {facetCounts.get(f.id) ?? 0}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[var(--studio-text-muted)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="템플릿 검색 (예: 핀테크, 병원, ㅋㅁㅅ)"
              aria-label="템플릿 검색"
              className={`${inputBase} h-9 pr-8 pl-9 text-[13px]`}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="검색어 지우기"
                className="absolute top-2 right-2 rounded p-1 text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Template Grid */}
        {filtered.length === 0 ? (
          <div className="mt-8 rounded-[14px] border border-dashed border-[var(--studio-border-strong)] bg-[var(--studio-surface-subtle)] p-10 text-center">
            <p className="text-[15px] font-semibold">조건에 맞는 템플릿이 없습니다</p>
            <p className="mt-1 text-[13px] text-[var(--studio-text-secondary)]">
              필터를 전체로 바꾸거나 60초 앱 기획 마법사로 원하는 화면 조합을 바로 생성해 보세요.
            </p>
            <div className="mt-4 flex justify-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setFacet('all');
                  setQuery('');
                }}
                className={btnSecondary}
              >
                필터 초기화
              </button>
              <button
                type="button"
                onClick={() => setKickoffWizardOpen(true)}
                className={btnPrimary}
              >
                60초 마법사 열기
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((tpl) => {
              const proj = getTemplatePreviewProject(tpl.id);
              const entry = proj ? getEntryArtboard(proj) : undefined;
              const screens = proj ? Object.keys(proj.artboards).length : 1;
              const blocks = proj ? countBlocks(proj) : 0;
              const flows = proj?.screenFlows?.length ?? 0;
              const theme = getThemePreset(tpl.themePresetId);
              const isMobile = entry?.preset === 'mobile';

              return (
                <article
                  key={tpl.id}
                  className="flex flex-col overflow-hidden rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] transition-colors hover:border-[var(--studio-border-strong)]"
                >
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewTpl(tpl);
                      setPreviewScreenIdx(0);
                    }}
                    className="group relative block w-full border-b border-[var(--studio-border)] bg-[var(--studio-canvas)] text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--studio-accent)]"
                  >
                    {proj && entry ? (
                      <ArtboardThumbnail
                        artboard={entry}
                        designSystem={proj.designSystem}
                        aspect={0.62}
                      />
                    ) : (
                      <div className="aspect-[16/10] bg-[var(--studio-surface-subtle)]" />
                    )}
                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-[6px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)]/92 px-2 py-1 text-[11px] font-semibold text-[var(--studio-text)] opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                      <Eye className="h-3 w-3" />
                      <span>화면 미리보기</span>
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-[5px] bg-[var(--studio-elevated)] px-2 py-0.5 text-[11px] font-semibold text-[var(--studio-text-secondary)]">
                            {tpl.badge}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-[var(--studio-text-muted)]">
                            {isMobile ? (
                              <Smartphone className="h-3 w-3" />
                            ) : (
                              <Monitor className="h-3 w-3" />
                            )}
                            <span>{isMobile ? '모바일' : '웹'}</span>
                          </span>
                        </div>
                        <div className="flex items-center gap-1" title={theme.koName}>
                          {[
                            theme.palette.background,
                            theme.palette.surface,
                            theme.palette.accent,
                          ].map((hex, i) => (
                            <span
                              key={i}
                              className="h-3 w-3 rounded-full border border-black/20"
                              style={{ background: hex }}
                            />
                          ))}
                        </div>
                      </div>

                      <h2 className="mt-2.5 text-[16px] font-bold tracking-[-0.015em] text-[var(--studio-text)]">
                        {tpl.koName}
                      </h2>
                      <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-[var(--studio-text-secondary)]">
                        {tpl.description}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--studio-text-muted)]">
                        <span className="inline-flex items-center gap-1">
                          <Layers className="h-3 w-3" /> {screens}화면 · {blocks}블록
                        </span>
                        {flows > 0 && (
                          <span className="inline-flex items-center gap-1 text-[var(--studio-socket)]">
                            <GitBranch className="h-3 w-3" /> 플로우 {flows}개
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-2 border-t border-[var(--studio-border)] pt-3">
                      <button
                        type="button"
                        onClick={() => void handleUseTemplate(tpl)}
                        className="inline-flex h-8 flex-1 items-center justify-center rounded-[7px] bg-[var(--studio-accent)] px-3 text-[12.5px] font-semibold text-white transition-colors hover:bg-[var(--studio-accent-hover)]"
                      >
                        이 템플릿으로 시작
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewTpl(tpl);
                          setPreviewScreenIdx(0);
                        }}
                        className="inline-flex h-8 items-center justify-center rounded-[7px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-2.5 text-[12px] font-medium text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                      >
                        상세
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Bottom Wizard Banner */}
        <div className="mt-12 flex flex-col justify-between gap-4 rounded-[14px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-[17px] font-bold">원하는 화면 조합이 따로 있으신가요?</h2>
            <p className="mt-1 text-[13.5px] text-[var(--studio-text-secondary)]">
              앱 유형, 12종 디자인 시스템, 포함할 화면(로그인·대시보드·상세·결제·설정)을 직접 골라
              멀티스크린 앱을 즉시 생성할 수 있습니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setKickoffWizardOpen(true)}
            className={`${btnPrimary} shrink-0`}
          >
            <Wand2 className="h-4 w-4" />
            <span>60초 마법사 실행</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Template Detail Preview Dialog */}
      <SiteDialog
        open={Boolean(previewTpl && previewProject)}
        onClose={() => setPreviewTpl(null)}
        title={previewTpl?.koName ?? ''}
        description={previewTpl?.description}
        size="xl"
        footer={
          previewTpl && (
            <>
              <button type="button" onClick={() => setPreviewTpl(null)} className={btnSecondary}>
                닫기
              </button>
              <button
                type="button"
                onClick={() => void handleUseTemplate(previewTpl)}
                className={btnPrimary}
              >
                <span>이 템플릿으로 프로젝트 생성</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )
        }
      >
        {previewTpl && previewProject && activePreviewScreen && (
          <div className="space-y-4">
            {/* Multi-screen tabs */}
            {previewScreens.length > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {previewScreens.map((ab, idx) => (
                  <button
                    key={ab.id}
                    type="button"
                    onClick={() => setPreviewScreenIdx(idx)}
                    className={chip(idx === previewScreenIdx)}
                  >
                    <span>{ab.name}</span>
                    <span className="font-mono text-[10.5px] opacity-75">{ab.route}</span>
                  </button>
                ))}
              </div>
            )}

            <div className="overflow-hidden rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-canvas)]">
              <ArtboardThumbnail
                artboard={activePreviewScreen}
                designSystem={previewProject.designSystem}
                aspect={activePreviewScreen.preset === 'mobile' ? 0.56 : 0.62}
                fit={activePreviewScreen.preset === 'mobile' ? 'contain' : 'width'}
              />
            </div>

            <div className="grid gap-3 rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-4 text-[12.5px] sm:grid-cols-3">
              <div>
                <div className="text-[11px] font-semibold text-[var(--studio-text-muted)]">
                  디자인 시스템
                </div>
                <div className="mt-1 font-semibold text-[var(--studio-text)]">
                  {getThemePreset(previewTpl.themePresetId).koName}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[var(--studio-text-muted)]">
                  화면 · 블록 구성
                </div>
                <div className="mt-1 font-mono text-[var(--studio-text)]">
                  {previewScreens.length}화면 · {countBlocks(previewProject)}블록 · 플로우{' '}
                  {previewProject.screenFlows?.length ?? 0}개
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-[var(--studio-text-muted)]">
                  기본 기술 스택
                </div>
                <div className="mt-1 font-semibold text-[var(--studio-text)]">
                  {TECH_STACK_LABELS[previewProject.techStack] ?? previewProject.techStack}
                </div>
              </div>
            </div>
          </div>
        )}
      </SiteDialog>
    </div>
  );
}
