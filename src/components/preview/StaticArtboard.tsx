import {
  type CSSProperties,
  memo,
  type ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { buildNodeOverrideStyle } from '@/engines/sandbox/styleOverride';
import { BlockRenderer } from '@/registry/renderers/BlockRenderer';
import { buildDesignTokenCssVars } from '@/registry/themes/presets';
import type { ArtboardDocument, DesignSystemConfig } from '@/types/studio';

const NOOP_EDIT = () => {};

/** Recursively renders a node subtree as a static, non-interactive preview. */
export function renderStaticNode(ab: ArtboardDocument, nodeId: string): ReactNode {
  const node = ab.nodes[nodeId];
  if (!node?.visible) return null;
  const ovStyle = buildNodeOverrideStyle(node.styleOverride);

  const renderSlot = (slotKey: string, fallback?: ReactNode) => {
    const ids = node.slots[slotKey] ?? [];
    if (ids.length === 0) return fallback ?? null;
    return ids.map((cid) => (
      <div key={cid} className="min-w-0">
        {renderStaticNode(ab, cid)}
      </div>
    ));
  };

  const renderChildren = () =>
    node.childIds.map((cid) => (
      <div key={cid} className="min-w-0">
        {renderStaticNode(ab, cid)}
      </div>
    ));

  return (
    <div style={ovStyle} className="h-full w-full">
      <BlockRenderer
        node={node}
        isPlayMode={false}
        renderSlot={renderSlot}
        renderChildren={renderChildren}
        onPropEdit={NOOP_EDIT}
      />
    </div>
  );
}

export function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ width: el.clientWidth, height: el.clientHeight });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return [ref, size] as const;
}

interface ArtboardThumbnailProps {
  artboard: ArtboardDocument;
  designSystem: DesignSystemConfig;
  /** Visible height ÷ width. Defaults to the artboard's own proportions. */
  aspect?: number;
  /** `width` crops from the top at full width; `contain` shows the whole screen centred. */
  fit?: 'width' | 'contain' | 'auto';
  /** Draws Set-of-Mark outlines + [B-xx] labels over root blocks. */
  showMarks?: boolean;
  className?: string;
}

/**
 * Responsive, scaled, non-interactive render of a real Modu artboard.
 * Uses the same BlockRenderer + design tokens as the studio canvas.
 */
export const ArtboardThumbnail = memo(function ArtboardThumbnail({
  artboard,
  designSystem,
  aspect,
  fit = 'auto',
  showMarks = false,
  className = '',
}: ArtboardThumbnailProps) {
  const [ref, size] = useElementSize<HTMLDivElement>();
  const tokenStyle = useMemo(
    () => buildDesignTokenCssVars(designSystem) as CSSProperties,
    [designSystem],
  );

  const resolvedFit = fit === 'auto' ? (artboard.preset === 'mobile' ? 'contain' : 'width') : fit;
  const ratio = aspect ?? artboard.height / artboard.width;

  let scale = 0;
  let offsetX = 0;
  let offsetY = 0;
  if (size.width > 0) {
    if (resolvedFit === 'contain' && size.height > 0) {
      const pad = 12;
      scale = Math.min(
        (size.width - pad * 2) / artboard.width,
        (size.height - pad * 2) / artboard.height,
      );
      offsetX = (size.width - artboard.width * scale) / 2;
      offsetY = (size.height - artboard.height * scale) / 2;
    } else {
      scale = size.width / artboard.width;
    }
  }

  const roots = artboard.rootNodeIds.map((id) => artboard.nodes[id]).filter((n) => n?.visible);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      style={{ aspectRatio: `1 / ${ratio}` }}
      className={`relative w-full overflow-hidden ${className}`}
    >
      {scale > 0 && (
        <div
          data-fidelity={designSystem.fidelity}
          data-surface-archetype={designSystem.surfaceArchetype ?? 'clean-hairline'}
          className="bs-artboard-scope pointer-events-none absolute top-0 left-0 select-none"
          style={{
            ...tokenStyle,
            width: artboard.width,
            height: artboard.height,
            transform: `translate(${offsetX}px, ${offsetY}px) scale(${scale})`,
            transformOrigin: 'top left',
            borderRadius: resolvedFit === 'contain' && artboard.preset === 'mobile' ? 36 : 0,
            overflow: 'hidden',
          }}
        >
          {roots.map((node) => (
            <div
              key={node.id}
              className="@container"
              style={{
                position: 'absolute',
                left: node.bounds.x,
                top: node.bounds.y,
                width: node.bounds.width,
                height: node.bounds.height,
                zIndex: node.zIndex,
                opacity: node.opacity,
              }}
            >
              {renderStaticNode(artboard, node.id)}
            </div>
          ))}

          {showMarks &&
            roots.map((node) => (
              <div
                key={`mark-${node.id}`}
                style={{
                  position: 'absolute',
                  left: node.bounds.x,
                  top: node.bounds.y,
                  width: node.bounds.width,
                  height: node.bounds.height,
                  zIndex: 9999,
                  border: `${Math.max(1.5, 2 / scale)}px solid #ff5436`,
                  borderRadius: 4 / scale,
                }}
              >
                <span
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    transform: `scale(${1 / scale})`,
                    transformOrigin: 'top left',
                    background: '#ff5436',
                    color: '#ffffff',
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 10.5,
                    fontWeight: 600,
                    lineHeight: 1,
                    padding: '3px 5px',
                    borderBottomRightRadius: 4,
                    whiteSpace: 'nowrap',
                  }}
                >
                  [{node.markId}]
                </span>
              </div>
            ))}
        </div>
      )}
    </div>
  );
});
