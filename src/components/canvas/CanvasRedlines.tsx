import { getAbsoluteBounds } from '@/engines/composability/matrix';
import type { ArtboardDocument, Bounds } from '@/types/studio';

interface CanvasRedlinesProps {
  artboard: ArtboardDocument;
  selectedNodeId: string;
  hoveredNodeId: string | null;
  zoom: number;
}

interface MeasureSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  distance: number;
  orientation: 'h' | 'v';
  guideX?: number;
  guideY1?: number;
  guideY2?: number;
  guideY?: number;
  guideX1?: number;
  guideX2?: number;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function computeRedlineSegments(
  sel: Bounds,
  target: Bounds | null,
  artboardWidth: number,
  artboardHeight: number,
): MeasureSegment[] {
  const segments: MeasureSegment[] = [];
  const selRight = sel.x + sel.width;
  const selBottom = sel.y + sel.height;
  const selMidX = sel.x + sel.width / 2;
  const selMidY = sel.y + sel.height / 2;

  // Measure against artboard edges when no other node is hovered
  if (!target) {
    if (sel.y > 0) {
      segments.push({
        x1: selMidX,
        y1: 0,
        x2: selMidX,
        y2: sel.y,
        distance: Math.round(sel.y),
        orientation: 'v',
      });
    }
    if (artboardHeight - selBottom > 0) {
      segments.push({
        x1: selMidX,
        y1: selBottom,
        x2: selMidX,
        y2: artboardHeight,
        distance: Math.round(artboardHeight - selBottom),
        orientation: 'v',
      });
    }
    if (sel.x > 0) {
      segments.push({
        x1: 0,
        y1: selMidY,
        x2: sel.x,
        y2: selMidY,
        distance: Math.round(sel.x),
        orientation: 'h',
      });
    }
    if (artboardWidth - selRight > 0) {
      segments.push({
        x1: selRight,
        y1: selMidY,
        x2: artboardWidth,
        y2: selMidY,
        distance: Math.round(artboardWidth - selRight),
        orientation: 'h',
      });
    }
    return segments;
  }

  const tgtRight = target.x + target.width;
  const tgtBottom = target.y + target.height;

  // Horizontal measurement between selected and target
  const overlapYStart = Math.max(sel.y, target.y);
  const overlapYEnd = Math.min(selBottom, tgtBottom);
  const measureY = overlapYEnd > overlapYStart ? (overlapYStart + overlapYEnd) / 2 : selMidY;

  if (target.x >= selRight) {
    const d = Math.round(target.x - selRight);
    if (d > 0) {
      segments.push({
        x1: selRight,
        y1: measureY,
        x2: target.x,
        y2: measureY,
        distance: d,
        orientation: 'h',
        guideX: target.x,
        guideY1: Math.min(measureY, target.y),
        guideY2: Math.max(measureY, tgtBottom),
      });
    }
  } else if (sel.x >= tgtRight) {
    const d = Math.round(sel.x - tgtRight);
    if (d > 0) {
      segments.push({
        x1: tgtRight,
        y1: measureY,
        x2: sel.x,
        y2: measureY,
        distance: d,
        orientation: 'h',
        guideX: tgtRight,
        guideY1: Math.min(measureY, target.y),
        guideY2: Math.max(measureY, tgtBottom),
      });
    }
  } else {
    // Overlapping or nested horizontally: show left/right edge offsets
    const leftDiff = Math.round(Math.abs(sel.x - target.x));
    if (leftDiff > 0) {
      segments.push({
        x1: Math.min(sel.x, target.x),
        y1: measureY,
        x2: Math.max(sel.x, target.x),
        y2: measureY,
        distance: leftDiff,
        orientation: 'h',
      });
    }
    const rightDiff = Math.round(Math.abs(selRight - tgtRight));
    if (rightDiff > 0) {
      segments.push({
        x1: Math.min(selRight, tgtRight),
        y1: measureY,
        x2: Math.max(selRight, tgtRight),
        y2: measureY,
        distance: rightDiff,
        orientation: 'h',
      });
    }
  }

  // Vertical measurement between selected and target
  const overlapXStart = Math.max(sel.x, target.x);
  const overlapXEnd = Math.min(selRight, tgtRight);
  const measureX = overlapXEnd > overlapXStart ? (overlapXStart + overlapXEnd) / 2 : selMidX;

  if (target.y >= selBottom) {
    const d = Math.round(target.y - selBottom);
    if (d > 0) {
      segments.push({
        x1: measureX,
        y1: selBottom,
        x2: measureX,
        y2: target.y,
        distance: d,
        orientation: 'v',
        guideY: target.y,
        guideX1: Math.min(measureX, target.x),
        guideX2: Math.max(measureX, tgtRight),
      });
    }
  } else if (sel.y >= tgtBottom) {
    const d = Math.round(sel.y - tgtBottom);
    if (d > 0) {
      segments.push({
        x1: measureX,
        y1: tgtBottom,
        x2: measureX,
        y2: sel.y,
        distance: d,
        orientation: 'v',
        guideY: tgtBottom,
        guideX1: Math.min(measureX, target.x),
        guideX2: Math.max(measureX, tgtRight),
      });
    }
  } else {
    const topDiff = Math.round(Math.abs(sel.y - target.y));
    if (topDiff > 0) {
      segments.push({
        x1: measureX,
        y1: Math.min(sel.y, target.y),
        x2: measureX,
        y2: Math.max(sel.y, target.y),
        distance: topDiff,
        orientation: 'v',
      });
    }
    const bottomDiff = Math.round(Math.abs(selBottom - tgtBottom));
    if (bottomDiff > 0) {
      segments.push({
        x1: measureX,
        y1: Math.min(selBottom, tgtBottom),
        x2: measureX,
        y2: Math.max(selBottom, tgtBottom),
        distance: bottomDiff,
        orientation: 'v',
      });
    }
  }

  return segments;
}

