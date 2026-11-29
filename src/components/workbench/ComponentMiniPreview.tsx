import { type CSSProperties, memo, type ReactNode } from 'react';
import {
  CATALOG_CATEGORIES,
  getCanonicalShortName,
  getCatalogItem,
  SHADCN_SPEC_BY_TYPE,
} from '@/registry/catalog';
import { BlockRenderer } from '@/registry/renderers/BlockRenderer';
import { createNodeFromCatalog } from '@/registry/templates/starterTemplates';
import type { CatalogItem, FidelityLevel, SandboxNode } from '@/types/studio';

const noopRenderSlot = (_slotKey: string, fallback?: ReactNode) => fallback ?? null;
const noopRenderChildren = () => null;
const noopPropEdit = () => {};

// Cache ephemeral preview nodes once per catalog type so previews stay instant
const previewNodeCache = new Map<string, SandboxNode>();

function getPreviewNode(componentType: string): SandboxNode {
  const cached = previewNodeCache.get(componentType);
  if (cached) return cached;
  const created = createNodeFromCatalog(componentType, {
    id: `preview-${componentType}`,
    markId: 'B-00',
  });
  previewNodeCache.set(componentType, created);
  return created;
}

interface ComponentMiniPreviewProps {
  item: CatalogItem;
  tokenStyle: CSSProperties;
  fidelity: FidelityLevel;
  boxWidth: number;
  boxHeight: number;
}

/**
 * Renders an authentic, theme-aware live miniature of any component
 * at clean readable scale for Hover Preview Popover & Full-Screen Visual Gallery.
 */
