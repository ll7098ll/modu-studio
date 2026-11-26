import type { ArtboardDocument, SandboxNode } from '@/types/studio';

export interface InferredLayoutNode {
  kind: 'row' | 'col' | 'grid' | 'leaf';
  gap?: number;
  columns?: number;
  children?: InferredLayoutNode[];
  nodeId?: string;
  markId?: string;
  label?: string;
  widthPercent?: number;
  widthPx?: number;
  heightPx?: number;
  sizingHint?: 'fixed' | 'fluid' | 'full';
}

export interface InferredArtboardLayout {
  baseTree: InferredLayoutNode | null;
  overlayNodeIds: string[];
  uxStickerNodeIds: string[];
  asciiMap: string;
}

function overlapArea(a: SandboxNode['bounds'], b: SandboxNode['bounds']): number {
  const xOverlap = Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x));
  const yOverlap = Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));
  return xOverlap * yOverlap;
}

/**
 * Separates root nodes into:
 * - baseFlowNodes (participate in XY-Cut Flexbox/Grid inference)
 * - overlayNodes (modals, popovers, FABs, or intentionally overlapping higher-z items)
 * - uxStickerNodes (annotations, fold lines, pins, sticky notes)
 */
function partitionRootNodes(artboard: ArtboardDocument) {
  const roots = artboard.rootNodeIds
    .map((id) => artboard.nodes[id])
    .filter((n): n is SandboxNode => Boolean(n && n.visible));

  const uxStickerNodes: SandboxNode[] = [];
  const overlayNodes: SandboxNode[] = [];
  const baseCandidates: SandboxNode[] = [];

  for (const node of roots) {
    if (node.category === 'ux') {
      uxStickerNodes.push(node);
    } else if (
      node.category === 'overlays' ||
      node.componentType === 'btn-fab' ||
      node.componentType === 'nav-floating-dock'
    ) {
      overlayNodes.push(node);
    } else {
      baseCandidates.push(node);
    }
  }

  // Detect higher-z overlapping items among baseCandidates
  const sortedByZ = [...baseCandidates].sort((a, b) => a.zIndex - b.zIndex);
  const baseFlowNodes: SandboxNode[] = [];
  for (const node of sortedByZ) {
    const area = Math.max(1, node.bounds.width * node.bounds.height);
    const heavilyOverlapsLower = baseFlowNodes.some((lower) => {
      const ov = overlapArea(node.bounds, lower.bounds);
      return ov / area > 0.35;
    });
    if (heavilyOverlapsLower) {
      overlayNodes.push(node);
    } else {
      baseFlowNodes.push(node);
    }
  }

  return { baseFlowNodes, overlayNodes, uxStickerNodes };
}

/**
 * Finds horizontal or vertical whitespace cuts (projection valleys) to cluster nodes.
 */
function splitByAxis(nodes: SandboxNode[], axis: 'y' | 'x'): SandboxNode[][] {
  const tolerance = 8;
  const sorted = [...nodes].sort((a, b) =>
    axis === 'y' ? a.bounds.y - b.bounds.y : a.bounds.x - b.bounds.x,
  );

  const groups: SandboxNode[][] = [];
  let currentGroup: SandboxNode[] = [];
  let currentMaxEnd = -Infinity;

  for (const n of sorted) {
    const start = axis === 'y' ? n.bounds.y : n.bounds.x;
    const end = axis === 'y' ? n.bounds.y + n.bounds.height : n.bounds.x + n.bounds.width;

    if (currentGroup.length === 0) {
      currentGroup.push(n);
      currentMaxEnd = end;
    } else if (start >= currentMaxEnd - tolerance) {
      groups.push(currentGroup);
      currentGroup = [n];
      currentMaxEnd = end;
    } else {
      currentGroup.push(n);
      currentMaxEnd = Math.max(currentMaxEnd, end);
    }
  }

  if (currentGroup.length > 0) groups.push(currentGroup);
  return groups;
}

