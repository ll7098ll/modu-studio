import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowLeftRight,
  ArrowUpToLine,
  Bold,
  ClipboardPaste,
  Copy,
  Minus,
  PaintBucket,
  Paintbrush,
  Pencil,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Type,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { toast } from 'sonner';
import { SwapAlternativesPanel } from '@/components/workbench/inspector/SwapAlternativesSection';
import { getAbsoluteBounds } from '@/engines/composability/matrix';
import { buildItemCountPropPatch, getItemCountControls } from '@/engines/sandbox/itemCount';
import { QUICK_COLOR_SWATCHES } from '@/engines/sandbox/styleOverride';
import { getCatalogItem } from '@/registry/catalog';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { NodeStyleOverride } from '@/types/studio';

interface FloatingQuickBarProps {
  viewportRef: React.RefObject<HTMLDivElement | null>;
  artboardElRef: React.RefObject<HTMLDivElement | null>;
  captureMode: 'none' | 'som' | 'clean';
}

type ColorPickerKey = 'textColor' | 'backgroundColor' | 'accentColor';

const COLOR_LABELS: Record<ColorPickerKey, string> = {
  textColor: '글자색',
  backgroundColor: '배경색',
  accentColor: '강조색',
};

export function FloatingQuickBar({
  viewportRef,
  artboardElRef,
  captureMode,
}: FloatingQuickBarProps) {
  const [openPicker, setOpenPicker] = useState<ColorPickerKey | null>(null);
  const [swapOpen, setSwapOpen] = useState(false);
  const barRef = useRef<HTMLDivElement | null>(null);

  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];
  const selectedIds = useCanvasSessionStore((s) => s.selectedIds);
  const mode = useCanvasSessionStore((s) => s.mode);
  const camera = useCanvasSessionStore((s) => s.camera);
  const copiedStyle = useCanvasSessionStore((s) => s.copiedStyle);
  const draggingNodeId = useCanvasSessionStore((s) => s.draggingNodeId);

  const selectedId = selectedIds.length === 1 ? selectedIds[0] : null;
  const node = selectedId && artboard ? artboard.nodes[selectedId] : null;

  useEffect(() => {
    if (selectedId !== undefined) {
      setOpenPicker(null);
      setSwapOpen(false);
    }
  }, [selectedId]);

  if (captureMode !== 'none' || mode !== 'edit' || !artboard || !node || draggingNodeId) {
    return null;
  }

  const catalogItem = getCatalogItem(node.componentType);
  const abs = getAbsoluteBounds(artboard.nodes, node.id);
  const vpRect = viewportRef.current?.getBoundingClientRect();
  const abRect = artboardElRef.current?.getBoundingClientRect();
  const vpWidth = vpRect?.width ?? 900;
  const vpHeight = vpRect?.height ?? 700;

  // Exact artboard origin inside viewport (accounts for rulers, title bar, pan & zoom)
  const originX = vpRect && abRect ? abRect.left - vpRect.left : camera.x;
  const originY = vpRect && abRect ? abRect.top - vpRect.top : camera.y + 26;

  const anchorCenterX = originX + (abs.x + abs.width / 2) * camera.zoom;
  const anchorTopY = originY + abs.y * camera.zoom;
  const anchorBottomY = originY + (abs.y + abs.height) * camera.zoom;

  const maxBarWidth = Math.max(300, Math.min(620, vpWidth - 36));
  const measuredW = Math.min(maxBarWidth, barRef.current?.offsetWidth ?? maxBarWidth);
  const measuredHalfW = measuredW / 2;
  const barH = barRef.current?.offsetHeight ?? 44;
  const minLeft = measuredHalfW + 24; // clears 20px left pixel ruler + breathing room
  const maxLeft = Math.max(minLeft, vpWidth - measuredHalfW - 12);
  const left = Math.max(minLeft, Math.min(maxLeft, anchorCenterX));
  const placeBelow = anchorTopY < barH + 40;
  const top = placeBelow
    ? Math.min(vpHeight - barH - 20, anchorBottomY + 12)
    : Math.max(24, anchorTopY - barH - 10);

  const ov = node.styleOverride ?? {};
  const currentFontSize = ov.fontSize ?? 14;
  const isBold = (ov.fontWeight ?? 400) >= 700;
  const hasStyleOverride = Boolean(
    node.styleOverride && Object.keys(node.styleOverride).length > 0,
  );
  const primaryCount = getItemCountControls(node)[0] ?? null;

  const stepItemCount = (delta: number) => {
    if (!primaryCount) return;
    const patch = buildItemCountPropPatch(node, primaryCount.spec.id, primaryCount.count + delta);
    if (patch) {
      useStudioStore.getState().updateNodeProps(node.id, patch);
    }
  };

  const patchStyle = (patch: Partial<NodeStyleOverride>) => {
    useStudioStore.getState().updateNodeStyle([node.id], patch);
  };

  const stepFontSize = (delta: number) => {
    const next = Math.max(10, Math.min(64, currentFontSize + delta));
    patchStyle({ fontSize: next });
  };

  const handleCopyStyle = () => {
    if (!node.styleOverride) {
      toast.info('이 블록에 적용된 개별 스타일이 없습니다.');
      return;
    }
    useCanvasSessionStore.getState().setCopiedStyle({ ...node.styleOverride });
    toast.success('스타일을 복사했습니다 (Ctrl+Alt+V로 붙여넣기).');
  };

  const handlePasteStyle = () => {
    if (!copiedStyle) return;
    useStudioStore.getState().updateNodeStyle([node.id], copiedStyle);
    toast.success(`[${node.markId}]에 스타일을 붙여넣었습니다.`);
  };

  return (
    <div
      ref={barRef}
      data-export-exclude="true"
      data-floating-quickbar="true"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      style={{
        left: `${Math.round(left)}px`,
        top: `${Math.round(top)}px`,
      }}
      className="absolute z-40 w-max -translate-x-1/2 select-none"
    >
      <div
        style={{
          boxShadow: 'var(--studio-shadow-dock)',
          maxWidth: `${Math.round(maxBarWidth)}px`,
        }}
        className="flex flex-wrap items-center justify-center gap-1 rounded-ui border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] px-1.5 py-1 text-ui-sm text-[var(--studio-text)]"
      >
        {/* Mark ID pill */}
        <span className="shrink-0 rounded-[6px] bg-[var(--studio-accent)] px-1.5 py-0.5 font-mono text-ui-xs font-bold text-white">
          {node.markId}
        </span>

        {/* 1-Click Alternative UI/UX Swapper Trigger */}
        <button
          type="button"
          title="이 블록을 대체할 수 있는 다른 UI/UX 패턴으로 즉시 교체"
          onClick={() => {
            setOpenPicker(null);
            setSwapOpen((v) => !v);
          }}
          className={`flex shrink-0 items-center gap-1 rounded-[8px] px-1.5 py-1 text-ui-xs font-semibold transition ${
            swapOpen
              ? 'bg-[var(--studio-accent)] text-white'
              : 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)] hover:bg-[var(--studio-accent)] hover:text-white'
          }`}
        >
          <ArrowLeftRight className="h-3.5 w-3.5" />
          <span>교체</span>
        </button>

        {/* 1-Click Direct Text Editing Trigger */}
        <button
          type="button"
          title="이 블록의 글자를 화면에서 바로 편집 (Enter / 더블클릭)"
          onClick={() => {
            setSwapOpen(false);
            setOpenPicker(null);
            useCanvasSessionStore.getState().setEditingTextNodeId(node.id);
          }}
          className="flex shrink-0 items-center gap-1 rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-1.5 py-1 text-ui-xs font-semibold text-[var(--studio-text)] transition hover:border-[var(--studio-accent)] hover:text-[var(--studio-accent)]"
        >
          <Pencil className="h-3.5 w-3.5" />
          <span>글자</span>
        </button>

        {/* Dynamic Component Item Count Stepper (- / N / +) */}
        {primaryCount && (
          <div
            data-quickbar-count-stepper="true"
            title={`${primaryCount.spec.label} 개수 증감 (${primaryCount.spec.min}~${primaryCount.spec.max})`}
            className="flex shrink-0 items-center rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-elevated)]"
          >
            <span className="pl-1.5 pr-0.5 text-ui-xs font-medium text-[var(--studio-text-muted)]">
              {primaryCount.spec.label}
            </span>
            <button
              type="button"
              aria-label={`${primaryCount.spec.label} 줄이기`}
              disabled={primaryCount.count <= primaryCount.spec.min}
              onClick={() => stepItemCount(-1)}
              className="px-1 py-1 text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)] disabled:opacity-30"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[18px] text-center font-mono text-ui-xs font-bold text-[var(--studio-accent)]">
              {primaryCount.count}
            </span>
            <button
              type="button"
              aria-label={`${primaryCount.spec.label} 늘리기`}
              disabled={primaryCount.count >= primaryCount.spec.max}
              onClick={() => stepItemCount(1)}
              className="px-1 py-1 text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)] disabled:opacity-30"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Font Size - / value / + */}
        <div className="flex items-center rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-elevated)]">
          <button
            type="button"
            title="글자 작게 (-2px)"
            onClick={() => stepFontSize(-2)}
            className="px-1.5 py-1 text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span
            title="현재 글자 크기"
            className="min-w-[34px] text-center font-mono text-ui-xs font-semibold"
          >
            {ov.fontSize ? `${ov.fontSize}px` : '기본'}
          </span>
          <button
            type="button"
            title="글자 크게 (+2px)"
            onClick={() => stepFontSize(2)}
            className="px-1.5 py-1 text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bold toggle */}
        <button
          type="button"
          title="굵게 (Bold)"
          onClick={() => patchStyle({ fontWeight: isBold ? 400 : 700 })}
          className={`rounded-[8px] p-1.5 transition ${
            isBold
              ? 'bg-[var(--studio-accent)] text-white'
              : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
          }`}
        >
          <Bold className="h-4 w-4" />
        </button>

        {/* Text Alignment */}
        <div className="flex items-center rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] p-0.5">
          {(
            [
              ['left', AlignLeft, '왼쪽 정렬'],
              ['center', AlignCenter, '가운데 정렬'],
              ['right', AlignRight, '오른쪽 정렬'],
            ] as const
          ).map(([align, Icon, label]) => (
            <button
              key={align}
              type="button"
              title={label}
              onClick={() => patchStyle({ textAlign: ov.textAlign === align ? undefined : align })}
              className={`rounded-[6px] p-1 transition ${
                ov.textAlign === align
                  ? 'bg-[var(--studio-accent)] text-white'
                  : 'text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>

        <div className="mx-0.5 h-4 w-px bg-[var(--studio-border)]" />

        {/* 3 Color Swatch Triggers (Text / Background / Accent) */}
        {(
          [
            ['textColor', Type, '글자색'],
            ['backgroundColor', PaintBucket, '배경색'],
            ['accentColor', Sparkles, '강조색'],
          ] as const
        ).map(([key, Icon, label]) => {
          const activeColor = ov[key];
          const isOpen = openPicker === key;
          return (
            <button
              key={key}
              type="button"
              title={`${label} 변경`}
              onClick={() => {
                setSwapOpen(false);
                setOpenPicker(isOpen ? null : key);
              }}
              className={`relative flex flex-col items-center justify-center rounded-[8px] px-1.5 py-1 transition ${
                isOpen
                  ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)] ring-1 ring-[var(--studio-accent)]'
                  : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span
                className="mt-0.5 h-1 w-3.5 rounded-full border border-black/25"
                style={{
                  background:
                    activeColor ??
                    (key === 'textColor'
                      ? '#e2e8f0'
                      : key === 'backgroundColor'
                        ? '#f8fafc'
                        : '#ff5436'),
                }}
              />
            </button>
          );
        })}

        {/* Variant Switcher */}
        {catalogItem && catalogItem.variants.length > 1 && (
          <>
            <div className="mx-0.5 h-4 w-px bg-[var(--studio-border)]" />
            <select
              aria-label="변형 스타일"
              value={node.variant}
              onChange={(e) =>
                useStudioStore.getState().updateNode(node.id, (n) => {
                  n.variant = e.target.value;
                })
              }
              className="max-w-[82px] rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-1.5 py-1 text-ui-xs font-semibold text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:outline-none"
            >
              {catalogItem.variants.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.label}
                </option>
              ))}
            </select>
          </>
        )}

        <div className="mx-0.5 h-4 w-px bg-[var(--studio-border)]" />

        {/* Copy / Paste Style / Reset */}
        <button
          type="button"
          title="스타일 복사 (Ctrl+Alt+C)"
          onClick={handleCopyStyle}
          className="rounded-[8px] p-1.5 text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
        >
          <Paintbrush className="h-4 w-4" />
        </button>

        {copiedStyle && (
          <button
            type="button"
            title="복사한 스타일 붙여넣기 (Ctrl+Alt+V)"
            onClick={handlePasteStyle}
            className="rounded-[8px] bg-[var(--studio-socket-soft)] p-1.5 text-[var(--studio-socket)] hover:bg-[var(--studio-socket)] hover:text-white"
          >
            <ClipboardPaste className="h-4 w-4" />
          </button>
        )}

        {hasStyleOverride && (
          <button
            type="button"
            title="테마 기본 스타일로 복원"
            onClick={() => {
              useStudioStore.getState().resetNodeStyle([node.id]);
              toast.success('블록 스타일을 테마 기본값으로 복원했습니다.');
            }}
            className="rounded-[8px] p-1.5 text-[var(--studio-warn)] hover:bg-[var(--studio-warn-soft)]"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        )}

        <div className="mx-0.5 h-4 w-px bg-[var(--studio-border)]" />

        {/* Duplicate / Bring Front / Delete */}
        <button
          type="button"
          title="복제 (Ctrl+D)"
          onClick={() => {
            const dupes = useStudioStore.getState().duplicateNodes([node.id]);
            if (dupes[0]) useCanvasSessionStore.getState().selectOnly(dupes[0]);
          }}
          className="rounded-[8px] p-1.5 text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
        >
          <Copy className="h-4 w-4" />
        </button>

        <button
          type="button"
          title="맨 앞으로 가져오기"
          onClick={() => useStudioStore.getState().reorderZIndex(node.id, 'front')}
          className="rounded-[8px] p-1.5 text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
        >
          <ArrowUpToLine className="h-4 w-4" />
        </button>

        <button
          type="button"
          title="삭제 (Delete)"
          onClick={() => {
            useStudioStore.getState().deleteNodes([node.id]);
            useCanvasSessionStore.getState().selectOnly(null);
          }}
          className="rounded-[8px] p-1.5 text-[var(--studio-danger)] hover:bg-[var(--studio-danger-soft)]"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Live Visual UI/UX Swap Alternatives Popover */}
      {swapOpen && (
        <div
          style={{ boxShadow: 'var(--studio-shadow-popover)' }}
          className={`absolute left-1/2 w-[356px] -translate-x-1/2 rounded-card border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-3 ${
            top > vpHeight - 360 ? 'bottom-full mb-1.5' : 'top-full mt-1.5'
          }`}
        >
          <SwapAlternativesPanel node={node} compact onSwapped={() => setSwapOpen(false)} />
        </div>
      )}

      {/* Color Swatch Popover */}
      {openPicker && (
        <div
          style={{ boxShadow: 'var(--studio-shadow-popover)' }}
          className="absolute top-full left-1/2 mt-1.5 w-60 -translate-x-1/2 rounded-card border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-2.5"
        >
          <div className="mb-2 flex items-center justify-between text-ui-sm">
            <span className="font-bold text-[var(--studio-text)]">
              {COLOR_LABELS[openPicker]} 선택
            </span>
            <button
              type="button"
              onClick={() => {
                patchStyle({ [openPicker]: undefined });
                setOpenPicker(null);
              }}
              className="rounded-[6px] px-1.5 py-0.5 text-ui-xs text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
            >
              기본값 복원
            </button>
          </div>
          <div className="grid grid-cols-8 gap-1.5">
            {QUICK_COLOR_SWATCHES.map((hex) => {
              const isSelected = ov[openPicker]?.toLowerCase() === hex.toLowerCase();
              return (
                <button
                  key={hex}
                  type="button"
                  title={hex}
                  onClick={() => {
                    patchStyle({ [openPicker]: hex });
                    setOpenPicker(null);
                  }}
                  style={{ background: hex }}
                  className={`h-7 w-7 rounded-[6px] border transition hover:scale-110 ${
                    isSelected
                      ? 'border-[var(--studio-accent)] ring-2 ring-[var(--studio-accent)]/60'
                      : 'border-black/25'
                  }`}
                />
              );
            })}
          </div>
          <div className="mt-2.5 flex items-center gap-2 border-t border-[var(--studio-border)] pt-2">
            <input
              type="color"
              value={ov[openPicker] ?? '#ff5436'}
              onChange={(e) => patchStyle({ [openPicker]: e.target.value })}
              className="h-7 w-8 cursor-pointer rounded-[6px] border border-[var(--studio-border)] bg-transparent"
            />
            <span className="flex-1 font-mono text-ui-xs text-[var(--studio-text-muted)]">
              {ov[openPicker] ?? '직접 색상 선택'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
