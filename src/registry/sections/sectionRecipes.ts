import { nanoid } from 'nanoid';
import { getCatalogItem } from '@/registry/catalog';
import type { SandboxNode } from '@/types/studio';
import { EXPANSION_DOMAIN_APP_RECIPES } from './recipes/expansionDomainApps';
import { EXPANSION_MARKETING_DATA_RECIPES } from './recipes/expansionMarketingData';
import { EXPANSION_MOBILE_SYSTEM_RECIPES } from './recipes/expansionMobileSystem';
import { EXPANSION_WEB_APP_RECIPES } from './recipes/expansionWebApps';
import { LANDING_SECTION_RECIPES } from './recipes/landingSections';
import { MOBILE_APP_SECTION_RECIPES } from './recipes/mobileAppSections';
import { WORK_PATTERN_SECTION_RECIPES } from './recipes/workPatternSections';

export type SectionCategoryId =
  | 'header'
  | 'hero'
  | 'features'
  | 'commerce'
  | 'dashboard'
  | 'data'
  | 'pricing'
  | 'social'
  | 'cta-auth'
  | 'ai-dev'
  | 'webapp-collab'
  | 'webapp-studio'
  | 'mobile-app'
  | 'tablet-kiosk'
  | 'auth-system'
  | 'footer';

export interface SectionCategoryMeta {
  id: SectionCategoryId;
  koName: string;
  desc: string;
}

export const SECTION_CATEGORIES: SectionCategoryMeta[] = [
  { id: 'header', koName: '상단 헤더', desc: '네비게이션 · 공지 띠 · 페이지 제목' },
  { id: 'hero', koName: '히어로 배너', desc: '첫 화면 메인 소개 · 스플릿 · 중앙 강조' },
  { id: 'features', koName: '특장점 · 벤토', desc: '기능 그리드 · 팀원 · 연혁 · 연동' },
  { id: 'commerce', koName: '상품 · 예약 · 도메인', desc: '쇼핑 · 좌석 · 펫 · 법률 · 웨딩 · 기부' },
  { id: 'dashboard', koName: 'KPI · 고급 차트', desc: '코호트 · 워터폴 · 트리맵 · 호가창 · SLA' },
  { id: 'data', koName: '표 · HR · 문서', desc: '테이블 · 전자결재 · OKR · 위키 · 파일' },
  { id: 'pricing', koName: '요금제 · 계산기', desc: '플랜 카드 · 요금 계산기 · 초대 리워드' },
  { id: 'social', koName: '후기 · 게임 · 업데이트', desc: '리뷰 · FAQ · Changelog · e스포츠' },
  { id: 'cta-auth', koName: 'CTA · 로그인', desc: '전환 배너 · 로그인 · 문의 폼' },
  { id: 'ai-dev', koName: 'AI · 개발자', desc: '워크플로우 · 바이브코딩 · SQL · API · 로그' },
  {
    id: 'webapp-collab',
    koName: '협업 · 생산성 웹앱',
    desc: '채팅 · 메일 · 타임블록 캘린더 · 노션 DB · 포모도로',
  },
  {
    id: 'webapp-studio',
    koName: '에디터 · 빌더 툴',
    desc: '화이트보드 · 폼 빌더 · 영상 타임라인 · 슬라이드 · 토큰',
  },
  { id: 'mobile-app', koName: '모바일 전용', desc: '온보딩 · 가계부 · 습관 · EV · AI 음성' },
  {
    id: 'tablet-kiosk',
    koName: '태블릿 · 키오스크 · IoT',
    desc: '무인 주문 · 스마트홈 · 물류 관제 · 공공',
  },
  {
    id: 'auth-system',
    koName: '인증 · 온보딩 · 시스템',
    desc: '소셜 OAuth · 가입 위저드 · 2FA · 영수증',
  },
  { id: 'footer', koName: '푸터', desc: '하단 링크 · 저작권 마무리' },
];

export interface SectionRecipe {
  id: string;
  category: SectionCategoryId;
  koName: string;
  description: string;
  tags: string[];
  preferredDevice?: 'desktop' | 'mobile' | 'both';
  buildNodes: (artboardWidth: number) => SandboxNode[];
}

function makeNode(
  componentType: string,
  bounds: { x: number; y: number; width: number; height: number },
  overrides: Partial<SandboxNode> = {},
): SandboxNode {
  const item = getCatalogItem(componentType);
  return {
    id: overrides.id ?? nanoid(10),
    markId: overrides.markId ?? 'B-00',
    componentType,
    category: item?.category ?? 'frames',
    name: overrides.name ?? item?.koName ?? componentType,
    parentId: null,
    compositionRole: 'root',
    activeStatePreview: 'default',
    childIds: [],
    slots: {},
    attachmentIds: [],
    boundOverlayIds: [],
    stateLayerIds: {},
    containerMode: overrides.containerMode ?? item?.defaultContainerMode ?? 'none',
    bounds,
    zIndex: overrides.zIndex ?? 1,
    locked: false,
    visible: true,
    opacity: 1,
    variant: overrides.variant ?? item?.defaultVariant ?? 'default',
    props: { ...(item?.defaultProps ?? {}), ...(overrides.props ?? {}) },
    styleOverride: overrides.styleOverride,
    sectionRole: overrides.sectionRole,
    ux: {
      emphasis: overrides.ux?.emphasis ?? 'secondary',
      states: overrides.ux?.states ?? [],
      interactions: overrides.ux?.interactions ?? [],
      gestures: overrides.ux?.gestures ?? [],
      motion: overrides.ux?.motion ?? 'none',
      responsive: overrides.ux?.responsive ?? { mobileBehavior: 'auto-adapt', sticky: 'none' },
    },
  };
}

function contentSpan(w: number): { x: number; w: number; isMobile: boolean } {
  const isMobile = w <= 520;
  const pad = isMobile ? 16 : Math.min(80, Math.round(w * 0.0625));
  return { x: pad, w: Math.max(240, w - pad * 2), isMobile };
}

function twoCol(w: number, gap = 20): { x1: number; x2: number; cw: number; isMobile: boolean } {
  const s = contentSpan(w);
  if (s.isMobile) return { x1: s.x, x2: s.x, cw: s.w, isMobile: true };
  const cw = Math.floor((s.w - gap) / 2);
  return { x1: s.x, x2: s.x + cw + gap, cw, isMobile: false };
}

function threeCol(
  w: number,
  gap = 18,
): { xs: [number, number, number]; cw: number; isMobile: boolean } {
  const s = contentSpan(w);
  if (s.isMobile) return { xs: [s.x, s.x, s.x], cw: s.w, isMobile: true };
  const cw = Math.floor((s.w - gap * 2) / 3);
  return { xs: [s.x, s.x + cw + gap, s.x + (cw + gap) * 2], cw, isMobile: false };
}

