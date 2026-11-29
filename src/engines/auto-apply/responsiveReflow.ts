import { nanoid } from 'nanoid';
import { type InferredLayoutNode, inferArtboardLayout } from '@/engines/layout-inference/xyCut';
import { assignHierarchicalMarkIds } from '@/engines/sandbox/markId';
import { getCatalogItem } from '@/registry/catalog';
import { landingMobileHeight } from '@/registry/sections/landingHeights';
import { computeAutoCanvasPosition } from '@/registry/templates/multiScreenTemplates';
import type { ArtboardDocument, SandboxNode } from '@/types/studio';

function collectReadingOrderIds(node: InferredLayoutNode | null, out: string[] = []): string[] {
  if (!node) return out;
  if (node.kind === 'leaf' && node.nodeId) {
    out.push(node.nodeId);
    return out;
  }
  for (const child of node.children ?? []) {
    collectReadingOrderIds(child, out);
  }
  return out;
}

function adaptMobileHeight(source: SandboxNode, mobileWidth: number): number {
  const t = source.componentType;
  if (t === 'nav-mobile-header') return 56;
  if (t === 'nav-bottom-tabs') return 68;
  if (t === 'mkt-hero-split' || t === 'mkt-hero-centered') return 300;
  if (t === 'chart-kpi-row') return 220;
  if (t === 'mkt-feature-bento' || t === 'mkt-pricing') return 420;
  if (t === 'mkt-footer') return 180;
  if (t === 'data-table') return 280;

  // Sections that stack on a phone need their own height, not a scaled desktop one.
  const landing = landingMobileHeight(t, source.bounds.height);
  if (landing !== null) return landing;

  const catalog = getCatalogItem(t);
  const ratio = source.bounds.width > 0 ? mobileWidth / source.bounds.width : 1;
  const minH = catalog?.minSize.height ?? 48;
  if (ratio < 0.6) {
    // Wide desktop widget stacked onto mobile needs reasonable compact height
    return Math.max(minH, Math.min(380, Math.round(source.bounds.height * 0.85)));
  }
  return Math.max(minH, Math.min(460, Math.round(source.bounds.height)));
}

/**
 * 1-Click Desktop (1280px) -> Mobile (390px) Auto-Responsive Reflow.
 * Leverages Modu's existing XY-Cut layout tree + `ux.responsive.mobileBehavior` + `@container` blocks.
 */
export function convertDesktopToMobileArtboard(
  source: ArtboardDocument,
  existingArtboards: ArtboardDocument[],
): ArtboardDocument {
  const mobileWidth = 390;
  const padX = 16;
  const innerWidth = mobileWidth - padX * 2;
  const gapY = 14;

  const inferred = inferArtboardLayout(source);
  const orderedIds = collectReadingOrderIds(inferred.baseTree);

  // Include any visible root node missed by XY-Cut
  for (const rid of source.rootNodeIds) {
    if (!orderedIds.includes(rid) && source.nodes[rid]?.visible) {
      orderedIds.push(rid);
    }
  }

  const newNodes: Record<string, SandboxNode> = {};
  const newRootIds: string[] = [];
  let cursorY = 0;
  let bottomTabsNode: SandboxNode | null = null;
  let zCounter = 1;

  for (const origId of orderedIds) {
    const orig = source.nodes[origId];
    if (!orig?.visible) continue;
    if (orig.ux.responsive.mobileBehavior === 'hide') continue;
    if (orig.category === 'ux') continue;

    // 1. Desktop Top Nav -> Mobile Header
    if (
      orig.componentType === 'nav-top-bar' ||
      orig.componentType === 'ui-menubar' ||
      orig.componentType === 'ui-navigation-menu'
    ) {
      const headerId = nanoid(10);
      const brand =
        typeof orig.props.brand === 'string' && orig.props.brand.trim()
          ? orig.props.brand
          : source.name;
      newNodes[headerId] = {
        ...JSON.parse(JSON.stringify(orig)),
        id: headerId,
        parentId: null,
        childIds: [],
        slots: {},
        attachmentIds: [],
        boundOverlayIds: [],
        stateLayerIds: {},
        componentType: 'nav-mobile-header',
        category: 'navigation',
        name: '모바일 상단 헤더',
        bounds: { x: 0, y: cursorY, width: mobileWidth, height: 56 },
        props: { title: brand, action: '메뉴' },
        zIndex: 20,
      };
      newRootIds.push(headerId);
      cursorY += 56 + gapY;
      continue;
    }

    // 2. Desktop Sidebar -> Mobile Bottom Tab Bar (docked at end)
    if (
      orig.componentType === 'nav-sidebar' ||
      orig.componentType === 'nav-icon-rail' ||
      orig.componentType === 'commerce-facet-sidebar'
    ) {
      const rawItems =
        typeof orig.props.items === 'string' ? orig.props.items : '홈,탐색,알림,설정';
      const tabs = rawItems
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 5)
        .join(',');

      bottomTabsNode = {
        ...JSON.parse(JSON.stringify(orig)),
        id: nanoid(10),
        parentId: null,
        childIds: [],
        slots: {},
        attachmentIds: [],
        boundOverlayIds: [],
        stateLayerIds: {},
        componentType: 'nav-bottom-tabs',
        category: 'navigation',
        name: '모바일 하단 탭바',
        bounds: { x: 8, y: 0, width: mobileWidth - 16, height: 68 },
        props: { tabs: tabs || '홈,탐색,활동,설정' },
        zIndex: 30,
      };
      continue;
    }

    // 3. Regular flow nodes -> stacked full-width mobile cards
    const cloned: SandboxNode = JSON.parse(JSON.stringify(orig));
    const newId = nanoid(10);
    cloned.id = newId;
    cloned.parentId = null;
    cloned.compositionRole = 'root';
    cloned.childIds = [];
    cloned.slots = {};
    cloned.attachmentIds = [];
    cloned.boundOverlayIds = [];
    cloned.stateLayerIds = {};

    const isFullBleed =
      cloned.componentType === 'mkt-footer' || cloned.componentType === 'nav-announcement-strip';
    const w = isFullBleed ? mobileWidth : innerWidth;
    const x = isFullBleed ? 0 : padX;
    const h = adaptMobileHeight(cloned, w);

    if (cursorY === 0 && !isFullBleed) cursorY = 16;

    cloned.bounds = { x, y: Math.round(cursorY), width: w, height: h };
    cloned.zIndex = zCounter++;

    newNodes[newId] = cloned;
    newRootIds.push(newId);
    cursorY += h + gapY;
  }

  let finalHeight = Math.max(844, Math.round(cursorY + (bottomTabsNode ? 88 : 28)));
  if (bottomTabsNode) {
    bottomTabsNode.bounds.y = finalHeight - 76;
    newNodes[bottomTabsNode.id] = bottomTabsNode;
    newRootIds.push(bottomTabsNode.id);
    finalHeight = Math.max(finalHeight, bottomTabsNode.bounds.y + 76);
  }

  const mobileId = `ab-mob-${nanoid(6)}`;
  const mobileBoard: ArtboardDocument = {
    id: mobileId,
    name: `${source.name} (모바일)`,
    route: source.route === '/' ? '/m' : `${source.route}-m`,
    preset: 'mobile',
    width: mobileWidth,
    height: finalHeight,
    canvasPosition: computeAutoCanvasPosition(existingArtboards, mobileWidth),
    pairedArtboardId: source.id,
    nodes: newNodes,
    rootNodeIds: newRootIds,
    connectors: [],
    referenceOverlays: [],
  };

  assignHierarchicalMarkIds(mobileBoard);
  return mobileBoard;
}

