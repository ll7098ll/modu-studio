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
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { Button, IconButton, Popover } from '@/components/ui';
import { buildLiveLayoutVariations, detectVisualSections } from '@/engines/auto-apply/sectionStack';
import { buildShuffledDesignSystem } from '@/engines/auto-apply/styleRemix';
import { buildItemCountPropPatch, getItemCountControls } from '@/engines/sandbox/itemCount';
import { QUICK_COLOR_SWATCHES } from '@/engines/sandbox/styleOverride';
import { easyText } from '@/registry/easyLanguage';
import { applyAllAutoFixes } from '@/engines/ux-lint/autoFixer';
import { BlockRenderer } from '@/registry/renderers/BlockRenderer';
import { buildDesignTokenCssVars } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

const NOOP = () => {};

/**
 * Easy-mode contextual bar (one row under the top bar).
 * Nothing selected → whole-page one-click helpers.
 * One block selected → the handful of edits a beginner needs, with "세부 조정" as the way deeper.
 */
export function TopContextActionBar() {
  const [shuffleStep, setShuffleStep] = useState(1);

  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];
  const selectedIds = useCanvasSessionStore((s) => s.selectedIds);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setEditingTextNodeId = useCanvasSessionStore((s) => s.setEditingTextNodeId);
  const rightPanelOpen = useCanvasSessionStore((s) => s.rightPanelOpen);
  const toggleRightPanel = useCanvasSessionStore((s) => s.toggleRightPanel);
  const triggerFitViewport = useCanvasSessionStore((s) => s.triggerFitViewport);

  const selectedId = selectedIds.length === 1 ? selectedIds[0] : null;
  const node = selectedId && artboard ? artboard.nodes[selectedId] : null;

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
      toast.success(`깔끔하게 정돈했어요. (정렬·대비 ${fixed}건, 간격 ${moved}건)`);
    } else {
      toast.success('이미 깔끔하게 정돈되어 있어요.');
    }
  };

  const handleResponsiveConvert = () => {
    const res = useStudioStore.getState().convertActiveArtboardResponsive();
    if (!res) return;
    selectOnly(null);
    triggerFitViewport();
    toast.success(
      res.targetPreset === 'mobile'
        ? '휴대폰용 화면을 새 페이지로 만들었어요.'
        : '컴퓨터용 화면을 새 페이지로 만들었어요.',
    );
  };

  const handleAutoWire = () => {
    const added = useStudioStore.getState().autoWireFlows();
    if (added > 0) {
      toast.success(`버튼을 읽어서 화면 ${added}곳을 서로 이어 놓았어요.`);
    } else {
      toast.info('화면들이 이미 모두 이어져 있어요.');
    }
  };

  const handleQuickShuffle = () => {
    const next = shuffleStep + 1;
    setShuffleStep(next);
    const { designSystem, label } = buildShuffledDesignSystem(project.designSystem, next);
    useStudioStore.getState().applyDesignSystemFull(`분위기 바꾸기 (${label})`, designSystem);
    toast.success(`분위기를 바꿨어요: ${label}`);
  };

  const stepCount = (delta: number) => {
    if (!node || !primaryCount) return;
    const patch = buildItemCountPropPatch(node, primaryCount.spec.id, primaryCount.count + delta);
    if (patch) useStudioStore.getState().updateNodeProps(node.id, patch);
  };

  return (
    <div
      data-top-context-bar="true"
      className="relative z-30 flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 select-none"
    >
      {/* CASE 1: nothing selected → whole-page helpers */}
      {!node && (
        <div className="flex min-w-0 items-center gap-2 overflow-x-auto">
          <span className="hidden shrink-0 pr-1 text-ui-sm text-[var(--studio-text-muted)] xl:inline">
            페이지 전체
          </span>
          <Button size="sm" onClick={handleQuickShuffle} title="색과 글꼴 조합을 한 번에 바꿔요">
            <Dices className="h-4 w-4 text-[var(--studio-accent)]" />
            분위기 바꾸기
          </Button>
          <Button
            size="sm"
            onClick={handleResponsiveConvert}
            title="지금 화면을 다른 기기 크기로 만들어요"
          >
            {artboard.preset === 'mobile' ? (
              <Monitor className="h-4 w-4 text-[var(--studio-socket)]" />
            ) : (
              <Smartphone className="h-4 w-4 text-[var(--studio-socket)]" />
            )}
            {artboard.preset === 'mobile' ? '컴퓨터용도 만들기' : '휴대폰용도 만들기'}
          </Button>
          <Button
            size="sm"
            onClick={handleMagicTidy}
            title="줄과 간격, 글자 대비를 자동으로 맞춰요"
          >
            <Sparkles className="h-4 w-4 text-[var(--studio-warn)]" />
            깔끔하게 정돈
          </Button>
          {screenCount >= 2 && (
            <Button
              size="sm"
              onClick={handleAutoWire}
              title="버튼을 누르면 맞는 화면으로 넘어가게 이어요"
            >
              <GitBranch className="h-4 w-4 text-[var(--studio-component)]" />
              화면끼리 잇기
            </Button>
          )}
        </div>
      )}

      {/* CASE 2: one block selected → contextual edits */}
      {node && (
        <div className="flex min-w-0 items-center gap-2">
          <span className="max-w-[180px] shrink-0 truncate rounded-[8px] bg-[var(--studio-elevated)] px-2.5 py-1.5 text-ui-sm font-bold text-[var(--studio-text)]">
            {easyText(node.name)}
          </span>

          {variations.length > 0 && (
            <Popover
              width={460}
              resetKey={selectedId}
              trigger={({ active, ...triggerProps }) => (
                <Button size="sm" variant="soft" active={active} {...triggerProps}>
                  <ArrowLeftRight className="h-4 w-4" />
                  다른 모양
                </Button>
              )}
            >
              {(close) => (
                <div className="p-3.5">
                  <div className="text-ui-md font-bold">다른 모양으로 바꾸기</div>
                  <div className="mt-0.5 text-ui-sm text-[var(--studio-text-secondary)]">
                    고쳐 쓴 글자는 그대로 두고 모양만 바뀌어요.
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {variations.map((v) => {
                      const applySwap = () => {
                        useStudioStore.getState().swapNodeComponent(node.id, v.componentType, {
                          keepSize: true,
                        });
                        close();
                        toast.success(`"${easyText(v.koName)}" 모양으로 바꿨어요.`);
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
                          className="cursor-pointer overflow-hidden rounded-ui border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] text-left transition-colors hover:border-[var(--studio-accent)]"
                        >
                          <div
                            aria-hidden="true"
                            className="relative h-[104px] w-full overflow-hidden border-b border-[var(--studio-border)] bg-[var(--studio-canvas)]"
                          >
                            <div
                              className="bs-artboard-scope pointer-events-none origin-top-left"
                              style={{
                                ...tokenStyle,
                                width: Math.max(320, v.previewNode.bounds.width),
                                height: Math.max(140, v.previewNode.bounds.height),
                                transform: `scale(${Math.min(0.46, 206 / Math.max(320, v.previewNode.bounds.width))})`,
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
                          <div className="truncate px-2.5 py-2 text-ui-sm font-semibold">
                            {v.koName}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </Popover>
          )}

          <Button size="sm" onClick={() => setEditingTextNodeId(node.id)}>
            <Pencil className="h-4 w-4" />
            글자 고치기
          </Button>

          {primaryCount && (
            <div className="flex h-8 shrink-0 items-center rounded-ui border border-[var(--studio-border-strong)] bg-[var(--studio-surface)]">
              <span className="pr-1 pl-2.5 text-ui-sm text-[var(--studio-text-secondary)]">
                {primaryCount.spec.label}
              </span>
              <IconButton
                size="sm"
                label="하나 줄이기"
                disabled={primaryCount.count <= primaryCount.spec.min}
                onClick={() => stepCount(-1)}
              >
                <Minus className="h-4 w-4" />
              </IconButton>
              <span className="min-w-[20px] text-center text-ui-sm font-bold text-[var(--studio-accent-text)] tabular-nums">
                {primaryCount.count}
              </span>
              <IconButton
                size="sm"
                label="하나 늘리기"
                disabled={primaryCount.count >= primaryCount.spec.max}
                onClick={() => stepCount(1)}
              >
                <Plus className="h-4 w-4" />
              </IconButton>
            </div>
          )}

          <Popover
            width={264}
            resetKey={selectedId}
            trigger={({ active, ...triggerProps }) => (
              <Button size="sm" active={active} {...triggerProps}>
                <PaintBucket className="h-4 w-4" />색
              </Button>
            )}
          >
            {(close) => (
              <div className="space-y-3 p-3.5">
                <div className="text-ui-md font-bold">이 블록의 포인트 색</div>
                <div className="grid grid-cols-8 gap-1.5">
                  {QUICK_COLOR_SWATCHES.map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      title={hex}
                      aria-label={`색 ${hex}`}
                      onClick={() => {
                        useStudioStore.getState().updateNodeStyle([node.id], { accentColor: hex });
                      }}
                      className="h-6 w-6 rounded-full border border-black/15 transition-transform hover:scale-110"
                      style={{ background: hex }}
                    />
                  ))}
                </div>
                <Button
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    useStudioStore.getState().resetNodeStyle([node.id]);
                    close();
                  }}
                >
                  원래 색으로 되돌리기
                </Button>
              </div>
            )}
          </Popover>

          <span className="mx-0.5 h-6 w-px shrink-0 bg-[var(--studio-border)]" />

          {currentSectionIdx >= 0 && (
            <>
              <IconButton
                size="sm"
                variant="outline"
                label="위로 올리기"
                disabled={currentSectionIdx <= 0}
                onClick={() => useStudioStore.getState().moveSection(currentSectionIdx, 'up')}
              >
                <ArrowUp className="h-4 w-4" />
              </IconButton>
              <IconButton
                size="sm"
                variant="outline"
                label="아래로 내리기"
                disabled={currentSectionIdx >= sections.length - 1}
                onClick={() => useStudioStore.getState().moveSection(currentSectionIdx, 'down')}
              >
                <ArrowDown className="h-4 w-4" />
              </IconButton>
            </>
          )}
          <IconButton
            size="sm"
            variant="outline"
            label="하나 더 만들기 (Ctrl+D)"
            onClick={() => {
              const dupes = useStudioStore.getState().duplicateNodes([node.id]);
              if (dupes[0]) selectOnly(dupes[0]);
            }}
          >
            <Copy className="h-4 w-4" />
          </IconButton>
          <IconButton
            size="sm"
            variant="danger"
            label="빼기"
            onClick={() => {
              useStudioStore.getState().deleteSectionWithReflow([node.id]);
              selectOnly(null);
            }}
          >
            <Trash2 className="h-4 w-4" />
          </IconButton>
        </div>
      )}

      <Button
        size="sm"
        active={rightPanelOpen}
        onClick={toggleRightPanel}
        title="크기, 위치, 글꼴까지 숫자로 정밀하게 조정해요"
        className="ml-auto"
      >
        <SlidersHorizontal className="h-4 w-4" />
        <span className="hidden sm:inline">세부 조정</span>
      </Button>
    </div>
  );
}
