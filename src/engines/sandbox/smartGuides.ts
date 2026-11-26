import type { Bounds, SmartGuideLine, SpacingGuide } from '@/types/studio';

export interface StaticRect extends Bounds {
  id: string;
}

export interface SnapCalculationResult {
  x: number;
  y: number;
  snappedX: boolean;
  snappedY: boolean;
  guides: SmartGuideLine[];
  spacingGuides: SpacingGuide[];
}

export type ResizeHandle = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw';

const DOCK_GAPS = [0, 8, 16, 24];

interface EnrichedRect extends StaticRect {
  right: number;
  bottom: number;
  cx: number;
  cy: number;
}

function enrich(r: StaticRect): EnrichedRect {
  return {
    ...r,
    right: r.x + r.width,
    bottom: r.y + r.height,
    cx: r.x + r.width / 2,
    cy: r.y + r.height / 2,
  };
}

export function snapToGrid(value: number, gridSize: number): number {
  if (gridSize <= 1) return Math.round(value);
  return Math.round(value / gridSize) * gridSize;
}

/**
 * Figma-grade Smart Guides + Edge Docking (0/8/16/24px) + Equal Spacing Distribution solver.
 */
export function computeSmartSnap(
  active: Bounds,
  others: StaticRect[],
  artboardSize: { width: number; height: number },
  options: {
    zoom: number;
    enableSnap: boolean;
    gridSize: number;
  },
): SnapCalculationResult {
  if (!options.enableSnap) {
    return {
      x: Math.round(active.x),
      y: Math.round(active.y),
      snappedX: false,
      snappedY: false,
      guides: [],
      spacingGuides: [],
    };
  }

  const threshold = Math.max(4, Math.min(10, 6 / Math.max(0.25, options.zoom)));
  const guides: SmartGuideLine[] = [];
  const spacingGuides: SpacingGuide[] = [];

  // Include artboard edges & center as virtual anchor lines
  const staticList: EnrichedRect[] = [
    enrich({
      id: '__artboard__',
      x: 0,
      y: 0,
      width: artboardSize.width,
      height: artboardSize.height,
    }),
    ...others.map(enrich),
  ];

  let nextX = active.x;
  let nextY = active.y;
  let snappedX = false;
  let snappedY = false;

  const curr = enrich({ id: '__active__', ...active });

  // --- 1. X-Axis Exact Alignment (highest priority) + Edge Docking (fallback after Equal Spacing) ---
  let bestXAlignDist = threshold + 1;
  let bestXAlign: { targetLeft: number; linePos: number; other: EnrichedRect } | null = null;
  let bestXDockDist = threshold + 1;
  let bestXDock: { targetLeft: number; linePos: number; other: EnrichedRect } | null = null;

  const activeXPoints = [
    { val: curr.x, offset: 0 },
    { val: curr.cx, offset: curr.width / 2 },
    { val: curr.right, offset: curr.width },
  ];

  for (const s of staticList) {
    const statXPoints = [s.x, s.cx, s.right];
    for (const aPt of activeXPoints) {
      for (const sVal of statXPoints) {
        const dist = Math.abs(aPt.val - sVal);
        if (dist < bestXAlignDist) {
          bestXAlignDist = dist;
          bestXAlign = { targetLeft: sVal - aPt.offset, linePos: sVal, other: s };
        }
      }
    }

    if (s.id !== '__artboard__' && !(s.bottom < curr.y - 40 || s.y > curr.bottom + 40)) {
      for (const gap of DOCK_GAPS) {
        const rightDockDist = Math.abs(curr.x - (s.right + gap));
        if (rightDockDist < bestXDockDist) {
          bestXDockDist = rightDockDist;
          bestXDock = { targetLeft: s.right + gap, linePos: s.right + gap, other: s };
        }
        const leftDockDist = Math.abs(curr.right - (s.x - gap));
        if (leftDockDist < bestXDockDist) {
          bestXDockDist = leftDockDist;
          bestXDock = { targetLeft: s.x - gap - curr.width, linePos: s.x - gap, other: s };
        }
      }
    }
  }

  if (bestXAlign && bestXAlignDist <= threshold) {
    nextX = bestXAlign.targetLeft;
    snappedX = true;
    guides.push({
      axis: 'x',
      position: Math.round(bestXAlign.linePos),
      start: Math.min(curr.y, bestXAlign.other.y),
      end: Math.max(curr.bottom, bestXAlign.other.bottom),
      kind: 'align',
    });
  }

  // --- 2. Y-Axis Exact Alignment + Edge Docking ---
  let bestYAlignDist = threshold + 1;
  let bestYAlign: { targetTop: number; linePos: number; other: EnrichedRect } | null = null;
  let bestYDockDist = threshold + 1;
  let bestYDock: { targetTop: number; linePos: number; other: EnrichedRect } | null = null;

  const activeYPoints = [
    { val: curr.y, offset: 0 },
    { val: curr.cy, offset: curr.height / 2 },
    { val: curr.bottom, offset: curr.height },
  ];

  for (const s of staticList) {
    const statYPoints = [s.y, s.cy, s.bottom];
    for (const aPt of activeYPoints) {
      for (const sVal of statYPoints) {
        const dist = Math.abs(aPt.val - sVal);
        if (dist < bestYAlignDist) {
          bestYAlignDist = dist;
          bestYAlign = { targetTop: sVal - aPt.offset, linePos: sVal, other: s };
        }
      }
    }

    if (s.id !== '__artboard__' && !(s.right < curr.x - 40 || s.x > curr.right + 40)) {
      for (const gap of DOCK_GAPS) {
        const bottomDockDist = Math.abs(curr.y - (s.bottom + gap));
        if (bottomDockDist < bestYDockDist) {
          bestYDockDist = bottomDockDist;
          bestYDock = { targetTop: s.bottom + gap, linePos: s.bottom + gap, other: s };
        }
        const topDockDist = Math.abs(curr.bottom - (s.y - gap));
        if (topDockDist < bestYDockDist) {
          bestYDockDist = topDockDist;
          bestYDock = { targetTop: s.y - gap - curr.height, linePos: s.y - gap, other: s };
        }
      }
    }
  }

  if (bestYAlign && bestYAlignDist <= threshold) {
    nextY = bestYAlign.targetTop;
    snappedY = true;
    guides.push({
      axis: 'y',
      position: Math.round(bestYAlign.linePos),
      start: Math.min(nextX, bestYAlign.other.x),
      end: Math.max(nextX + curr.width, bestYAlign.other.right),
      kind: 'align',
    });
  }

  // --- 3. Equal Spacing Distribution (higher priority than generic edge docking) ---
  const updatedCurr = enrich({
    id: '__active__',
    x: nextX,
    y: nextY,
    width: active.width,
    height: active.height,
  });
  const peerRects = others.map(enrich);

  if (!snappedX) {
    const rowPeers = peerRects.filter(
      (p) => !(p.bottom < updatedCurr.y || p.y > updatedCurr.bottom),
    );
    if (rowPeers.length >= 2) {
      const sorted = [...rowPeers, updatedCurr].sort((a, b) => a.x - b.x);
      const idx = sorted.findIndex((r) => r.id === '__active__');
      if (idx > 0 && idx < sorted.length - 1) {
        const leftN = sorted[idx - 1];
        const rightN = sorted[idx + 1];
        const leftGap = updatedCurr.x - leftN.right;
        const rightGap = rightN.x - updatedCurr.right;
        if (leftGap > 0 && rightGap > 0 && Math.abs(leftGap - rightGap) <= threshold * 1.4) {
          const avgGap = Math.round((leftGap + rightGap) / 2);
          nextX = leftN.right + avgGap;
          snappedX = true;
          const midY = updatedCurr.cy;
          spacingGuides.push({
            axis: 'x',
            gap: avgGap,
            segments: [
              {
                x1: leftN.right,
                y1: midY,
                x2: nextX,
                y2: midY,
                midX: (leftN.right + nextX) / 2,
                midY,
              },
              {
                x1: nextX + active.width,
                y1: midY,
                x2: rightN.x,
                y2: midY,
                midX: (nextX + active.width + rightN.x) / 2,
                midY,
              },
            ],
          });
        }
      }
    }
  }

  if (!snappedY) {
    const colPeers = peerRects.filter((p) => !(p.right < updatedCurr.x || p.x > updatedCurr.right));
    if (colPeers.length >= 2) {
      const sorted = [...colPeers, updatedCurr].sort((a, b) => a.y - b.y);
      const idx = sorted.findIndex((r) => r.id === '__active__');
      if (idx > 0 && idx < sorted.length - 1) {
        const topN = sorted[idx - 1];
        const bottomN = sorted[idx + 1];
        const topGap = updatedCurr.y - topN.bottom;
        const bottomGap = bottomN.y - updatedCurr.bottom;
        if (topGap > 0 && bottomGap > 0 && Math.abs(topGap - bottomGap) <= threshold * 1.4) {
          const avgGap = Math.round((topGap + bottomGap) / 2);
          nextY = topN.bottom + avgGap;
          snappedY = true;
          const midX = updatedCurr.cx;
          spacingGuides.push({
            axis: 'y',
            gap: avgGap,
            segments: [
              {
                x1: midX,
                y1: topN.bottom,
                x2: midX,
                y2: nextY,
                midX,
                midY: (topN.bottom + nextY) / 2,
              },
              {
                x1: midX,
                y1: nextY + active.height,
                x2: midX,
                y2: bottomN.y,
                midX,
                midY: (nextY + active.height + bottomN.y) / 2,
              },
            ],
          });
        }
      }
    }
  }

  // --- 4. Edge Docking fallback (0/8/16/24px) when neither exact align nor equal spacing snapped ---
  if (!snappedX && bestXDock && bestXDockDist <= threshold) {
    nextX = bestXDock.targetLeft;
    snappedX = true;
    guides.push({
      axis: 'x',
      position: Math.round(bestXDock.linePos),
      start: Math.min(curr.y, bestXDock.other.y),
      end: Math.max(curr.bottom, bestXDock.other.bottom),
      kind: 'dock',
    });
  }

  if (!snappedY && bestYDock && bestYDockDist <= threshold) {
    nextY = bestYDock.targetTop;
    snappedY = true;
    guides.push({
      axis: 'y',
      position: Math.round(bestYDock.linePos),
      start: Math.min(nextX, bestYDock.other.x),
      end: Math.max(nextX + curr.width, bestYDock.other.right),
      kind: 'dock',
    });
  }

  // Soft grid snap fallback when not snapped to a guide
  if (!snappedX && options.gridSize > 1) {
    nextX = snapToGrid(nextX, options.gridSize);
  }
  if (!snappedY && options.gridSize > 1) {
    nextY = snapToGrid(nextY, options.gridSize);
  }

  return {
    x: Math.round(nextX),
    y: Math.round(nextY),
    snappedX,
    snappedY,
    guides,
    spacingGuides,
  };
}