/**
 * 1-Click Mobile (390px) -> Desktop (1280px) Auto-Expansion Reflow.
 */
export function convertMobileToDesktopArtboard(
  source: ArtboardDocument,
  existingArtboards: ArtboardDocument[],
): ArtboardDocument {
  const desktopWidth = 1280;
  const contentWidth = 1120;
  const padX = 80;
  const gapY = 24;

  const sortedRoots = source.rootNodeIds
    .map((id) => source.nodes[id])
    .filter((n): n is SandboxNode => Boolean(n?.visible && n.category !== 'ux'))
    .sort((a, b) => a.bounds.y - b.bounds.y);

  const newNodes: Record<string, SandboxNode> = {};
  const newRootIds: string[] = [];
  let cursorY = 0;
  let zCounter = 1;

  for (const orig of sortedRoots) {
    if (orig.componentType === 'nav-mobile-header') {
      const navId = nanoid(10);
      const brand = typeof orig.props.title === 'string' ? orig.props.title : source.name;
      newNodes[navId] = {
        ...JSON.parse(JSON.stringify(orig)),
        id: navId,
        parentId: null,
        childIds: [],
        slots: {},
        attachmentIds: [],
        boundOverlayIds: [],
        stateLayerIds: {},
        componentType: 'nav-top-bar',
        category: 'navigation',
        name: '상단 네비게이션',
        bounds: { x: 0, y: 0, width: desktopWidth, height: 64 },
        props: { brand, links: '홈,탐색,요금제,문의', cta: '시작하기' },
        zIndex: 20,
      };
      newRootIds.push(navId);
      cursorY = Math.max(cursorY, 64 + gapY);
      continue;
    }

    if (orig.componentType === 'nav-bottom-tabs') continue;

    const cloned: SandboxNode = JSON.parse(JSON.stringify(orig));
    const newId = nanoid(10);
    cloned.id = newId;
    cloned.parentId = null;
    cloned.childIds = [];
    cloned.slots = {};
    cloned.attachmentIds = [];
    cloned.boundOverlayIds = [];
    cloned.stateLayerIds = {};

    const catalog = getCatalogItem(cloned.componentType);
    const preferredW = catalog?.defaultSize.width ?? contentWidth;
    const w = preferredW >= 760 ? contentWidth : Math.min(contentWidth, Math.max(preferredW, 560));
    const x = Math.round((desktopWidth - w) / 2);
    const h = Math.max(catalog?.defaultSize.height ?? orig.bounds.height, orig.bounds.height);

    if (cursorY === 0) cursorY = 28;
    cloned.bounds = { x: Math.max(padX, x), y: Math.round(cursorY), width: w, height: h };
    cloned.zIndex = zCounter++;

    newNodes[newId] = cloned;
    newRootIds.push(newId);
    cursorY += h + gapY;
  }

  const desktopId = `ab-desk-${nanoid(6)}`;
  const desktopBoard: ArtboardDocument = {
    id: desktopId,
    name: `${source.name.replace(/\s*\(모바일\)$/, '')} (데스크톱)`,
    route: source.route.replace(/-m$/, '') || '/',
    preset: 'desktop',
    width: desktopWidth,
    height: Math.max(860, Math.round(cursorY + 48)),
    foldLineY: 780,
    canvasPosition: computeAutoCanvasPosition(existingArtboards, desktopWidth),
    pairedArtboardId: source.id,
    nodes: newNodes,
    rootNodeIds: newRootIds,
    connectors: [],
    referenceOverlays: [],
  };

  assignHierarchicalMarkIds(desktopBoard);
  return desktopBoard;
}
