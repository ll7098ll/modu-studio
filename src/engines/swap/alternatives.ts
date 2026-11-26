import { ALL_CATALOG_ITEMS, getCatalogItem } from '@/registry/catalog';
import type { CatalogItem } from '@/types/studio';

export interface SwapRoleGroup {
  id: string;
  label: string;
  description: string;
  types: string[];
}

export interface IndustryPack {
  id: string;
  label: string;
  description: string;
  types: string[];
}

/**
 * Semantic UI/UX Role Groups powering instant 1-Click In-Place Alternative Swapping.
 * Clicking ANY component on the canvas immediately recommends drop-in replacements
 * that serve the same architectural role (e.g. Area Chart <-> Bar/Donut/Radar/Heatmap).
 */
export const SWAP_ROLE_GROUPS: SwapRoleGroup[] = [
  {
    id: 'header-nav',
    label: '상단 네비게이션 · 헤더 대안',
    description: '앱/웹 상단 바, 메뉴바, 페이지 헤더를 다른 탐색 패턴으로 교체',
    types: [
      'nav-top-bar',
      'ui-navigation-menu',
      'ui-menubar',
      'nav-mega-menu',
      'nav-page-header',
      'nav-announcement-strip',
      'nav-mobile-header',
      'nav-breadcrumb',
      'food-store-header',
    ],
  },
  {
    id: 'side-nav',
    label: '사이드바 · 탐색 바 대안',
    description: '좌측 사이드바, 아이콘 레일, 하단 탭바, 플로팅 독으로 즉시 전환',
    types: [
      'nav-sidebar',
      'nav-icon-rail',
      'nav-workspace-switcher',
      'commerce-facet-sidebar',
      'nav-bottom-tabs',
      'nav-floating-dock',
      'nav-toc',
    ],
  },
  {
    id: 'hero-banner',
    label: '히어로 · 메인 배너 대안',
    description: '스플릿 히어로, 중앙 집중 히어로, 잔액 히어로, CTA 배너로 교체',
    types: [
      'mkt-hero-split',
      'mkt-hero-centered',
      'fintech-balance-hero',
      'mkt-cta-banner',
      'mkt-stats-banner',
      'edu-progress-banner',
      'mkt-logo-cloud',
      'food-store-header',
    ],
  },
  {
    id: 'metrics-kpi',
    label: 'KPI · 핵심 지표 대안',
    description: '4열 KPI, 바이탈 모니터, 링 차트, 게이지, 리더보드, 자산 비중으로 교체',
    types: [
      'chart-kpi-row',
      'chart-kpi-card',
      'health-vitals-card',
      'chart-progress-rings',
      'chart-gauge',
      'chart-live-ticker',
      'fintech-ticker',
      'data-leaderboard',
      'ai-confidence-meter',
      'food-nutrition-panel',
      'trade-portfolio-alloc',
      'mkt-stats-banner',
      'edu-progress-banner',
    ],
  },
  {
    id: 'charts-viz',
    label: '차트 · 시각화 대안',
    description: '영역·선·막대·도넛·레이더·히트맵·퍼널·호가창·상태 보드로 1클릭 전환',
    types: [
      'chart-area',
      'chart-line',
      'chart-bar',
      'chart-donut',
      'chart-radar',
      'chart-scatter',
      'chart-comparison-bar',
      'chart-heatmap',
      'chart-funnel',
      'chart-uptime-bars',
      'chart-sparkline',
      'dev-service-health',
      'trade-orderbook',
      'trade-portfolio-alloc',
    ],
  },
  {
    id: 'data-display',
    label: '테이블 · 리스트 · 보드 대안',
    description: '데이터 테이블, 기본 표, 칸반 보드, 타임라인, 캘린더, 배포 목록 등으로 전환',
    types: [
      'data-table',
      'ui-table',
      'data-list',
      'data-master-detail',
      'saas-kanban',
      'saas-gantt',
      'data-timeline',
      'data-calendar',
      'data-property-grid',
      'data-tree-view',
      'data-org-tree',
      'data-accordion',
      'ui-collapsible',
      'dev-deployment-list',
      'dev-code-diff',
      'edu-assignment-list',
      'travel-itinerary-timeline',
      'fintech-transactions',
      'health-medication-tracker',
      'media-episode-list',
      'saas-webhook-log',
      'saas-course-curriculum',
    ],
  },
  {
    id: 'buttons-actions',
    label: '버튼 · 액션 · 토글 대안',
    description: '프라이머리/아웃라인/아이콘/스플릿 버튼, 버튼 그룹, 토글, FAB로 교체',
    types: [
      'btn-primary',
      'btn-secondary',
      'ui-icon-button',
      'btn-split',
      'btn-group',
      'ui-toggle',
      'ui-toggle-group',
      'btn-fab',
      'nav-fab-speed-dial',
      'ui-icon',
    ],
  },
  {
    id: 'text-inputs',
    label: '텍스트 입력 · 폼 대안',
    description: '인풋, 인풋 그룹, 검색창, 폼 필드, 텍스트영역, Combobox, OTP로 교체',
    types: [
      'input-text',
      'ui-input-group',
      'input-search',
      'ui-form-field',
      'input-textarea',
      'input-password',
      'input-autocomplete',
      'input-otp',
      'input-tag-chips',
      'input-phone',
      'input-copyable',
      'inputs-mobile-search',
      'input-format-toolbar',
      'input-signature',
    ],
  },
  {
    id: 'selection-controls',
    label: '선택 · 필터 · 탭 컨트롤 대안',
    description: '셀렉트, 스위치, 체크박스, 라디오, 탭, 세그먼트, 필터바, 슬라이더로 교체',
    types: [
      'input-select',
      'input-switch',
      'ui-checkbox',
      'input-checkbox-group',
      'ui-radio-group',
      'input-radio-cards',
      'nav-tabs',
      'nav-segmented',
      'nav-filter-bar',
      'nav-stepper',
      'nav-pagination',
      'input-slider',
      'input-number-stepper',
      'input-date-picker',
      'input-time-picker',
      'input-rating',
      'input-color-picker',
      'input-file-dropzone',
    ],
  },
  {
    id: 'typography-text',
    label: '타이포그래피 · 텍스트 · 아이콘 대안',
    description: 'H1/H2/H3, 본문, Eyebrow, 인용구, 콜아웃, 체크리스트, 키캡, 아이콘으로 교체',
    types: [
      'typo-h1',
      'typo-h2',
      'typo-h3',
      'typo-paragraph',
      'typo-eyebrow',
      'typo-blockquote',
      'typo-callout',
      'typo-checklist',
      'typo-kv-pair',
      'typo-icon-row',
      'typo-link',
      'typo-kbd',
      'typo-brand-logo',
      'typo-numbered-steps',
      'ui-label',
      'ui-icon',
    ],
  },
  {
    id: 'cards-surfaces',
    label: '카드 · 컨테이너 · 운영 위젯 대안',
    description: '표준 카드, 글래스 카드, 벤토, 프로필, CRM 딜, 채용, 근태, 퀴즈 카드로 교체',
    types: [
      'frame-card',
      'frame-glass-card',
      'ui-box',
      'frame-bento-box',
      'ui-scroll-area',
      'frame-split-pane',
      'data-profile-card',
      'data-media-card',
      'crm-deal-card',
      'crm-customer-360',
      'hr-candidate-card',
      'hr-attendance-widget',
      'saas-billing-card',
      'saas-onboarding-checklist',
      'saas-settings-panel',
      'saas-api-keys',
      'saas-team-roles',
      'edu-quiz-card',
      'edu-flashcard',
    ],
  },
  {
    id: 'commerce-booking',
    label: '커머스 · 예약 · 결제 · 매물 대안',
    description: '상품, 숙소, 항공권, 메뉴 주문, 의료진 예약, 부동산 매물, 환전, 장바구니로 교체',
    types: [
      'commerce-product-card',
      'commerce-product-grid',
      'travel-hotel-card',
      'travel-flight-card',
      'food-menu-card',
      'food-table-reservation',
      'estate-property-card',
      'estate-mortgage-calc',
      'health-doctor-card',
      'commerce-cart-summary',
      'commerce-checkout-payment',
      'commerce-coupon-card',
      'commerce-delivery-tracker',
      'commerce-time-slots',
      'commerce-seat-map',
      'commerce-review-breakdown',
      'trade-swap-widget',
      'fintech-credit-card',
      'mkt-paywall-gate',
    ],
  },
  {
    id: 'ai-interfaces',
    label: 'AI · 에이전트 · 챗봇 대안',
    description: '채팅 스트림, 프롬프트 입력창, 추론 아코디언, 모델 비교, 툴 콜, API 테스터로 교체',
    types: [
      'ai-chat-stream',
      'ai-prompt-composer',
      'ai-thinking-accordion',
      'ai-tool-call',
      'ai-artifact-viewer',
      'ai-citations',
      'ai-suggestion-chips',
      'ai-model-params',
      'ai-voice-bar',
      'ai-agent-monitor',
      'ai-template-cards',
      'ai-context-pills',
      'ai-confidence-meter',
      'ai-model-compare',
      'ai-chatbot-widget',
      'ai-media-gen-grid',
      'health-symptom-checker',
      'dev-api-playground',
    ],
  },
  {
    id: 'media-iot',
    label: '미디어 · 소셜 · 지도 · IoT 대안',
    description:
      '이미지, 영상, 뮤직 플레이어, 캐러셀, 지도, 배차 트래커, 평면도, 스마트홈으로 교체',
    types: [
      'media-image',
      'ui-aspect-ratio',
      'media-video-player',
      'media-audio-player',
      'media-music-player',
      'media-episode-list',
      'media-gallery',
      'media-carousel',
      'media-before-after',
      'media-social-post',
      'media-comment-thread',
      'media-stories-rail',
      'media-swipe-deck',
      'media-video-call',
      'media-map-explorer',
      'media-qr-share',
      'mobility-ride-tracker',
      'estate-floorplan-preview',
      'iot-thermostat-dial',
      'iot-device-grid',
    ],
  },
  {
    id: 'overlays-feedback',
    label: '모달 · 시트 · 팝오버 · 상태 대안',
    description:
      'Dialog, Alert Dialog, Sheet, Bottom Sheet, Popover, Toast, Skeleton, Empty로 교체',
    types: [
      'overlay-modal',
      'overlay-confirm-dialog',
      'overlay-drawer',
      'overlay-bottom-sheet',
      'overlay-action-sheet',
      'overlay-popover',
      'overlay-dropdown',
      'ui-context-menu',
      'ui-hover-card',
      'overlay-tooltip',
      'overlay-command-palette',
      'overlay-alert-banner',
      'overlay-toast',
      'overlay-empty-state',
      'overlay-skeleton',
      'ui-spinner',
      'overlay-cookie-banner',
      'overlay-tour-spotlight',
      'overlay-error-page',
      'overlay-maintenance',
      'overlay-permission-prompt',
      'overlay-shortcuts-modal',
    ],
  },
  {
    id: 'marketing-sections',
    label: '랜딩 · 요금제 · 인증 · 블로그 대안',
    description: '요금제, 비교표, 기능 벤토, 블로그 그리드, 후기, 로그인 카드, 푸터로 교체',
    types: [
      'mkt-pricing',
      'mkt-comparison',
      'mkt-feature-bento',
      'mkt-bento-editorial',
      'mkt-testimonials',
      'mkt-auth-card',
      'mkt-countdown',
      'mkt-cta-banner',
      'mkt-footer',
      'mkt-logo-cloud',
      'mkt-hero-split',
      'mkt-hero-centered',
    ],
  },
  {
    id: 'ux-annotations',
    label: 'UX 주석 · 설계 스티커 대안',
    description: 'UX 핀, 포스트잇, 제스처, 모션, 햅틱, 레드라인, 분기, API 태그로 교체',
    types: [
      'ux-pin',
      'ux-sticky-note',
      'ux-gesture-sticker',
      'ux-motion-badge',
      'ux-haptic-tag',
      'ux-focal-ring',
      'ux-fold-line',
      'ux-dimension-ruler',
      'ux-responsive-tag',
      'ux-a11y-tag',
      'ux-persona-badge',
      'ux-state-matrix-note',
      'ux-redline-spec',
      'ux-decision-diamond',
      'ux-api-endpoint-tag',
    ],
  },
];

