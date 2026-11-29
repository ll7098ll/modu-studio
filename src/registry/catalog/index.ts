import { getChoseong } from 'es-hangul';
import Fuse from 'fuse.js';
import type { CatalogCategory, CatalogItem, CatalogSuperGroup } from '@/types/studio';
import { CONVERSION_AND_DATA_BLOCKS } from './conversionAndDataBlocks';
import { CORE_CATALOG_ITEMS } from './coreBlocks';
import { DOMAIN_CATALOG_ITEMS } from './domainBlocks';
import { ESSENTIAL_CATALOG_ITEMS } from './essentialBlocks';
import { EXPANDED_CATALOG_ITEMS } from './expandedBlocks';
import { EXPERIENCE_CATALOG_ITEMS } from './experienceBlocks';
import { INDUSTRY_CATALOG_ITEMS } from './industryBlocks';
import { LANDING_SECTION_ITEMS } from './landingSectionBlocks';
import { LIFESTYLE_AND_AGENT_BLOCKS } from './lifestyleAndAgentBlocks';
import { MOBILE_APP_ITEMS } from './mobileAppBlocks';
import { SHADCN_PRIMITIVE_ITEMS } from './shadcnPrimitives';
import { TYPOGRAPHY_CATALOG_ITEMS } from './typographyBlocks';
import { WEB_APP_CATALOG_BLOCKS } from './webAppBlocks';
import { WORK_PATTERN_ITEMS } from './workPatternBlocks';
import { WORKPLACE_AND_COMMERCE_BLOCKS } from './workplaceAndCommerceBlocks';

export interface SuperGroupMeta {
  id: CatalogSuperGroup;
  name: string;
  koName: string;
  description: string;
  categories: CatalogCategory[];
}

export const CATALOG_SUPER_GROUPS: SuperGroupMeta[] = [
  {
    id: 'basics',
    name: 'Basics & Controls',
    koName: '① 텍스트 · 폼 · 프레임',
    description: '제목·아이콘·버튼·입력폼·카드·레이아웃 기본 부품',
    categories: ['typography', 'inputs', 'frames'],
  },
  {
    id: 'navigation-data',
    name: 'Navigation & Data',
    koName: '② 탐색 · 데이터 · 차트',
    description: '네비바·사이드바·테이블·리스트·KPI·각종 차트',
    categories: ['navigation', 'data', 'charts'],
  },
  {
    id: 'domain-ai',
    name: 'Domain & AI Modules',
    koName: '③ AI · 랜딩 · 서비스 모듈',
    description: 'AI 에이전트·랜딩·칸반·커머스·예약·핀테크·미디어',
    categories: ['ai', 'marketing', 'saas', 'commerce', 'media'],
  },
  {
    id: 'overlays-ux',
    name: 'Overlays & UX Guides',
    koName: '④ 모달 · 상태 · UX 스티커',
    description: '모달·드로어·바텀시트·빈화면·로딩·UX 주석/제스처',
    categories: ['overlays', 'ux'],
  },
];

export interface CategoryMeta {
  id: CatalogCategory;
  superGroup: CatalogSuperGroup;
  name: string;
  koName: string;
  accentColor: string;
}

export const CATALOG_CATEGORIES: CategoryMeta[] = [
  {
    id: 'typography',
    superGroup: 'basics',
    name: 'Typography & Icons',
    koName: '타이포 · 아이콘',
    accentColor: '#38bdf8',
  },
  {
    id: 'inputs',
    superGroup: 'basics',
    name: 'Buttons & Form Inputs',
    koName: '버튼 · 입력 폼',
    accentColor: '#0ea5e9',
  },
  {
    id: 'frames',
    superGroup: 'basics',
    name: 'Frames & Layout Containers',
    koName: '프레임 · 컨테이너',
    accentColor: '#3b82f6',
  },
  {
    id: 'navigation',
    superGroup: 'navigation-data',
    name: 'Navigation & Wayfinding',
    koName: '네비게이션 · 탐색',
    accentColor: '#6366f1',
  },
  {
    id: 'data',
    superGroup: 'navigation-data',
    name: 'Data Tables & Lists',
    koName: '데이터 · 테이블 · 리스트',
    accentColor: '#14b8a6',
  },
  {
    id: 'charts',
    superGroup: 'navigation-data',
    name: 'Charts & KPI Analytics',
    koName: '차트 · 지표',
    accentColor: '#10b981',
  },
  {
    id: 'ai',
    superGroup: 'domain-ai',
    name: 'AI & Agentic UI',
    koName: 'AI · 에이전트 UI',
    accentColor: '#06b6d4',
  },
  {
    id: 'marketing',
    superGroup: 'domain-ai',
    name: 'Marketing, Pricing & Auth',
    koName: '랜딩 · 요금제 · 인증',
    accentColor: '#f97316',
  },
  {
    id: 'saas',
    superGroup: 'domain-ai',
    name: 'SaaS & Productivity',
    koName: 'SaaS · 생산성',
    accentColor: '#8b5cf6',
  },
  {
    id: 'commerce',
    superGroup: 'domain-ai',
    name: 'Commerce, Booking & Fintech',
    koName: '커머스 · 예약 · 핀테크',
    accentColor: '#22c55e',
  },
  {
    id: 'media',
    superGroup: 'domain-ai',
    name: 'Media, Social & Geo',
    koName: '미디어 · 소셜 · 지도',
    accentColor: '#ec4899',
  },
  {
    id: 'overlays',
    superGroup: 'overlays-ux',
    name: 'Overlays, Sheets & States',
    koName: '모달 · 오버레이 · 상태',
    accentColor: '#ef4444',
  },
  {
    id: 'ux',
    superGroup: 'overlays-ux',
    name: 'UX Stickers & Blueprint Guides',
    koName: 'UX 스티커 · 가이드 ★',
    accentColor: '#f59e0b',
  },
];