export const ComponentMiniPreview = memo(function ComponentMiniPreview({
  item,
  tokenStyle,
  fidelity,
  boxWidth,
  boxHeight,
}: ComponentMiniPreviewProps) {
  const node = getPreviewNode(item.type);

  const rawW = item.defaultSize.width;
  const rawH = item.defaultSize.height;
  // Keep small atoms (icons, buttons, badges, checkboxes) at crisp 1:1 native proportions
  const virtualW = rawW <= 340 ? rawW : Math.min(rawW, 480);
  const virtualH = rawH <= 220 ? rawH : Math.min(rawH, 260);

  const scale = Math.min((boxWidth - 16) / virtualW, (boxHeight - 16) / virtualH, 1);
  const scaledW = virtualW * scale;
  const scaledH = virtualH * scale;

  return (
    <div
      data-fidelity={fidelity}
      style={{
        ...tokenStyle,
        width: boxWidth,
        height: boxHeight,
        contain: 'strict',
      }}
      className="bs-artboard-scope relative flex shrink-0 items-center justify-center overflow-hidden rounded-ui border border-[var(--studio-border)] pointer-events-none select-none"
    >
      <div
        style={{
          width: scaledW,
          height: scaledH,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: virtualW,
            height: virtualH,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
        >
          <BlockRenderer
            node={node}
            isPlayMode={false}
            renderSlot={noopRenderSlot}
            renderChildren={noopRenderChildren}
            onPropEdit={noopPropEdit}
          />
        </div>
      </div>
    </div>
  );
});

interface HoverPreviewPopoverProps {
  item: CatalogItem;
  anchorRect: DOMRect;
  tokenStyle: CSSProperties;
  fidelity: FidelityLevel;
}

export function HoverPreviewPopover({
  item,
  anchorRect,
  tokenStyle,
  fidelity,
}: HoverPreviewPopoverProps) {
  const catMeta = CATALOG_CATEGORIES.find((c) => c.id === item.category);
  const isShadcn = SHADCN_SPEC_BY_TYPE.has(item.type);
  const shortName = getCanonicalShortName(item);
  const popoverW = 336;
  const popoverH = 340;

  const left = Math.min(anchorRect.right + 12, window.innerWidth - popoverW - 12);
  const top = Math.max(52, Math.min(anchorRect.top - 24, window.innerHeight - popoverH - 16));

  const tags = item.composability.providesTags;
  const hints: string[] = [];
  if (item.composability.sockets && item.composability.sockets.length > 0) {
    hints.push(
      `수용 슬롯 ${item.composability.sockets.length}개 (${item.composability.sockets
        .map((s) => s.label)
        .slice(0, 2)
        .join(', ')})`,
    );
  }
  if (tags.includes('DECORATOR_BADGE') || tags.includes('UX_STICKER')) {
    hints.push('카드·버튼 표면에 부착 가능');
  }
  if (tags.includes('OVERLAY_PANEL')) {
    hints.push('클릭 트리거 오버레이 결합 가능');
  }
  if (tags.includes('STATE_LAYER')) {
    hints.push('호스트 블록에 상태(로딩/빈화면/에러) 레이어 적층 가능');
  }
  if (item.composability.recommendedAddons && item.composability.recommendedAddons.length > 0) {
    const names = item.composability.recommendedAddons
      .slice(0, 3)
      .map((t) => getCatalogItem(t)?.koName ?? t)
      .join(', ');
    hints.push(`추천 결합: ${names}`);
  }

  return (
    <div
      style={{ left, top, width: popoverW, boxShadow: 'var(--studio-shadow-popover)' }}
      className="pointer-events-none fixed z-[85] overflow-hidden rounded-card border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-3 text-[var(--studio-text)]"
    >
      {/* Header */}
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-ui-sm font-bold text-[var(--studio-text)]">
              {shortName}
            </span>
            {isShadcn && (
              <span className="shrink-0 rounded-[6px] bg-[var(--studio-accent-soft)] px-1.5 py-0.5 font-mono text-ui-xs font-semibold text-[var(--studio-accent-text)]">
                shadcn/ui
              </span>
            )}
          </div>
          <div className="truncate text-ui-xs text-[var(--studio-text-secondary)]">
            {item.koName}
          </div>
        </div>
        {catMeta && (
          <span
            className="shrink-0 rounded-full px-2 py-0.5 text-ui-xs font-semibold"
            style={{
              background: `${catMeta.accentColor}22`,
              color: catMeta.accentColor,
            }}
          >
            {catMeta.koName.split(' ')[0]}
          </span>
        )}
      </div>

      {/* Live 1:1 Scale Preview */}
      <div className="mb-2.5 flex justify-center">
        <ComponentMiniPreview
          item={item}
          tokenStyle={tokenStyle}
          fidelity={fidelity}
          boxWidth={310}
          boxHeight={156}
        />
      </div>

      {/* Plain Korean Usage Description */}
      <p className="text-ui-sm leading-relaxed text-[var(--studio-text-secondary)]">
        {item.description}
      </p>

      {/* Variants */}
      {item.variants.length > 1 && (
        <div className="mt-2 flex flex-wrap items-center gap-1">
          <span className="text-ui-xs font-semibold text-[var(--studio-text-muted)]">변형:</span>
          {item.variants.slice(0, 4).map((v) => (
            <span
              key={v.id}
              className="rounded-[6px] bg-[var(--studio-elevated)] px-1.5 py-0.5 text-ui-xs text-[var(--studio-text-secondary)]"
            >
              {v.label}
            </span>
          ))}
        </div>
      )}

      {/* Composability Hints */}
      {hints.length > 0 && (
        <div className="mt-2 space-y-0.5 rounded-[8px] border border-[var(--studio-socket)]/30 bg-[var(--studio-socket-soft)] px-2 py-1.5 text-ui-xs text-[var(--studio-socket)]">
          {hints.slice(0, 2).map((h, i) => (
            <div key={i} className="truncate">
              • {h}
            </div>
          ))}
        </div>
      )}

      <div className="mt-2 flex items-center justify-between border-t border-[var(--studio-border)] pt-1.5 font-mono text-ui-xs text-[var(--studio-text-muted)]">
        <span>
          기본 크기 {item.defaultSize.width}×{item.defaultSize.height}px
        </span>
        <span className="text-[var(--studio-accent)]">클릭 추가 · 드래그 결합</span>
      </div>
    </div>
  );
}
