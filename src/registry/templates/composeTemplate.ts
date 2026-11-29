import { nanoid } from 'nanoid';
import { autoWireProjectFlows } from '@/engines/auto-apply/autoFlowWiring';
import {
  applyBrandKitToProject,
  createDefaultBrandKit,
  getIndustryContentPack,
} from '@/engines/auto-apply/brandKit';
import { assignHierarchicalMarkIds } from '@/engines/sandbox/markId';
import { getCatalogItem } from '@/registry/catalog';
import { getSectionRecipe } from '@/registry/sections/sectionRecipes';
import { COMMERCE_AND_LOCAL_BLUEPRINTS } from '@/registry/templates/blueprints/commerceAndLocal';
import { DASHBOARDS_AND_DOCS_BLUEPRINTS } from '@/registry/templates/blueprints/dashboardsAndDocs';
import { LANDING_AND_MARKETING_BLUEPRINTS } from '@/registry/templates/blueprints/landingAndMarketing';
import { MOBILE_AND_TABLET_BLUEPRINTS } from '@/registry/templates/blueprints/mobileAndTablet';
import { MULTI_SCREEN_FLOW_BLUEPRINTS } from '@/registry/templates/blueprints/multiScreenFlows';
import { WEB_APPS_CREATIVE_AND_AI_BLUEPRINTS } from '@/registry/templates/blueprints/webAppsCreativeAndAi';
import { WEB_APPS_DEV_AND_UTILITY_BLUEPRINTS } from '@/registry/templates/blueprints/webAppsDevAndUtility';
import { WEB_APPS_PRODUCTIVITY_BLUEPRINTS } from '@/registry/templates/blueprints/webAppsProductivity';
import { getTemplateCopy, type TemplateCopy } from '@/registry/templates/copy';
import { computeAutoCanvasPosition } from '@/registry/templates/multiScreenTemplates';
import { createDefaultDesignSystem } from '@/registry/themes/presets';
import type {
  ArtboardDocument,
  BrandKitConfig,
  SandboxNode,
  StudioProject,
  SurfaceArchetype,
} from '@/types/studio';

export type TemplateGalleryCategory =
  | 'all'
  | 'landing'
  | 'dashboard'
  | 'commerce'
  | 'mobile'
  | 'portfolio'
  | 'local-booking'
  | 'ai-dev'
  | 'event-community'
  | 'tablet-kiosk'
  | 'auth-system'
  | 'flow'
  | 'webapp-productivity'
  | 'webapp-studio';

export type ScreenLayoutShell =
  | 'stack'
  | 'sidebar-left'
  | 'icon-rail'
  | 'facet-sidebar'
  | 'docs-toc'
  | 'split-screen'
  | 'tablet-pos'
  | 'mobile-app'
  | 'app-3pane'
  | 'studio-workbench'
  | 'ai-canvas'
  | 'ide-workbench'
  | 'player-app';

export interface ScreenShellConfig {
  sidebarWorkspace?: string;
  sidebarItems?: string;
  sidebarComponent?:
    | 'nav-sidebar'
    | 'nav-icon-rail'
    | 'commerce-facet-sidebar'
    | 'data-tree-view'
    | 'webapp-source-notebook'
    | 'webapp-prompt-presets';
  sidebarWidth?: number;
  sidebarProps?: Record<string, unknown>;
  middlePaneComponent?: string;
  middlePaneWidth?: number;
  middlePaneProps?: Record<string, unknown>;
  middlePaneName?: string;
  rightRailComponent?: string;
  rightRailWidth?: number;
  rightRailProps?: Record<string, unknown>;
  rightRailName?: string;
  splitLeftComponent?: string;
  splitLeftProps?: Record<string, unknown>;
  bottomDockComponent?: string;
  bottomDockHeight?: number;
  bottomDockProps?: Record<string, unknown>;
  bottomDockName?: string;
  topNavId?: string;
  pinnedBottomId?: string;
}

export interface DeclarativeScreenSpec {
  name: string;
  route: string;
  preset: 'desktop' | 'tablet' | 'mobile';
  width?: number;
  layoutShell?: ScreenLayoutShell;
  shellConfig?: ScreenShellConfig;
  sectionIds: string[];
  gap?: number;
}

export interface DeclarativeTemplateBlueprint {
  id: string;
  name: string;
  koName: string;
  description: string;
  badge: string;
  category: Exclude<TemplateGalleryCategory, 'all'>;
  industryId: string;
  themePresetId: string;
  surfaceArchetype?: SurfaceArchetype;
  brandName?: string;
  tags?: string[];
  screens: DeclarativeScreenSpec[];
}

function createShellNode(
  componentType: string,
  bounds: { x: number; y: number; width: number; height: number },
  zIndex: number,
  props: Record<string, unknown> = {},
  nameOverride?: string,
): SandboxNode {
  const item = getCatalogItem(componentType);
  return {
    id: nanoid(10),
    markId: 'B-00',
    componentType,
    category: item?.category ?? 'navigation',
    name: nameOverride ?? item?.koName ?? componentType,
    parentId: null,
    compositionRole: 'root',
    activeStatePreview: 'default',
    childIds: [],
    slots: {},
    attachmentIds: [],
    boundOverlayIds: [],
    stateLayerIds: {},
    containerMode: item?.defaultContainerMode ?? 'none',
    bounds,
    zIndex,
    locked: false,
    visible: true,
    opacity: 1,
    variant: item?.defaultVariant ?? 'default',
    props: { ...(item?.defaultProps ?? {}), ...props },
    ux: {
      emphasis: 'supporting',
      states: [],
      interactions: [],
      gestures: [],
      motion: 'none',
      responsive: {
        mobileBehavior: componentType.includes('sidebar') ? 'collapse-drawer' : 'auto-adapt',
        sticky: 'none',
      },
    },
  };
}

const DATA_STATE_TYPES = new Set([
  'data-table',
  'chart-area',
  'chart-line',
  'chart-bar',
  'chart-donut',
  'saas-kanban',
  'commerce-product-grid',
  'webapp-notion-db',
  'webapp-sql-grid',
  'webapp-log-stream',
  'webapp-mail-list',
]);

const STREAMING_STATE_TYPES = new Set([
  'webapp-vibe-preview',
  'webapp-ai-doc-canvas',
  'webapp-audio-transcript',
  'webapp-channel-chat',
  'webapp-chatbot-simulator',
]);

function snap8(v: number): number {
  return Math.round(v / 8) * 8;
}

function snapNodeToGrid(node: SandboxNode, artboardWidth: number): void {
  const isFullWidth = node.bounds.x === 0 && node.bounds.width >= artboardWidth - 2;
  node.bounds.x = Math.max(0, snap8(node.bounds.x));
  node.bounds.y = Math.max(0, snap8(node.bounds.y));
  if (isFullWidth) {
    node.bounds.x = 0;
    node.bounds.width = artboardWidth;
  } else {
    node.bounds.width = Math.max(48, snap8(node.bounds.width));
    if (node.bounds.x + node.bounds.width > artboardWidth) {
      node.bounds.width = Math.max(48, snap8(artboardWidth - node.bounds.x));
    }
  }
  node.bounds.height = Math.max(32, snap8(node.bounds.height));
}

/** "1. 로그인" → "로그인" */
function cleanScreenTitle(name: string): string {
  return name.replace(/^\s*\d+\.\s*/, '').trim();
}

const HERO_TYPES = new Set(['mkt-hero-split', 'mkt-hero-centered']);

/**
 * Writes the template's own copy over the generic industry copy the brand kit applied:
 * hero text on the entry screen, and a real page title per screen instead of the same
 * "매출 및 성장 대시보드" on every page.
 */
function applyTemplateCopy(
  boards: ArtboardDocument[],
  screens: DeclarativeScreenSpec[],
  brand: string,
  copy: TemplateCopy | undefined,
  includeHeroCopy: boolean,
): void {
  boards.forEach((ab, idx) => {
    const spec = screens[idx];
    const screenCopy = spec ? copy?.screens?.[spec.name] : undefined;
    const title = screenCopy?.title?.trim() || cleanScreenTitle(spec?.name ?? ab.name);
    const isEntry = idx === 0;
    let heroDone = false;

    for (const node of Object.values(ab.nodes)) {
      const t = node.componentType;
      if (t === 'nav-page-header') {
        node.props.title = title;
        node.props.breadcrumb = `${brand} / ${title}`;
        if (screenCopy?.subtitle) node.props.subtitle = screenCopy.subtitle;
        else if (!isEntry) node.props.subtitle = '';
      } else if (t === 'nav-mobile-header') {
        node.props.title = isEntry ? brand : title;
      }

      if (!includeHeroCopy || !copy) continue;
      if (HERO_TYPES.has(t) && !heroDone && isEntry) {
        heroDone = true;
        node.props.headline = copy.headline;
        node.props.subcopy = copy.subcopy;
        node.props.subtitle = copy.subcopy;
        if (copy.eyebrow) node.props.eyebrow = copy.eyebrow;
        if (copy.ctaPrimary) {
          node.props.primaryCta = copy.ctaPrimary;
          node.props.ctaPrimary = copy.ctaPrimary;
          node.props.cta = copy.ctaPrimary;
        }
        if (copy.ctaSecondary) {
          node.props.secondaryCta = copy.ctaSecondary;
          node.props.ctaSecondary = copy.ctaSecondary;
        }
      } else if (t === 'media-carousel' && isEntry) {
        node.props.title = copy.headline;
        node.props.subtitle = copy.subcopy;
      } else if (t === 'mobile-onboarding-card') {
        node.props.title = copy.headline;
        node.props.subtitle = copy.subcopy;
        if (copy.ctaPrimary) node.props.cta = copy.ctaPrimary;
      } else if (t === 'nav-top-bar' && copy.ctaPrimary) {
        node.props.cta = copy.ctaPrimary;
      }
    }
  });
}