export type ShadcnMicroGroup =
  | 'all'
  | 'actions'
  | 'forms'
  | 'text-icon'
  | 'layout'
  | 'nav'
  | 'data-status'
  | 'overlays';

export interface ShadcnEntrySpec {
  type: string;
  shortName: string; // Clean shadcn/ui canonical label for compact icon tiles
  group: Exclude<ShadcnMicroGroup, 'all'>;
}

/**
 * Curated canonical shadcn/ui + Frontend Primitive Registry (58 atomic building blocks).
 * Shown front-and-center in the iconic Left Palette so users can craft real frontend UIs block by block.
 */
export const SHADCN_PRIMITIVE_SPECS: ShadcnEntrySpec[] = [
  // Actions & Buttons (7)
  { type: 'btn-primary', shortName: 'Button', group: 'actions' },
  { type: 'btn-secondary', shortName: 'Button Outline', group: 'actions' },
  { type: 'ui-icon-button', shortName: 'Icon Button', group: 'actions' },
  { type: 'btn-group', shortName: 'Button Group', group: 'actions' },
  { type: 'ui-toggle', shortName: 'Toggle', group: 'actions' },
  { type: 'ui-toggle-group', shortName: 'Toggle Group', group: 'actions' },
  { type: 'btn-split', shortName: 'Split Button', group: 'actions' },

  // Forms & Inputs (13)
  { type: 'input-text', shortName: 'Input', group: 'forms' },
  { type: 'ui-input-group', shortName: 'Input Group', group: 'forms' },
  { type: 'input-textarea', shortName: 'Textarea', group: 'forms' },
  { type: 'ui-form-field', shortName: 'Field / Form', group: 'forms' },
  { type: 'ui-label', shortName: 'Label', group: 'forms' },
  { type: 'input-select', shortName: 'Select', group: 'forms' },
  { type: 'input-autocomplete', shortName: 'Combobox', group: 'forms' },
  { type: 'ui-checkbox', shortName: 'Checkbox', group: 'forms' },
  { type: 'ui-radio-group', shortName: 'Radio Group', group: 'forms' },
  { type: 'input-switch', shortName: 'Switch', group: 'forms' },
  { type: 'input-slider', shortName: 'Slider', group: 'forms' },
  { type: 'input-otp', shortName: 'Input OTP', group: 'forms' },
  { type: 'input-date-picker', shortName: 'Date Picker', group: 'forms' },

  // Typography & Icons (8)
  { type: 'ui-icon', shortName: 'Icon', group: 'text-icon' },
  { type: 'typo-h1', shortName: 'Heading H1', group: 'text-icon' },
  { type: 'typo-h2', shortName: 'Heading H2', group: 'text-icon' },
  { type: 'typo-h3', shortName: 'Heading H3', group: 'text-icon' },
  { type: 'typo-paragraph', shortName: 'Paragraph', group: 'text-icon' },
  { type: 'typo-link', shortName: 'Link', group: 'text-icon' },
  { type: 'typo-kbd', shortName: 'Kbd', group: 'text-icon' },
  { type: 'typo-blockquote', shortName: 'Blockquote', group: 'text-icon' },

  // Layout & Surfaces (7)
  { type: 'frame-card', shortName: 'Card', group: 'layout' },
  { type: 'ui-box', shortName: 'Box', group: 'layout' },
  { type: 'frame-divider', shortName: 'Separator', group: 'layout' },
  { type: 'frame-split-pane', shortName: 'Resizable', group: 'layout' },
  { type: 'ui-scroll-area', shortName: 'Scroll Area', group: 'layout' },
  { type: 'ui-aspect-ratio', shortName: 'Aspect Ratio', group: 'layout' },
  { type: 'media-image', shortName: 'Image', group: 'layout' },

  // Navigation & Menus (8)
  { type: 'nav-tabs', shortName: 'Tabs', group: 'nav' },
  { type: 'nav-breadcrumb', shortName: 'Breadcrumb', group: 'nav' },
  { type: 'nav-pagination', shortName: 'Pagination', group: 'nav' },
  { type: 'ui-navigation-menu', shortName: 'Nav Menu', group: 'nav' },
  { type: 'ui-menubar', shortName: 'Menubar', group: 'nav' },
  { type: 'nav-sidebar', shortName: 'Sidebar', group: 'nav' },
  { type: 'nav-top-bar', shortName: 'Navbar', group: 'nav' },
  { type: 'nav-segmented', shortName: 'Segmented', group: 'nav' },

  // Data, Display & Status (11)
  { type: 'ui-avatar', shortName: 'Avatar', group: 'data-status' },
  { type: 'data-badge', shortName: 'Badge', group: 'data-status' },
  { type: 'ui-table', shortName: 'Table', group: 'data-status' },
  { type: 'data-table', shortName: 'Data Table', group: 'data-status' },
  { type: 'data-accordion', shortName: 'Accordion', group: 'data-status' },
  { type: 'ui-collapsible', shortName: 'Collapsible', group: 'data-status' },
  { type: 'data-calendar', shortName: 'Calendar', group: 'data-status' },
  { type: 'media-carousel', shortName: 'Carousel', group: 'data-status' },
  { type: 'ui-progress', shortName: 'Progress', group: 'data-status' },
  { type: 'overlay-skeleton', shortName: 'Skeleton', group: 'data-status' },
  { type: 'ui-spinner', shortName: 'Spinner', group: 'data-status' },

  // Overlays, Feedback & Menus (11)
  { type: 'overlay-modal', shortName: 'Dialog', group: 'overlays' },
  { type: 'overlay-confirm-dialog', shortName: 'Alert Dialog', group: 'overlays' },
  { type: 'overlay-drawer', shortName: 'Sheet', group: 'overlays' },
  { type: 'overlay-bottom-sheet', shortName: 'Drawer', group: 'overlays' },
  { type: 'overlay-popover', shortName: 'Popover', group: 'overlays' },
  { type: 'overlay-dropdown', shortName: 'Dropdown', group: 'overlays' },
  { type: 'ui-context-menu', shortName: 'Context Menu', group: 'overlays' },
  { type: 'ui-hover-card', shortName: 'Hover Card', group: 'overlays' },
  { type: 'overlay-tooltip', shortName: 'Tooltip', group: 'overlays' },
  { type: 'overlay-command-palette', shortName: 'Command', group: 'overlays' },
  { type: 'overlay-alert-banner', shortName: 'Alert', group: 'overlays' },
  { type: 'overlay-toast', shortName: 'Sonner Toast', group: 'overlays' },
  { type: 'overlay-empty-state', shortName: 'Empty State', group: 'overlays' },
];