/**
 * Alt + Hover live precision distance measurement overlay (Figma / Sketch / Zeplin redlines).
 * Renders Signal Coral (#FF5436) dimension lines and zoom-invariant monospace pixel pills.
 */
export function CanvasRedlines({
  artboard,
  selectedNodeId,
  hoveredNodeId,
  zoom,
}: CanvasRedlinesProps) {
  if (!artboard.nodes[selectedNodeId]) return null;
  const sel = getAbsoluteBounds(artboard.nodes, selectedNodeId);
  if (sel.width <= 0 || sel.height <= 0) return null;

  const target =
    hoveredNodeId && hoveredNodeId !== selectedNodeId && artboard.nodes[hoveredNodeId]
      ? getAbsoluteBounds(artboard.nodes, hoveredNodeId)
      : null;

  const segments = computeRedlineSegments(sel, target, artboard.width, artboard.height);
  const inv = clamp(1 / zoom, 0.5, 2.5);
  const strokeW = 1.15 * inv;
  const capHalf = 3.5 * inv;
  const fontSize = 10 * inv;
  const pillH = 16 * inv;

  return (
    <svg
      data-export-exclude="true"
      className="pointer-events-none absolute inset-0 z-[60] h-full w-full overflow-visible"
      width={artboard.width}
      height={artboard.height}
    >
      {/* Subtle dashed highlight around hovered measurement target */}
      {target && (
        <rect
          x={target.x}
          y={target.y}
          width={target.width}
          height={target.height}
          fill="rgba(255, 84, 54, 0.04)"
          stroke="#ff5436"
          strokeWidth={strokeW}
          strokeDasharray={`${4 * inv} ${3 * inv}`}
        />
      )}

      {segments.map((seg, idx) => {
        const midX = (seg.x1 + seg.x2) / 2;
        const midY = (seg.y1 + seg.y2) / 2;
        const label = `${seg.distance}`;
        const pillW = Math.max(22, label.length * 7 + 10) * inv;

        return (
          <g key={idx}>
            {/* Dashed alignment extension whisker when objects don't overlap along perpendicular axis */}
            {seg.guideX !== undefined && seg.guideY1 !== undefined && seg.guideY2 !== undefined && (
              <line
                x1={seg.guideX}
                y1={seg.guideY1}
                x2={seg.guideX}
                y2={seg.guideY2}
                stroke="#ff5436"
                strokeOpacity="0.45"
                strokeWidth={strokeW}
                strokeDasharray={`${3 * inv} ${3 * inv}`}
              />
            )}
            {seg.guideY !== undefined && seg.guideX1 !== undefined && seg.guideX2 !== undefined && (
              <line
                x1={seg.guideX1}
                y1={seg.guideY}
                x2={seg.guideX2}
                y2={seg.guideY}
                stroke="#ff5436"
                strokeOpacity="0.45"
                strokeWidth={strokeW}
                strokeDasharray={`${3 * inv} ${3 * inv}`}
              />
            )}

            {/* Main distance line */}
            <line
              x1={seg.x1}
              y1={seg.y1}
              x2={seg.x2}
              y2={seg.y2}
              stroke="#ff5436"
              strokeWidth={strokeW}
            />

            {/* End caps */}
            {seg.orientation === 'h' ? (
              <>
                <line
                  x1={seg.x1}
                  y1={seg.y1 - capHalf}
                  x2={seg.x1}
                  y2={seg.y1 + capHalf}
                  stroke="#ff5436"
                  strokeWidth={strokeW}
                />
                <line
                  x1={seg.x2}
                  y1={seg.y2 - capHalf}
                  x2={seg.x2}
                  y2={seg.y2 + capHalf}
                  stroke="#ff5436"
                  strokeWidth={strokeW}
                />
              </>
            ) : (
              <>
                <line
                  x1={seg.x1 - capHalf}
                  y1={seg.y1}
                  x2={seg.x1 + capHalf}
                  y2={seg.y1}
                  stroke="#ff5436"
                  strokeWidth={strokeW}
                />
                <line
                  x1={seg.x2 - capHalf}
                  y1={seg.y2}
                  x2={seg.x2 + capHalf}
                  y2={seg.y2}
                  stroke="#ff5436"
                  strokeWidth={strokeW}
                />
              </>
            )}

            {/* Pixel distance pill */}
            <rect
              x={midX - pillW / 2}
              y={midY - pillH / 2}
              width={pillW}
              height={pillH}
              rx={3 * inv}
              fill="#ff5436"
            />
            <text
              x={midX}
              y={midY + fontSize * 0.35}
              textAnchor="middle"
              fill="#ffffff"
              fontSize={fontSize}
              fontWeight="600"
              fontFamily="JetBrains Mono, monospace"
            >
              {label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