export function buildArtboardFromSections(
  spec: DeclarativeScreenSpec,
  existingArtboards: ArtboardDocument[],
  isEntryScreen: boolean,
): ArtboardDocument {
  const width =
    spec.width ?? (spec.preset === 'mobile' ? 390 : spec.preset === 'tablet' ? 1024 : 1280);
  const shell: ScreenLayoutShell =
    spec.layoutShell ?? (spec.preset === 'mobile' ? 'mobile-app' : 'stack');
  const gap = snap8(
    spec.gap ?? (spec.preset === 'mobile' ? 16 : spec.preset === 'tablet' ? 24 : 24),
  );
  const nodes: Record<string, SandboxNode> = {};
  const rootNodeIds: string[] = [];

  const pushNode = (node: SandboxNode) => {
    if (DATA_STATE_TYPES.has(node.componentType) && node.ux.states.length === 0) {
      node.ux = {
        ...node.ux,
        states: ['loading-skeleton', 'empty-state'],
      };
    } else if (STREAMING_STATE_TYPES.has(node.componentType) && node.ux.states.length === 0) {
      node.ux = {
        ...node.ux,
        states: ['streaming', 'loading-skeleton'],
      };
    }
    nodes[node.id] = node;
    rootNodeIds.push(node.id);
    return node;
  };

  let zIndex = 1;

  // Separate top navigation if this is a structured multi-column shell
  const isMultiColShell =
    shell === 'sidebar-left' ||
    shell === 'icon-rail' ||
    shell === 'facet-sidebar' ||
    shell === 'docs-toc' ||
    shell === 'split-screen' ||
    shell === 'tablet-pos' ||
    shell === 'app-3pane' ||
    shell === 'studio-workbench' ||
    shell === 'ai-canvas' ||
    shell === 'ide-workbench' ||
    shell === 'player-app';

  let topNavHeight = 0;
  let bodySectionIds = [...spec.sectionIds];

  // Always extract mobile bottom tabs so they pin strictly to the bottom of the viewport
  let pinnedBottomSectionId: string | null = spec.shellConfig?.pinnedBottomId ?? null;
  if (spec.preset === 'mobile' || shell === 'mobile-app') {
    const tabIdx = bodySectionIds.findIndex((id) => id === 'sec-mob-bottom-tabs');
    if (tabIdx >= 0) {
      pinnedBottomSectionId = bodySectionIds[tabIdx];
      bodySectionIds.splice(tabIdx, 1);
    }
  }

  if (isMultiColShell) {
    const firstId = bodySectionIds[0];
    const explicitTopId = spec.shellConfig?.topNavId;
    const topId =
      explicitTopId === 'none'
        ? null
        : (explicitTopId ??
          (firstId && firstId.startsWith('sec-nav')
            ? firstId
            : shell === 'icon-rail'
              ? null
              : 'sec-nav-top'));

    if (firstId && firstId === topId) {
      bodySectionIds = bodySectionIds.slice(1);
    }

    if (topId) {
      const topRecipe = getSectionRecipe(topId);
      if (topRecipe) {
        const builtTop = topRecipe.buildNodes(width);
        if (builtTop.length > 0) {
          const minY = Math.min(...builtTop.map((n) => n.bounds.y));
          const maxB = Math.max(...builtTop.map((n) => n.bounds.y + n.bounds.height));
          for (const node of builtTop) {
            node.bounds.y = snap8(node.bounds.y - minY);
            node.bounds.height = snap8(node.bounds.height);
            node.zIndex = Math.max(node.zIndex, 20);
            pushNode(node);
          }
          topNavHeight = Math.max(48, snap8(maxB - minY));
        }
      }
    }
  }

  // Determine main content horizontal region for multi-column shells (8px-aligned)
  let mainOffsetX = 0;
  let mainBuildWidth = width;
  let leftColWidth = 0;
  let midColWidth = 0;
  let rightColWidth = 0;
  const gutter = 16;

  if (shell === 'sidebar-left') {
    leftColWidth = snap8(spec.shellConfig?.sidebarWidth ?? (spec.preset === 'tablet' ? 216 : 240));
    mainOffsetX = leftColWidth;
    mainBuildWidth = width - leftColWidth;
  } else if (shell === 'icon-rail') {
    leftColWidth = snap8(spec.shellConfig?.sidebarWidth ?? 64);
    mainOffsetX = leftColWidth;
    mainBuildWidth = width - leftColWidth;
  } else if (shell === 'facet-sidebar') {
    leftColWidth = snap8(spec.shellConfig?.sidebarWidth ?? 264);
    mainOffsetX = leftColWidth;
    mainBuildWidth = width - leftColWidth;
  } else if (shell === 'docs-toc') {
    leftColWidth = snap8(spec.shellConfig?.sidebarWidth ?? 232);
    rightColWidth = snap8(spec.shellConfig?.rightRailWidth ?? 216);
    mainOffsetX = leftColWidth;
    mainBuildWidth = width - leftColWidth - rightColWidth;
  } else if (shell === 'split-screen') {
    leftColWidth = snap8(spec.shellConfig?.sidebarWidth ?? Math.round(width * 0.42));
    mainOffsetX = leftColWidth;
    mainBuildWidth = width - leftColWidth;
  } else if (shell === 'tablet-pos') {
    rightColWidth = spec.shellConfig?.rightRailComponent
      ? snap8(spec.shellConfig.rightRailWidth ?? 336)
      : 0;
    mainOffsetX = 0;
    mainBuildWidth = width - rightColWidth;
  } else if (shell === 'app-3pane') {
    leftColWidth = snap8(spec.shellConfig?.sidebarWidth ?? 224);
    midColWidth = spec.shellConfig?.middlePaneComponent
      ? snap8(spec.shellConfig.middlePaneWidth ?? 320)
      : 0;
    rightColWidth = spec.shellConfig?.rightRailComponent
      ? snap8(spec.shellConfig.rightRailWidth ?? 288)
      : 0;
    mainOffsetX = leftColWidth + midColWidth;
    mainBuildWidth = width - leftColWidth - midColWidth - rightColWidth;
  } else if (shell === 'studio-workbench') {
    leftColWidth = snap8(spec.shellConfig?.sidebarWidth ?? 216);
    rightColWidth = snap8(spec.shellConfig?.rightRailWidth ?? 264);
    mainOffsetX = leftColWidth;
    mainBuildWidth = width - leftColWidth - rightColWidth;
  } else if (shell === 'ai-canvas') {
    leftColWidth = snap8(spec.shellConfig?.sidebarWidth ?? 224);
    rightColWidth = snap8(spec.shellConfig?.rightRailWidth ?? 520);
    mainOffsetX = leftColWidth;
    mainBuildWidth = width - leftColWidth - rightColWidth;
  } else if (shell === 'ide-workbench') {
    leftColWidth = snap8(spec.shellConfig?.sidebarWidth ?? 232);
    rightColWidth = spec.shellConfig?.rightRailComponent
      ? snap8(spec.shellConfig.rightRailWidth ?? 440)
      : 0;
    mainOffsetX = leftColWidth;
    mainBuildWidth = width - leftColWidth - rightColWidth;
  } else if (shell === 'player-app') {
    leftColWidth = snap8(spec.shellConfig?.sidebarWidth ?? 224);
    rightColWidth = spec.shellConfig?.rightRailComponent
      ? snap8(spec.shellConfig.rightRailWidth ?? 288)
      : 0;
    mainOffsetX = leftColWidth;
    mainBuildWidth = width - leftColWidth - rightColWidth;
  }

  const shellRightComp = shell === 'tablet-pos' ? spec.shellConfig?.rightRailComponent : undefined;

  // Render main body sections vertically inside [mainOffsetX .. mainOffsetX + mainBuildWidth]
  let cursorY = isMultiColShell ? topNavHeight + 24 : 0;

  for (let i = 0; i < bodySectionIds.length; i++) {
    const recipe = getSectionRecipe(bodySectionIds[i]);
    if (!recipe) continue;
    const rawBuilt = recipe.buildNodes(mainBuildWidth);
    const built = shellRightComp
      ? rawBuilt.filter(
          (n) =>
            n.componentType !== shellRightComp &&
            !(
              shellRightComp === 'commerce-kiosk-order-tray' &&
              n.componentType === 'commerce-cart-summary'
            ),
        )
      : rawBuilt;
    if (built.length === 0) continue;

    const minY = Math.min(...built.map((n) => n.bounds.y));
    const maxB = Math.max(...built.map((n) => n.bounds.y + n.bounds.height));
    const sectionH = Math.max(32, snap8(maxB - minY));
    const isFlushTop =
      !isMultiColShell &&
      i === 0 &&
      (recipe.id.startsWith('sec-nav') || recipe.id === 'sec-footer-standard');

    if (!isMultiColShell && i === 0 && !isFlushTop) {
      cursorY = spec.preset === 'mobile' ? 16 : 24;
    }

    for (const node of built) {
      const minLeft = isMultiColShell ? mainOffsetX + 16 : 0;
      node.bounds.x = Math.max(minLeft, Math.round(node.bounds.x + mainOffsetX));
      node.bounds.y = snap8(cursorY + (node.bounds.y - minY));
      const maxRight = mainOffsetX + mainBuildWidth - (isMultiColShell ? 16 : 0);
      if (isMultiColShell && node.bounds.x + node.bounds.width > maxRight) {
        node.bounds.width = Math.max(160, maxRight - node.bounds.x);
      }
      snapNodeToGrid(node, width);
      node.zIndex = Math.max(node.zIndex, zIndex++);
      pushNode(node);
    }

    cursorY = snap8(cursorY + sectionH + (isFlushTop ? 16 : gap));
  }

  const bottomTabNodes = pinnedBottomSectionId
    ? (getSectionRecipe(pinnedBottomSectionId)?.buildNodes(width) ?? [])
    : [];
  const bottomTabH =
    bottomTabNodes.length > 0 ? snap8(Math.max(...bottomTabNodes.map((n) => n.bounds.height))) : 0;

  const bottomDockComp =
    spec.shellConfig?.bottomDockComponent ??
    (shell === 'player-app' ? 'media-audio-player' : undefined);
  const bottomDockH = bottomDockComp
    ? snap8(spec.shellConfig?.bottomDockHeight ?? (shell === 'player-app' ? 96 : 168))
    : 0;

  let totalHeight: number;
  if (spec.preset === 'mobile') {
    const needed = cursorY + (bottomTabH > 0 ? bottomTabH + 16 : 24);
    const compactMinH = bottomTabH > 0 ? Math.min(720, Math.max(600, needed)) : 720;
    totalHeight = snap8(Math.max(compactMinH, needed));
  } else {
    const minH = spec.preset === 'tablet' ? 768 : 880;
    const bottomReserve = bottomDockH > 0 ? bottomDockH + 32 : 24;
    totalHeight = snap8(Math.max(minH, cursorY + bottomReserve));
  }

  for (const tabNode of bottomTabNodes) {
    tabNode.bounds.x = 0;
    tabNode.bounds.width = width;
    tabNode.bounds.height = snap8(tabNode.bounds.height);
    tabNode.bounds.y = Math.max(cursorY + 8, totalHeight - tabNode.bounds.height);
    tabNode.zIndex = 25;
    pushNode(tabNode);
  }

  const bottomDockY = bottomDockH > 0 ? snap8(totalHeight - bottomDockH - 8) : totalHeight;
  const railH = Math.max(
    424,
    snap8((bottomDockH > 0 ? bottomDockY - 8 : totalHeight) - topNavHeight),
  );

  // Helper for left rail injection across Web App shells
  const pushLeftRail = (defaultComp: string, defaultLabel: string) => {
    const comp = spec.shellConfig?.sidebarComponent ?? defaultComp;
    const isFlushRail = comp === 'nav-sidebar' || comp === 'nav-icon-rail';
    const bounds = isFlushRail
      ? { x: 0, y: topNavHeight, width: leftColWidth, height: railH }
      : {
          x: 16,
          y: topNavHeight + 24,
          width: snap8(leftColWidth - 24),
          height: snap8(Math.min(680, railH - 40)),
        };
    pushNode(
      createShellNode(
        comp,
        bounds,
        12,
        {
          ...(spec.shellConfig?.sidebarWorkspace
            ? comp === 'data-tree-view'
              ? { title: spec.shellConfig.sidebarWorkspace }
              : { workspace: spec.shellConfig.sidebarWorkspace }
            : {}),
          ...(spec.shellConfig?.sidebarItems ? { items: spec.shellConfig.sidebarItems } : {}),
          ...(spec.shellConfig?.sidebarProps ?? {}),
        },
        defaultLabel,
      ),
    );
  };

  // Inject structural shell chrome
  if (shell === 'sidebar-left') {
    pushLeftRail('nav-sidebar', '좌측 워크스페이스 사이드바');
  } else if (shell === 'icon-rail') {
    pushNode(
      createShellNode(
        'nav-icon-rail',
        { x: 0, y: topNavHeight, width: leftColWidth, height: railH },
        12,
        {},
        '좌측 아이콘 레일',
      ),
    );
  } else if (shell === 'facet-sidebar') {
    pushNode(
      createShellNode(
        'commerce-facet-sidebar',
        {
          x: 16,
          y: topNavHeight + 24,
          width: snap8(leftColWidth - 24),
          height: snap8(Math.min(624, railH - 40)),
        },
        10,
        {},
        '카탈로그 필터 사이드바',
      ),
    );
  } else if (shell === 'docs-toc') {
    pushNode(
      createShellNode(
        spec.shellConfig?.sidebarComponent ?? 'data-tree-view',
        {
          x: 16,
          y: topNavHeight + 24,
          width: snap8(leftColWidth - 24),
          height: snap8(Math.min(640, railH - 40)),
        },
        10,
        { title: spec.shellConfig?.sidebarWorkspace ?? '문서 탐색' },
        '문서 계층 트리',
      ),
    );
    pushNode(
      createShellNode(
        spec.shellConfig?.rightRailComponent ?? 'nav-toc',
        {
          x: snap8(width - rightColWidth + 8),
          y: topNavHeight + 24,
          width: snap8(rightColWidth - 24),
          height: 304,
        },
        10,
        spec.shellConfig?.rightRailProps ?? {},
        '문서 목차 (TOC)',
      ),
    );
  } else if (shell === 'split-screen') {
    const leftComp = spec.shellConfig?.splitLeftComponent ?? 'media-map-explorer';
    pushNode(
      createShellNode(
        leftComp,
        {
          x: 16,
          y: topNavHeight + 24,
          width: snap8(leftColWidth - gutter - 16),
          height: snap8(Math.min(680, railH - 40)),
        },
        8,
        spec.shellConfig?.splitLeftProps ?? {},
      ),
    );
  } else if (shell === 'tablet-pos' && rightColWidth > 0 && spec.shellConfig?.rightRailComponent) {
    pushNode(
      createShellNode(
        spec.shellConfig.rightRailComponent,
        {
          x: snap8(width - rightColWidth + 8),
          y: topNavHeight + 24,
          width: snap8(rightColWidth - 24),
          height: snap8(Math.min(624, railH - 40)),
        },
        10,
        spec.shellConfig.rightRailProps ?? {},
      ),
    );
  } else if (shell === 'app-3pane') {
    pushLeftRail('nav-sidebar', '좌측 워크스페이스 네비게이션');
    if (midColWidth > 0 && spec.shellConfig?.middlePaneComponent) {
      pushNode(
        createShellNode(
          spec.shellConfig.middlePaneComponent,
          {
            x: snap8(leftColWidth + 16),
            y: topNavHeight + 24,
            width: snap8(midColWidth - 24),
            height: snap8(Math.min(720, railH - 40)),
          },
          10,
          spec.shellConfig.middlePaneProps ?? {},
          spec.shellConfig.middlePaneName ?? '중앙 목록 패널',
        ),
      );
    }
    if (rightColWidth > 0 && spec.shellConfig?.rightRailComponent) {
      pushNode(
        createShellNode(
          spec.shellConfig.rightRailComponent,
          {
            x: snap8(width - rightColWidth + 8),
            y: topNavHeight + 24,
            width: snap8(rightColWidth - 24),
            height: snap8(Math.min(720, railH - 40)),
          },
          10,
          spec.shellConfig.rightRailProps ?? {},
          spec.shellConfig.rightRailName ?? '우측 상세 인스펙터',
        ),
      );
    }
  } else if (shell === 'studio-workbench') {
    pushLeftRail('nav-sidebar', '좌측 스튜디오 툴 · 레이어');
    pushNode(
      createShellNode(
        spec.shellConfig?.rightRailComponent ?? 'webapp-inspector-panel',
        {
          x: snap8(width - rightColWidth + 8),
          y: topNavHeight + 24,
          width: snap8(rightColWidth - 24),
          height: snap8(Math.min(680, railH - 40)),
        },
        10,
        spec.shellConfig?.rightRailProps ?? {},
        spec.shellConfig?.rightRailName ?? '우측 속성 인스펙터',
      ),
    );
  } else if (shell === 'ai-canvas') {
    pushLeftRail('nav-sidebar', '좌측 대화 · 소스 탐색');
    pushNode(
      createShellNode(
        spec.shellConfig?.rightRailComponent ?? 'webapp-vibe-preview',
        {
          x: snap8(width - rightColWidth + 8),
          y: topNavHeight + 24,
          width: snap8(rightColWidth - 24),
          height: snap8(Math.min(720, railH - 40)),
        },
        10,
        spec.shellConfig?.rightRailProps ?? {},
        spec.shellConfig?.rightRailName ?? '우측 라이브 아티팩트 · 프리뷰',
      ),
    );
  } else if (shell === 'ide-workbench') {
    pushLeftRail('data-tree-view', '좌측 파일 · 스키마 트리');
    if (rightColWidth > 0 && spec.shellConfig?.rightRailComponent) {
      pushNode(
        createShellNode(
          spec.shellConfig.rightRailComponent,
          {
            x: snap8(width - rightColWidth + 8),
            y: topNavHeight + 24,
            width: snap8(rightColWidth - 24),
            height: snap8(Math.min(680, railH - 40)),
          },
          10,
          spec.shellConfig.rightRailProps ?? {},
          spec.shellConfig.rightRailName ?? '우측 실행 결과 · 응답',
        ),
      );
    }
  } else if (shell === 'player-app') {
    pushLeftRail('nav-sidebar', '좌측 라이브러리 · 재생목록');
    if (rightColWidth > 0 && spec.shellConfig?.rightRailComponent) {
      pushNode(
        createShellNode(
          spec.shellConfig.rightRailComponent,
          {
            x: snap8(width - rightColWidth + 8),
            y: topNavHeight + 24,
            width: snap8(rightColWidth - 24),
            height: snap8(Math.min(680, railH - 40)),
          },
          10,
          spec.shellConfig.rightRailProps ?? {},
          spec.shellConfig.rightRailName ?? '우측 대기열 · 컨트롤',
        ),
      );
    }
  }

  // Bottom pinned dock for player-app / studio-workbench (timeline, media bar, console)
  if (bottomDockComp && bottomDockH > 0) {
    pushNode(
      createShellNode(
        bottomDockComp,
        {
          x: 16,
          y: bottomDockY,
          width: snap8(width - 32),
          height: bottomDockH,
        },
        18,
        spec.shellConfig?.bottomDockProps ?? {},
        spec.shellConfig?.bottomDockName ?? '하단 고정 컨트롤 바',
      ),
    );
  }

  const ab: ArtboardDocument = {
    id: `ab-${nanoid(7)}`,
    name: spec.name,
    route: spec.route,
    preset: spec.preset,
    width,
    height: totalHeight,
    foldLineY: spec.preset === 'desktop' ? 780 : undefined,
    canvasPosition: computeAutoCanvasPosition(existingArtboards, width),
    isEntryScreen,
    nodes,
    rootNodeIds,
    connectors: [],
    referenceOverlays: [],
  };
  assignHierarchicalMarkIds(ab);
  return ab;
}