function estimateGap(groups: SandboxNode[][], axis: 'y' | 'x'): number {
  if (groups.length < 2) return 0;
  const gaps: number[] = [];
  for (let i = 0; i < groups.length - 1; i++) {
    const endA = Math.max(
      ...groups[i].map((n) =>
        axis === 'y' ? n.bounds.y + n.bounds.height : n.bounds.x + n.bounds.width,
      ),
    );
    const startB = Math.min(...groups[i + 1].map((n) => (axis === 'y' ? n.bounds.y : n.bounds.x)));
    gaps.push(Math.max(0, Math.round(startB - endA)));
  }
  return Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length);
}

function buildLeaf(node: SandboxNode, artboardWidth: number): InferredLayoutNode {
  const pct = Math.min(100, Math.round((node.bounds.width / Math.max(1, artboardWidth)) * 100));
  let sizingHint: 'fixed' | 'fluid' | 'full' = 'fluid';
  if (pct >= 92) sizingHint = 'full';
  else if (node.bounds.width <= 280 && (node.category === 'navigation' || node.bounds.x <= 16)) {
    sizingHint = 'fixed';
  }
  return {
    kind: 'leaf',
    nodeId: node.id,
    markId: node.markId,
    label: node.name,
    widthPercent: pct,
    widthPx: node.bounds.width,
    heightPx: node.bounds.height,
    sizingHint,
  };
}

/**
 * Recursive XY-Cut with Regular Grid detection.
 */
function runRecursiveXYCut(
  nodes: SandboxNode[],
  artboardWidth: number,
  depth = 0,
): InferredLayoutNode | null {
  if (nodes.length === 0) return null;
  if (nodes.length === 1) return buildLeaf(nodes[0], artboardWidth);
  if (depth > 8) {
    return {
      kind: 'col',
      gap: 16,
      children: nodes.map((n) => buildLeaf(n, artboardWidth)),
    };
  }

  // Try horizontal bands (Y-cut -> vertical flex column) first
  const yGroups = splitByAxis(nodes, 'y');
  if (yGroups.length > 1) {
    // Check if it forms a uniform 2D CSS Grid (same column count >= 2 across >= 2 rows)
    const rowSizes = yGroups.map((g) => splitByAxis(g, 'x').length);
    const isUniformGrid =
      yGroups.length >= 2 &&
      rowSizes[0] >= 2 &&
      rowSizes.every((len) => len === rowSizes[0]) &&
      nodes.every((n) => Math.abs(n.bounds.width - nodes[0].bounds.width) <= 36);

    if (isUniformGrid) {
      return {
        kind: 'grid',
        columns: rowSizes[0],
        gap: estimateGap(yGroups, 'y'),
        children: yGroups
          .flatMap((g) => [...g].sort((a, b) => a.bounds.x - b.bounds.x))
          .map((n) => buildLeaf(n, artboardWidth)),
      };
    }

    return {
      kind: 'col',
      gap: estimateGap(yGroups, 'y'),
      children: yGroups
        .map((g) => runRecursiveXYCut(g, artboardWidth, depth + 1))
        .filter((x): x is InferredLayoutNode => Boolean(x)),
    };
  }

  // Try vertical columns (X-cut -> horizontal flex row)
  const xGroups = splitByAxis(nodes, 'x');
  if (xGroups.length > 1) {
    return {
      kind: 'row',
      gap: estimateGap(xGroups, 'x'),
      children: xGroups
        .map((g) => runRecursiveXYCut(g, artboardWidth, depth + 1))
        .filter((x): x is InferredLayoutNode => Boolean(x)),
    };
  }

  // Fallback when boxes tightly interlock
  const sorted = [...nodes].sort((a, b) => a.bounds.y - b.bounds.y || a.bounds.x - b.bounds.x);
  return {
    kind: 'col',
    gap: 12,
    children: sorted.map((n) => buildLeaf(n, artboardWidth)),
  };
}

/**
 * Generates a compact 2D ASCII spatial wireframe map for VLM/LLM macro layout grounding.
 */
