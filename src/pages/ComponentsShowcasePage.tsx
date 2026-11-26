import { ArrowRight, Plus } from 'lucide-react';
import { type CSSProperties, type ReactNode, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { SiteDialog } from '@/components/layout/SiteDialog';
import {
  btnPrimary,
  btnSecondary,
  chip,
  pageLead,
  pageTitle,
  segmentGroup,
  segmentItem,
  siteContainer,
} from '@/components/layout/siteUi';
import { ComponentCatalogView } from '@/components/workbench/ComponentCatalogView';
import {
  ALL_CATALOG_ITEMS,
  getCanonicalShortName,
  getCatalogItem,
  SHADCN_PRIMITIVE_CATALOG,
} from '@/registry/catalog';
import { BlockRenderer } from '@/registry/renderers/BlockRenderer';
import { createNodeFromCatalog } from '@/registry/templates/starterTemplates';
import {
  buildDesignTokenCssVars,
  createDefaultDesignSystem,
  THEME_PRESETS,
} from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { CatalogItem, FidelityLevel } from '@/types/studio';

const NOOP_SLOT = (_slotKey: string, fallback?: ReactNode) => fallback ?? null;
const NOOP_CHILDREN = () => null;
const NOOP_EDIT = () => {};

export function ComponentsShowcasePage() {
  const navigate = useNavigate();
  const project = useStudioStore((s) => s.project);
  const addBlockAt = useStudioStore((s) => s.addBlockAt);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);

  const [themeId, setThemeId] = useState(project.designSystem.presetId || 'clean-saas');
  const [fidelity, setFidelity] = useState<FidelityLevel>('hifi');
  const [inspected, setInspected] = useState<CatalogItem | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<string>('');

  useEffect(() => {
    document.title = '컴포넌트 도감 · Modu';
  }, []);

  const previewDesignSystem = useMemo(() => {
    const ds = createDefaultDesignSystem(themeId);
    ds.fidelity = fidelity;
    return ds;
  }, [themeId, fidelity]);

  const tokenStyle = useMemo(
    () => buildDesignTokenCssVars(previewDesignSystem) as CSSProperties,
    [previewDesignSystem],
  );

  const inspectedNode = useMemo(() => {
    if (!inspected) return null;
    return createNodeFromCatalog(inspected.type, {
      id: `inspect-${inspected.type}`,
      markId: 'B-01',
      variant: selectedVariant || inspected.defaultVariant,
    });
  }, [inspected, selectedVariant]);

  const handleOpenInspect = (item: CatalogItem) => {
    setInspected(item);
    setSelectedVariant(item.defaultVariant);
  };

  const handleAddAndOpenStudio = (item: CatalogItem) => {
    const ab = project.artboards[project.activeArtboardId];
    if (!ab) return;
    const count = ab.rootNodeIds.length;
    const x = Math.min(Math.max(16, ab.width - item.defaultSize.width - 16), 36 + (count % 5) * 32);
    const y = 44 + (count % 6) * 36;
    const newId = addBlockAt(item.type, Math.max(0, x), y);
    selectOnly(newId);
    setCanvasViewMode('focus');
    setInspected(null);
    toast.success(
      `"${getCanonicalShortName(item)} (${item.koName})"을(를) "${project.name}"에 추가했습니다.`,
    );
    navigate(`/studio/${project.id}`);
  };

  return (
    <div className="py-10 md:py-14">
      <div className={siteContainer}>
        {/* Header + Live Theme / Fidelity Controls */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--studio-border)] pb-8 lg:flex-row lg:items-end">
          <div>
            <h1 className={pageTitle}>컴포넌트 도감</h1>
            <p className={pageLead}>
              shadcn/ui 기본 요소 {SHADCN_PRIMITIVE_CATALOG.length}종을 포함해 총{' '}
              {ALL_CATALOG_ITEMS.length}종의 UI/UX 블록을 실시간 테마로 비교해 보고, 현재 프로젝트
              캔버스에 바로 추가하세요.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={themeId}
              onChange={(e) => setThemeId(e.target.value)}
              aria-label="미리보기 테마"
              className="h-9 rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 text-[13px] text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:outline-none"
            >
              {THEME_PRESETS.map((preset) => (
                <option key={preset.id} value={preset.id}>
                  테마: {preset.koName}
                </option>
              ))}
            </select>

            <div className={segmentGroup} role="toolbar" aria-label="미리보기 피델리티">
              {(
                [
                  ['lofi', 'Wire'],
                  ['midfi', 'Mid'],
                  ['hifi', 'Hi-Fi'],
                ] as Array<[FidelityLevel, string]>
              ).map(([fid, lbl]) => (
                <button
                  key={fid}
                  type="button"
                  onClick={() => setFidelity(fid)}
                  aria-pressed={fidelity === fid}
                  className={segmentItem(fidelity === fid)}
                >
                  {lbl}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Shared Explorer */}
        <div className="mt-7">
          <ComponentCatalogView
            designSystem={previewDesignSystem}
            onPrimaryAction={handleAddAndOpenStudio}
            primaryActionLabel="스튜디오에 추가"
            onInspectItem={handleOpenInspect}
          />
        </div>
      </div>

      {/* Component Detail Inspector Dialog */}
      <SiteDialog
        open={Boolean(inspected && inspectedNode)}
        onClose={() => setInspected(null)}
        title={inspected ? `${getCanonicalShortName(inspected)} · ${inspected.koName}` : ''}
        description={inspected?.description}
        size="lg"
        footer={
          inspected && (
            <>
              <button type="button" onClick={() => setInspected(null)} className={btnSecondary}>
                닫기
              </button>
              <button
                type="button"
                onClick={() => handleAddAndOpenStudio(inspected)}
                className={btnPrimary}
              >
                <Plus className="h-4 w-4" />
                <span>현재 프로젝트에 추가 후 스튜디오 열기</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )
        }
      >
        {inspected && inspectedNode && (
          <div className="space-y-5">
            {/* Variant Switcher */}
            {inspected.variants.length > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[12px] font-semibold text-[var(--studio-text-secondary)]">
                  변형:
                </span>
                {inspected.variants.map((v) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariant(v.id)}
                    className={chip((selectedVariant || inspected.defaultVariant) === v.id)}
                  >
                    {v.label}
                  </button>
                ))}
              </div>
            )}

            {/* Live Renderer Preview */}
            <div className="modu-canvas-grid flex min-h-[220px] items-center justify-center overflow-auto rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-canvas)] bg-[length:20px_20px] p-6">
              <div
                data-fidelity={previewDesignSystem.fidelity}
                style={{
                  ...tokenStyle,
                  width: Math.min(inspected.defaultSize.width, 640),
                  minHeight: Math.min(inspected.defaultSize.height, 360),
                }}
                className="bs-artboard-scope @container overflow-hidden rounded-[8px] border border-[var(--studio-border)] p-3"
              >
                <BlockRenderer
                  node={inspectedNode}
                  isPlayMode={false}
                  renderSlot={NOOP_SLOT}
                  renderChildren={NOOP_CHILDREN}
                  onPropEdit={NOOP_EDIT}
                />
              </div>
            </div>

            {/* Metadata & Composability Contract */}
            <div className="grid gap-3 text-[12.5px] sm:grid-cols-2">
              <div className="rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-3.5">
                <div className="text-[11px] font-semibold text-[var(--studio-text-muted)]">
                  기본 크기 · 식별자
                </div>
                <div className="mt-1.5 font-mono text-[12px] text-[var(--studio-text)]">
                  {inspected.defaultSize.width} × {inspected.defaultSize.height}px ·{' '}
                  <code>{inspected.type}</code>
                </div>
                <div className="mt-2.5 text-[11px] font-semibold text-[var(--studio-text-muted)]">
                  AI 프롬프트 시맨틱 요약
                </div>
                <p className="mt-1 leading-relaxed text-[var(--studio-text-secondary)]">
                  {inspected.semanticSummary(inspectedNode, 'ko')}
                </p>
              </div>

              <div className="rounded-[10px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-3.5">
                <div className="text-[11px] font-semibold text-[var(--studio-text-muted)]">
                  소켓 결합 규칙
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1">
                  {inspected.composability.providesTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded bg-[var(--studio-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--studio-text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {inspected.composability.sockets && inspected.composability.sockets.length > 0 && (
                  <div className="mt-2.5">
                    <div className="text-[11px] font-semibold text-[var(--studio-socket)]">
                      수용 슬롯 ({inspected.composability.sockets.length})
                    </div>
                    <ul className="mt-1 space-y-0.5 text-[12px] text-[var(--studio-text-secondary)]">
                      {inspected.composability.sockets.map((s) => (
                        <li key={s.key}>
                          • {s.label} ({s.flow})
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {inspected.composability.recommendedAddons &&
                  inspected.composability.recommendedAddons.length > 0 && (
                    <div className="mt-2.5">
                      <div className="text-[11px] font-semibold text-[var(--studio-text-muted)]">
                        추천 결합 블록
                      </div>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {inspected.composability.recommendedAddons.map((t) => (
                          <span
                            key={t}
                            className="rounded bg-[var(--studio-accent-soft)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--studio-accent)]"
                          >
                            {getCatalogItem(t)?.koName ?? t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
              </div>
            </div>
          </div>
        )}
      </SiteDialog>
    </div>
  );
}