/**
 * Curated Cross-Industry UI Packs so users can browse & swap any block into
 * Healthcare, Travel, Food, DevOps, EdTech, Real Estate, Trading, CRM/HR, AI, Media/IoT, etc.
 */
export const INDUSTRY_PACKS: IndustryPack[] = [
  {
    id: 'healthcare',
    label: '의료 · 헬스',
    description: '생체 바이탈, 전문의 예약, 복약 관리, 증상 트리아지, 식단 매크로',
    types: [
      'health-vitals-card',
      'health-doctor-card',
      'health-medication-tracker',
      'health-symptom-checker',
      'food-nutrition-panel',
    ],
  },
  {
    id: 'travel',
    label: '여행 · 모빌리티',
    description: '숙소 카드, 항공권 티켓, 여행 일정 타임라인, 실시간 배차, 지도 탐색',
    types: [
      'travel-hotel-card',
      'travel-flight-card',
      'travel-itinerary-timeline',
      'mobility-ride-tracker',
      'media-map-explorer',
      'commerce-seat-map',
    ],
  },
  {
    id: 'food',
    label: '배달 · 푸드',
    description: '매장 헤더, 메뉴 주문 카드, 테이블 예약, 배달 추적, 영양성분, 리뷰',
    types: [
      'food-store-header',
      'food-menu-card',
      'food-table-reservation',
      'commerce-delivery-tracker',
      'food-nutrition-panel',
      'commerce-review-breakdown',
    ],
  },
  {
    id: 'devops',
    label: '개발자 · DevOps',
    description: '배포 파이프라인, 코드 Diff, API Playground, 인프라 상태, 터미널, 웹훅 로그',
    types: [
      'dev-deployment-list',
      'dev-code-diff',
      'dev-api-playground',
      'dev-service-health',
      'saas-terminal',
      'saas-api-keys',
      'saas-webhook-log',
    ],
  },
  {
    id: 'edtech',
    label: '교육 · 에듀테크',
    description: '인터랙티브 퀴즈, 플래시카드, 학습 스트릭, 과제 목록, 강의 커리큘럼',
    types: [
      'edu-quiz-card',
      'edu-flashcard',
      'edu-progress-banner',
      'edu-assignment-list',
      'saas-course-curriculum',
    ],
  },
  {
    id: 'realestate',
    label: '부동산 · 공간',
    description: '매물 리스팅, 대출 계산기, 평면도 스펙, 지도 탐색, 전후 비교 슬라이더',
    types: [
      'estate-property-card',
      'estate-mortgage-calc',
      'estate-floorplan-preview',
      'media-map-explorer',
      'media-before-after',
    ],
  },
  {
    id: 'trading',
    label: '금융 · 트레이딩',
    description: '호가창, 자산 환전/스왑, 포트폴리오 비중, 잔액 히어로, 시세 티커, 거래 내역',
    types: [
      'trade-orderbook',
      'trade-swap-widget',
      'trade-portfolio-alloc',
      'fintech-balance-hero',
      'fintech-ticker',
      'fintech-credit-card',
      'fintech-transactions',
    ],
  },
  {
    id: 'crm-hr',
    label: 'CRM · HR 운영',
    description: '영업 딜 카드, 고객 360 프로필, 채용 지원자, 출퇴근 위젯, 팀 권한, 칸반',
    types: [
      'crm-deal-card',
      'crm-customer-360',
      'hr-candidate-card',
      'hr-attendance-widget',
      'saas-team-roles',
      'saas-kanban',
    ],
  },
  {
    id: 'media-iot',
    label: '미디어 · 스마트홈',
    description: '뮤직 플레이어, 플레이리스트, 스마트 온도계, IoT 기기 타일, 스토리, 숏폼',
    types: [
      'media-music-player',
      'media-episode-list',
      'iot-thermostat-dial',
      'iot-device-grid',
      'media-stories-rail',
      'media-video-player',
    ],
  },
  {
    id: 'ai-agent',
    label: 'AI · 에이전트',
    description: 'AI 채팅, 프롬프트 바, 추론 과정, 툴 실행, 모델 비교, 미디어 생성 그리드',
    types: [
      'ai-chat-stream',
      'ai-prompt-composer',
      'ai-thinking-accordion',
      'ai-tool-call',
      'ai-model-compare',
      'ai-media-gen-grid',
      'ai-chatbot-widget',
    ],
  },
];