export function generateAsciiSpatialMap(artboard: ArtboardDocument, cols = 60): string {
  const { baseFlowNodes } = partitionRootNodes(artboard);
  if (baseFlowNodes.length === 0) return '(Empty Canvas)';

  const maxY = Math.max(artboard.height, ...baseFlowNodes.map((n) => n.bounds.y + n.bounds.height));
  const rows = Math.max(
    12,
    Math.min(28, Math.round((maxY / Math.max(1, artboard.width)) * cols * 0.48)),
  );

  const grid: string[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => ' '),
  );

  // Outer artboard frame
  for (let c = 0; c < cols; c++) {
    grid[0][c] = '─';
    grid[rows - 1][c] = '─';
  }
  for (let r = 0; r < rows; r++) {
    grid[r][0] = '│';
    grid[r][cols - 1] = '│';
  }
  grid[0][0] = '┌';
  grid[0][cols - 1] = '┐';
  grid[rows - 1][0] = '└';
  grid[rows - 1][cols - 1] = '┘';

  const innerW = cols - 2;
  const innerH = rows - 2;

  const boxRects = baseFlowNodes.map((node) => {
    const x1 = Math.max(
      1,
      Math.min(cols - 3, 1 + Math.floor((node.bounds.x / artboard.width) * innerW)),
    );
    const x2 = Math.max(
      x1 + 2,
      Math.min(
        cols - 2,
        1 + Math.ceil(((node.bounds.x + node.bounds.width) / artboard.width) * innerW) - 1,
      ),
    );
    const y1 = Math.max(1, Math.min(rows - 3, 1 + Math.floor((node.bounds.y / maxY) * innerH)));
    const y2 = Math.max(
      y1 + 1,
      Math.min(rows - 2, 1 + Math.ceil(((node.bounds.y + node.bounds.height) / maxY) * innerH) - 1),
    );
    return { node, x1, x2, y1, y2 };
  });

  // Pass 1: Draw all box borders
  for (const { x1, x2, y1, y2 } of boxRects) {
    for (let c = x1; c <= x2; c++) {
      grid[y1][c] = '-';
      grid[y2][c] = '-';
    }
    for (let r = y1; r <= y2; r++) {
      grid[r][x1] = '|';
      grid[r][x2] = '|';
    }
    grid[y1][x1] = '+';
    grid[y1][x2] = '+';
    grid[y2][x1] = '+';
    grid[y2][x2] = '+';
  }

  // Pass 2: Draw all pure-ASCII labels after borders so adjacent boxes never overwrite labels
  for (const { node, x1, x2, y1, y2 } of boxRects) {
    const rawLabel = `[${node.markId}] ${node.componentType}`;
    const maxChars = Math.max(0, x2 - x1 - 2);
    const label = rawLabel.slice(0, maxChars);
    const labelRow = y2 - y1 >= 2 ? y1 + Math.floor((y2 - y1) / 2) : y1;
    for (let i = 0; i < label.length && x1 + 1 + i < x2; i++) {
      grid[labelRow][x1 + 1 + i] = label[i];
    }
  }

  return grid.map((line) => line.join('')).join('\n');
}

export function inferArtboardLayout(artboard: ArtboardDocument): InferredArtboardLayout {
  const { baseFlowNodes, overlayNodes, uxStickerNodes } = partitionRootNodes(artboard);
  const baseTree = runRecursiveXYCut(baseFlowNodes, artboard.width);
  const asciiMap = generateAsciiSpatialMap(artboard);

  return {
    baseTree,
    overlayNodeIds: overlayNodes.map((n) => n.id),
    uxStickerNodeIds: uxStickerNodes.map((n) => n.id),
    asciiMap,
  };
}

export function formatInferredTreeLines(node: InferredLayoutNode | null, indent = 0): string[] {
  if (!node) return [];
  const pad = '  '.repeat(indent);
  if (node.kind === 'leaf') {
    const sizeSpec =
      node.sizingHint === 'full'
        ? 'width: 100%'
        : node.sizingHint === 'fixed'
          ? `fixed ~${node.widthPx}px`
          : `~${node.widthPercent}% (${node.widthPx}×${node.heightPx}px)`;
    return [`${pad}- [${node.markId}] ${node.label} (${sizeSpec})`];
  }
  const header =
    node.kind === 'grid'
      ? `${pad}- CSS Grid (${node.columns} cols, gap: ~${node.gap ?? 16}px)`
      : node.kind === 'row'
        ? `${pad}- Flex Row (gap: ~${node.gap ?? 16}px)`
        : `${pad}- Flex Column (gap: ~${node.gap ?? 16}px)`;

  const childLines = (node.children ?? []).flatMap((c) => formatInferredTreeLines(c, indent + 1));
  return [header, ...childLines];
}
