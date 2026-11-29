import { nanoid } from 'nanoid';
import { assignHierarchicalMarkIds } from '@/engines/sandbox/markId';
import { ALL_CATALOG_ITEMS, getCatalogItem } from '@/registry/catalog';
import {
  buildProjectFromBlueprint,
  DECLARATIVE_TEMPLATE_BLUEPRINTS,
  type ScreenLayoutShell,
  type TemplateGalleryCategory,
} from '@/registry/templates/composeTemplate';
import {
  buildAiLaunchFlowProject,
  buildHealthcareFlowProject,
  buildMobileCommerceFlowProject,
  buildSaasMultiPageFlowProject,
} from '@/registry/templates/multiScreenTemplates';
import { createDefaultDesignSystem } from '@/registry/themes/presets';
import type { ArtboardDocument, BrandKitConfig, SandboxNode, StudioProject } from '@/types/studio';

export interface StarterTemplate {
  id: string;
  name: string;
  koName: string;
  description: string;
  themePresetId: string;
  badge: string;
  category?: Exclude<TemplateGalleryCategory, 'all'>;
  industryId?: string;
  device?: 'desktop' | 'tablet' | 'mobile';
  screenCount?: number;
  layoutShell?: ScreenLayoutShell;
  tags?: string[];
  build: (brandKitOverride?: Partial<BrandKitConfig>) => StudioProject;
}

export function createNodeFromCatalog(
  componentType: string,
  overrides: Partial<SandboxNode> = {},
): SandboxNode {
  const item = getCatalogItem(componentType);
  const id = overrides.id ?? nanoid(10);
  return {
    id,
    markId: overrides.markId ?? 'B-00',
    componentType,
    category: item?.category ?? 'frames',
    name: overrides.name ?? item?.koName ?? componentType,
    parentId: overrides.parentId ?? null,
    compositionRole: overrides.compositionRole ?? 'root',
    slotKey: overrides.slotKey,
    attachmentAnchor: overrides.attachmentAnchor,
    stateSlot: overrides.stateSlot,
    triggerEvent: overrides.triggerEvent,
    activeStatePreview: 'default',
    childIds: overrides.childIds ?? [],
    slots: overrides.slots ?? {},
    attachmentIds: overrides.attachmentIds ?? [],
    boundOverlayIds: overrides.boundOverlayIds ?? [],
    stateLayerIds: overrides.stateLayerIds ?? {},
    containerMode: overrides.containerMode ?? item?.defaultContainerMode ?? 'none',
    autoLayout: overrides.autoLayout,
    bounds: overrides.bounds ?? {
      x: 40,
      y: 40,
      width: item?.defaultSize.width ?? 320,
      height: item?.defaultSize.height ?? 180,
    },
    zIndex: overrides.zIndex ?? 1,
    locked: overrides.locked ?? false,
    visible: overrides.visible ?? true,
    opacity: overrides.opacity ?? 1,
    variant: overrides.variant ?? item?.defaultVariant ?? 'default',
    props: { ...(item?.defaultProps ?? {}), ...(overrides.props ?? {}) },
    ux: {
      intentNote: overrides.ux?.intentNote,
      emphasis: overrides.ux?.emphasis ?? 'secondary',
      states: overrides.ux?.states ?? [],
      interactions: overrides.ux?.interactions ?? [],
      gestures: overrides.ux?.gestures ?? [],
      motion: overrides.ux?.motion ?? 'none',
      responsive: overrides.ux?.responsive ?? {
        mobileBehavior: 'auto-adapt',
        sticky: 'none',
      },
    },
  };
}

function finalizeArtboard(artboard: ArtboardDocument): ArtboardDocument {
  assignHierarchicalMarkIds(artboard);
  return artboard;
}