export const SECTION_RECIPES: SectionRecipe[] = [
  // ==================== 1. HEADER (5) ====================
  {
    id: 'sec-nav-top',
    category: 'header',
    koName: '상단 네비게이션 바',
    description: '브랜드 로고 + 메뉴 링크 + 우측 핵심 CTA 버튼',
    tags: ['헤더', '네비바', '상단', '메뉴'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const isMobile = w <= 520;
      if (isMobile) {
        return [
          makeNode(
            'nav-mobile-header',
            { x: 0, y: 0, width: w, height: 56 },
            { sectionRole: 'header', zIndex: 10 },
          ),
        ];
      }
      return [
        makeNode(
          'nav-top-bar',
          { x: 0, y: 0, width: w, height: 64 },
          { sectionRole: 'header', zIndex: 10 },
        ),
      ];
    },
  },
  {
    id: 'sec-nav-announce-top',
    category: 'header',
    koName: '공지 띠 + 상단 헤더',
    description: '프로모션 공지 배너와 메인 네비게이션 세트',
    tags: ['공지', '프로모션', '헤더', '배너'],
    preferredDevice: 'desktop',
    buildNodes: (w) => [
      makeNode(
        'nav-announcement-strip',
        { x: 0, y: 0, width: w, height: 36 },
        { sectionRole: 'header', zIndex: 11 },
      ),
      makeNode(
        w <= 520 ? 'nav-mobile-header' : 'nav-top-bar',
        { x: 0, y: 36, width: w, height: w <= 520 ? 56 : 64 },
        { sectionRole: 'header', zIndex: 10 },
      ),
    ],
  },
  {
    id: 'sec-page-header-actions',
    category: 'header',
    koName: '페이지 타이틀 + 액션 바',
    description: '브레드크럼, 대시보드 제목, 검색/필터 조합',
    tags: ['타이틀', '페이지헤더', '대시보드'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'nav-page-header',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 96 : 84 },
          { sectionRole: 'header' },
        ),
      ];
    },
  },
  {
    id: 'sec-store-header',
    category: 'header',
    koName: '매장 · 브랜드 프로필 헤더',
    description: '평점, 배달/영업정보, 대표 헤더가 포함된 로컬 상단',
    tags: ['매장', '카페', '식당', '프로필'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'food-store-header',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 160 : 152 },
          { sectionRole: 'header' },
        ),
      ];
    },
  },
  {
    id: 'sec-tabs-filter-bar',
    category: 'header',
    koName: '탭 + 필터 탐색 바',
    description: '카테고리 탭과 상태 필터가 결합된 탐색 줄',
    tags: ['탭', '필터', '검색', '카테고리'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 16);
      if (c.isMobile) {
        return [
          makeNode(
            'inputs-mobile-search',
            { x: c.x1, y: 0, width: c.cw, height: 48 },
            { sectionRole: 'header' },
          ),
          makeNode(
            'nav-tabs',
            { x: c.x1, y: 58, width: c.cw, height: 44 },
            { sectionRole: 'header' },
          ),
        ];
      }
      return [
        makeNode(
          'nav-tabs',
          { x: c.x1, y: 0, width: Math.round(c.cw * 0.9), height: 46 },
          { sectionRole: 'header' },
        ),
        makeNode(
          'nav-filter-bar',
          { x: c.x2 - Math.round(c.cw * 0.1), y: 0, width: Math.round(c.cw * 1.1), height: 46 },
          { sectionRole: 'header' },
        ),
      ];
    },
  },

  // ==================== 2. HERO (7) ====================
  {
    id: 'sec-hero-split',
    category: 'hero',
    koName: '좌우 분할 히어로',
    description: '좌측 핵심 카피·CTA + 우측 비주얼 쇼케이스 정석 구성',
    tags: ['히어로', '스플릿', '랜딩', '메인'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-hero-split',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 320 : 410 },
          {
            sectionRole: 'hero',
            ux: {
              emphasis: 'primary',
              states: [],
              interactions: [],
              gestures: [],
              motion: 'subtle-fade',
              responsive: { mobileBehavior: 'stack' },
            },
          },
        ),
      ];
    },
  },
  {
    id: 'sec-hero-centered',
    category: 'hero',
    koName: '중앙 집중형 히어로',
    description: '강렬한 중앙 헤드라인과 듀얼 CTA 버튼으로 시선 집중',
    tags: ['히어로', '중앙', '임팩트', '랜딩'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-hero-centered',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 290 : 340 },
          {
            sectionRole: 'hero',
            ux: {
              emphasis: 'primary',
              states: [],
              interactions: [],
              gestures: [],
              motion: 'subtle-fade',
              responsive: { mobileBehavior: 'auto-adapt' },
            },
          },
        ),
      ];
    },
  },
  {
    id: 'sec-hero-video',
    category: 'hero',
    koName: '히어로 + 데모 영상 쇼케이스',
    description: '중앙 메시지 아래 대형 제품 데모 플레이어가 이어지는 구성',
    tags: ['영상', '데모', '히어로', 'SaaS'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-hero-centered',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 250 : 280 },
          { sectionRole: 'hero' },
        ),
        makeNode(
          'media-video-player',
          { x: s.x, y: s.isMobile ? 264 : 296, width: s.w, height: s.isMobile ? 210 : 340 },
          { sectionRole: 'hero' },
        ),
      ];
    },
  },
  {
    id: 'sec-hero-countdown',
    category: 'hero',
    koName: '이벤트 · 런칭 카운트다운 히어로',
    description: 'D-Day 타이머와 사전예약 CTA를 결합한 프로모션 첫 화면',
    tags: ['이벤트', '카운트다운', '런칭', '사전예약'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-hero-centered',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 260 : 290 },
          { sectionRole: 'hero' },
        ),
        makeNode(
          'mkt-countdown',
          { x: s.x, y: s.isMobile ? 274 : 308, width: s.w, height: s.isMobile ? 120 : 128 },
          { sectionRole: 'hero' },
        ),
      ];
    },
  },
  {
    id: 'sec-hero-editorial-profile',
    category: 'hero',
    koName: '포트폴리오 · 크리에이터 인트로',
    description: '프로필 카드와 대표 소개 문구가 어우러진 개인/에이전시 히어로',
    tags: ['포트폴리오', '프로필', '소개', '에이전시'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 24);
      if (c.isMobile) {
        return [
          makeNode(
            'data-profile-card',
            { x: c.x1, y: 0, width: c.cw, height: 176 },
            { sectionRole: 'hero' },
          ),
          makeNode(
            'typo-h1',
            { x: c.x1, y: 192, width: c.cw, height: 72 },
            { sectionRole: 'hero' },
          ),
          makeNode(
            'btn-primary',
            { x: c.x1, y: 276, width: c.cw, height: 44 },
            { sectionRole: 'hero', props: { label: '프로젝트 문의하기' } },
          ),
        ];
      }
      return [
        makeNode(
          'typo-eyebrow',
          { x: c.x1, y: 12, width: 240, height: 30 },
          { sectionRole: 'hero' },
        ),
        makeNode(
          'typo-h1',
          { x: c.x1, y: 50, width: c.cw + 80, height: 76 },
          { sectionRole: 'hero' },
        ),
        makeNode(
          'typo-paragraph',
          { x: c.x1, y: 136, width: c.cw + 40, height: 74 },
          { sectionRole: 'hero' },
        ),
        makeNode(
          'btn-primary',
          { x: c.x1, y: 222, width: 176, height: 44 },
          { sectionRole: 'hero', props: { label: '프로젝트 문의하기' } },
        ),
        makeNode(
          'data-profile-card',
          { x: c.x2 + 80, y: 24, width: c.cw - 80, height: 220 },
          { sectionRole: 'hero' },
        ),
      ];
    },
  },
  {
    id: 'sec-hero-fintech',
    category: 'hero',
    koName: '핀테크 잔액 + 신용카드 히어로',
    description: '총 보유 자산과 대표 카드, 빠른 송금 액션 구성',
    tags: ['핀테크', '자산', '송금', '카드'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'fintech-balance-hero',
            { x: c.x1, y: 0, width: c.cw, height: 184 },
            { sectionRole: 'hero' },
          ),
          makeNode(
            'fintech-credit-card',
            { x: c.x1, y: 198, width: c.cw, height: 184 },
            { sectionRole: 'hero' },
          ),
        ];
      }
      return [
        makeNode(
          'fintech-balance-hero',
          { x: c.x1, y: 0, width: Math.round(c.cw * 1.15), height: 210 },
          { sectionRole: 'hero' },
        ),
        makeNode(
          'fintech-credit-card',
          { x: c.x2 + Math.round(c.cw * 0.15), y: 0, width: Math.round(c.cw * 0.85), height: 210 },
          { sectionRole: 'hero' },
        ),
      ];
    },
  },
  {
    id: 'sec-hero-edu-streak',
    category: 'hero',
    koName: '학습 진도 · 챌린지 배너',
    description: '연속 학습 스트릭, XP 진도율, 오늘의 레슨 시작 배너',
    tags: ['교육', '학습', '스트릭', '강의'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'edu-progress-banner',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 148 : 140 },
          { sectionRole: 'hero' },
        ),
      ];
    },
  },

  // ==================== 3. FEATURES & BENTO (7) ====================
  {
    id: 'sec-feature-bento',
    category: 'features',
    koName: '트렌디 벤토 특장점 그리드',
    description: '애플/Linear 스타일 비대칭 벤토 박스로 핵심 가치 강조',
    tags: ['벤토', '특장점', '기능', '그리드'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-feature-bento',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 380 : 370 },
          { sectionRole: 'features' },
        ),
      ];
    },
  },
  {
    id: 'sec-feature-editorial',
    category: 'features',
    koName: '매거진 에디토리얼 3분할',
    description: '콘텐츠·아티클·케이스 스터디용 매거진 스타일 그리드',
    tags: ['매거진', '에디토리얼', '아티클', '블로그'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-bento-editorial',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 320 : 290 },
          { sectionRole: 'features' },
        ),
      ];
    },
  },
  {
    id: 'sec-feature-3cards',
    category: 'features',
    koName: '3열 미디어·포트폴리오 카드',
    description: '썸네일+태그+제목으로 구성된 정갈한 3단 카드 섹션',
    tags: ['3열', '카드', '포트폴리오', '콘텐츠'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const t = threeCol(w, 18);
      const titles = ['브랜드 아이덴티티 리뉴얼', '모바일 앱 UX 고도화', '디자인 시스템 2.0 구축'];
      const tags = ['BRANDING', 'PRODUCT UX', 'SYSTEM'];
      return [0, 1, 2].map((i) =>
        makeNode(
          'data-media-card',
          {
            x: t.xs[i],
            y: t.isMobile ? i * 256 : 0,
            width: t.cw,
            height: t.isMobile ? 242 : 276,
          },
          {
            sectionRole: 'features',
            props: { tag: tags[i], title: titles[i], meta: '케이스 스터디 · 4분 읽기' },
          },
        ),
      );
    },
  },
  {
    id: 'sec-feature-before-after',
    category: 'features',
    koName: '비포 & 애프터 비교 쇼케이스',
    description: '도입 전후·리모델링·보정 효과를 한눈에 보여주는 슬라이더',
    tags: ['비교', '비포애프터', '인테리어', '뷰티'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 22);
      if (c.isMobile) {
        return [
          makeNode(
            'media-before-after',
            { x: c.x1, y: 0, width: c.cw, height: 220 },
            { sectionRole: 'features' },
          ),
          makeNode(
            'typo-checklist',
            { x: c.x1, y: 234, width: c.cw, height: 124 },
            { sectionRole: 'features' },
          ),
        ];
      }
      return [
        makeNode(
          'media-before-after',
          { x: c.x1, y: 0, width: Math.round(c.cw * 1.15), height: 270 },
          { sectionRole: 'features' },
        ),
        makeNode(
          'typo-checklist',
          { x: c.x2 + Math.round(c.cw * 0.15), y: 30, width: Math.round(c.cw * 0.85), height: 210 },
          { sectionRole: 'features' },
        ),
      ];
    },
  },
  {
    id: 'sec-feature-steps',
    category: 'features',
    koName: '3단계 이용 방법 + 가이드',
    description: '번호 매겨진 이용 절차와 시각 갤러리 조합',
    tags: ['단계', '프로세스', '이용방법', '온보딩'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 22);
      if (c.isMobile) {
        return [
          makeNode(
            'typo-numbered-steps',
            { x: c.x1, y: 0, width: c.cw, height: 180 },
            { sectionRole: 'features' },
          ),
          makeNode(
            'media-gallery',
            { x: c.x1, y: 194, width: c.cw, height: 220 },
            { sectionRole: 'features' },
          ),
        ];
      }
      return [
        makeNode(
          'typo-numbered-steps',
          { x: c.x1, y: 20, width: c.cw, height: 220 },
          { sectionRole: 'features' },
        ),
        makeNode(
          'media-gallery',
          { x: c.x2, y: 0, width: c.cw, height: 260 },
          { sectionRole: 'features' },
        ),
      ];
    },
  },
  {
    id: 'sec-feature-carousel',
    category: 'features',
    koName: '대형 이미지 캐러셀 쇼케이스',
    description: '화보·제품 컷·공간 사진을 시원하게 넘겨보는 캐러셀',
    tags: ['캐러셀', '갤러리', '사진', '룩북'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'media-carousel',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 230 : 320 },
          { sectionRole: 'features' },
        ),
      ];
    },
  },
  {
    id: 'sec-feature-stats',
    category: 'features',
    koName: '핵심 성과 숫자 띠 배너',
    description: '누적 사용자·만족도·성장률을 굵은 숫자로 강조',
    tags: ['통계', '숫자', '성과', '신뢰'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-stats-banner',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 164 : 132 },
          { sectionRole: 'features' },
        ),
      ];
    },
  },

  // ==================== 4. COMMERCE & BOOKING (8) ====================
  {
    id: 'sec-commerce-grid',
    category: 'commerce',
    koName: '인기 상품 그리드 섹션',
    description: '가격·할인율·별점이 포함된 쇼핑몰 상품 진열대',
    tags: ['상품', '쇼핑몰', '커머스', '그리드'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'commerce-product-grid',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 380 : 370 },
          { sectionRole: 'commerce' },
        ),
      ];
    },
  },
  {
    id: 'sec-commerce-detail-buy',
    category: 'commerce',
    koName: '상품 상세 + 주문 요약 세트',
    description: '대표 상품 카드, 리뷰 요약, 쿠폰/주문 요약 조합',
    tags: ['상세페이지', '주문', '장바구니', '쿠폰'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'commerce-product-card',
            { x: c.x1, y: 0, width: c.cw, height: 300 },
            { sectionRole: 'commerce' },
          ),
          makeNode(
            'commerce-coupon-card',
            { x: c.x1, y: 314, width: c.cw, height: 112 },
            { sectionRole: 'commerce' },
          ),
          makeNode(
            'commerce-cart-summary',
            { x: c.x1, y: 440, width: c.cw, height: 280 },
            { sectionRole: 'commerce' },
          ),
        ];
      }
      return [
        makeNode(
          'commerce-product-card',
          { x: c.x1, y: 0, width: Math.round(c.cw * 0.9), height: 340 },
          { sectionRole: 'commerce' },
        ),
        makeNode(
          'commerce-cart-summary',
          { x: c.x2 - Math.round(c.cw * 0.1), y: 0, width: Math.round(c.cw * 1.1), height: 340 },
          { sectionRole: 'commerce' },
        ),
      ];
    },
  },
  {
    id: 'sec-commerce-checkout',
    category: 'commerce',
    koName: '결제 입력 + 배송 추적 세트',
    description: '카드/간편결제 입력창과 주문 요약을 나란히 배치',
    tags: ['결제', '체크아웃', '주문'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'commerce-checkout-payment',
            { x: c.x1, y: 0, width: c.cw, height: 290 },
            { sectionRole: 'commerce' },
          ),
          makeNode(
            'commerce-cart-summary',
            { x: c.x1, y: 304, width: c.cw, height: 280 },
            { sectionRole: 'commerce' },
          ),
        ];
      }
      return [
        makeNode(
          'commerce-checkout-payment',
          { x: c.x1, y: 0, width: Math.round(c.cw * 1.15), height: 310 },
          { sectionRole: 'commerce' },
        ),
        makeNode(
          'commerce-cart-summary',
          { x: c.x2 + Math.round(c.cw * 0.15), y: 0, width: Math.round(c.cw * 0.85), height: 310 },
          { sectionRole: 'commerce' },
        ),
      ];
    },
  },
  {
    id: 'sec-food-menu-reserve',
    category: 'commerce',
    koName: '카페·식당 메뉴 + 테이블 예약',
    description: '시그니처 메뉴 카드와 실시간 테이블 예약 위젯 세트',
    tags: ['카페', '식당', '메뉴', '예약'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'food-menu-card',
            { x: c.x1, y: 0, width: c.cw, height: 132 },
            { sectionRole: 'commerce' },
          ),
          makeNode(
            'food-menu-card',
            { x: c.x1, y: 146, width: c.cw, height: 132 },
            {
              sectionRole: 'commerce',
              props: {
                name: '싱글 오리진 핸드드립 & 크루아상',
                desc: '에티오피아 예가체프 원두와 발효 버터 크루아상',
                price: '₩12,500',
              },
            },
          ),
          makeNode(
            'food-table-reservation',
            { x: c.x1, y: 292, width: c.cw, height: 210 },
            { sectionRole: 'commerce' },
          ),
        ];
      }
      return [
        makeNode(
          'food-menu-card',
          { x: c.x1, y: 0, width: c.cw, height: 126 },
          { sectionRole: 'commerce' },
        ),
        makeNode(
          'food-menu-card',
          { x: c.x1, y: 140, width: c.cw, height: 126 },
          {
            sectionRole: 'commerce',
            props: {
              name: '싱글 오리진 핸드드립 & 크루아상',
              desc: '에티오피아 예가체프 원두와 발효 버터 크루아상',
              price: '₩12,500',
            },
          },
        ),
        makeNode(
          'food-table-reservation',
          { x: c.x2, y: 0, width: c.cw, height: 266 },
          { sectionRole: 'commerce' },
        ),
      ];
    },
  },
  {
    id: 'sec-health-booking',
    category: 'commerce',
    koName: '병원 바이탈 + 전문의 예약 세트',
    description: '환자 건강 지표와 전문의 시간대 예약 카드 조합',
    tags: ['병원', '의료', '예약', '헬스케어'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'health-vitals-card',
            { x: c.x1, y: 0, width: c.cw, height: 164 },
            { sectionRole: 'commerce' },
          ),
          makeNode(
            'health-doctor-card',
            { x: c.x1, y: 178, width: c.cw, height: 196 },
            { sectionRole: 'commerce' },
          ),
        ];
      }
      return [
        makeNode(
          'health-vitals-card',
          { x: c.x1, y: 0, width: Math.round(c.cw * 1.1), height: 200 },
          { sectionRole: 'commerce' },
        ),
        makeNode(
          'health-doctor-card',
          { x: c.x2 + Math.round(c.cw * 0.1), y: 0, width: Math.round(c.cw * 0.9), height: 200 },
          { sectionRole: 'commerce' },
        ),
      ];
    },
  },
  {
    id: 'sec-travel-stay-map',
    category: 'commerce',
    koName: '숙소 카드 + 지도 탐색 세트',
    description: '감성 숙소 카드와 주변 위치 지도를 나란히 배치',
    tags: ['여행', '숙소', '지도', '호텔'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'travel-hotel-card',
            { x: c.x1, y: 0, width: c.cw, height: 280 },
            { sectionRole: 'commerce' },
          ),
          makeNode(
            'media-map-explorer',
            { x: c.x1, y: 294, width: c.cw, height: 240 },
            { sectionRole: 'commerce' },
          ),
        ];
      }
      return [
        makeNode(
          'travel-hotel-card',
          { x: c.x1, y: 0, width: Math.round(c.cw * 0.85), height: 320 },
          { sectionRole: 'commerce' },
        ),
        makeNode(
          'media-map-explorer',
          { x: c.x2 - Math.round(c.cw * 0.15), y: 0, width: Math.round(c.cw * 1.15), height: 320 },
          { sectionRole: 'commerce' },
        ),
      ];
    },
  },
  {
    id: 'sec-estate-showcase',
    category: 'commerce',
    koName: '부동산 매물 + 평면도 · 대출 계산',
    description: '실매물 카드, 평면도 프리뷰, 예상 월 상환액 계산 세트',
    tags: ['부동산', '인테리어', '매물', '평면도'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const t = threeCol(w, 18);
      if (t.isMobile) {
        return [
          makeNode(
            'estate-property-card',
            { x: t.xs[0], y: 0, width: t.cw, height: 276 },
            { sectionRole: 'commerce' },
          ),
          makeNode(
            'estate-mortgage-calc',
            { x: t.xs[0], y: 290, width: t.cw, height: 212 },
            { sectionRole: 'commerce' },
          ),
        ];
      }
      return [
        makeNode(
          'estate-property-card',
          { x: t.xs[0], y: 0, width: t.cw, height: 270 },
          { sectionRole: 'commerce' },
        ),
        makeNode(
          'estate-floorplan-preview',
          { x: t.xs[1], y: 0, width: t.cw, height: 270 },
          { sectionRole: 'commerce' },
        ),
        makeNode(
          'estate-mortgage-calc',
          { x: t.xs[2], y: 0, width: t.cw, height: 270 },
          { sectionRole: 'commerce' },
        ),
      ];
    },
  },
  {
    id: 'sec-time-slot-booking',
    category: 'commerce',
    koName: '날짜 · 시간대 간편 예약 세트',
    description: '필라테스 · 살롱 · 클래스용 캘린더 + 시간 선택 조합',
    tags: ['시간예약', '필라테스', '살롱', '클래스'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'data-calendar',
            { x: c.x1, y: 0, width: c.cw, height: 280 },
            { sectionRole: 'commerce' },
          ),
          makeNode(
            'commerce-time-slots',
            { x: c.x1, y: 294, width: c.cw, height: 180 },
            { sectionRole: 'commerce' },
          ),
        ];
      }
      return [
        makeNode(
          'data-calendar',
          { x: c.x1, y: 0, width: c.cw, height: 300 },
          { sectionRole: 'commerce' },
        ),
        makeNode(
          'commerce-time-slots',
          { x: c.x2, y: 0, width: c.cw, height: 300 },
          { sectionRole: 'commerce' },
        ),
      ];
    },
  },

  // ==================== 5. DASHBOARD & CHARTS (7) ====================
  {
    id: 'sec-kpi-4row',
    category: 'dashboard',
    koName: '4열 핵심 KPI 지표 바',
    description: '매출·유저·전환율·이탈률 4대 지표를 한 줄로 표시',
    tags: ['kpi', '지표', '매출', '대시보드'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'chart-kpi-row',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 210 : 124 },
          { sectionRole: 'dashboard' },
        ),
      ];
    },
  },
  {
    id: 'sec-chart-area-donut',
    category: 'dashboard',
    koName: '성장 영역 차트 + 비중 도넛',
    description: '대시보드 메인 2열 차트 조합 (트렌드 + 비율)',
    tags: ['차트', '영역차트', '도넛', '매출분석'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'chart-area',
            { x: c.x1, y: 0, width: c.cw, height: 240 },
            { sectionRole: 'dashboard' },
          ),
          makeNode(
            'chart-donut',
            { x: c.x1, y: 254, width: c.cw, height: 240 },
            { sectionRole: 'dashboard' },
          ),
        ];
      }
      return [
        makeNode(
          'chart-area',
          { x: c.x1, y: 0, width: Math.round(c.cw * 1.28), height: 290 },
          { sectionRole: 'dashboard' },
        ),
        makeNode(
          'chart-donut',
          { x: c.x2 + Math.round(c.cw * 0.28), y: 0, width: Math.round(c.cw * 0.72), height: 290 },
          { sectionRole: 'dashboard' },
        ),
      ];
    },
  },
  {
    id: 'sec-chart-bar-funnel',
    category: 'dashboard',
    koName: '채널 막대 차트 + 전환 퍼널',
    description: '마케팅 유입 채널과 온보딩 전환율 비교 분석 세트',
    tags: ['마케팅', '퍼널', '막대차트', '전환율'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'chart-bar',
            { x: c.x1, y: 0, width: c.cw, height: 240 },
            { sectionRole: 'dashboard' },
          ),
          makeNode(
            'chart-funnel',
            { x: c.x1, y: 254, width: c.cw, height: 240 },
            { sectionRole: 'dashboard' },
          ),
        ];
      }
      return [
        makeNode(
          'chart-bar',
          { x: c.x1, y: 0, width: c.cw, height: 270 },
          { sectionRole: 'dashboard' },
        ),
        makeNode(
          'chart-funnel',
          { x: c.x2, y: 0, width: c.cw, height: 270 },
          { sectionRole: 'dashboard' },
        ),
      ];
    },
  },
  {
    id: 'sec-chart-line-gauge',
    category: 'dashboard',
    koName: '트래픽 선형 차트 + 목표 게이지',
    description: '일별 활성 사용자 추이와 분기 목표 달성률 게이지',
    tags: ['선형차트', '게이지', '목표', '트래픽'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'chart-line',
            { x: c.x1, y: 0, width: c.cw, height: 240 },
            { sectionRole: 'dashboard' },
          ),
          makeNode(
            'chart-gauge',
            { x: c.x1, y: 254, width: c.cw, height: 210 },
            { sectionRole: 'dashboard' },
          ),
        ];
      }
      return [
        makeNode(
          'chart-line',
          { x: c.x1, y: 0, width: Math.round(c.cw * 1.3), height: 270 },
          { sectionRole: 'dashboard' },
        ),
        makeNode(
          'chart-gauge',
          { x: c.x2 + Math.round(c.cw * 0.3), y: 0, width: Math.round(c.cw * 0.7), height: 270 },
          { sectionRole: 'dashboard' },
        ),
      ];
    },
  },
  {
    id: 'sec-chart-heatmap-leader',
    category: 'dashboard',
    koName: '활동 히트맵 + 리더보드 랭킹',
    description: '주간 활성 밀도와 상위 성과자 랭킹 조합',
    tags: ['히트맵', '리더보드', '랭킹', '활동'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'chart-heatmap',
            { x: c.x1, y: 0, width: c.cw, height: 200 },
            { sectionRole: 'dashboard' },
          ),
          makeNode(
            'data-leaderboard',
            { x: c.x1, y: 214, width: c.cw, height: 240 },
            { sectionRole: 'dashboard' },
          ),
        ];
      }
      return [
        makeNode(
          'chart-heatmap',
          { x: c.x1, y: 0, width: c.cw, height: 240 },
          { sectionRole: 'dashboard' },
        ),
        makeNode(
          'data-leaderboard',
          { x: c.x2, y: 0, width: c.cw, height: 240 },
          { sectionRole: 'dashboard' },
        ),
      ];
    },
  },
  {
    id: 'sec-trade-portfolio',
    category: 'dashboard',
    koName: '투자 자산 비중 + 환전/스왑',
    description: '핀테크·트레이딩 앱용 포트폴리오 차트와 스왑 위젯',
    tags: ['투자', '주식', '포트폴리오', '환전'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'trade-portfolio-alloc',
            { x: c.x1, y: 0, width: c.cw, height: 184 },
            { sectionRole: 'dashboard' },
          ),
          makeNode(
            'trade-swap-widget',
            { x: c.x1, y: 198, width: c.cw, height: 248 },
            { sectionRole: 'dashboard' },
          ),
        ];
      }
      return [
        makeNode(
          'trade-portfolio-alloc',
          { x: c.x1, y: 0, width: c.cw, height: 248 },
          { sectionRole: 'dashboard' },
        ),
        makeNode(
          'trade-swap-widget',
          { x: c.x2, y: 0, width: c.cw, height: 248 },
          { sectionRole: 'dashboard' },
        ),
      ];
    },
  },
  {
    id: 'sec-crm-sales-cards',
    category: 'dashboard',
    koName: 'CRM 고객 360 + 딜 카드',
    description: 'B2B 영업 파이프라인과 주요 고객사 건강도 패널',
    tags: ['crm', '영업', '고객관리', 'b2b'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'crm-customer-360',
            { x: c.x1, y: 0, width: c.cw, height: 224 },
            { sectionRole: 'dashboard' },
          ),
          makeNode(
            'crm-deal-card',
            { x: c.x1, y: 238, width: c.cw, height: 160 },
            { sectionRole: 'dashboard' },
          ),
        ];
      }
      return [
        makeNode(
          'crm-customer-360',
          { x: c.x1, y: 0, width: c.cw, height: 230 },
          { sectionRole: 'dashboard' },
        ),
        makeNode(
          'crm-deal-card',
          { x: c.x2, y: 0, width: c.cw, height: 230 },
          { sectionRole: 'dashboard' },
        ),
      ];
    },
  },

  // ==================== 6. DATA & BOARDS (6) ====================
  {
    id: 'sec-data-table',
    category: 'data',
    koName: '풀 폭 데이터 테이블',
    description: '정렬·상태 배지·금액이 정리된 어드민 데이터 표',
    tags: ['테이블', '표', '목록', '어드민'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'data-table',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 280 : 340 },
          { sectionRole: 'data' },
        ),
      ];
    },
  },
  {
    id: 'sec-saas-kanban',
    category: 'data',
    koName: '3컬럼 이슈 칸반 보드',
    description: 'Backlog · In Progress · Done 업무 보드',
    tags: ['칸반', '이슈', '프로젝트', '업무'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'saas-kanban',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 340 : 380 },
          { sectionRole: 'data' },
        ),
      ];
    },
  },
  {
    id: 'sec-saas-gantt',
    category: 'data',
    koName: '분기별 로드맵 간트 차트',
    description: '출시 일정과 마일스톤을 시각화한 프로젝트 타임라인',
    tags: ['로드맵', '간트', '일정', '타임라인'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode('saas-gantt', { x: s.x, y: 0, width: s.w, height: 250 }, { sectionRole: 'data' }),
      ];
    },
  },
  {
    id: 'sec-master-detail',
    category: 'data',
    koName: '인박스 마스터-디테일 뷰',
    description: '좌측 목록 + 우측 상세 내용을 동시에 보는 협업/CS 화면',
    tags: ['인박스', '문의', 'cs', '마스터디테일'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'data-master-detail',
          { x: s.x, y: 0, width: s.w, height: 370 },
          { sectionRole: 'data' },
        ),
      ];
    },
  },
  {
    id: 'sec-course-curriculum',
    category: 'data',
    koName: '강의 커리큘럼 + 과제 목록',
    description: '온라인 클래스 목차와 이번 주 실습 과제 체크 세트',
    tags: ['커리큘럼', '강의', '과제', '교육'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'saas-course-curriculum',
            { x: c.x1, y: 0, width: c.cw, height: 260 },
            { sectionRole: 'data' },
          ),
          makeNode(
            'edu-assignment-list',
            { x: c.x1, y: 274, width: c.cw, height: 220 },
            { sectionRole: 'data' },
          ),
        ];
      }
      return [
        makeNode(
          'saas-course-curriculum',
          { x: c.x1, y: 0, width: Math.round(c.cw * 1.15), height: 280 },
          { sectionRole: 'data' },
        ),
        makeNode(
          'edu-assignment-list',
          { x: c.x2 + Math.round(c.cw * 0.15), y: 0, width: Math.round(c.cw * 0.85), height: 280 },
          { sectionRole: 'data' },
        ),
      ];
    },
  },
  {
    id: 'sec-settings-billing',
    category: 'data',
    koName: '워크스페이스 설정 + 구독 빌링',
    description: '일반 설정 패널과 현재 요금제·사용량 카드 조합',
    tags: ['설정', '빌링', '구독', '팀권한'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'saas-settings-panel',
            { x: c.x1, y: 0, width: c.cw, height: 320 },
            { sectionRole: 'data' },
          ),
          makeNode(
            'saas-billing-card',
            { x: c.x1, y: 334, width: c.cw, height: 200 },
            { sectionRole: 'data' },
          ),
        ];
      }
      return [
        makeNode(
          'saas-settings-panel',
          { x: c.x1, y: 0, width: Math.round(c.cw * 1.18), height: 340 },
          { sectionRole: 'data' },
        ),
        makeNode(
          'saas-billing-card',
          { x: c.x2 + Math.round(c.cw * 0.18), y: 0, width: Math.round(c.cw * 0.82), height: 220 },
          { sectionRole: 'data' },
        ),
      ];
    },
  },

  // ==================== 7. PRICING (4) ====================
  {
    id: 'sec-pricing-3tier',
    category: 'pricing',
    koName: '3단 요금제 카드 섹션',
    description: '추천 플랜 강조 배지가 포함된 정석 3열 가격표',
    tags: ['요금제', '가격표', '플랜', '구독'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-pricing',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 420 : 410 },
          { sectionRole: 'pricing' },
        ),
      ];
    },
  },
  {
    id: 'sec-pricing-comparison',
    category: 'pricing',
    koName: '플랜별 상세 기능 비교표',
    description: '체크마크로 플랜 차이를 명확하게 비교하는 표',
    tags: ['비교표', '요금제', '기능비교'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-comparison',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 280 : 300 },
          { sectionRole: 'pricing' },
        ),
      ];
    },
  },
  {
    id: 'sec-pricing-paywall',
    category: 'pricing',
    koName: '모바일 구독 페이월 카드',
    description: '앱 내 프리미엄 업그레이드 유도 페이월 화면',
    tags: ['페이월', '구독', '멤버십', '모바일'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const cw = s.isMobile ? s.w : Math.min(540, s.w);
      const x = Math.round((w - cw) / 2);
      return [
        makeNode(
          'mkt-paywall-gate',
          { x, y: 0, width: cw, height: 340 },
          { sectionRole: 'pricing' },
        ),
      ];
    },
  },
  {
    id: 'sec-pricing-coupon-combo',
    category: 'pricing',
    koName: '할인 쿠폰 + 멤버십 선택',
    description: '첫 구매 쿠폰 배너와 라디오 플랜 선택 카드 조합',
    tags: ['쿠폰', '할인', '멤버십'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'commerce-coupon-card',
            { x: c.x1, y: 0, width: c.cw, height: 112 },
            { sectionRole: 'pricing' },
          ),
          makeNode(
            'input-radio-cards',
            { x: c.x1, y: 126, width: c.cw, height: 124 },
            { sectionRole: 'pricing' },
          ),
        ];
      }
      return [
        makeNode(
          'commerce-coupon-card',
          { x: c.x1, y: 0, width: c.cw, height: 132 },
          { sectionRole: 'pricing' },
        ),
        makeNode(
          'input-radio-cards',
          { x: c.x2, y: 0, width: c.cw, height: 132 },
          { sectionRole: 'pricing' },
        ),
      ];
    },
  },

  // ==================== 8. SOCIAL PROOF & FAQ (5) ====================
  {
    id: 'sec-logo-cloud',
    category: 'social',
    koName: '신뢰 고객사 로고 클라우드',
    description: '히어로 바로 아래 신뢰도를 높여주는 파트너 로고 띠',
    tags: ['로고', '파트너', '고객사', '신뢰'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-logo-cloud',
          { x: s.x, y: 0, width: s.w, height: 96 },
          { sectionRole: 'social' },
        ),
      ];
    },
  },
  {
    id: 'sec-testimonials',
    category: 'social',
    koName: '고객 후기 · 추천사 카드',
    description: '별점과 실제 사용자 코멘트가 담긴 사회적 증거 섹션',
    tags: ['후기', '리뷰', '추천사', '만족도'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-testimonials',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 290 : 260 },
          { sectionRole: 'social' },
        ),
      ];
    },
  },
  {
    id: 'sec-reviews-comments',
    category: 'social',
    koName: '별점 요약 + 댓글 스레드',
    description: '평점 분포 그래프와 실시간 리뷰 댓글 목록 조합',
    tags: ['평점', '별점', '댓글', '리뷰'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'commerce-review-breakdown',
            { x: c.x1, y: 0, width: c.cw, height: 176 },
            { sectionRole: 'social' },
          ),
          makeNode(
            'media-comment-thread',
            { x: c.x1, y: 190, width: c.cw, height: 230 },
            { sectionRole: 'social' },
          ),
        ];
      }
      return [
        makeNode(
          'commerce-review-breakdown',
          { x: c.x1, y: 0, width: Math.round(c.cw * 0.8), height: 230 },
          { sectionRole: 'social' },
        ),
        makeNode(
          'media-comment-thread',
          { x: c.x2 - Math.round(c.cw * 0.2), y: 0, width: Math.round(c.cw * 1.2), height: 230 },
          { sectionRole: 'social' },
        ),
      ];
    },
  },
  {
    id: 'sec-faq-accordion',
    category: 'social',
    koName: '자주 묻는 질문 (FAQ)',
    description: '접고 펼치는 아코디언형 질문·답변 섹션',
    tags: ['faq', '질문', '아코디언', '안내'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const cw = s.isMobile ? s.w : Math.min(820, s.w);
      const x = Math.round((w - cw) / 2);
      return [
        makeNode(
          'typo-h2',
          { x, y: 0, width: cw, height: 42 },
          { sectionRole: 'social', props: { text: '자주 묻는 질문' } },
        ),
        makeNode('data-accordion', { x, y: 52, width: cw, height: 230 }, { sectionRole: 'social' }),
      ];
    },
  },
  {
    id: 'sec-community-feed',
    category: 'social',
    koName: '커뮤니티 피드 + 댓글 카드',
    description: 'SNS 스타일 포스트와 실시간 토론 스레드 조합',
    tags: ['커뮤니티', '포스트', '피드', '소셜'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'media-social-post',
            { x: c.x1, y: 0, width: c.cw, height: 250 },
            { sectionRole: 'social' },
          ),
          makeNode(
            'media-comment-thread',
            { x: c.x1, y: 264, width: c.cw, height: 220 },
            { sectionRole: 'social' },
          ),
        ];
      }
      return [
        makeNode(
          'media-social-post',
          { x: c.x1, y: 0, width: c.cw, height: 250 },
          { sectionRole: 'social' },
        ),
        makeNode(
          'media-comment-thread',
          { x: c.x2, y: 0, width: c.cw, height: 250 },
          { sectionRole: 'social' },
        ),
      ];
    },
  },

  // ==================== 9. CTA & AUTH & FORMS (5) ====================
  {
    id: 'sec-cta-banner',
    category: 'cta-auth',
    koName: '강조 전환 CTA 배너',
    description: '페이지 하단 가입·문의를 이끄는 포인트 컬러 배너',
    tags: ['cta', '배너', '전환', '가입'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-cta-banner',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 200 : 190 },
          { sectionRole: 'cta-auth' },
        ),
      ];
    },
  },
  {
    id: 'sec-auth-center',
    category: 'cta-auth',
    koName: '중앙 로그인 · 가입 카드',
    description: '이메일·소셜 간편 로그인 카드 중앙 배치',
    tags: ['로그인', '회원가입', '인증', 'auth'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const cw = s.isMobile ? s.w : 420;
      const x = Math.round((w - cw) / 2);
      return [
        makeNode('mkt-auth-card', { x, y: 0, width: cw, height: 400 }, { sectionRole: 'cta-auth' }),
      ];
    },
  },
  {
    id: 'sec-contact-form',
    category: 'cta-auth',
    koName: '상담 · 프로젝트 문의 폼',
    description: '이메일·상세 내용 입력과 전송 버튼이 정리된 문의 섹션',
    tags: ['문의', '폼', '상담', '연락'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const cw = s.isMobile ? s.w : Math.min(680, s.w);
      const x = Math.round((w - cw) / 2);
      return [
        makeNode(
          'typo-h2',
          { x, y: 0, width: cw, height: 42 },
          { sectionRole: 'cta-auth', props: { text: '빠른 상담 및 프로젝트 문의' } },
        ),
        makeNode('input-text', { x, y: 54, width: cw, height: 74 }, { sectionRole: 'cta-auth' }),
        makeNode(
          'input-textarea',
          { x, y: 140, width: cw, height: 120 },
          { sectionRole: 'cta-auth' },
        ),
        makeNode(
          'btn-primary',
          { x, y: 274, width: s.isMobile ? cw : 200, height: 44 },
          { sectionRole: 'cta-auth', props: { label: '문의 내용 보내기' } },
        ),
      ];
    },
  },
  {
    id: 'sec-newsletter-box',
    category: 'cta-auth',
    koName: '뉴스레터 · 사전알림 구독 바',
    description: '이메일 한 줄 입력으로 구독자를 모으는 심플 섹션',
    tags: ['뉴스레터', '구독', '이메일', '사전알림'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const cw = s.isMobile ? s.w : Math.min(680, s.w);
      const x = Math.round((w - cw) / 2);
      return [
        makeNode(
          'typo-h2',
          { x, y: 0, width: cw, height: 40 },
          { sectionRole: 'cta-auth', props: { text: '매주 엄선된 인사이트를 받아보세요' } },
        ),
        makeNode(
          'ui-input-group',
          { x, y: 52, width: cw, height: 46 },
          {
            sectionRole: 'cta-auth',
            props: { prefix: '이메일', placeholder: 'name@company.com', actionLabel: '무료 구독' },
          },
        ),
      ];
    },
  },
  {
    id: 'sec-hr-apply',
    category: 'cta-auth',
    koName: '채용 후보자 · 파일 지원 세트',
    description: '포지션 카드와 이력서 업로드 드롭존 조합',
    tags: ['채용', '이력서', '지원', 'hr'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'hr-candidate-card',
            { x: c.x1, y: 0, width: c.cw, height: 168 },
            { sectionRole: 'cta-auth' },
          ),
          makeNode(
            'input-file-dropzone',
            { x: c.x1, y: 182, width: c.cw, height: 144 },
            {
              sectionRole: 'cta-auth',
              props: { title: '이력서 / 포트폴리오 첨부', subtitle: 'PDF 최대 20MB' },
            },
          ),
        ];
      }
      return [
        makeNode(
          'hr-candidate-card',
          { x: c.x1, y: 0, width: c.cw, height: 168 },
          { sectionRole: 'cta-auth' },
        ),
        makeNode(
          'input-file-dropzone',
          { x: c.x2, y: 0, width: c.cw, height: 168 },
          {
            sectionRole: 'cta-auth',
            props: { title: '이력서 / 포트폴리오 첨부', subtitle: 'PDF 최대 20MB' },
          },
        ),
      ];
    },
  },

  // ==================== 10. AI & DEVTOOLS (5) ====================
  {
    id: 'sec-ai-workspace-split',
    category: 'ai-dev',
    koName: 'AI 대화 + 아티팩트 분할 워크스페이스',
    description: '좌측 AI 스트리밍 대화 + 우측 실시간 아티팩트 뷰어',
    tags: ['ai', '챗봇', '아티팩트', '에이전트'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'ai-chat-stream',
            { x: c.x1, y: 0, width: c.cw, height: 320 },
            { sectionRole: 'ai-dev' },
          ),
          makeNode(
            'ai-prompt-composer',
            { x: c.x1, y: 334, width: c.cw, height: 120 },
            { sectionRole: 'ai-dev' },
          ),
        ];
      }
      return [
        makeNode(
          'ai-chat-stream',
          { x: c.x1, y: 0, width: c.cw, height: 360 },
          { sectionRole: 'ai-dev' },
        ),
        makeNode(
          'ai-prompt-composer',
          { x: c.x1, y: 374, width: c.cw, height: 124 },
          { sectionRole: 'ai-dev' },
        ),
        makeNode(
          'ai-artifact-viewer',
          { x: c.x2, y: 0, width: c.cw, height: 498 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-ai-prompt-hub',
    category: 'ai-dev',
    koName: 'AI 프롬프트 입력 + 추천 템플릿',
    description: '중앙 프롬프트 컴포저와 추천 칩·템플릿 카드',
    tags: ['프롬프트', 'ai', '템플릿', '추천'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'ai-prompt-composer',
          { x: s.x, y: 0, width: s.w, height: 132 },
          { sectionRole: 'ai-dev' },
        ),
        makeNode(
          'ai-suggestion-chips',
          { x: s.x, y: 144, width: s.w, height: 52 },
          { sectionRole: 'ai-dev' },
        ),
        makeNode(
          'ai-template-cards',
          { x: s.x, y: 208, width: s.w, height: s.isMobile ? 220 : 180 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-ai-agent-pipeline',
    category: 'ai-dev',
    koName: 'AI 추론 · 툴 호출 · 에이전트 모니터',
    description: '추론 아코디언, 도구 호출 상태, 에이전트 스웜 현황',
    tags: ['에이전트', '추론', '스웜', 'ai'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'ai-thinking-accordion',
            { x: c.x1, y: 0, width: c.cw, height: 118 },
            { sectionRole: 'ai-dev' },
          ),
          makeNode(
            'ai-tool-call',
            { x: c.x1, y: 130, width: c.cw, height: 96 },
            { sectionRole: 'ai-dev' },
          ),
          makeNode(
            'ai-agent-monitor',
            { x: c.x1, y: 240, width: c.cw, height: 200 },
            { sectionRole: 'ai-dev' },
          ),
        ];
      }
      return [
        makeNode(
          'ai-thinking-accordion',
          { x: c.x1, y: 0, width: c.cw, height: 112 },
          { sectionRole: 'ai-dev' },
        ),
        makeNode(
          'ai-tool-call',
          { x: c.x1, y: 124, width: c.cw, height: 92 },
          { sectionRole: 'ai-dev' },
        ),
        makeNode(
          'ai-agent-monitor',
          { x: c.x2, y: 0, width: c.cw, height: 216 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-dev-deploy-health',
    category: 'ai-dev',
    koName: '배포 파이프라인 + 인프라 상태',
    description: '최근 배포 목록과 서버 가동률 모니터링 패널',
    tags: ['배포', 'devops', '서버', '인프라'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'dev-deployment-list',
            { x: c.x1, y: 0, width: c.cw, height: 224 },
            { sectionRole: 'ai-dev' },
          ),
          makeNode(
            'dev-service-health',
            { x: c.x1, y: 238, width: c.cw, height: 210 },
            { sectionRole: 'ai-dev' },
          ),
        ];
      }
      return [
        makeNode(
          'dev-deployment-list',
          { x: c.x1, y: 0, width: Math.round(c.cw * 1.12), height: 230 },
          { sectionRole: 'ai-dev' },
        ),
        makeNode(
          'dev-service-health',
          { x: c.x2 + Math.round(c.cw * 0.12), y: 0, width: Math.round(c.cw * 0.88), height: 230 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-dev-api-terminal',
    category: 'ai-dev',
    koName: 'API 플레이그라운드 + 터미널',
    description: '실시간 API 호출 테스트와 로그 터미널 조합',
    tags: ['api', '터미널', '개발자', '코드'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeNode(
            'dev-api-playground',
            { x: c.x1, y: 0, width: c.cw, height: 228 },
            { sectionRole: 'ai-dev' },
          ),
          makeNode(
            'saas-terminal',
            { x: c.x1, y: 242, width: c.cw, height: 200 },
            { sectionRole: 'ai-dev' },
          ),
        ];
      }
      return [
        makeNode(
          'dev-api-playground',
          { x: c.x1, y: 0, width: c.cw, height: 230 },
          { sectionRole: 'ai-dev' },
        ),
        makeNode(
          'saas-terminal',
          { x: c.x2, y: 0, width: c.cw, height: 230 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },

  // ==================== 11. MOBILE APP WIDGETS (6) ====================
  {
    id: 'sec-mob-stories-feed',
    category: 'mobile-app',
    koName: '스토리 레일 + 소셜 피드',
    description: '인스타그램형 상단 스토리와 피드 카드 조합',
    tags: ['스토리', '소셜', '피드', '모바일'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'media-stories-rail',
          { x: s.x, y: 0, width: s.w, height: 96 },
          { sectionRole: 'mobile-app' },
        ),
        makeNode(
          'media-social-post',
          { x: s.x, y: 110, width: s.w, height: 250 },
          { sectionRole: 'mobile-app' },
        ),
      ];
    },
  },
  {
    id: 'sec-mob-fintech-tx',
    category: 'mobile-app',
    koName: '핀테크 티커 + 최근 거래내역',
    description: '실시간 시세 티커와 입출금 거래 리스트',
    tags: ['거래내역', '티커', '핀테크', '송금'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'fintech-ticker',
          { x: s.x, y: 0, width: s.w, height: 84 },
          { sectionRole: 'mobile-app' },
        ),
        makeNode(
          'fintech-transactions',
          { x: s.x, y: 98, width: s.w, height: 248 },
          { sectionRole: 'mobile-app' },
        ),
      ];
    },
  },
  {
    id: 'sec-mob-delivery-track',
    category: 'mobile-app',
    koName: '실시간 배달 · 배차 트래커',
    description: '도착 예정 시간과 단계별 배송/배차 상태 추적',
    tags: ['배달', '배송', '추적', '모빌리티'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'commerce-delivery-tracker',
          { x: s.x, y: 0, width: s.w, height: 170 },
          { sectionRole: 'mobile-app' },
        ),
        makeNode(
          'mobility-ride-tracker',
          { x: s.x, y: 184, width: s.w, height: 196 },
          { sectionRole: 'mobile-app' },
        ),
      ];
    },
  },
  {
    id: 'sec-mob-quiz-flash',
    category: 'mobile-app',
    koName: '학습 퀴즈 + 플래시카드',
    description: '모바일 학습/언어 앱용 객관식 퀴즈와 암기 카드',
    tags: ['퀴즈', '학습', '플래시카드', '교육'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'edu-quiz-card',
          { x: s.x, y: 0, width: s.w, height: 264 },
          { sectionRole: 'mobile-app' },
        ),
        makeNode(
          'edu-flashcard',
          { x: s.x, y: 278, width: s.w, height: 204 },
          { sectionRole: 'mobile-app' },
        ),
      ];
    },
  },
  {
    id: 'sec-mob-music-iot',
    category: 'mobile-app',
    koName: '미디어 플레이어 + 추천 목록',
    description: '오디오/팟캐스트 플레이어와 에피소드 리스트',
    tags: ['음악', '오디오', '플레이어', '미디어'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'media-music-player',
          { x: s.x, y: 0, width: s.w, height: 164 },
          { sectionRole: 'mobile-app' },
        ),
        makeNode(
          'media-episode-list',
          { x: s.x, y: 178, width: s.w, height: 220 },
          { sectionRole: 'mobile-app' },
        ),
      ];
    },
  },
  {
    id: 'sec-mob-bottom-tabs',
    category: 'mobile-app',
    koName: '모바일 하단 탭바',
    description: '5개 주요 메뉴로 이동하는 앱 하단 네비게이션',
    tags: ['하단바', '탭바', '네비게이션', '모바일'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const pad = w <= 520 ? 8 : Math.round((w - 374) / 2);
      return [
        makeNode(
          'nav-bottom-tabs',
          { x: pad, y: 0, width: Math.min(w - 16, 374), height: 68 },
          { sectionRole: 'footer', zIndex: 20 },
        ),
      ];
    },
  },

  // ==================== 12. FOOTER (3) ====================
  {
    id: 'sec-footer-standard',
    category: 'footer',
    koName: '표준 사이트 푸터',
    description: '브랜드 소개, 사이트맵 링크, 저작권이 정리된 푸터',
    tags: ['푸터', '하단', '저작권'],
    preferredDevice: 'both',
    buildNodes: (w) => [
      makeNode(
        'mkt-footer',
        { x: 0, y: 0, width: w, height: w <= 520 ? 190 : 220 },
        { sectionRole: 'footer' },
      ),
    ],
  },
  {
    id: 'sec-footer-cta-combo',
    category: 'footer',
    koName: 'CTA 배너 + 푸터 마무리 세트',
    description: '마지막 전환 유도와 사이트 푸터를 한 번에 완성',
    tags: ['마무리', 'cta', '푸터'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeNode(
          'mkt-cta-banner',
          { x: s.x, y: 0, width: s.w, height: s.isMobile ? 186 : 186 },
          { sectionRole: 'footer' },
        ),
        makeNode(
          'mkt-footer',
          { x: 0, y: 210, width: w, height: s.isMobile ? 190 : 210 },
          { sectionRole: 'footer' },
        ),
      ];
    },
  },
  {
    id: 'sec-footer-qr-link',
    category: 'footer',
    koName: 'QR 공유 + 명함 마무리',
    description: '링크인바이오·포트폴리오·매장용 QR 코드 공유 섹션',
    tags: ['qr', '공유', '링크', '명함'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const cw = s.isMobile ? s.w : Math.min(420, s.w);
      const x = Math.round((w - cw) / 2);
      return [
        makeNode('media-qr-share', { x, y: 0, width: cw, height: 170 }, { sectionRole: 'footer' }),
      ];
    },
  },
  ...EXPANSION_MARKETING_DATA_RECIPES,
  ...EXPANSION_DOMAIN_APP_RECIPES,
  ...EXPANSION_MOBILE_SYSTEM_RECIPES,
  ...EXPANSION_WEB_APP_RECIPES,
  ...LANDING_SECTION_RECIPES,
  ...MOBILE_APP_SECTION_RECIPES,
  ...WORK_PATTERN_SECTION_RECIPES,
];

export function getSectionRecipe(id: string): SectionRecipe | undefined {
  return SECTION_RECIPES.find((r) => r.id === id);
}

export function getSectionRecipesByCategory(category: SectionCategoryId | 'all'): SectionRecipe[] {
  if (category === 'all') return SECTION_RECIPES;
  return SECTION_RECIPES.filter((r) => r.category === category);
}