export const SHADCN_MICRO_GROUPS: Array<{ id: ShadcnMicroGroup; label: string }> = [
  { id: 'all', label: '전체' },
  { id: 'actions', label: '버튼·토글' },
  { id: 'forms', label: '입력·폼' },
  { id: 'text-icon', label: '텍스트·아이콘' },
  { id: 'layout', label: '카드·레이아웃' },
  { id: 'nav', label: '탐색·메뉴' },
  { id: 'data-status', label: '데이터·상태' },
  { id: 'overlays', label: '모달·피드백' },
];

export const SHADCN_SPEC_BY_TYPE = new Map<string, ShadcnEntrySpec>(
  SHADCN_PRIMITIVE_SPECS.map((s) => [s.type, s]),
);

export const ALL_CATALOG_ITEMS: CatalogItem[] = [
  ...SHADCN_PRIMITIVE_ITEMS,
  ...TYPOGRAPHY_CATALOG_ITEMS,
  ...CORE_CATALOG_ITEMS,
  ...DOMAIN_CATALOG_ITEMS,
  ...EXPERIENCE_CATALOG_ITEMS,
  ...EXPANDED_CATALOG_ITEMS,
  ...INDUSTRY_CATALOG_ITEMS,
  ...CONVERSION_AND_DATA_BLOCKS,
  ...WORKPLACE_AND_COMMERCE_BLOCKS,
  ...LIFESTYLE_AND_AGENT_BLOCKS,
  ...WEB_APP_CATALOG_BLOCKS,
  ...ESSENTIAL_CATALOG_ITEMS,
  ...LANDING_SECTION_ITEMS,
  ...MOBILE_APP_ITEMS,
  ...WORK_PATTERN_ITEMS,
];