export function buildProjectFromBlueprint(
  bp: DeclarativeTemplateBlueprint,
  brandKitOverride?: Partial<BrandKitConfig>,
): StudioProject {
  const builtBoards: ArtboardDocument[] = [];
  bp.screens.forEach((screen, idx) => {
    // Desktop admin screens read as real back-offices with a workspace sidebar
    const wantsSidebar =
      bp.category === 'dashboard' &&
      screen.preset === 'desktop' &&
      !screen.layoutShell &&
      screen.sectionIds.includes('sec-page-header-actions');
    const resolvedScreen: DeclarativeScreenSpec = wantsSidebar
      ? { ...screen, layoutShell: 'sidebar-left' }
      : screen;
    const ab = buildArtboardFromSections(resolvedScreen, builtBoards, idx === 0);
    builtBoards.push(ab);
  });

  const artboards: Record<string, ArtboardDocument> = {};
  for (const ab of builtBoards) artboards[ab.id] = ab;

  const pack = getIndustryContentPack(brandKitOverride?.industryId ?? bp.industryId);
  const ds = createDefaultDesignSystem(bp.themePresetId);
  if (bp.surfaceArchetype) ds.surfaceArchetype = bp.surfaceArchetype;

  const copy = getTemplateCopy(bp.id);
  const sameIndustry =
    !brandKitOverride?.industryId || brandKitOverride.industryId === bp.industryId;
  const resolvedBrand =
    brandKitOverride?.brandName?.trim() || copy?.brand || bp.brandName?.trim() || pack.brandSample;
  const resolvedTagline =
    brandKitOverride?.tagline?.trim() || (sameIndustry ? copy?.tagline : undefined) || pack.tagline;

  const project: StudioProject = {
    schemaVersion: '2.0.0',
    id: `proj-${bp.id}-${nanoid(5)}`,
    name: brandKitOverride?.brandName || bp.koName,
    description: brandKitOverride?.tagline || bp.description,
    targetAudience: `${pack.label} 사용자`,
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: builtBoards[0].id,
    artboards,
    screenFlows: [],
    designSystem: ds,
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };

  const brandKit: BrandKitConfig = {
    ...createDefaultBrandKit(bp.industryId),
    ...brandKitOverride,
    brandName: resolvedBrand,
    tagline: resolvedTagline,
    accentColor: brandKitOverride?.accentColor ?? ds.palette.accent,
    darkMode:
      brandKitOverride?.darkMode ??
      (ds.palette.background.startsWith('#0') || ds.palette.background.startsWith('#1')),
  };

  applyBrandKitToProject(project, brandKit, {
    applyPalette: Boolean(brandKitOverride?.accentColor),
    overwriteManual: true,
    updateMeta: Boolean(brandKitOverride?.brandName),
  });

  applyTemplateCopy(builtBoards, bp.screens, resolvedBrand, copy, sameIndustry);

  // Pick a hero illustration that matches the template's mood
  const entryAb = builtBoards[0];
  if (entryAb) {
    const wantsMobileHero =
      bp.id.includes('mobile-app') || bp.id.includes('app-launch') || bp.id.includes('app-qr');
    const wantsEditorialHero =
      bp.themePresetId === 'editorial-paper' ||
      bp.themePresetId === 'swiss-grid' ||
      bp.themePresetId === 'noir-editorial' ||
      bp.themePresetId === 'wedding-ivory' ||
      bp.id.includes('editorial') ||
      bp.id.includes('brand-story');
    for (const node of Object.values(entryAb.nodes)) {
      if (node.componentType === 'mkt-hero-split') {
        if (wantsMobileHero) node.props.visualKind = 'mobile-app';
        else if (wantsEditorialHero) node.props.visualKind = 'editorial';
        break;
      }
    }
  }

  if (builtBoards.length > 1) {
    project.screenFlows = autoWireProjectFlows(project);
    // Guarantee zero orphan screens (every artboard has at least one incoming or outgoing flow)
    for (let i = 0; i < builtBoards.length; i++) {
      const ab = builtBoards[i];
      const connected = project.screenFlows.some(
        (f) => f.fromArtboardId === ab.id || f.toArtboardId === ab.id,
      );
      if (!connected) {
        const peer = i === 0 ? builtBoards[1] : builtBoards[i - 1];
        const fromAb = i === 0 ? ab : peer;
        const toAb = i === 0 ? peer : ab;
        project.screenFlows.push({
          id: `sf-auto-${i + 1}`,
          fromArtboardId: fromAb.id,
          fromNodeId: '*',
          toArtboardId: toAb.id,
          trigger: 'click',
          transition: 'slide-left',
          label: `${fromAb.name} → ${toAb.name}`,
        });
      }
    }
  }

  return project;
}

