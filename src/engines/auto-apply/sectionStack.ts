import { nanoid } from 'nanoid';
import { assignHierarchicalMarkIds } from '@/engines/sandbox/markId';
import { getSwapAlternatives } from '@/engines/swap/alternatives';
import { getCatalogItem } from '@/registry/catalog';
import type { ArtboardDocument, SandboxNode } from '@/types/studio';

export interface VisualSectionBand {
  id: string;
  index: number;
  yStart: number;
  yEnd: number;
  height: number;
  nodeIds: string[];
  primaryNodeId: string;
  label: string;
  isPinnedNav: boolean;
}

export interface SemanticCopyPayload {
  headline?: string;
  subcopy?: string;
  eyebrow?: string;
  cta?: string;
  brand?: string;
  items?: string;
  metrics?: string;
}

const PINNED_TYPES = new Set([
  'nav-top-bar',
  'nav-mobile-header',
  'nav-bottom-tabs',
  'nav-sidebar',
  'nav-icon-rail',
]);

const OVERLAY_OR_UX_CATEGORIES = new Set(['overlays', 'ux']);

/**
 * Clusters root-level flow nodes into ordered vertical visual bands ("sections").
 * Works seamlessly on BOTH newly inserted section recipes AND legacy free-canvas templates.
 */
export function detectVisualSections(artboard: ArtboardDocument): VisualSectionBand[] {
  const flowRoots = artboard.rootNodeIds
    .map((id) => artboard.nodes[id])
    .filter((n): n is SandboxNode =>
      Boolean(
        n?.visible &&
          !OVERLAY_OR_UX_CATEGORIES.has(n.category) &&
          n.componentType !== 'nav-sidebar' &&
          n.componentType !== 'nav-icon-rail',
      ),
    )
    .sort((a, b) => a.bounds.y - b.bounds.y || a.bounds.x - b.bounds.x);

  if (flowRoots.length === 0) return [];

  const bands: Array<{ yStart: number; yEnd: number; nodes: SandboxNode[] }> = [];

  for (const node of flowRoots) {
    const top = node.bounds.y;
    const bottom = node.bounds.y + node.bounds.height;
    const prev = bands[bands.length - 1];

    // Group into same horizontal band if vertical intervals overlap significantly
    if (prev && top < prev.yEnd - 12 && !PINNED_TYPES.has(node.componentType)) {
      prev.nodes.push(node);
      prev.yStart = Math.min(prev.yStart, top);
      prev.yEnd = Math.max(prev.yEnd, bottom);
    } else {
      bands.push({ yStart: top, yEnd: bottom, nodes: [node] });
    }
  }

  return bands.map((b, index) => {
    const primary = [...b.nodes].sort(
      (a, z) => z.bounds.width * z.bounds.height - a.bounds.width * a.bounds.height,
    )[0];
    return {
      id: `sec-${primary.id}`,
      index,
      yStart: Math.round(b.yStart),
      yEnd: Math.round(b.yEnd),
      height: Math.max(24, Math.round(b.yEnd - b.yStart)),
      nodeIds: b.nodes.map((n) => n.id),
      primaryNodeId: primary.id,
      label: b.nodes.length > 1 ? `${primary.name} 외 ${b.nodes.length - 1}개` : primary.name,
      isPinnedNav: b.nodes.some((n) => PINNED_TYPES.has(n.componentType)),
    };
  });
}

/**
 * Inserts a list of new root nodes cleanly as a vertical section at `insertIndex` (or bottom).
 * Automatically pushes lower sections down and expands artboard height so zero overlap occurs.
 */
