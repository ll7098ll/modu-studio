import {
  ArrowDown,
  ArrowLeftRight,
  ArrowUp,
  Copy,
  Dices,
  GitBranch,
  Minus,
  Monitor,
  PaintBucket,
  Pencil,
  Plus,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Trash2,
  Wand2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { buildLiveLayoutVariations, detectVisualSections } from '@/engines/auto-apply/sectionStack';
import { buildShuffledDesignSystem } from '@/engines/auto-apply/styleRemix';
import { buildItemCountPropPatch, getItemCountControls } from '@/engines/sandbox/itemCount';
import { QUICK_COLOR_SWATCHES } from '@/engines/sandbox/styleOverride';
import { applyAllAutoFixes } from '@/engines/ux-lint/autoFixer';
import { BlockRenderer } from '@/registry/renderers/BlockRenderer';
import { buildDesignTokenCssVars } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

const NOOP = () => {};

/**
 * Canva / MiriCanvas-style clean single-row top contextual property bar.
 * Replaces the heavy permanent Right Inspector in Easy Mode while keeping all quick edits 1-click away.
 */
export function TopContextActionBar() {
  const [openMenuState, setOpenMenuState] = useState<{
    nodeId: string | null;
    kind: 'variations' | 'color';
  } | null>(null);
  const [shuffleStep, setShuffleStep] = useState(1);
  const barRef = useRef<HTMLDivElement | null>(null);

  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];
  const selectedIds = useCanvasSessionStore((s) => s.selectedIds);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setEditingTextNodeId = useCanvasSessionStore((s) => s.setEditingTextNodeId);
  const rightPanelOpen = useCanvasSessionStore((s) => s.rightPanelOpen);
  const toggleRightPanel = useCanvasSessionStore((s) => s.toggleRightPanel);
  const setInstantDesignModalOpen = useCanvasSessionStore((s) => s.setInstantDesignModalOpen);
  const triggerFitViewport = useCanvasSessionStore((s) => s.triggerFitViewport);

  const selectedId = selectedIds.length === 1 ? selectedIds[0] : null;
  const node = selectedId && artboard ? artboard.nodes[selectedId] : null;
  const openMenu = openMenuState && openMenuState.nodeId === selectedId ? openMenuState.kind : null;
  const setOpenMenu = (
    next:
      | 'variations'
      | 'color'
      | null
      | ((prev: 'variations' | 'color' | null) => 'variations' | 'color' | null),
  ) => {
    const resolved = typeof next === 'function' ? next(openMenu) : next;
    setOpenMenuState(resolved ? { nodeId: selectedId, kind: resolved } : null);
  };

  useEffect(() => {
    if (!openMenuState) return;
    const onDown = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenMenuState(null);
      }
    };
    window.addEventListener('mousedown', onDown);
    return () => window.removeEventListener('mousedown', onDown);
  }, [openMenuState]);

  const sections = useMemo(() => (artboard ? detectVisualSections(artboard) : []), [artboard]);
  const currentSectionIdx = useMemo(
    () => (node ? sections.findIndex((s) => s.nodeIds.includes(node.id)) : -1),
    [sections, node],
  );
  const variations = useMemo(() => (node ? buildLiveLayoutVariations(node, 6) : []), [node]);
  const tokenStyle = useMemo(
    () => buildDesignTokenCssVars(project.designSystem),
    [project.designSystem],
  );

  if (!artboard) return null;

  const primaryCount = node ? (getItemCountControls(node)[0] ?? null) : null;
  const screenCount = Object.keys(project.artboards).length;

  const handleMagicTidy = () => {
    let fixed = 0;
    useStudioStore.getState().applyProjectMutation('✨ 자동 정돈', (draft) => {
      fixed = applyAllAutoFixes(draft);
    });
    const moved = useStudioStore.getState().reflowActiveArtboard();
    if (fixed + moved > 0) {
      toast.success(`자동 정돈 완료! (정렬·대비 ${fixed}건 + 섹션 간격 ${moved}건 보정)`);
    } else {
      toast.success('이미 깔끔하게 정돈된 상태입니다!');
    }
  };

  const handleResponsiveConvert = () => {
    const res = useStudioStore.getState().convertActiveArtboardResponsive();
    if (!res) return;
    selectOnly(null);
    triggerFitViewport();
    toast.success(
      res.targetPreset === 'mobile'
        ? '모바일 버전(390px)을 자동으로 생성했습니다!'
        : '데스크톱 버전(1280px)을 자동으로 생성했습니다!',
    );
  };

  const handleAutoWire = () => {
    const added = useStudioStore.getState().autoWireFlows();
    if (added > 0) {
      toast.success(`버튼 의미를 인식해 ${added}개 화면 이동 경로를 자동 연결했습니다!`);
    } else {
      toast.info('이미 모든 화면 이동 경로가 연결되어 있습니다.');
    }
  };

  const handleQuickShuffle = () => {
    const next = shuffleStep + 1;
    setShuffleStep(next);
    const { designSystem, label } = buildShuffledDesignSystem(project.designSystem, next);
    useStudioStore.getState().applyDesignSystemFull(`분위기 셔플 (${label})`, designSystem);
    toast.success(`분위기 전환: ${label}`);
  };

  return (
    <div
      ref={barRef}
      data-top-context-bar="true"
      className="relative z-30 flex h-10 shrink-0 items-center justify-between gap-2 border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-3 text-[11.5px] select-none"
    >
      {/* CASE 1: NO NODE SELECTED -> PAGE-LEVEL ONE-CLICK AUTO-APPLY ACTIONS */}
      {!node && (
        <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto">
          <button
            type="button"
            onClick={() => setInstantDesignModalOpen(true)}
            className="flex h-7 shrink-0 items-center gap-1.5 rounded-[6px] bg-[var(--studio-accent-soft)] px-2.5 text-[11px] font-bold text-[var(--studio-accent)] transition hover:bg-[var(--studio-accent)] hover:text-white"
          >
            <Wand2 className="h-3.5 w-3.5" />
            <span>한 줄 4안 자동조합</span>
          </button>

          <button
            type="button"
            onClick={handleQuickShuffle}
            className="flex h-7 shrink-0 items-center gap-1.5 rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-2.5 text-[11px] font-semibold text-[var(--studio-text)] transition hover:border-[var(--studio-accent)]"
          >
            <Dices className="h-3.5 w-3.5 text-[var(--studio-accent)]" />
            <span>분위기 셔플</span>
          </button>

          <button
            type="button"
            onClick={handleResponsiveConvert}
            className="flex h-7 shrink-0 items-center gap-1.5 rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-2.5 text-[11px] font-semibold text-[var(--studio-text)] transition hover:border-[var(--studio-accent)]"
          >
            {artboard.preset === 'mobile' ? (
              <>
                <Monitor className="h-3.5 w-3.5 text-[var(--studio-socket)]" />
                <span>웹 버전 자동 변환</span>
              </>
            ) : (
              <>
                <Smartphone className="h-3.5 w-3.5 text-[var(--studio-socket)]" />
                <span>모바일 자동 변환</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleMagicTidy}
            className="flex h-7 shrink-0 items-center gap-1.5 rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-2.5 text-[11px] font-semibold text-[var(--studio-text)] transition hover:border-[var(--studio-socket)]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--studio-warn)]" />
            <span>자동 정돈</span>
          </button>

          {screenCount >= 2 && (
            <button
              type="button"
              onClick={handleAutoWire}
              className="flex h-7 shrink-0 items-center gap-1.5 rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-2.5 text-[11px] font-semibold text-[var(--studio-text)] transition hover:border-[var(--studio-component)]"
            >
              <GitBranch className="h-3.5 w-3.5 text-[var(--studio-component)]" />
              <span>화면 자동 연결</span>
            </button>
          )}
        </div>
      )}

      {/* CASE 2: SINGLE NODE SELECTED -> CANVA CONTEXTUAL CONTROLS */}
      {node && (
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="max-w-[130px] truncate rounded-[5px] bg-[var(--studio-elevated)] px-2 py-1 text-[11px] font-bold text-[var(--studio-text)]">
            {node.name}
          </span>

          {/* Live 6-Variant Design Swapper */}
          {variations.length > 0 && (
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu((m) => (m === 'variations' ? null : 'variations'))}
                className={`flex h-7 items-center gap-1 rounded-[6px] px-2.5 text-[11px] font-bold transition ${
                  openMenu === 'variations'
                    ? 'bg-[var(--studio-accent)] text-white'
                    : 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent)] hover:bg-[var(--studio-accent)] hover:text-white'
                }`}
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                <span>다른 디자인 ({variations.length})</span>
              </button>

              {openMenu === 'variations' && (
                <div
                  style={{ boxShadow: 'var(--studio-shadow-popover)' }}
                  className="absolute top-9 left-0 z-50 w-[440px] max-w-[90vw] rounded-[12px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-3"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <div>
                      <div className="text-[12px] font-bold">이 내용으로 다른 디자인 변주</div>
                      <div className="text-[10px] text-[var(--studio-text-muted)]">
                        클릭하면 수정한 글자는 유지한 채 레이아웃만 즉시 바뀝니다.
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {variations.map((v) => {
                      const applySwap = () => {
                        useStudioStore.getState().swapNodeComponent(node.id, v.componentType, {
                          keepSize: true,
                        });
                        setOpenMenu(null);
                        toast.success(`"${v.koName}" 디자인으로 교체했습니다.`);
                      };
                      return (
                        <div
                          key={v.componentType}
                          role="button"
                          tabIndex={0}
                          onClick={applySwap}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              applySwap();
                            }
                          }}
                          className="group cursor-pointer overflow-hidden rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] text-left transition hover:border-[var(--studio-accent)] focus-visible:outline-2 focus-visible:outline-[var(--studio-accent)]"
                        >
                          <div
                            aria-hidden="true"
                            className="relative h-24 w-full overflow-hidden border-b border-[var(--studio-border)] bg-[var(--studio-canvas)]"
                          >
                            <div
                              className="bs-artboard-scope pointer-events-none origin-top-left"
                              style={{
                                ...tokenStyle,
                                width: Math.max(320, v.previewNode.bounds.width),
                                height: Math.max(140, v.previewNode.bounds.height),
                                transform: `scale(${Math.min(0.45, 196 / Math.max(320, v.previewNode.bounds.width))})`,
                              }}
                            >
                              <BlockRenderer
                                node={v.previewNode}
                                isPlayMode={false}
                                renderSlot={() => null}
                                renderChildren={() => null}
                                onPropEdit={NOOP}
                              />
                            </div>
                          </div>
                          <div className="px-2 py-1.5">
                            <div className="truncate text-[10.5px] font-bold">{v.koName}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Direct Text Edit */}
          <button
            type="button"
            onClick={() => setEditingTextNodeId(node.id)}
            className="flex h-7 items-center gap-1 rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-2 text-[11px] font-semibold hover:border-[var(--studio-accent)]"
          >
            <Pencil className="h-3 w-3" />
            <span>글자 수정</span>
          </button>

          {/* Dynamic Item Count -/+ */}
          {primaryCount && (
            <div className="flex h-7 items-center rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)]">
              <span className="px-1.5 text-[10px] text-[var(--studio-text-muted)]">
                {primaryCount.spec.label}
              </span>
              <button
                type="button"
                disabled={primaryCount.count <= primaryCount.spec.min}
                onClick={() => {
                  const patch = buildItemCountPropPatch(
                    node,
                    primaryCount.spec.id,
                    primaryCount.count - 1,
                  );
                  if (patch) useStudioStore.getState().updateNodeProps(node.id, patch);
                }}
                className="px-1.5 py-1 hover:bg-[var(--studio-hover)] disabled:opacity-30"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="min-w-[18px] text-center font-mono text-[10.5px] font-bold text-[var(--studio-accent)]">
                {primaryCount.count}
              </span>
              <button
                type="button"
                disabled={primaryCount.count >= primaryCount.spec.max}
                onClick={() => {
                  const patch = buildItemCountPropPatch(
                    node,
                    primaryCount.spec.id,
                    primaryCount.count + 1,
                  );
                  if (patch) useStudioStore.getState().updateNodeProps(node.id, patch);
                }}
                className="px-1.5 py-1 hover:bg-[var(--studio-hover)] disabled:opacity-30"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          )}

          {/* Quick Accent / Background Color Popover */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'color' ? null : 'color'))}
              className="flex h-7 items-center gap-1 rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-2 text-[11px] font-semibold hover:border-[var(--studio-accent)]"
            >
              <PaintBucket className="h-3 w-3" />
              <span>색상</span>
            </button>

            {openMenu === 'color' && (
              <div
                style={{ boxShadow: 'var(--studio-shadow-popover)' }}
                className="absolute top-9 left-0 z-50 w-56 space-y-2 rounded-[10px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-2.5"
              >
                <div className="text-[10.5px] font-bold">강조 · 배경 색상 선택</div>
                <div className="grid grid-cols-8 gap-1">
                  {QUICK_COLOR_SWATCHES.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      title={hex}
                      onClick={() => {
                        useStudioStore.getState().updateNodeStyle([node.id], { accentColor: hex });
                      }}
                      className="h-5 w-5 rounded-full border border-black/20 transition hover:scale-110"
                      style={{ background: hex }}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    useStudioStore.getState().resetNodeStyle([node.id]);
                    setOpenMenu(null);
                  }}
                  className="w-full rounded-[6px] bg-[var(--studio-elevated)] py-1 text-[10.5px] font-medium hover:bg-[var(--studio-hover)]"
                >
                  테마 기본 색으로 되돌리기
                </button>
              </div>
            )}
          </div>

          {/* Section Up / Down */}
          {currentSectionIdx >= 0 && (
            <div className="flex items-center gap-0.5 border-l border-[var(--studio-border)] pl-1.5">
              <button
                type="button"
                disabled={currentSectionIdx <= 0}
                title="섹션 위로 이동"
                onClick={() => {
                  useStudioStore.getState().moveSection(currentSectionIdx, 'up');
                }}
                className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)] hover:border-[var(--studio-accent)] disabled:opacity-30"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={currentSectionIdx >= sections.length - 1}
                title="섹션 아래로 이동"
                onClick={() => {
                  useStudioStore.getState().moveSection(currentSectionIdx, 'down');
                }}
                className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)] hover:border-[var(--studio-accent)] disabled:opacity-30"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Duplicate & Delete */}
          <button
            type="button"
            title="복제 (Ctrl+D)"
            onClick={() => {
              const dupes = useStudioStore.getState().duplicateNodes([node.id]);
              if (dupes[0]) selectOnly(dupes[0]);
            }}
            className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)] hover:border-[var(--studio-accent)]"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            title="삭제 및 자동 정돈"
            onClick={() => {
              useStudioStore.getState().deleteSectionWithReflow([node.id]);
              selectOnly(null);
            }}
            className="flex h-7 w-7 items-center justify-center rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-danger)] hover:bg-[var(--studio-danger-soft)]"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Right side: Optional Pro Inspector Peek */}
      <button
        type="button"
        onClick={toggleRightPanel}
        className={`flex h-7 shrink-0 items-center gap-1 rounded-[6px] border px-2 text-[10.5px] font-semibold transition ${
          rightPanelOpen
            ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]'
            : 'border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
        }`}
      >
        <SlidersHorizontal className="h-3 w-3" />
        <span className="hidden sm:inline">세부 속성</span>
      </button>
    </div>
  );
}