export interface SwapAlternativesResult {
  roleLabel: string;
  roleDescription: string;
  alternatives: CatalogItem[];
}

/**
 * Returns role-matched UI/UX drop-in alternatives for any selected componentType.
 * Falls back cleanly to same-category components if a type is not in an explicit group.
 */
export function getSwapAlternatives(componentType: string): SwapAlternativesResult {
  const currentItem = getCatalogItem(componentType);
  const matchedGroups = SWAP_ROLE_GROUPS.filter((g) => g.types.includes(componentType));

  const seen = new Set<string>([componentType]);
  const alternatives: CatalogItem[] = [];

  for (const grp of matchedGroups) {
    for (const t of grp.types) {
      if (seen.has(t)) continue;
      const item = getCatalogItem(t);
      if (item) {
        seen.add(t);
        alternatives.push(item);
      }
    }
  }

  // Fallback or supplement with same-category items so every single block always has rich swap choices
  if (alternatives.length < 6 && currentItem) {
    for (const item of ALL_CATALOG_ITEMS) {
      if (seen.has(item.type)) continue;
      if (item.category === currentItem.category) {
        seen.add(item.type);
        alternatives.push(item);
      }
      if (alternatives.length >= 16) break;
    }
  }

  const primary = matchedGroups[0];
  return {
    roleLabel: primary?.label ?? '같은 카테고리의 대체 UI/UX',
    roleDescription:
      primary?.description ??
      '현재 블록의 위치와 크기를 유지한 채 다른 UI 패턴으로 즉시 교체합니다.',
    alternatives,
  };
}

export function getIndustryPackItems(packId: string): CatalogItem[] {
  const pack = INDUSTRY_PACKS.find((p) => p.id === packId);
  if (!pack) return [];
  return pack.types.map((t) => getCatalogItem(t)).filter((i): i is CatalogItem => Boolean(i));
}