/**
 * Computes resized Bounds from an 8-direction handle drag with min size, aspect lock, and optional grid snap.
 */
export function computeResizedBounds(
  initial: Bounds,
  handle: ResizeHandle,
  deltaX: number,
  deltaY: number,
  options: {
    minWidth: number;
    minHeight: number;
    lockAspectRatio?: boolean;
    gridSize?: number;
  },
): Bounds {
  let { x, y, width, height } = initial;
  const grid = options.gridSize ?? 1;
  const aspect = initial.width / Math.max(1, initial.height);

  if (handle.includes('e')) {
    width = Math.max(options.minWidth, snapToGrid(initial.width + deltaX, grid));
  }
  if (handle.includes('s')) {
    height = Math.max(options.minHeight, snapToGrid(initial.height + deltaY, grid));
  }
  if (handle.includes('w')) {
    const rawW = Math.max(options.minWidth, snapToGrid(initial.width - deltaX, grid));
    x = initial.x + (initial.width - rawW);
    width = rawW;
  }
  if (handle.includes('n')) {
    const rawH = Math.max(options.minHeight, snapToGrid(initial.height - deltaY, grid));
    y = initial.y + (initial.height - rawH);
    height = rawH;
  }

  if (options.lockAspectRatio && handle.length === 2) {
    const newH = Math.max(options.minHeight, Math.round(width / aspect));
    if (handle.includes('n')) {
      y = initial.y + (initial.height - newH);
    }
    height = newH;
  }

  return {
    x: Math.round(x),
    y: Math.round(y),
    width: Math.round(width),
    height: Math.round(height),
  };
}

export function rectsIntersect(a: Bounds, b: Bounds): boolean {
  return a.x < b.x + b.width && a.x + a.width > b.x && a.y < b.y + b.height && a.y + a.height > b.y;
}