function buildSaasDashboardProject(): StudioProject {
  const artboardId = 'ab-dashboard';
  const nodes: Record<string, SandboxNode> = {};
  const rootIds: string[] = [];

  const pushRoot = (n: SandboxNode) => {
    nodes[n.id] = n;
    rootIds.push(n.id);
    return n;
  };

  // Top Navbar + docked Search Bar & Avatar Stack
  const nav = pushRoot(
    createNodeFromCatalog('nav-top-bar', {
      id: 'n-nav',
      name: '글로벌 상단 헤더',
      bounds: { x: 0, y: 0, width: 1280, height: 64 },
      zIndex: 10,
      props: {
        brand: 'PulseMetrics',
        links: '대시보드,매출 분석,고객,자동화',
        cta: '리포트 내보내기',
      },
      ux: {
        emphasis: 'supporting',
        states: [],
        interactions: [],
        gestures: [],
        motion: 'sticky-shrink',
        responsive: { mobileBehavior: 'collapse-drawer', sticky: 'top' },
      },
    }),
  );

  const navSearch = createNodeFromCatalog('input-search', {
    id: 'n-nav-search',
    parentId: nav.id,
    compositionRole: 'slot-child',
    slotKey: 'center',
    bounds: { x: 0, y: 0, width: 260, height: 36 },
    props: { placeholder: '지표, 고객 검색...', shortcut: '⌘K' },
  });
  nodes[navSearch.id] = navSearch;
  nav.slots.center = [navSearch.id];

  // Sidebar
  pushRoot(
    createNodeFromCatalog('nav-sidebar', {
      id: 'n-sidebar',
      name: '좌측 워크스페이스 사이드바',
      bounds: { x: 0, y: 64, width: 236, height: 836 },
      zIndex: 5,
      props: {
        workspace: 'Growth Team',
        items: '개요,실시간 트래픽,구독 매출,고객 세그먼트,퍼널 분석,설정',
      },
      ux: {
        emphasis: 'supporting',
        states: [],
        interactions: [],
        gestures: [],
        motion: 'none',
        responsive: { mobileBehavior: 'collapse-drawer', sticky: 'none' },
      },
    }),
  );

  // Page Header + Primary CTA
  const header = pushRoot(
    createNodeFromCatalog('nav-page-header', {
      id: 'n-header',
      name: '페이지 타이틀 헤더',
      bounds: { x: 260, y: 84, width: 996, height: 78 },
      zIndex: 4,
      props: {
        breadcrumb: 'Growth Team / 분석 / 월간 매출',
        title: '매출 및 성장 대시보드',
        subtitle: '실시간 MRR 추이와 고객 코호트 전환율을 모니터링합니다.',
      },
    }),
  );
  const datePicker = createNodeFromCatalog('input-date-picker', {
    id: 'n-date',
    parentId: header.id,
    compositionRole: 'slot-child',
    slotKey: 'actions',
    bounds: { x: 0, y: 0, width: 210, height: 36 },
  });
  const ctaBtn = createNodeFromCatalog('btn-primary', {
    id: 'n-cta',
    parentId: header.id,
    compositionRole: 'slot-child',
    slotKey: 'actions',
    bounds: { x: 0, y: 0, width: 132, height: 36 },
    props: { label: '새 리포트', shortcut: '⌘N' },
  });
  nodes[datePicker.id] = datePicker;
  nodes[ctaBtn.id] = ctaBtn;
  header.slots.actions = [datePicker.id, ctaBtn.id];

  // KPI Stat Row
  pushRoot(
    createNodeFromCatalog('chart-kpi-row', {
      id: 'n-kpi',
      name: '핵심 KPI 4열 요약',
      bounds: { x: 260, y: 178, width: 996, height: 118 },
      zIndex: 4,
      ux: {
        emphasis: 'primary',
        intentNote: 'KPI 카드 클릭 시 하단 매출 영역 차트의 활성 메트릭이 연동 전환됩니다.',
        states: ['loading-skeleton', 'hover-elevate'],
        interactions: [],
        gestures: [],
        motion: 'subtle-fade',
        responsive: { mobileBehavior: 'stack', sticky: 'none' },
      },
    }),
  );

  // Area Chart + Donut Chart row
  const areaChart = pushRoot(
    createNodeFromCatalog('chart-area', {
      id: 'n-area',
      name: '월간 매출 추이 차트',
      bounds: { x: 260, y: 312, width: 656, height: 268 },
      zIndex: 4,
      ux: {
        emphasis: 'primary',
        states: ['loading-skeleton', 'empty-state'],
        interactions: [],
        gestures: [],
        motion: 'subtle-fade',
        responsive: { mobileBehavior: 'stack', sticky: 'none' },
      },
    }),
  );
  const seg = createNodeFromCatalog('nav-segmented', {
    id: 'n-area-seg',
    parentId: areaChart.id,
    compositionRole: 'slot-child',
    slotKey: 'header',
    bounds: { x: 0, y: 0, width: 176, height: 30 },
    props: { items: '7일,30일,90일' },
  });
  nodes[seg.id] = seg;
  areaChart.slots.header = [seg.id];

  pushRoot(
    createNodeFromCatalog('chart-donut', {
      id: 'n-donut',
      name: '요금제 매출 비중',
      bounds: { x: 932, y: 312, width: 324, height: 268 },
      zIndex: 4,
    }),
  );

  // Data Table with Docked Filter Toolbar + Docked Pagination + Stacked Empty State + Bound Detail Drawer
  const table = pushRoot(
    createNodeFromCatalog('data-table', {
      id: 'n-table',
      name: '최근 구독 고객 테이블',
      bounds: { x: 260, y: 596, width: 996, height: 280 },
      zIndex: 4,
      ux: {
        intentNote: '행 클릭 시 우측 슬라이드 드로어가 열리며 고객 결제 상세를 표시합니다.',
        emphasis: 'secondary',
        states: ['loading-skeleton', 'empty-state', 'error-retry'],
        interactions: [],
        gestures: [],
        motion: 'none',
        responsive: { mobileBehavior: 'horizontal-scroll', sticky: 'none' },
      },
    }),
  );

  const filterBar = createNodeFromCatalog('nav-filter-bar', {
    id: 'n-tbl-filter',
    parentId: table.id,
    compositionRole: 'slot-child',
    slotKey: 'toolbar',
    bounds: { x: 0, y: 0, width: 520, height: 36 },
    props: { filters: '전체,Enterprise,Pro,이탈 위험' },
  });
  const pagination = createNodeFromCatalog('nav-pagination', {
    id: 'n-tbl-page',
    parentId: table.id,
    compositionRole: 'slot-child',
    slotKey: 'footer',
    bounds: { x: 0, y: 0, width: 380, height: 34 },
  });
  const emptyLayer = createNodeFromCatalog('overlay-empty-state', {
    id: 'n-tbl-empty',
    parentId: table.id,
    compositionRole: 'state-layer',
    stateSlot: 'empty',
    bounds: { x: 0, y: 0, width: 400, height: 180 },
    props: {
      title: '조건에 맞는 고객이 없습니다',
      subtitle: '필터를 초기화하거나 새 고객을 초대하세요.',
      cta: '필터 초기화',
    },
  });
  const detailDrawer = createNodeFromCatalog('overlay-drawer', {
    id: 'n-tbl-drawer',
    parentId: table.id,
    compositionRole: 'bound-overlay',
    triggerEvent: 'click',
    bounds: { x: 640, y: -120, width: 340, height: 360 },
    props: { title: '고객 구독 상세', subtitle: 'Enterprise · 월 ₩2,400,000' },
  });
  nodes[filterBar.id] = filterBar;
  nodes[pagination.id] = pagination;
  nodes[emptyLayer.id] = emptyLayer;
  nodes[detailDrawer.id] = detailDrawer;
  table.slots.toolbar = [filterBar.id];
  table.slots.footer = [pagination.id];
  table.stateLayerIds.empty = emptyLayer.id;
  table.boundOverlayIds = [detailDrawer.id];

  // UX Pin attached to KPI
  const pin = createNodeFromCatalog('ux-pin', {
    id: 'n-pin-1',
    parentId: 'n-kpi',
    compositionRole: 'surface-attachment',
    attachmentAnchor: 'top-right',
    bounds: { x: 0, y: 0, width: 210, height: 68 },
    props: { title: '실시간 지표 연동', note: '카드 클릭 시 하단 Area 차트 시리즈 필터링' },
  });
  nodes[pin.id] = pin;
  nodes['n-kpi'].attachmentIds = [pin.id];

  const artboard = finalizeArtboard({
    id: artboardId,
    name: 'SaaS 대시보드',
    route: '/dashboard',
    preset: 'desktop',
    width: 1280,
    height: 900,
    foldLineY: 820,
    nodes,
    rootNodeIds: rootIds,
    connectors: [
      {
        id: 'conn-1',
        fromNodeId: 'n-kpi',
        toNodeId: 'n-area',
        trigger: 'click',
        label: '지표 선택 시 차트 필터링',
        style: 'dashed',
      },
    ],
    referenceOverlays: [],
  });

  return {
    schemaVersion: '2.0.0',
    id: nanoid(10),
    name: 'SaaS Analytics Dashboard',
    description: 'B2B 구독 SaaS 팀을 위한 실시간 매출·코호트 분석 대시보드',
    targetAudience: 'SaaS 프로덕트 매니저 및 그로스 분석가',
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: artboardId,
    artboards: { [artboardId]: artboard },
    designSystem: createDefaultDesignSystem('clean-saas'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

function buildAiWorkspaceProject(): StudioProject {
  const artboardId = 'ab-ai';
  const nodes: Record<string, SandboxNode> = {};
  const rootIds: string[] = [];
  const pushRoot = (n: SandboxNode) => {
    nodes[n.id] = n;
    rootIds.push(n.id);
    return n;
  };

  pushRoot(
    createNodeFromCatalog('nav-icon-rail', {
      id: 'ai-rail',
      bounds: { x: 0, y: 0, width: 64, height: 840 },
      zIndex: 5,
    }),
  );

  const chat = pushRoot(
    createNodeFromCatalog('ai-chat-stream', {
      id: 'ai-chat',
      name: 'AI 에이전트 대화 스트림',
      bounds: { x: 80, y: 20, width: 580, height: 610 },
      zIndex: 4,
      ux: {
        emphasis: 'primary',
        states: ['streaming', 'loading-skeleton'],
        interactions: [],
        gestures: [],
        motion: 'subtle-fade',
        responsive: { mobileBehavior: 'stack', sticky: 'none' },
      },
    }),
  );
  const thinking = createNodeFromCatalog('ai-thinking-accordion', {
    id: 'ai-think',
    parentId: chat.id,
    compositionRole: 'slot-child',
    slotKey: 'thinking',
    bounds: { x: 0, y: 0, width: 420, height: 92 },
  });
  const tool = createNodeFromCatalog('ai-tool-call', {
    id: 'ai-tool',
    parentId: chat.id,
    compositionRole: 'slot-child',
    slotKey: 'thinking',
    bounds: { x: 0, y: 0, width: 420, height: 76 },
  });
  nodes[thinking.id] = thinking;
  nodes[tool.id] = tool;
  chat.slots.thinking = [thinking.id, tool.id];

  pushRoot(
    createNodeFromCatalog('ai-suggestion-chips', {
      id: 'ai-chips',
      bounds: { x: 80, y: 644, width: 580, height: 44 },
      zIndex: 4,
    }),
  );

  pushRoot(
    createNodeFromCatalog('ai-prompt-composer', {
      id: 'ai-composer',
      bounds: { x: 80, y: 696, width: 580, height: 124 },
      zIndex: 5,
    }),
  );

  const artifact = pushRoot(
    createNodeFromCatalog('ai-artifact-viewer', {
      id: 'ai-artifact',
      name: '라이브 아티팩트 뷰어',
      bounds: { x: 676, y: 20, width: 584, height: 590 },
      zIndex: 4,
    }),
  );
  const innerChart = createNodeFromCatalog('chart-line', {
    id: 'ai-art-chart',
    parentId: artifact.id,
    compositionRole: 'slot-child',
    slotKey: 'body',
    bounds: { x: 0, y: 0, width: 520, height: 240 },
    props: { title: 'AI가 생성한 이탈률 예측 모델', subtitle: 'Live Preview' },
  });
  nodes[innerChart.id] = innerChart;
  artifact.slots.body = [innerChart.id];

  pushRoot(
    createNodeFromCatalog('ai-agent-monitor', {
      id: 'ai-swarm',
      bounds: { x: 676, y: 626, width: 584, height: 194 },
      zIndex: 4,
    }),
  );

  const artboard = finalizeArtboard({
    id: artboardId,
    name: 'AI 에이전트 워크스페이스',
    route: '/workspace',
    preset: 'desktop',
    width: 1280,
    height: 840,
    nodes,
    rootNodeIds: rootIds,
    connectors: [
      {
        id: 'conn-ai-1',
        fromNodeId: 'ai-chat',
        toNodeId: 'ai-artifact',
        trigger: 'click',
        label: '생성된 결과 우측 아티팩트 실시간 렌더',
        style: 'dashed',
      },
    ],
    referenceOverlays: [],
  });

  return {
    schemaVersion: '2.0.0',
    id: nanoid(10),
    name: 'AI Agent Artifact Studio',
    description:
      '듀얼 페인 채팅·추론 트레이스·라이브 아티팩트·스웜 모니터를 갖춘 AI 네이티브 작업창',
    targetAudience: 'AI 파워유저, 개발자, 리서처',
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: artboardId,
    artboards: { [artboardId]: artboard },
    designSystem: createDefaultDesignSystem('linear-dark'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

function buildLandingPageProject(): StudioProject {
  const artboardId = 'ab-landing';
  const nodes: Record<string, SandboxNode> = {};
  const rootIds: string[] = [];
  const pushRoot = (n: SandboxNode) => {
    nodes[n.id] = n;
    rootIds.push(n.id);
    return n;
  };

  pushRoot(
    createNodeFromCatalog('nav-top-bar', {
      id: 'lp-nav',
      variant: 'marketing',
      bounds: { x: 0, y: 0, width: 1280, height: 64 },
      props: { brand: 'Veloce', links: '제품 소개,고객 사례,요금제,문서', cta: '무료로 시작' },
    }),
  );
  pushRoot(
    createNodeFromCatalog('mkt-hero-split', {
      id: 'lp-hero',
      bounds: { x: 80, y: 88, width: 1120, height: 424 },
      props: {
        eyebrow: 'VELOCE ANALYTICS · 2026',
        headline: '고객 행동부터 매출 전환까지 하나의 화면에서 설계하세요',
        subcopy:
          '복잡한 SQL 쿼리 없이 팀 전체가 실시간 퍼널·코호트·구독 지표를 공유하고 즉시 실험을 배포합니다.',
        ctaPrimary: '14일 무료 체험 시작',
        ctaSecondary: '라이브 데모 보기',
        visualKind: 'dashboard',
        visualMetric: '+41.2% 전환',
      },
      ux: {
        emphasis: 'primary',
        states: [],
        interactions: [],
        gestures: [],
        motion: 'subtle-fade',
        responsive: { mobileBehavior: 'stack', sticky: 'none' },
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('mkt-logo-cloud', {
      id: 'lp-logos',
      bounds: { x: 80, y: 536, width: 1120, height: 88 },
      props: {
        caption: '빠르게 성장하는 4,200개 프로덕트 팀이 Veloce와 함께합니다',
        logos: 'TOSS,KARROT,KRAFTON,BUCKETPLACE,MUSINSA',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('mkt-feature-bento', {
      id: 'lp-bento',
      bounds: { x: 80, y: 648, width: 1120, height: 392 },
      props: {
        heading: '데이터 팀과 프로덕트 팀이 하나로 일하는 방식',
        cardCount: 3,
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('mkt-pricing', {
      id: 'lp-pricing',
      bounds: { x: 80, y: 1064, width: 1120, height: 424 },
      props: { heading: '팀 규모에 맞춘 투명한 요금제', tierCount: 3 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('mkt-cta-banner', {
      id: 'lp-cta',
      bounds: { x: 80, y: 1512, width: 1120, height: 184 },
      props: {
        title: '5분 만에 첫 실시간 퍼널 대시보드를 연결해 보세요',
        cta: '무료 워크스페이스 만들기',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('mkt-footer', {
      id: 'lp-footer',
      bounds: { x: 0, y: 1720, width: 1280, height: 224 },
      props: {
        brand: 'Veloce',
        tagline: '빠르게 성장하는 프로덕트 팀을 위한 실시간 분석 플랫폼',
        copyright: '© 2026 Veloce Inc. All rights reserved.',
      },
    }),
  );

  const artboard = finalizeArtboard({
    id: artboardId,
    name: '모던 SaaS 제품 랜딩페이지',
    route: '/',
    preset: 'desktop',
    width: 1280,
    height: 1968,
    foldLineY: 760,
    nodes,
    rootNodeIds: rootIds,
    connectors: [],
    referenceOverlays: [],
  });

  return {
    schemaVersion: '2.0.0',
    id: nanoid(10),
    name: 'Veloce SaaS Landing',
    description: '전환 중심 히어로·고객사 로고·벤토 기능소개·요금제·CTA로 구성된 모던 랜딩페이지',
    targetAudience: '스타트업 창업자 및 SaaS 방문자',
    techStack: 'nextjs-tailwind',
    activeArtboardId: artboardId,
    artboards: { [artboardId]: artboard },
    designSystem: createDefaultDesignSystem('editorial-paper'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

function buildMobileFintechProject(): StudioProject {
  const artboardId = 'ab-mobile';
  const nodes: Record<string, SandboxNode> = {};
  const rootIds: string[] = [];
  const pushRoot = (n: SandboxNode) => {
    nodes[n.id] = n;
    rootIds.push(n.id);
    return n;
  };

  pushRoot(
    createNodeFromCatalog('fintech-balance-hero', {
      id: 'mf-hero',
      bounds: { x: 16, y: 20, width: 358, height: 184 },
      ux: {
        emphasis: 'primary',
        states: ['loading-skeleton'],
        interactions: [],
        gestures: ['pull-to-refresh'],
        motion: 'spring-physics',
        responsive: { mobileBehavior: 'auto-adapt', sticky: 'none' },
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('fintech-ticker', {
      id: 'mf-t1',
      bounds: { x: 16, y: 218, width: 173, height: 86 },
      props: { symbol: 'KOSPI', name: '국내 증시', price: '2,742', change: '+1.2%' },
    }),
  );
  pushRoot(
    createNodeFromCatalog('fintech-ticker', {
      id: 'mf-t2',
      bounds: { x: 201, y: 218, width: 173, height: 86 },
      props: { symbol: 'USD', name: '원/달러 환율', price: '1,342원', change: '+0.4%' },
    }),
  );
  const tx = pushRoot(
    createNodeFromCatalog('fintech-transactions', {
      id: 'mf-tx',
      bounds: { x: 16, y: 318, width: 358, height: 268 },
    }),
  );
  const gesture = createNodeFromCatalog('ux-gesture-sticker', {
    id: 'mf-gest',
    parentId: tx.id,
    compositionRole: 'surface-attachment',
    attachmentAnchor: 'top-right',
    bounds: { x: 0, y: 0, width: 158, height: 32 },
    variant: 'swipe-left',
    props: { detail: '거래 항목 좌측 스와이프로 카테고리 편집' },
  });
  const sheet = createNodeFromCatalog('overlay-bottom-sheet', {
    id: 'mf-sheet',
    parentId: tx.id,
    compositionRole: 'bound-overlay',
    triggerEvent: 'click',
    bounds: { x: 0, y: 310, width: 358, height: 220 },
    props: { title: '거래 영수증 상세', detents: '50% / 90%' },
  });
  nodes[gesture.id] = gesture;
  nodes[sheet.id] = sheet;
  tx.attachmentIds = [gesture.id];
  tx.boundOverlayIds = [sheet.id];

  pushRoot(
    createNodeFromCatalog('nav-bottom-tabs', {
      id: 'mf-tabs',
      bounds: { x: 8, y: 760, width: 374, height: 68 },
      ux: {
        emphasis: 'supporting',
        states: [],
        interactions: [],
        gestures: [],
        motion: 'none',
        responsive: { mobileBehavior: 'auto-adapt', sticky: 'bottom' },
      },
    }),
  );

  const artboard = finalizeArtboard({
    id: artboardId,
    name: '모바일 핀테크 홈 (390px)',
    route: '/home',
    preset: 'mobile',
    width: 390,
    height: 844,
    nodes,
    rootNodeIds: rootIds,
    connectors: [],
    referenceOverlays: [],
  });

  return {
    schemaVersion: '2.0.0',
    id: nanoid(10),
    name: 'Mobile Fintech Home',
    description: '토스/핀테크 스타일의 모바일 자산 관리·거래내역·바텀시트 UX 흐름',
    targetAudience: '모바일 개인 금융 사용자',
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: artboardId,
    artboards: { [artboardId]: artboard },
    designSystem: createDefaultDesignSystem('fintech-crisp'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

function buildKanbanIssueProject(): StudioProject {
  const artboardId = 'ab-kanban';
  const nodes: Record<string, SandboxNode> = {};
  const rootIds: string[] = [];
  const pushRoot = (n: SandboxNode) => {
    nodes[n.id] = n;
    rootIds.push(n.id);
    return n;
  };

  pushRoot(
    createNodeFromCatalog('nav-sidebar', {
      id: 'kb-side',
      bounds: { x: 0, y: 0, width: 232, height: 824 },
      props: {
        workspace: 'Core Engineering',
        items: '내 이슈,활성 스프린트,백로그,로드맵,팀 설정',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('nav-page-header', {
      id: 'kb-hdr',
      bounds: { x: 256, y: 24, width: 1000, height: 72 },
      props: {
        breadcrumb: 'Core Engineering / Sprint 24',
        title: '이슈 트래커 보드',
        subtitle: '드래그로 상태를 변경하고 카드를 클릭해 상세를 편집하세요.',
      },
    }),
  );
  const kanban = pushRoot(
    createNodeFromCatalog('saas-kanban', {
      id: 'kb-board',
      bounds: { x: 256, y: 112, width: 1000, height: 424 },
      ux: {
        emphasis: 'primary',
        states: ['loading-skeleton', 'empty-state'],
        interactions: [],
        gestures: ['drag-reorder'],
        motion: 'subtle-fade',
        responsive: { mobileBehavior: 'horizontal-scroll', sticky: 'none' },
      },
    }),
  );
  const kbFilter = createNodeFromCatalog('nav-filter-bar', {
    id: 'kb-filter',
    parentId: kanban.id,
    compositionRole: 'slot-child',
    slotKey: 'toolbar',
    bounds: { x: 0, y: 0, width: 520, height: 34 },
    props: { filters: '전체,긴급 P0,프론트엔드,백엔드,내 담당' },
  });
  nodes[kbFilter.id] = kbFilter;
  kanban.slots.toolbar = [kbFilter.id];

  pushRoot(
    createNodeFromCatalog('saas-gantt', {
      id: 'kb-gantt',
      bounds: { x: 256, y: 552, width: 1000, height: 248 },
    }),
  );

  const artboard = finalizeArtboard({
    id: artboardId,
    name: '이슈 칸반 & 로드맵',
    route: '/issues',
    preset: 'desktop',
    width: 1280,
    height: 824,
    nodes,
    rootNodeIds: rootIds,
    connectors: [],
    referenceOverlays: [],
  });

  return {
    schemaVersion: '2.0.0',
    id: nanoid(10),
    name: 'Linear-Style Issue Tracker',
    description: '사이드바·필터 칸반 보드·분기 로드맵이 결합된 엔지니어링 이슈 관리 툴',
    targetAudience: '소프트웨어 엔지니어링 팀',
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: artboardId,
    artboards: { [artboardId]: artboard },
    designSystem: createDefaultDesignSystem('linear-dark'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

function buildBlankSandboxProject(): StudioProject {
  const artboardId = 'ab-blank';
  const artboard = finalizeArtboard({
    id: artboardId,
    name: '자유 샌드박스 캔버스',
    route: '/',
    preset: 'desktop',
    width: 1280,
    height: 860,
    nodes: {},
    rootNodeIds: [],
    connectors: [],
    referenceOverlays: [],
  });
  return {
    schemaVersion: '2.0.0',
    id: nanoid(10),
    name: 'Untitled Sandbox',
    description: `좌측 ${ALL_CATALOG_ITEMS.length}종 팔레트에서 컴포넌트를 끌어다 자유롭게 조합해 보세요.`,
    targetAudience: '웹/모바일 제품 사용자',
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: artboardId,
    artboards: { [artboardId]: artboard },
    designSystem: createDefaultDesignSystem('clean-saas'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

function buildHealthcarePortalProject(): StudioProject {
  const artboardId = 'ab-health';
  const nodes: Record<string, SandboxNode> = {};
  const rootIds: string[] = [];
  const pushRoot = (n: SandboxNode) => {
    nodes[n.id] = n;
    rootIds.push(n.id);
    return n;
  };

  pushRoot(
    createNodeFromCatalog('nav-top-bar', {
      id: 'hl-nav',
      bounds: { x: 0, y: 0, width: 1280, height: 64 },
      props: {
        brand: 'CarePulse',
        links: '내 건강,진료 예약,복약 관리,검진 기록',
        cta: '비대면 진료',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('nav-page-header', {
      id: 'hl-hdr',
      bounds: { x: 40, y: 80, width: 1200, height: 64 },
      props: {
        breadcrumb: 'CarePulse / 환자 포털',
        title: '김지현 님의 건강 요약',
        subtitle: '오늘 바이탈 수치와 예약된 진료를 한눈에 확인하세요.',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('health-vitals-card', {
      id: 'hl-vitals',
      bounds: { x: 40, y: 160, width: 768, height: 160 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('food-nutrition-panel', {
      id: 'hl-macro',
      bounds: { x: 824, y: 160, width: 416, height: 160 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('health-doctor-card', {
      id: 'hl-doc',
      bounds: { x: 40, y: 336, width: 376, height: 224 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('health-medication-tracker', {
      id: 'hl-med',
      bounds: { x: 432, y: 336, width: 376, height: 224 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('health-symptom-checker', {
      id: 'hl-sym',
      bounds: { x: 824, y: 336, width: 416, height: 224 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('chart-area', {
      id: 'hl-chart',
      bounds: { x: 40, y: 576, width: 1200, height: 248 },
      props: { title: '최근 30일 안정시 심박수 및 수면 추이', subtitle: '스마트워치 자동 동기화' },
      ux: {
        emphasis: 'primary',
        states: ['loading-skeleton', 'empty-state'],
        interactions: [],
        gestures: [],
        motion: 'subtle-fade',
        responsive: { mobileBehavior: 'stack', sticky: 'none' },
      },
    }),
  );

  const artboard = finalizeArtboard({
    id: artboardId,
    name: '헬스케어 환자 포털',
    route: '/patient/home',
    preset: 'desktop',
    width: 1280,
    height: 864,
    foldLineY: 780,
    nodes,
    rootNodeIds: rootIds,
    connectors: [],
    referenceOverlays: [],
  });

  return {
    schemaVersion: '2.0.0',
    id: nanoid(10),
    name: 'CarePulse Healthcare Portal',
    description: '바이탈 모니터·전문의 비대면 예약·복약 스케줄·증상 트리아지를 갖춘 헬스케어 포털',
    targetAudience: '건강 관리 사용자 및 비대면 진료 환자',
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: artboardId,
    artboards: { [artboardId]: artboard },
    designSystem: createDefaultDesignSystem('clinical-mint'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

function buildTravelBookingProject(): StudioProject {
  const artboardId = 'ab-travel';
  const nodes: Record<string, SandboxNode> = {};
  const rootIds: string[] = [];
  const pushRoot = (n: SandboxNode) => {
    nodes[n.id] = n;
    rootIds.push(n.id);
    return n;
  };

  pushRoot(
    createNodeFromCatalog('nav-top-bar', {
      id: 'tr-nav',
      bounds: { x: 0, y: 0, width: 1280, height: 64 },
      props: {
        brand: 'StayFlow',
        links: '제주 스테이,항공권,일정 플래너,트립 가이드',
        cta: '예약 조회',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('input-search', {
      id: 'tr-search',
      bounds: { x: 40, y: 80, width: 520, height: 48 },
      props: { placeholder: '제주 애월, 성산, 서귀포 스테이 또는 항공편 검색...' },
    }),
  );
  pushRoot(
    createNodeFromCatalog('nav-filter-bar', {
      id: 'tr-filter',
      bounds: { x: 576, y: 80, width: 664, height: 48 },
      props: { filters: '전체,오션뷰,슈퍼호스트,무료취소,조식포함' },
    }),
  );
  pushRoot(
    createNodeFromCatalog('travel-hotel-card', {
      id: 'tr-h1',
      variant: 'badge',
      bounds: { x: 40, y: 144, width: 288, height: 288 },
      props: {
        title: '성산 오션뷰 스테이',
        location: '제주 서귀포시 · 해변 도보 3분',
        price: '₩185,000 / 박',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('travel-hotel-card', {
      id: 'tr-h2',
      bounds: { x: 344, y: 144, width: 288, height: 288 },
      props: {
        title: '애월 돌담 프라이빗 빌라',
        location: '제주 애월읍 · 바다 전망 테라스',
        price: '₩240,000 / 박',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('media-map-explorer', {
      id: 'tr-map',
      bounds: { x: 648, y: 144, width: 592, height: 288 },
      props: { location: '제주 애월 · 성산 주변' },
    }),
  );
  pushRoot(
    createNodeFromCatalog('travel-flight-card', {
      id: 'tr-fl',
      bounds: { x: 40, y: 448, width: 592, height: 160 },
      props: {
        airline: '대한항공 KE1205',
        depart: '09:20',
        arrive: '10:35',
        from: 'GMP',
        to: 'CJU',
        price: '₩98,000',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('mobility-ride-tracker', {
      id: 'tr-ride',
      bounds: { x: 40, y: 624, width: 592, height: 200 },
      props: {
        eta: '제주공항 5분 후 픽업',
        driver: '현우진 기사님 · ★ 4.98',
        plate: '제주 21하 4820',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('travel-itinerary-timeline', {
      id: 'tr-itin',
      bounds: { x: 648, y: 448, width: 592, height: 376 },
      props: { title: 'Day 1 · 제주 애월 & 협재 해안 코스' },
    }),
  );

  const artboard = finalizeArtboard({
    id: artboardId,
    name: '여행 · 숙소 예약 플랫폼',
    route: '/explore',
    preset: 'desktop',
    width: 1280,
    height: 864,
    foldLineY: 780,
    nodes,
    rootNodeIds: rootIds,
    connectors: [],
    referenceOverlays: [],
  });

  return {
    schemaVersion: '2.0.0',
    id: nanoid(10),
    name: 'StayFlow Travel & Booking',
    description:
      '제주 숙소 리스팅·실시간 지도 탐색·김포-제주 항공권·일정 타임라인·공항 픽업 배차를 통합한 여행 플랫폼',
    targetAudience: '자유여행객 및 숙소/항공 예약 고객',
    techStack: 'nextjs-tailwind',
    activeArtboardId: artboardId,
    artboards: { [artboardId]: artboard },
    designSystem: createDefaultDesignSystem('sunset-coral'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

function buildDevOpsConsoleProject(): StudioProject {
  const artboardId = 'ab-devops';
  const nodes: Record<string, SandboxNode> = {};
  const rootIds: string[] = [];
  const pushRoot = (n: SandboxNode) => {
    nodes[n.id] = n;
    rootIds.push(n.id);
    return n;
  };

  pushRoot(
    createNodeFromCatalog('nav-sidebar', {
      id: 'do-side',
      bounds: { x: 0, y: 0, width: 224, height: 860 },
      props: {
        workspace: 'CloudOps Prod',
        items: '개요,배포 파이프라인,API 테스터,로그/터미널,인프라 상태,환경 변수',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('nav-page-header', {
      id: 'do-hdr',
      bounds: { x: 248, y: 20, width: 1004, height: 62 },
      props: {
        breadcrumb: 'CloudOps / production',
        title: '배포 & 인프라 관제 콘솔',
        subtitle: '실시간 빌드 상태, 코드 Diff 및 API 엔드포인트를 점검합니다.',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('dev-deployment-list', {
      id: 'do-dep',
      bounds: { x: 248, y: 100, width: 580, height: 230 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('dev-service-health', {
      id: 'do-hlth',
      bounds: { x: 848, y: 100, width: 404, height: 230 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('dev-code-diff', {
      id: 'do-diff',
      bounds: { x: 248, y: 350, width: 500, height: 226 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('dev-api-playground', {
      id: 'do-api',
      bounds: { x: 768, y: 350, width: 484, height: 226 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('saas-terminal', {
      id: 'do-term',
      bounds: { x: 248, y: 596, width: 1004, height: 234 },
    }),
  );

  const artboard = finalizeArtboard({
    id: artboardId,
    name: 'DevOps 관제 콘솔',
    route: '/console/deployments',
    preset: 'desktop',
    width: 1280,
    height: 860,
    foldLineY: 780,
    nodes,
    rootNodeIds: rootIds,
    connectors: [],
    referenceOverlays: [],
  });

  return {
    schemaVersion: '2.0.0',
    id: nanoid(10),
    name: 'CloudOps Developer Console',
    description:
      '배포 파이프라인·가동률 모니터·코드 Diff·API Playground·실시간 터미널을 갖춘 개발자 콘솔',
    targetAudience: '풀스택 엔지니어 및 SRE/DevOps 팀',
    techStack: 'react-tailwind-shadcn',
    activeArtboardId: artboardId,
    artboards: { [artboardId]: artboard },
    designSystem: createDefaultDesignSystem('terminal-ops'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

function buildFoodCommerceProject(): StudioProject {
  const artboardId = 'ab-food';
  const nodes: Record<string, SandboxNode> = {};
  const rootIds: string[] = [];
  const pushRoot = (n: SandboxNode) => {
    nodes[n.id] = n;
    rootIds.push(n.id);
    return n;
  };

  pushRoot(
    createNodeFromCatalog('nav-top-bar', {
      id: 'fd-nav',
      bounds: { x: 0, y: 0, width: 1280, height: 60 },
      props: {
        brand: 'TableDash',
        links: '배달 맛집,테이블 예약,프리미엄 마켓,주문 내역',
        cta: '장바구니 (2)',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('food-store-header', {
      id: 'fd-store',
      bounds: { x: 40, y: 80, width: 780, height: 152 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('food-table-reservation', {
      id: 'fd-res',
      bounds: { x: 840, y: 80, width: 400, height: 220 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('food-menu-card', {
      id: 'fd-m1',
      bounds: { x: 40, y: 252, width: 380, height: 132 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('food-menu-card', {
      id: 'fd-m2',
      bounds: { x: 440, y: 252, width: 380, height: 132 },
      variant: 'spicy',
      props: {
        name: '매콤 해산물 토마토 리조또',
        desc: '완도산 전복과 새우, 수제 아라비아따 소스로 끓인 리조또',
        price: '₩21,500',
      },
    }),
  );
  pushRoot(
    createNodeFromCatalog('commerce-delivery-tracker', {
      id: 'fd-deliv',
      bounds: { x: 40, y: 404, width: 780, height: 170 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('commerce-review-breakdown', {
      id: 'fd-rev',
      bounds: { x: 40, y: 594, width: 780, height: 220 },
    }),
  );
  pushRoot(
    createNodeFromCatalog('commerce-cart-summary', {
      id: 'fd-cart',
      bounds: { x: 840, y: 320, width: 400, height: 494 },
    }),
  );

  const artboard = finalizeArtboard({
    id: artboardId,
    name: '푸드 · 스토어 주문 화면',
    route: '/store/osteria',
    preset: 'desktop',
    width: 1280,
    height: 860,
    foldLineY: 780,
    nodes,
    rootNodeIds: rootIds,
    connectors: [],
    referenceOverlays: [],
  });

  return {
    schemaVersion: '2.0.0',
    id: nanoid(10),
    name: 'TableDash Food & Dining',
    description:
      '매장 헤더·대표 메뉴 주문·테이블 예약·실시간 배달 트래커·리뷰·장바구니를 조합한 로컬 커머스',
    targetAudience: '배달·식당 예약 모바일/웹 소비자',
    techStack: 'nextjs-tailwind',
    activeArtboardId: artboardId,
    artboards: { [artboardId]: artboard },
    designSystem: createDefaultDesignSystem('warm-commerce'),
    snapshots: [],
    updatedAt: new Date().toISOString(),
  };
}

export const STARTER_TEMPLATES: StarterTemplate[] = [
  {
    id: 'saas-dashboard',
    name: 'SaaS Analytics Dashboard',
    koName: 'SaaS 매출 대시보드',
    description: '사이드바 + KPI 4열 + 차트 + 필터/페이지네이션/드로어 결합 테이블',
    themePresetId: 'clean-saas',
    badge: '추천 스타터',
    build: buildSaasDashboardProject,
  },
  {
    id: 'ai-workspace',
    name: 'AI Agent Artifact Studio',
    koName: 'AI 에이전트 워크스페이스',
    description: '추론 아코디언 + 툴 실행 카드 + 프롬프트 독 + 라이브 아티팩트 + 스웜 모니터',
    themePresetId: 'linear-dark',
    badge: 'AI Native',
    build: buildAiWorkspaceProject,
  },
  {
    id: 'healthcare-portal',
    name: 'Healthcare Patient Portal',
    koName: '헬스케어 환자 포털',
    description: '생체 바이탈 + 영양 매크로 + 전문의 예약 + 복약 스케줄 + 증상 체크',
    themePresetId: 'clinical-mint',
    badge: '의료 · 헬스',
    build: buildHealthcarePortalProject,
  },
  {
    id: 'travel-booking-app',
    name: 'Travel & Stay Booking',
    koName: '여행 · 숙소 예약 플랫폼',
    description: '숙소 카드 + 지도 탐색 + 항공권 티켓 + 여행 일정 타임라인 + 픽업 배차',
    themePresetId: 'sunset-coral',
    badge: '여행 · 예약',
    build: buildTravelBookingProject,
  },
  {
    id: 'devops-console',
    name: 'DevOps Developer Console',
    koName: '개발자 DevOps 콘솔',
    description: '배포 파이프라인 + 인프라 상태 + 코드 Diff + API 테스터 + 터미널',
    themePresetId: 'terminal-ops',
    badge: '개발자 도구',
    build: buildDevOpsConsoleProject,
  },
  {
    id: 'food-commerce-app',
    name: 'Food & Dining Storefront',
    koName: '푸드 · 식당 예약 스토어',
    description: '매장 헤더 + 메뉴 주문 카드 + 테이블 예약 + 배달 트래커 + 리뷰 + 장바구니',
    themePresetId: 'warm-commerce',
    badge: '푸드 · 로컬',
    build: buildFoodCommerceProject,
  },
  {
    id: 'landing-page',
    name: 'Modern Product Landing',
    koName: '모던 SaaS 랜딩페이지',
    description: '히어로·로고·벤토·요금제·CTA·푸터 (긴 페이지 스마트 슬라이싱 체험용)',
    themePresetId: 'editorial-paper',
    badge: '장문 슬라이싱',
    build: buildLandingPageProject,
  },
  {
    id: 'mobile-fintech',
    name: 'Mobile Fintech Home',
    koName: '모바일 핀테크 홈 (390px)',
    description: '토스 스타일 잔액 히어로 + 티커 + 거래내역 + 스와이프 제스처 + 바텀시트',
    themePresetId: 'fintech-crisp',
    badge: '모바일 UX',
    device: 'mobile',
    screenCount: 1,
    build: buildMobileFintechProject,
  },
  {
    id: 'linear-kanban',
    name: 'Linear Issue Tracker',
    koName: '이슈 칸반 & 로드맵',
    description: '사이드바 + 필터 결합 3컬럼 칸반 보드 + 분기 로드맵 간트 차트',
    themePresetId: 'linear-dark',
    badge: '생산성 앱',
    device: 'desktop',
    screenCount: 1,
    build: buildKanbanIssueProject,
  },
  {
    id: 'saas-multipage-flow',
    name: 'SaaS App Flow (4 Screens)',
    koName: 'SaaS 웹앱 풀 플로우 (4화면)',
    description:
      '로그인 → 매출 대시보드 → 고객 상세 · 설정까지 화면 플로우와 Play 시뮬레이션이 연결된 풀 앱',
    themePresetId: 'clean-saas',
    badge: '4화면 플로우',
    device: 'desktop',
    screenCount: 4,
    build: () => buildSaasMultiPageFlowProject(createNodeFromCatalog),
  },
  {
    id: 'mobile-commerce-flow',
    name: 'Mobile Commerce Flow (4 Screens)',
    koName: '모바일 커머스 앱 플로우 (4화면)',
    description: '스토어 홈 → 상품 상세 → 장바구니/결제 → 배송 추적 390px 모바일 멀티스크린 앱',
    themePresetId: 'warm-commerce',
    badge: '모바일 4화면',
    device: 'mobile',
    screenCount: 4,
    build: () => buildMobileCommerceFlowProject(createNodeFromCatalog),
  },
  {
    id: 'healthcare-booking-flow',
    name: 'Healthcare Booking Flow (3 Screens)',
    koName: '헬스케어 진료 예약 플로우 (3화면)',
    description: '환자 바이탈 대시보드 → 전문의·시간대 선택 → 예약 확정까지 연결된 의료 앱 플로우',
    themePresetId: 'clinical-mint',
    badge: '3화면 플로우',
    device: 'desktop',
    screenCount: 3,
    build: () => buildHealthcareFlowProject(createNodeFromCatalog),
  },
  {
    id: 'ai-launch-flow',
    name: 'AI Product Launch Flow (3 Screens)',
    koName: 'AI 제품 런칭 플로우 (3화면)',
    description: '프로덕트 랜딩 → 빠른 가입 → AI 에이전트 워크스페이스 3화면 멀티스크린 앱',
    themePresetId: 'linear-dark',
    badge: '3화면 플로우',
    device: 'desktop',
    screenCount: 3,
    build: () => buildAiLaunchFlowProject(createNodeFromCatalog),
  },
  {
    id: 'blank-sandbox',
    name: 'Blank Canvas',
    koName: '빈 캔버스',
    description: `백지 아트보드에서 ${ALL_CATALOG_ITEMS.length}종 UI/UX 컴포넌트를 자유롭게 설계`,
    themePresetId: 'clean-saas',
    badge: '빈 캔버스',
    device: 'desktop',
    screenCount: 1,
    build: buildBlankSandboxProject,
  },
  ...DECLARATIVE_TEMPLATE_BLUEPRINTS.map(
    (bp): StarterTemplate => ({
      id: bp.id,
      name: bp.name,
      koName: bp.koName,
      description: bp.description,
      themePresetId: bp.themePresetId,
      badge: bp.badge,
      category: bp.category,
      industryId: bp.industryId,
      device: bp.screens[0]?.preset ?? 'desktop',
      screenCount: bp.screens.length,
      layoutShell: bp.screens[0]?.layoutShell,
      tags: bp.tags,
      build: (brandKitOverride) => buildProjectFromBlueprint(bp, brandKitOverride),
    }),
  ),
];