export function insertNodesAsSection(
  artboard: ArtboardDocument,
  newNodes: SandboxNode[],
  options?: { insertIndex?: number; gap?: number },
): string[] {
  if (newNodes.length === 0) return [];
  const gap = options?.gap ?? (artboard.preset === 'mobile' ? 16 : 28);
  const sections = detectVisualSections(artboard);

  // Normalize incoming nodes' local Y starting from 0
  const minInY = Math.min(...newNodes.map((n) => n.bounds.y));
  const maxInBottom = Math.max(...newNodes.map((n) => n.bounds.y + n.bounds.height));
  const sectionHeight = Math.max(40, maxInBottom - minInY);

  const clampedIndex =
    options?.insertIndex !== undefined
      ? Math.max(0, Math.min(sections.length, options.insertIndex))
      : sections.length;

  let targetY = artboard.preset === 'mobile' ? 16 : 24;
  if (clampedIndex === 0) {
    targetY = sections[0]?.isPinnedNav && sections[0].yStart === 0 ? 0 : targetY;
  } else {
    const prevSec = sections[clampedIndex - 1];
    targetY = prevSec.yEnd + (prevSec.isPinnedNav && prevSec.yStart === 0 ? gap : gap);
  }

  // Push sections at or after clampedIndex down by sectionHeight + gap
  if (clampedIndex < sections.length) {
    const firstAfter = sections[clampedIndex];
    const neededShift = Math.max(0, targetY + sectionHeight + gap - firstAfter.yStart);
    if (neededShift > 0) {
      for (let i = clampedIndex; i < sections.length; i++) {
        for (const nid of sections[i].nodeIds) {
          const existing = artboard.nodes[nid];
          if (existing) existing.bounds.y = Math.round(existing.bounds.y + neededShift);
        }
      }
    }
  }

  const maxZ = Math.max(1, ...Object.values(artboard.nodes).map((n) => n.zIndex));
  const insertedIds: string[] = [];

  newNodes.forEach((node, idx) => {
    const cloned: SandboxNode = {
      ...node,
      id: node.id || nanoid(10),
      parentId: null,
      compositionRole: 'root',
      bounds: {
        ...node.bounds,
        y: Math.round(targetY + (node.bounds.y - minInY)),
      },
      zIndex: maxZ + idx + 1,
    };
    artboard.nodes[cloned.id] = cloned;
    artboard.rootNodeIds.push(cloned.id);
    insertedIds.push(cloned.id);
  });

  // Expand artboard height gracefully if content exceeds current height
  const maxBottom = Math.max(
    artboard.height,
    ...Object.values(artboard.nodes).map((n) => n.bounds.y + n.bounds.height + 40),
  );
  artboard.height = Math.round(maxBottom);

  assignHierarchicalMarkIds(artboard);
  return insertedIds;
}

/**
 * Moves a detected visual section up or down by 1 slot and smoothly reflows Y positions.
 */
export function moveVisualSection(
  artboard: ArtboardDocument,
  sectionIndex: number,
  direction: 'up' | 'down',
  gap?: number,
): boolean {
  const sections = detectVisualSections(artboard);
  const targetIdx = direction === 'up' ? sectionIndex - 1 : sectionIndex + 1;
  if (
    sectionIndex < 0 ||
    sectionIndex >= sections.length ||
    targetIdx < 0 ||
    targetIdx >= sections.length
  ) {
    return false;
  }

  const reordered = [...sections];
  const [moved] = reordered.splice(sectionIndex, 1);
  reordered.splice(targetIdx, 0, moved);

  const effectiveGap = gap ?? (artboard.preset === 'mobile' ? 16 : 24);
  let cursorY = sections[0]?.yStart ?? 0;

  for (const sec of reordered) {
    const deltaY = Math.round(cursorY - sec.yStart);
    for (const nid of sec.nodeIds) {
      const node = artboard.nodes[nid];
      if (node) node.bounds.y += deltaY;
    }
    cursorY += sec.height + effectiveGap;
  }

  artboard.height = Math.max(artboard.height, Math.round(cursorY + 32));
  assignHierarchicalMarkIds(artboard);
  return true;
}

/**
 * Reflows all vertical visual sections cleanly so there are zero overlaps and consistent rhythm.
 */
export function reflowArtboardSections(artboard: ArtboardDocument, gap?: number): number {
  const sections = detectVisualSections(artboard);
  if (sections.length === 0) return 0;

  const effectiveGap = gap ?? (artboard.preset === 'mobile' ? 16 : 24);
  let cursorY =
    sections[0].isPinnedNav && sections[0].yStart <= 8 ? 0 : Math.max(0, sections[0].yStart);
  let movedNodes = 0;

  for (const sec of sections) {
    const deltaY = Math.round(cursorY - sec.yStart);
    if (deltaY !== 0) {
      for (const nid of sec.nodeIds) {
        const node = artboard.nodes[nid];
        if (node) {
          node.bounds.y += deltaY;
          movedNodes += 1;
        }
      }
    }
    cursorY += sec.height + effectiveGap;
  }

  const minHeight = artboard.preset === 'mobile' ? 844 : 860;
  artboard.height = Math.max(minHeight, Math.round(cursorY + 24));
  assignHierarchicalMarkIds(artboard);
  return movedNodes;
}