const catalogMap = new Map<string, CatalogItem>();
for (const item of ALL_CATALOG_ITEMS) {
  catalogMap.set(item.type, item);
}

export const SHADCN_PRIMITIVE_CATALOG: CatalogItem[] = SHADCN_PRIMITIVE_SPECS.map((s) =>
  catalogMap.get(s.type),
).filter((i): i is CatalogItem => Boolean(i));

export const SECTION_AND_DOMAIN_CATALOG: CatalogItem[] = ALL_CATALOG_ITEMS.filter(
  (i) => !SHADCN_SPEC_BY_TYPE.has(i.type),
);

export function getCatalogItem(type: string): CatalogItem | undefined {
  return catalogMap.get(type);
}

export function getCanonicalShortName(item: CatalogItem): string {
  const spec = SHADCN_SPEC_BY_TYPE.get(item.type);
  if (spec) return spec.shortName;
  return item.name.split('(')[0].trim();
}

interface SearchDoc {
  item: CatalogItem;
  choseong: string;
  searchText: string;
}

const searchDocs: SearchDoc[] = ALL_CATALOG_ITEMS.map((item) => {
  const spec = SHADCN_SPEC_BY_TYPE.get(item.type);
  const joinedKo = `${item.koName} ${item.tags.join(' ')}`;
  return {
    item,
    choseong: getChoseong(joinedKo).replace(/\s+/g, ''),
    searchText:
      `${spec ? `shadcn ${spec.shortName} ` : ''}${item.name} ${item.koName} ${item.description} ${item.tags.join(' ')} ${item.type}`.toLowerCase(),
  };
});

const fuse = new Fuse(searchDocs, {
  keys: [
    { name: 'item.koName', weight: 0.4 },
    { name: 'item.name', weight: 0.3 },
    { name: 'item.tags', weight: 0.2 },
    { name: 'item.description', weight: 0.1 },
  ],
  threshold: 0.38,
  ignoreLocation: true,
});

const CHOSEONG_REGEX = /^[ㄱ-ㅎ]+$/;

/**
 * Supports Korean, English, shadcn/ui canonical names, Korean Chosung ("ㅊㅌ"),
 * superGroup, category, and optional pool restriction.
 */
export function searchCatalog(
  query: string,
  category?: CatalogCategory | 'all',
  superGroup?: CatalogSuperGroup | 'all',
  pool?: CatalogItem[],
): CatalogItem[] {
  const poolTypeSet = pool ? new Set(pool.map((p) => p.type)) : null;

  const allowedCategories =
    category && category !== 'all'
      ? new Set<CatalogCategory>([category])
      : superGroup && superGroup !== 'all'
        ? new Set<CatalogCategory>(
            CATALOG_SUPER_GROUPS.find((g) => g.id === superGroup)?.categories ?? [],
          )
        : null;

  const filterPool = (items: CatalogItem[]) =>
    items.filter((i) => {
      if (poolTypeSet && !poolTypeSet.has(i.type)) return false;
      if (allowedCategories && !allowedCategories.has(i.category)) return false;
      return true;
    });

  const trimmed = query.trim();
  if (!trimmed) return filterPool(pool ?? ALL_CATALOG_ITEMS);

  const lower = trimmed.toLowerCase();
  const compact = trimmed.replace(/\s+/g, '');

  if (CHOSEONG_REGEX.test(compact)) {
    return filterPool(searchDocs.filter((d) => d.choseong.includes(compact)).map((d) => d.item));
  }

  const direct: CatalogItem[] = searchDocs
    .filter((d) => d.searchText.includes(lower))
    .map((d) => d.item);
  const fuzzy: CatalogItem[] = fuse.search(trimmed).map((r) => r.item.item);

  const seen = new Set<string>();
  const merged: CatalogItem[] = [];
  for (const item of [...direct, ...fuzzy]) {
    if (seen.has(item.type)) continue;
    if (poolTypeSet && !poolTypeSet.has(item.type)) continue;
    if (allowedCategories && !allowedCategories.has(item.category)) continue;
    seen.add(item.type);
    merged.push(item);
  }
  return merged;
}