/**
 * 62 Declarative Full-Page & Multi-Screen Templates across all Korean & global domains.
 * Combined with the 14 hand-crafted originals in starterTemplates.ts -> 76+ rich visual templates!
 */
export const DECLARATIVE_TEMPLATE_BLUEPRINTS: DeclarativeTemplateBlueprint[] = [
  // ======================== 1. LANDING & SAAS (10) ========================
  {
    id: 'tpl-saas-bento-launch',
    name: 'SaaS Bento Product Launch',
    koName: 'SaaS 벤토 프로덕트 랜딩',
    description: '공지 배너 · 중앙 히어로 · 고객사 로고 · 벤토 기능 · 3단 요금제 · FAQ · 푸터',
    badge: '랜딩 인기',
    category: 'landing',
    industryId: 'saas',
    themePresetId: 'clean-saas',
    surfaceArchetype: 'clean-hairline',
    screens: [
      {
        name: '랜딩 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-announce-top',
          'sec-hero-centered',
          'sec-logo-cloud',
          'sec-feature-bento',
          'sec-pricing-3tier',
          'sec-faq-accordion',
          'sec-footer-cta-combo',
        ],
      },
    ],
  },
  {
    id: 'tpl-ai-startup-dark',
    name: 'AI Startup Dark Landing',
    koName: 'AI 스타트업 다크 랜딩',
    description: '다크 모드 영상 쇼케이스 히어로 + AI 프롬프트 체험 + 요금제 + CTA',
    badge: 'AI 다크',
    category: 'landing',
    industryId: 'ai',
    themePresetId: 'midnight-slate',
    surfaceArchetype: 'glass-depth',
    screens: [
      {
        name: 'AI 런칭 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-video',
          'sec-logo-cloud',
          'sec-ai-prompt-hub',
          'sec-feature-bento',
          'sec-pricing-3tier',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-app-download-promo',
    name: 'Mobile App Showcase Web',
    koName: '모바일 앱 출시 소개 페이지',
    description: '스플릿 히어로 · 핵심 숫자 띠 · 3단계 이용법 · 고객 후기 · QR 다운로드',
    badge: '앱 홍보',
    category: 'landing',
    industryId: 'fintech',
    themePresetId: 'fintech-crisp',
    surfaceArchetype: 'soft-card',
    screens: [
      {
        name: '앱 소개',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-split',
          'sec-feature-stats',
          'sec-feature-steps',
          'sec-testimonials',
          'sec-footer-qr-link',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-waitlist-prelaunch',
    name: 'Pre-Launch Waitlist',
    koName: '신규 서비스 사전예약 (Waitlist)',
    description: '카운트다운 타이머 + 이메일 사전알림 등록 + 핵심 3대 특장점',
    badge: '사전예약',
    category: 'landing',
    industryId: 'ai',
    themePresetId: 'sunset-creator',
    surfaceArchetype: 'soft-card',
    screens: [
      {
        name: '사전예약',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-countdown',
          'sec-newsletter-box',
          'sec-feature-bento',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-b2b-enterprise-cloud',
    name: 'B2B Enterprise Cloud',
    koName: 'B2B 엔터프라이즈 솔루션 소개',
    description: '신뢰감 있는 코발트 블루 + 비교표 + 고객사 후기 + 도입 문의 폼',
    badge: 'B2B 영업',
    category: 'landing',
    industryId: 'saas',
    themePresetId: 'cobalt-pro',
    surfaceArchetype: 'clean-hairline',
    screens: [
      {
        name: '솔루션 소개',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-split',
          'sec-logo-cloud',
          'sec-feature-stats',
          'sec-pricing-comparison',
          'sec-contact-form',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-editorial-brand-story',
    name: 'Editorial Brand Story',
    koName: '브랜드 스토리 에디토리얼 랜딩',
    description: '따뜻한 페이퍼 톤의 매거진형 브랜드 소개 · 비포/애프터 · 후기',
    badge: '감성 브랜드',
    category: 'landing',
    industryId: 'cafe',
    themePresetId: 'editorial-paper',
    surfaceArchetype: 'editorial-paper',
    screens: [
      {
        name: '브랜드 스토리',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-split',
          'sec-feature-editorial',
          'sec-feature-before-after',
          'sec-testimonials',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-neo-brutal-launch',
    name: 'Neo-Brutal Studio Launch',
    koName: '네오 브루탈 크리에이티브 랜딩',
    description: '개성 강한 테두리와 하드 섀도우로 시선을 끄는 스튜디오·툴 런칭',
    badge: '브루탈',
    category: 'landing',
    industryId: 'portfolio',
    themePresetId: 'neo-brutalist',
    surfaceArchetype: 'neo-brutal',
    screens: [
      {
        name: '스튜디오 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-announce-top',
          'sec-hero-centered',
          'sec-feature-3cards',
          'sec-pricing-3tier',
          'sec-footer-cta-combo',
        ],
      },
    ],
  },
  {
    id: 'tpl-devtools-cloud-landing',
    name: 'Developer Infrastructure Landing',
    koName: '개발자 API · 클라우드 랜딩',
    description: '다크 인프라 무드 + API 플레이그라운드 체험 + 상태 보드 + 요금제',
    badge: '개발자',
    category: 'landing',
    industryId: 'devtools',
    themePresetId: 'forest-night',
    surfaceArchetype: 'clean-hairline',
    screens: [
      {
        name: '클라우드 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-centered',
          'sec-dev-api-terminal',
          'sec-dev-deploy-health',
          'sec-pricing-3tier',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-edtech-bootcamp-landing',
    name: 'Online Class & Bootcamp Landing',
    koName: '온라인 강의 · 부트캠프 모집 랜딩',
    description: '강의 소개 · 커리큘럼 · 수강생 성과 숫자 · 수강 후기 · 수강 패스',
    badge: '강의 모집',
    category: 'landing',
    industryId: 'edtech',
    themePresetId: 'edtech-fresh',
    surfaceArchetype: 'soft-card',
    screens: [
      {
        name: '클래스 소개',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-announce-top',
          'sec-hero-split',
          'sec-feature-stats',
          'sec-course-curriculum',
          'sec-testimonials',
          'sec-pricing-3tier',
          'sec-faq-accordion',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-nordic-minimal-saas',
    name: 'Nordic Minimal Web App',
    koName: '노르딕 아이스 클린 웹 랜딩',
    description: '시원한 아이스 블루와 여백으로 완성한 깔끔한 클라우드 서비스 소개',
    badge: '미니멀',
    category: 'landing',
    industryId: 'saas',
    themePresetId: 'nordic-ice',
    surfaceArchetype: 'soft-card',
    screens: [
      {
        name: '홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-centered',
          'sec-feature-steps',
          'sec-feature-bento',
          'sec-footer-cta-combo',
        ],
      },
    ],
  },

  // ======================== 2. DASHBOARD & ADMIN (8) ========================
  {
    id: 'tpl-admin-revenue-pro',
    name: 'Revenue Analytics Admin',
    koName: '매출 · 마케팅 분석 어드민',
    description: 'KPI 4열 + 영역/도넛 차트 + 채널 퍼널 + 고객 결제 테이블',
    badge: '분석 어드민',
    category: 'dashboard',
    industryId: 'saas',
    themePresetId: 'cobalt-pro',
    surfaceArchetype: 'clean-hairline',
    screens: [
      {
        name: '매출 분석',
        route: '/analytics',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-page-header-actions',
          'sec-kpi-4row',
          'sec-chart-area-donut',
          'sec-chart-bar-funnel',
          'sec-data-table',
        ],
      },
    ],
  },
  {
    id: 'tpl-crm-sales-hub',
    name: 'B2B CRM Sales Pipeline',
    koName: 'B2B CRM 영업 파이프라인',
    description: '영업 KPI + 고객 360/딜 카드 + 영업 칸반 보드 + 고객사 표',
    badge: 'CRM',
    category: 'dashboard',
    industryId: 'saas',
    themePresetId: 'clean-saas',
    screens: [
      {
        name: '영업 파이프라인',
        route: '/crm',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-page-header-actions',
          'sec-kpi-4row',
          'sec-crm-sales-cards',
          'sec-saas-kanban',
          'sec-data-table',
        ],
      },
    ],
  },
  {
    id: 'tpl-commerce-seller-admin',
    name: 'Seller Operations Center',
    koName: '쇼핑몰 판매자 주문 관리 어드민',
    description: '일 매출 KPI + 채널별 유입 차트 + 실시간 주문·배송 테이블',
    badge: '셀러 센터',
    category: 'dashboard',
    industryId: 'commerce',
    themePresetId: 'warm-commerce',
    screens: [
      {
        name: '판매자 센터',
        route: '/seller',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-page-header-actions',
          'sec-kpi-4row',
          'sec-chart-bar-funnel',
          'sec-data-table',
        ],
      },
    ],
  },
  {
    id: 'tpl-cs-support-inbox',
    name: 'Customer Support Inbox',
    koName: 'CS 고객 문의 티켓 인박스',
    description: '응답률 KPI + 필터 바 + 좌우 마스터-디테일 문의 처리 화면',
    badge: 'CS 인박스',
    category: 'dashboard',
    industryId: 'saas',
    themePresetId: 'notion-minimal',
    screens: [
      {
        name: '고객 문의함',
        route: '/inbox',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-page-header-actions',
          'sec-tabs-filter-bar',
          'sec-master-detail',
        ],
      },
    ],
  },
  {
    id: 'tpl-wealth-trading-desk',
    name: 'Wealth & Trading Dashboard',
    koName: '프리미엄 자산 · 트레이딩 대시보드',
    description: '다크 럭셔리 무드 + 잔액 히어로 + 투자 비중/환전 + 거래 테이블',
    badge: '투자 · 금융',
    category: 'dashboard',
    industryId: 'fintech',
    themePresetId: 'obsidian-gold',
    screens: [
      {
        name: '자산 대시보드',
        route: '/wealth',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-fintech',
          'sec-trade-portfolio',
          'sec-chart-line-gauge',
          'sec-data-table',
        ],
      },
    ],
  },
  {
    id: 'tpl-lms-student-portal',
    name: 'Student Learning Dashboard',
    koName: '온라인 클래스 학습자 대시보드',
    description: '연속 학습 스트릭 + KPI + 커리큘럼/과제 + 학습 히트맵/리더보드',
    badge: 'LMS 학습',
    category: 'dashboard',
    industryId: 'edtech',
    themePresetId: 'edtech-fresh',
    screens: [
      {
        name: '내 강의실',
        route: '/learn',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-edu-streak',
          'sec-course-curriculum',
          'sec-chart-heatmap-leader',
        ],
      },
    ],
  },
  {
    id: 'tpl-workspace-settings-hub',
    name: 'Workspace & Billing Admin',
    koName: '팀 워크스페이스 · 결제 설정',
    description: '탭 네비게이션 + 일반 설정/구독 빌링 + 결제 내역 테이블',
    badge: '설정 화면',
    category: 'dashboard',
    industryId: 'saas',
    themePresetId: 'clean-saas',
    screens: [
      {
        name: '워크스페이스 설정',
        route: '/settings',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-page-header-actions',
          'sec-tabs-filter-bar',
          'sec-settings-billing',
          'sec-data-table',
        ],
      },
    ],
  },
  {
    id: 'tpl-project-roadmap-dark',
    name: 'Product Roadmap & Sprint Dark',
    koName: '프로덕트 스프린트 · 로드맵 보드',
    description: '다크 모드 칸반 보드 + 분기 간트 로드맵 + 활동 히트맵',
    badge: 'PM · 스프린트',
    category: 'dashboard',
    industryId: 'devtools',
    themePresetId: 'linear-dark',
    screens: [
      {
        name: '로드맵 보드',
        route: '/roadmap',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-page-header-actions',
          'sec-saas-kanban',
          'sec-saas-gantt',
          'sec-chart-heatmap-leader',
        ],
      },
    ],
  },

  // ======================== 3. COMMERCE & PRODUCT DETAIL (7) ========================
  {
    id: 'tpl-fashion-lookbook-store',
    name: 'Fashion Lookbook Storefront',
    koName: '패션 · 리빙 셀렉트숍 메인',
    description: '공지 배너 · 대형 화보 캐러셀 · 인기 상품 그리드 · 고객 리뷰 · 푸터',
    badge: '패션 스토어',
    category: 'commerce',
    industryId: 'commerce',
    themePresetId: 'editorial-paper',
    screens: [
      {
        name: '스토어 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-announce-top',
          'sec-feature-carousel',
          'sec-tabs-filter-bar',
          'sec-commerce-grid',
          'sec-reviews-comments',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-beauty-skincare-shop',
    name: 'Clean Beauty Skincare Store',
    koName: '뷰티 · 코스메틱 브랜드 스토어',
    description: '로즈 페탈 톤 + 스플릿 히어로 + 비포/애프터 + 상품 그리드 + 리뷰',
    badge: '뷰티 · 스킨케어',
    category: 'commerce',
    industryId: 'beauty',
    themePresetId: 'pastel-beauty',
    surfaceArchetype: 'soft-card',
    screens: [
      {
        name: '뷰티 스토어',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-announce-top',
          'sec-hero-split',
          'sec-feature-before-after',
          'sec-commerce-grid',
          'sec-reviews-comments',
          'sec-footer-cta-combo',
        ],
      },
    ],
  },
  {
    id: 'tpl-product-detail-page',
    name: 'High-Converting Product Detail',
    koName: '고전환 상품 상세페이지 (PDP)',
    description: '대표 상품·주문 요약 + 할인 쿠폰 + 비포/애프터 + 평점 리뷰 + FAQ',
    badge: '상세페이지',
    category: 'commerce',
    industryId: 'commerce',
    themePresetId: 'warm-commerce',
    screens: [
      {
        name: '상품 상세',
        route: '/product/1',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-commerce-detail-buy',
          'sec-pricing-coupon-combo',
          'sec-feature-before-after',
          'sec-reviews-comments',
          'sec-faq-accordion',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-crowdfunding-detail',
    name: 'Crowdfunding Campaign Page',
    koName: '와디즈형 크라우드펀딩 상세페이지',
    description: '마감 카운트다운 히어로 + 펀딩 성과 숫자 + 데모 영상 + 리워드 요금제 + FAQ',
    badge: '크라우드펀딩',
    category: 'commerce',
    industryId: 'commerce',
    themePresetId: 'sunset-creator',
    screens: [
      {
        name: '펀딩 상세',
        route: '/funding',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-countdown',
          'sec-feature-stats',
          'sec-feature-steps',
          'sec-pricing-3tier',
          'sec-reviews-comments',
          'sec-faq-accordion',
        ],
      },
    ],
  },
  {
    id: 'tpl-digital-goods-shop',
    name: 'Digital Goods & Template Shop',
    koName: '노션·디지털 굿즈 판매 스토어',
    description: '미니멀 감성 + 제품 쇼케이스 + 플랜 비교 + 즉시 결제 + 후기',
    badge: '디지털 굿즈',
    category: 'commerce',
    industryId: 'portfolio',
    themePresetId: 'notion-minimal',
    screens: [
      {
        name: '디지털 샵',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-centered',
          'sec-commerce-grid',
          'sec-pricing-3tier',
          'sec-testimonials',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-checkout-payment-web',
    name: 'Clean Checkout & Order Page',
    koName: '간편 장바구니 · 결제 페이지',
    description: '쿠폰 적용 + 결제 수단 입력 + 주문 요약 + 안내 FAQ',
    badge: '결제 화면',
    category: 'commerce',
    industryId: 'commerce',
    themePresetId: 'clean-saas',
    screens: [
      {
        name: '주문 · 결제',
        route: '/checkout',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-page-header-actions',
          'sec-pricing-coupon-combo',
          'sec-commerce-checkout',
          'sec-faq-accordion',
        ],
      },
    ],
  },
  {
    id: 'tpl-luxury-noir-shop',
    name: 'Noir Luxury Flagship Store',
    koName: '프리미엄 럭셔리 다크 플래그십',
    description: '느와르 매거진 다크 톤의 화보 캐러셀 · 에디토리얼 · 상품 쇼케이스',
    badge: '럭셔리 다크',
    category: 'commerce',
    industryId: 'commerce',
    themePresetId: 'noir-editorial',
    screens: [
      {
        name: '플래그십 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-feature-carousel',
          'sec-feature-editorial',
          'sec-commerce-grid',
          'sec-footer-standard',
        ],
      },
    ],
  },

  // ======================== 4. MOBILE APPS 390px (12) ========================
  {
    id: 'tpl-mob-banking-home',
    name: 'Mobile Banking & Pay App',
    koName: '모바일 뱅킹 · 간편송금 앱',
    description: '잔액 히어로 + 카드 + 실시간 시세 티커 + 최근 거래내역 + 하단 탭바',
    badge: '모바일 핀테크',
    category: 'mobile',
    industryId: 'fintech',
    themePresetId: 'emerald-fintech',
    surfaceArchetype: 'soft-card',
    screens: [
      {
        name: '자산 홈',
        route: '/home',
        preset: 'mobile',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-fintech',
          'sec-mob-fintech-tx',
          'sec-mob-bottom-tabs',
        ],
      },
    ],
  },
  {
    id: 'tpl-mob-cafe-order',
    name: 'Mobile Cafe & Smart Order App',
    koName: '모바일 카페 사이렌오더 · 예약 앱',
    description: '매장 헤더 + 시그니처 메뉴 + 테이블 예약 + 하단 스탬프 탭바',
    badge: '모바일 F&B',
    category: 'mobile',
    industryId: 'cafe',
    themePresetId: 'seongsu-cafe',
    screens: [
      {
        name: '카페 오더',
        route: '/order',
        preset: 'mobile',
        sectionIds: [
          'sec-nav-top',
          'sec-store-header',
          'sec-food-menu-reserve',
          'sec-mob-bottom-tabs',
        ],
      },
    ],
  },
  {
    id: 'tpl-mob-social-community',
    name: 'Mobile Social Feed App',
    koName: '모바일 소셜 스토리 · 커뮤니티 앱',
    description: '스토리 레일 + 피드 포스트 + 댓글 스레드 + 하단 탭바',
    badge: '모바일 SNS',
    category: 'mobile',
    industryId: 'community',
    themePresetId: 'notion-minimal',
    screens: [
      {
        name: '소셜 피드',
        route: '/feed',
        preset: 'mobile',
        sectionIds: [
          'sec-nav-top',
          'sec-mob-stories-feed',
          'sec-reviews-comments',
          'sec-mob-bottom-tabs',
        ],
      },
    ],
  },
  {
    id: 'tpl-mob-delivery-tracker',
    name: 'Mobile Delivery & Mobility App',
    koName: '모바일 실시간 배달 · 호출 추적 앱',
    description: '배송 단계 트래커 + 기사님 실시간 배차 + 매장 정보 + 하단 탭바',
    badge: '배달 · 호출',
    category: 'mobile',
    industryId: 'cafe',
    themePresetId: 'warm-commerce',
    screens: [
      {
        name: '실시간 추적',
        route: '/track',
        preset: 'mobile',
        sectionIds: [
          'sec-nav-top',
          'sec-mob-delivery-track',
          'sec-store-header',
          'sec-mob-bottom-tabs',
        ],
      },
    ],
  },
  {
    id: 'tpl-mob-wellness-booking',
    name: 'Mobile Pilates & PT App',
    koName: '모바일 필라테스 · PT 예약 앱',
    description: '운동 스트릭 배너 + 캘린더/시간대 예약 + 하단 탭바',
    badge: '웰니스 · PT',
    category: 'mobile',
    industryId: 'fitness',
    themePresetId: 'olive-wellness',
    surfaceArchetype: 'soft-card',
    screens: [
      {
        name: '수업 예약',
        route: '/book',
        preset: 'mobile',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-edu-streak',
          'sec-time-slot-booking',
          'sec-mob-bottom-tabs',
        ],
      },
    ],
  },
  {
    id: 'tpl-mob-edtech-quiz',
    name: 'Mobile Study & Quiz App',
    koName: '모바일 매일 5분 퀴즈 · 암기 앱',
    description: '연속 학습 배너 + 객관식 퀴즈 + 플래시카드 + 하단 탭바',
    badge: '학습 앱',
    category: 'mobile',
    industryId: 'edtech',
    themePresetId: 'edtech-fresh',
    screens: [
      {
        name: '오늘의 학습',
        route: '/study',
        preset: 'mobile',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-edu-streak',
          'sec-mob-quiz-flash',
          'sec-mob-bottom-tabs',
        ],
      },
    ],
  },
  {
    id: 'tpl-mob-beauty-shop',
    name: 'Mobile Beauty & Cosmetics App',
    koName: '모바일 뷰티 쇼핑 · 피부진단 앱',
    description: '검색/탭 바 + 화보 캐러셀 + 상품 상세/쿠폰 + 하단 탭바',
    badge: '모바일 뷰티',
    category: 'mobile',
    industryId: 'beauty',
    themePresetId: 'pastel-beauty',
    screens: [
      {
        name: '뷰티 홈',
        route: '/shop',
        preset: 'mobile',
        sectionIds: [
          'sec-nav-top',
          'sec-tabs-filter-bar',
          'sec-feature-carousel',
          'sec-commerce-detail-buy',
          'sec-mob-bottom-tabs',
        ],
      },
    ],
  },
  {
    id: 'tpl-mob-travel-stay',
    name: 'Mobile Travel & Stay App',
    koName: '모바일 감성 숙소 · 지도 예약 앱',
    description: '검색 바 + 추천 숙소 카드 + 주변 지도 탐색 + 하단 탭바',
    badge: '모바일 여행',
    category: 'mobile',
    industryId: 'travel',
    themePresetId: 'sunset-coral',
    screens: [
      {
        name: '숙소 탐색',
        route: '/stays',
        preset: 'mobile',
        sectionIds: [
          'sec-nav-top',
          'sec-tabs-filter-bar',
          'sec-travel-stay-map',
          'sec-mob-bottom-tabs',
        ],
      },
    ],
  },
  {
    id: 'tpl-mob-music-podcast',
    name: 'Mobile Music & Podcast App',
    koName: '모바일 오디오 · 팟캐스트 플레이어',
    description: '다크 슬레이트 무드 + 오디오 플레이어 + 추천 플레이리스트 + 하단 탭바',
    badge: '오디오 앱',
    category: 'mobile',
    industryId: 'community',
    themePresetId: 'midnight-slate',
    screens: [
      {
        name: '플레이어',
        route: '/play',
        preset: 'mobile',
        sectionIds: ['sec-nav-top', 'sec-mob-music-iot', 'sec-mob-bottom-tabs'],
      },
    ],
  },
  {
    id: 'tpl-mob-link-in-bio',
    name: 'Creator Link-in-Bio Mobile',
    koName: '크리에이터 링크인바이오 · 모바일 명함',
    description: '프로필 인트로 + 주요 프로젝트 카드 + 뉴스레터 + QR 공유',
    badge: '링크프로필',
    category: 'mobile',
    industryId: 'portfolio',
    themePresetId: 'sunset-creator',
    surfaceArchetype: 'soft-card',
    screens: [
      {
        name: '내 링크',
        route: '/@me',
        preset: 'mobile',
        sectionIds: [
          'sec-hero-editorial-profile',
          'sec-feature-3cards',
          'sec-newsletter-box',
          'sec-footer-qr-link',
        ],
      },
    ],
  },
  {
    id: 'tpl-mob-clinic-patient',
    name: 'Mobile Clinic & Health App',
    koName: '모바일 비대면 진료 · 건강 기록 앱',
    description: '오늘의 바이탈 + 전문의 예약 + 하단 건강 탭바',
    badge: '모바일 의료',
    category: 'mobile',
    industryId: 'clinic',
    themePresetId: 'clinical-mint',
    screens: [
      {
        name: '건강 홈',
        route: '/health',
        preset: 'mobile',
        sectionIds: ['sec-nav-top', 'sec-health-booking', 'sec-mob-bottom-tabs'],
      },
    ],
  },
  {
    id: 'tpl-mob-ai-assistant',
    name: 'Mobile AI Assistant App',
    koName: '모바일 AI 비서 · 프롬프트 앱',
    description: '다크 모드 AI 스트리밍 대화 + 추천 프롬프트 + 하단 탭바',
    badge: '모바일 AI',
    category: 'mobile',
    industryId: 'ai',
    themePresetId: 'linear-dark',
    screens: [
      {
        name: 'AI 챗',
        route: '/chat',
        preset: 'mobile',
        sectionIds: ['sec-nav-top', 'sec-ai-workspace-split', 'sec-mob-bottom-tabs'],
      },
    ],
  },

  // ======================== 5. PORTFOLIO & AGENCY (5) ========================
  {
    id: 'tpl-designer-portfolio',
    name: 'Product Designer Portfolio',
    koName: '프로덕트 디자이너 포트폴리오',
    description: '프로필 인트로 + 대표 3열 프로젝트 + 핵심 경력 성과 + 커피챗 문의',
    badge: '포트폴리오',
    category: 'portfolio',
    industryId: 'portfolio',
    themePresetId: 'terracotta-craft',
    surfaceArchetype: 'editorial-paper',
    screens: [
      {
        name: '포트폴리오',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-editorial-profile',
          'sec-feature-3cards',
          'sec-feature-stats',
          'sec-testimonials',
          'sec-contact-form',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-developer-resume',
    name: 'Developer Resume & Projects',
    koName: '개발자 인터랙티브 이력서 · 깃허브 홈',
    description: '다크 콘솔 감성 + 프로필 소개 + 프로젝트 카드 + 배포/API 데모 + 연락처',
    badge: '개발자 이력서',
    category: 'portfolio',
    industryId: 'devtools',
    themePresetId: 'forest-night',
    screens: [
      {
        name: '이력서',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-editorial-profile',
          'sec-feature-3cards',
          'sec-dev-deploy-health',
          'sec-contact-form',
        ],
      },
    ],
  },
  {
    id: 'tpl-creative-agency',
    name: 'Creative Agency Studio',
    koName: '디자인 · 브랜딩 에이전시 공식 웹',
    description: '매거진 느와르 다크 톤 + 대형 캐러셀 + 에디토리얼 작업물 + 견적 패키지',
    badge: '에이전시',
    category: 'portfolio',
    industryId: 'portfolio',
    themePresetId: 'noir-editorial',
    screens: [
      {
        name: '에이전시 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-centered',
          'sec-feature-carousel',
          'sec-feature-editorial',
          'sec-pricing-3tier',
          'sec-contact-form',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-freelancer-package',
    name: 'Freelancer Service & Quote',
    koName: '프리랜서 외주 견적 · 의뢰 페이지',
    description: '프로필 + 3단계 협업 프로세스 + 패키지 가격표 + FAQ + 의뢰 폼',
    badge: '외주 · 견적',
    category: 'portfolio',
    industryId: 'portfolio',
    themePresetId: 'notion-minimal',
    screens: [
      {
        name: '의뢰 안내',
        route: '/hire',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-editorial-profile',
          'sec-feature-steps',
          'sec-pricing-3tier',
          'sec-faq-accordion',
          'sec-contact-form',
        ],
      },
    ],
  },
  {
    id: 'tpl-interior-studio',
    name: 'Architecture & Interior Studio',
    koName: '건축 · 인테리어 스튜디오 쇼케이스',
    description: '시공 비포/애프터 + 평면도/매물 + 고객 후기 + 무료 실측 상담',
    badge: '인테리어',
    category: 'portfolio',
    industryId: 'estate',
    themePresetId: 'terracotta-craft',
    screens: [
      {
        name: '스튜디오 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-split',
          'sec-feature-before-after',
          'sec-estate-showcase',
          'sec-testimonials',
          'sec-contact-form',
          'sec-footer-standard',
        ],
      },
    ],
  },

  // ======================== 6. LOCAL BUSINESS & BOOKING (7) ========================
  {
    id: 'tpl-cafe-roastery-web',
    name: 'Seongsu Roastery & Cafe',
    koName: '성수 로스터리 카페 · 원두 구독 웹',
    description: '따뜻한 카페 톤 + 매장 헤더 + 메뉴/테이블 예약 + 원두 정기구독 + 리뷰',
    badge: '카페 · 베이커리',
    category: 'local-booking',
    industryId: 'cafe',
    themePresetId: 'seongsu-cafe',
    screens: [
      {
        name: '카페 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-split',
          'sec-store-header',
          'sec-food-menu-reserve',
          'sec-pricing-3tier',
          'sec-reviews-comments',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-pilates-wellness-web',
    name: 'Pilates & Wellness Studio',
    koName: '필라테스 · 요가 스튜디오 예약 웹',
    description: '올리브 웰니스 톤 + 체험 예약 히어로 + 시간대 선택 + 수강권 가격표 + FAQ',
    badge: '필라테스 · PT',
    category: 'local-booking',
    industryId: 'fitness',
    themePresetId: 'olive-wellness',
    surfaceArchetype: 'soft-card',
    screens: [
      {
        name: '스튜디오 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-split',
          'sec-time-slot-booking',
          'sec-pricing-3tier',
          'sec-testimonials',
          'sec-faq-accordion',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-clinic-dental-web',
    name: 'Modern Clinic & Dental Portal',
    koName: '피부과 · 치과 스마트 예약 포털',
    description: '클리니컬 민트 + 전문의 진료 예약 + 검진 패키지 + 환자 후기 + FAQ',
    badge: '병원 · 치과',
    category: 'local-booking',
    industryId: 'clinic',
    themePresetId: 'clinical-mint',
    screens: [
      {
        name: '클리닉 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-split',
          'sec-health-booking',
          'sec-feature-before-after',
          'sec-testimonials',
          'sec-faq-accordion',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-beauty-salon-booking',
    name: 'Hair & Nail Salon Reservation',
    koName: '헤어 · 네일 살롱 스타일북 & 예약',
    description: '로즈 톤 + 스타일 화보 캐러셀 + 디자이너 시간 예약 + 시술 가격표',
    badge: '뷰티 살롱',
    category: 'local-booking',
    industryId: 'beauty',
    themePresetId: 'pastel-beauty',
    screens: [
      {
        name: '살롱 예약',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-feature-carousel',
          'sec-time-slot-booking',
          'sec-pricing-3tier',
          'sec-reviews-comments',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-boutique-stay-web',
    name: 'Boutique Stay & Pension Web',
    koName: '제주 감성 스테이 · 펜션 예약 웹',
    description: '화보 캐러셀 + 숙소/지도 탐색 + 시간/날짜 예약 + 투숙객 포토 리뷰',
    badge: '감성 숙소',
    category: 'local-booking',
    industryId: 'travel',
    themePresetId: 'sunset-coral',
    screens: [
      {
        name: '스테이 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-feature-carousel',
          'sec-travel-stay-map',
          'sec-reviews-comments',
          'sec-faq-accordion',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-real-estate-portal',
    name: 'Real Estate Listings & Calc',
    koName: '부동산 실매물 · 대출 계산 포털',
    description: '필터 검색 바 + 매물/평면도/대출 계산 3열 + 지도 탐색 + 상담 문의',
    badge: '부동산',
    category: 'local-booking',
    industryId: 'estate',
    themePresetId: 'nordic-ice',
    screens: [
      {
        name: '매물 탐색',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-tabs-filter-bar',
          'sec-estate-showcase',
          'sec-travel-stay-map',
          'sec-contact-form',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-oneday-class-booking',
    name: 'One-Day Workshop & Class',
    koName: '원데이 클래스 · 공방 예약 페이지',
    description: '클래스 소개 + 3단계 체험 안내 + 날짜/시간 예약 + 수강 후기',
    badge: '원데이 클래스',
    category: 'local-booking',
    industryId: 'edtech',
    themePresetId: 'seongsu-cafe',
    screens: [
      {
        name: '클래스 예약',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-split',
          'sec-feature-steps',
          'sec-time-slot-booking',
          'sec-reviews-comments',
          'sec-footer-standard',
        ],
      },
    ],
  },

  // ======================== 7. AI & DEVTOOLS (3) ========================
  {
    id: 'tpl-ai-prompt-library',
    name: 'AI Prompt & Agent Hub',
    koName: 'AI 프롬프트 · 에이전트 허브',
    description: '프롬프트 입력창 + 추천 템플릿 + 추론/도구 호출 모니터 + 다크 UI',
    badge: 'AI 허브',
    category: 'ai-dev',
    industryId: 'ai',
    themePresetId: 'midnight-slate',
    screens: [
      {
        name: 'AI 허브',
        route: '/hub',
        preset: 'desktop',
        sectionIds: ['sec-nav-top', 'sec-ai-prompt-hub', 'sec-ai-agent-pipeline', 'sec-data-table'],
      },
    ],
  },
  {
    id: 'tpl-ai-chat-artifact',
    name: 'AI Chat & Artifact Workspace',
    koName: 'AI 대화 + 라이브 아티팩트 스튜디오',
    description: '좌우 분할 채팅 & 코드/문서 아티팩트 + 에이전트 파이프라인',
    badge: 'AI 아티팩트',
    category: 'ai-dev',
    industryId: 'ai',
    themePresetId: 'linear-dark',
    screens: [
      {
        name: 'AI 워크스페이스',
        route: '/studio',
        preset: 'desktop',
        sectionIds: ['sec-nav-top', 'sec-ai-workspace-split', 'sec-ai-agent-pipeline'],
      },
    ],
  },
  {
    id: 'tpl-api-docs-playground',
    name: 'API Docs & Status Portal',
    koName: 'API 문서 · 플레이그라운드 · 상태 포털',
    description: 'API 호출 테스터 + 터미널 + 서비스 가동률 + 배포 이력',
    badge: 'API 포털',
    category: 'ai-dev',
    industryId: 'devtools',
    themePresetId: 'forest-night',
    screens: [
      {
        name: 'API 콘솔',
        route: '/api',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-page-header-actions',
          'sec-dev-api-terminal',
          'sec-dev-deploy-health',
        ],
      },
    ],
  },

  // ======================== 8. EVENTS, CAREERS & COMMUNITY (5) ========================
  {
    id: 'tpl-tech-conference',
    name: 'Tech & Design Conference',
    koName: 'IT · 디자인 컨퍼런스 공식 페이지',
    description: 'D-Day 카운트다운 + 연사/세션 카드 + 타임테이블 표 + 티켓 요금제 + FAQ',
    badge: '컨퍼런스',
    category: 'event-community',
    industryId: 'event',
    themePresetId: 'sunset-creator',
    screens: [
      {
        name: '컨퍼런스 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-announce-top',
          'sec-hero-countdown',
          'sec-feature-3cards',
          'sec-data-table',
          'sec-pricing-3tier',
          'sec-faq-accordion',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-free-webinar',
    name: 'Free Webinar Registration',
    koName: '무료 웨비나 · 세미나 신청 페이지',
    description: '카운트다운 히어로 + 커리큘럼 안내 + 간편 신청 폼 + FAQ',
    badge: '웨비나',
    category: 'event-community',
    industryId: 'event',
    themePresetId: 'edtech-fresh',
    screens: [
      {
        name: '웨비나 신청',
        route: '/webinar',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-countdown',
          'sec-feature-steps',
          'sec-contact-form',
          'sec-faq-accordion',
        ],
      },
    ],
  },
  {
    id: 'tpl-company-careers',
    name: 'Startup Careers & Hiring Page',
    koName: '스타트업 채용 (Careers) 페이지',
    description: '팀 문화 소개 + 핵심 지표 + 채용 포지션/이력서 첨부 + 구성원 인터뷰',
    badge: '채용 페이지',
    category: 'event-community',
    industryId: 'saas',
    themePresetId: 'clean-saas',
    screens: [
      {
        name: '채용 안내',
        route: '/careers',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-centered',
          'sec-feature-stats',
          'sec-feature-bento',
          'sec-hr-apply',
          'sec-testimonials',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-maker-community',
    name: 'Maker Community & Newsletter',
    koName: '메이커 커뮤니티 · 뉴스레터 홈',
    description: '뉴스레터 구독 + 에디토리얼 피드 + 소셜 토론 + 인기 글 테이블',
    badge: '커뮤니티',
    category: 'event-community',
    industryId: 'community',
    themePresetId: 'notion-minimal',
    screens: [
      {
        name: '커뮤니티 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-newsletter-box',
          'sec-feature-editorial',
          'sec-community-feed',
          'sec-data-table',
          'sec-footer-standard',
        ],
      },
    ],
  },
  {
    id: 'tpl-help-center-docs',
    name: 'Help Center & Knowledge Base',
    koName: '고객센터 · FAQ 지식베이스',
    description: '검색/탭 바 + 3열 가이드 카드 + 자주 묻는 질문 + 1:1 문의 폼',
    badge: '고객센터',
    category: 'event-community',
    industryId: 'saas',
    themePresetId: 'nordic-ice',
    screens: [
      {
        name: '고객센터',
        route: '/help',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-page-header-actions',
          'sec-tabs-filter-bar',
          'sec-feature-3cards',
          'sec-faq-accordion',
          'sec-contact-form',
        ],
      },
    ],
  },

  // ======================== 9. MULTI-SCREEN FULL FLOWS (5) ========================
  {
    id: 'tpl-flow-cafe-order',
    name: 'Cafe Mobile Order Flow (3 Screens)',
    koName: '카페 모바일 주문 · 예약 풀 플로우 (3화면)',
    description: '매장 홈 → 메뉴·테이블 예약 → 결제 완료까지 자동 연결된 390px 모바일 앱',
    badge: '모바일 3화면',
    category: 'flow',
    industryId: 'cafe',
    themePresetId: 'seongsu-cafe',
    screens: [
      {
        name: '매장 홈',
        route: '/home',
        preset: 'mobile',
        sectionIds: [
          'sec-nav-top',
          'sec-store-header',
          'sec-food-menu-reserve',
          'sec-mob-bottom-tabs',
        ],
      },
      {
        name: '예약 · 결제',
        route: '/checkout',
        preset: 'mobile',
        sectionIds: ['sec-nav-top', 'sec-commerce-checkout', 'sec-mob-bottom-tabs'],
      },
      {
        name: '실시간 픽업 추적',
        route: '/track',
        preset: 'mobile',
        sectionIds: ['sec-nav-top', 'sec-mob-delivery-track', 'sec-mob-bottom-tabs'],
      },
    ],
  },
  {
    id: 'tpl-flow-edtech-lms',
    name: 'Online Class Full Flow (3 Screens)',
    koName: '온라인 강의 · 수강 풀 플로우 (3화면)',
    description: '강의 모집 랜딩 → 로그인 → 내 강의실 대시보드 3화면 자동 연결',
    badge: '3화면 플로우',
    category: 'flow',
    industryId: 'edtech',
    themePresetId: 'edtech-fresh',
    screens: [
      {
        name: '강의 소개 랜딩',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-split',
          'sec-course-curriculum',
          'sec-pricing-3tier',
          'sec-footer-standard',
        ],
      },
      {
        name: '수강생 로그인',
        route: '/login',
        preset: 'desktop',
        sectionIds: ['sec-nav-top', 'sec-auth-center'],
      },
      {
        name: '내 강의실 대시보드',
        route: '/dashboard',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-edu-streak',
          'sec-course-curriculum',
          'sec-chart-heatmap-leader',
        ],
      },
    ],
  },
  {
    id: 'tpl-flow-portfolio-hire',
    name: 'Portfolio & Inquiry Flow (3 Screens)',
    koName: '포트폴리오 · 프로젝트 의뢰 플로우 (3화면)',
    description: '메인 포트폴리오 → 작업 상세 → 견적·문의 페이지 3화면 풀 구성',
    badge: '3화면 플로우',
    category: 'flow',
    industryId: 'portfolio',
    themePresetId: 'editorial-paper',
    screens: [
      {
        name: '포트폴리오 홈',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-hero-editorial-profile',
          'sec-feature-3cards',
          'sec-testimonials',
          'sec-footer-standard',
        ],
      },
      {
        name: '케이스 스터디 상세',
        route: '/detail',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-page-header-actions',
          'sec-feature-before-after',
          'sec-feature-stats',
          'sec-footer-cta-combo',
        ],
      },
      {
        name: '견적 · 문의하기',
        route: '/contact',
        preset: 'desktop',
        sectionIds: ['sec-nav-top', 'sec-pricing-3tier', 'sec-contact-form'],
      },
    ],
  },
  {
    id: 'tpl-flow-pilates-app',
    name: 'Pilates Member App Flow (3 Screens)',
    koName: '필라테스 · PT 회원 앱 플로우 (3화면)',
    description: '회원 홈 → 시간대 수업 예약 → 수강권 결제 390px 모바일 풀 플로우',
    badge: '모바일 3화면',
    category: 'flow',
    industryId: 'fitness',
    themePresetId: 'olive-wellness',
    screens: [
      {
        name: '회원 홈',
        route: '/home',
        preset: 'mobile',
        sectionIds: ['sec-nav-top', 'sec-hero-edu-streak', 'sec-kpi-4row', 'sec-mob-bottom-tabs'],
      },
      {
        name: '수업 예약',
        route: '/detail',
        preset: 'mobile',
        sectionIds: ['sec-nav-top', 'sec-time-slot-booking', 'sec-mob-bottom-tabs'],
      },
      {
        name: '수강권 결제',
        route: '/checkout',
        preset: 'mobile',
        sectionIds: ['sec-nav-top', 'sec-pricing-paywall', 'sec-mob-bottom-tabs'],
      },
    ],
  },
  {
    id: 'tpl-flow-community-app',
    name: 'Community Web + Auth Flow (3 Screens)',
    koName: '커뮤니티 · 뉴스레터 풀 플로우 (3화면)',
    description: '피드 홈 → 간편 가입 → 멤버십 업그레이드 3화면 연결',
    badge: '3화면 플로우',
    category: 'flow',
    industryId: 'community',
    themePresetId: 'notion-minimal',
    screens: [
      {
        name: '커뮤니티 피드',
        route: '/',
        preset: 'desktop',
        sectionIds: [
          'sec-nav-top',
          'sec-newsletter-box',
          'sec-community-feed',
          'sec-feature-editorial',
        ],
      },
      {
        name: '간편 로그인',
        route: '/login',
        preset: 'desktop',
        sectionIds: ['sec-nav-top', 'sec-auth-center'],
      },
      {
        name: '멤버십 안내',
        route: '/pricing',
        preset: 'desktop',
        sectionIds: ['sec-nav-top', 'sec-pricing-3tier', 'sec-faq-accordion'],
      },
    ],
  },
  ...LANDING_AND_MARKETING_BLUEPRINTS,
  ...DASHBOARDS_AND_DOCS_BLUEPRINTS,
  ...COMMERCE_AND_LOCAL_BLUEPRINTS,
  ...MOBILE_AND_TABLET_BLUEPRINTS,
  ...MULTI_SCREEN_FLOW_BLUEPRINTS,
  ...WEB_APPS_CREATIVE_AND_AI_BLUEPRINTS,
  ...WEB_APPS_PRODUCTIVITY_BLUEPRINTS,
  ...WEB_APPS_DEV_AND_UTILITY_BLUEPRINTS,
];

export function getDeclarativeBlueprint(id: string): DeclarativeTemplateBlueprint | undefined {
  return DECLARATIVE_TEMPLATE_BLUEPRINTS.find((b) => b.id === id);
}