/**
 * Extracts normalized semantic copy from one or more nodes so layout swaps preserve user edits.
 */
export function extractSemanticCopy(nodes: SandboxNode[]): SemanticCopyPayload {
  const payload: SemanticCopyPayload = {};
  for (const n of nodes) {
    const p = n.props;
    if (!payload.brand && typeof p.brand === 'string') payload.brand = p.brand;
    if (!payload.brand && typeof p.storeName === 'string') payload.brand = p.storeName;
    if (!payload.eyebrow && typeof p.eyebrow === 'string') payload.eyebrow = p.eyebrow;
    if (!payload.headline) {
      const h = p.headline ?? p.title ?? p.heading ?? p.text ?? p.name;
      if (typeof h === 'string' && h.trim()) payload.headline = h;
    }
    if (!payload.subcopy) {
      const s = p.subcopy ?? p.subtitle ?? p.desc ?? p.body ?? p.description;
      if (typeof s === 'string' && s.trim()) payload.subcopy = s;
    }
    if (!payload.cta) {
      const c = p.ctaPrimary ?? p.cta ?? p.label;
      if (typeof c === 'string' && c.trim()) payload.cta = c;
    }
    if (!payload.items && typeof p.items === 'string') payload.items = p.items;
    if (!payload.metrics && typeof p.metrics === 'string') payload.metrics = p.metrics;
  }
  return payload;
}

/**
 * Injects preserved semantic copy into target nodes (used when shuffling section/block layouts).
 */
export function injectSemanticCopy(nodes: SandboxNode[], copy: SemanticCopyPayload): void {
  for (const n of nodes) {
    const p = n.props;
    if (copy.brand && 'brand' in p) p.brand = copy.brand;
    if (copy.eyebrow && 'eyebrow' in p) p.eyebrow = copy.eyebrow;
    if (copy.headline) {
      if ('headline' in p) p.headline = copy.headline;
      else if ('title' in p) p.title = copy.headline;
      else if ('heading' in p) p.heading = copy.headline;
      else if ('text' in p && n.category === 'typography') p.text = copy.headline;
    }
    if (copy.subcopy) {
      if ('subcopy' in p) p.subcopy = copy.subcopy;
      else if ('subtitle' in p) p.subtitle = copy.subcopy;
      else if ('desc' in p) p.desc = copy.subcopy;
    }
    if (copy.cta) {
      if ('ctaPrimary' in p) p.ctaPrimary = copy.cta;
      else if ('cta' in p) p.cta = copy.cta;
      else if ('label' in p && n.componentType.startsWith('btn-')) p.label = copy.cta;
    }
    if (copy.items && 'items' in p) p.items = copy.items;
    if (copy.metrics && 'metrics' in p) p.metrics = copy.metrics;
  }
}

export interface LiveLayoutVariation {
  componentType: string;
  name: string;
  koName: string;
  groupLabel: string;
  previewNode: SandboxNode;
}

/**
 * Builds up to 6 live content-preserving layout variations for any selected node ("이 내용으로 다른 디자인 6종").
 */
export function buildLiveLayoutVariations(node: SandboxNode, maxCount = 6): LiveLayoutVariation[] {
  const { roleLabel, alternatives } = getSwapAlternatives(node.componentType);
  const copy = extractSemanticCopy([node]);

  return alternatives.slice(0, maxCount).map((item) => {
    const catalog = getCatalogItem(item.type);
    const previewNode: SandboxNode = {
      ...node,
      id: `var-${item.type}`,
      componentType: item.type,
      category: item.category,
      name: item.koName,
      variant: catalog?.defaultVariant ?? 'default',
      props: { ...(catalog?.defaultProps ?? {}) },
      bounds: {
        x: 0,
        y: 0,
        width: item.defaultSize.width,
        height: item.defaultSize.height,
      },
    };
    injectSemanticCopy([previewNode], copy);
    return {
      componentType: item.type,
      name: item.name,
      koName: item.koName,
      groupLabel: roleLabel || '대안 디자인',
      previewNode,
    };
  });
}
