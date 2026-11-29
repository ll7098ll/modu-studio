import type { SectionRecipe } from '../sectionRecipes';
import { contentSpan, makeSectionNode, twoCol } from './recipeHelpers';

/**
 * 20 Expansion Section Recipes: Headers (+4), Heroes (+4), Features (+5), Advanced Charts (+7).
 */
export const EXPANSION_MARKETING_DATA_RECIPES: SectionRecipe[] = [
  // ==================== HEADER (+4) ====================
  {
    id: 'sec-nav-mega-bar',
    category: 'header',
    koName: '메가 메뉴 드롭다운 헤더',
    description: '대형 제품·쇼핑몰용 상단 네비바 + 다단 메가 메뉴 세트',
    tags: ['메가메뉴', '헤더', '네비게이션', '드롭다운'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      if (s.isMobile) {
        return [makeSectionNode('nav-mobile-header', { x: 0, y: 0, width: w, height: 56 }, { sectionRole: 'header' })];
      }
      return [
        makeSectionNode('nav-top-bar', { x: 0, y: 0, width: w, height: 64 }, { sectionRole: 'header', zIndex: 12 }),
        makeSectionNode('nav-mega-menu', { x: s.x, y: 74, width: s.w, height: 170 }, { sectionRole: 'header', zIndex: 11 }),
      ];
    },
  },
  {
    id: 'sec-nav-breadcrumb-toolbar',
    category: 'header',
    koName: '브레드크럼 + 필터 툴바',
    description: '현재 경로 표시줄과 상태 필터 칩이 결합된 탐색 상단',
    tags: ['브레드크럼', '경로', '필터', '툴바'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('nav-breadcrumb', { x: s.x, y: 0, width: s.w, height: 34 }, { sectionRole: 'header' }),
        makeSectionNode('nav-filter-bar', { x: s.x, y: 42, width: s.w, height: 42 }, { sectionRole: 'header' }),
      ];
    },
  },
  {
    id: 'sec-nav-workspace-bar',
    category: 'header',
    koName: '워크스페이스 전환 + 검색 헤더',
    description: 'SaaS 멀티 팀 전환기와 ⌘K 빠른 검색이 나란히 배치된 상단 바',
    tags: ['워크스페이스', '팀전환', '검색', '어드민'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const c = twoCol(w, 16);
      if (c.isMobile) {
        return [
          makeSectionNode('nav-workspace-switcher', { x: c.x1, y: 0, width: c.cw, height: 52 }, { sectionRole: 'header' }),
          makeSectionNode('input-search', { x: c.x1, y: 62, width: c.cw, height: 42 }, { sectionRole: 'header' }),
        ];
      }
      return [
        makeSectionNode('nav-workspace-switcher', { x: c.x1, y: 0, width: 260, height: 46 }, { sectionRole: 'header' }),
        makeSectionNode('input-search', { x: c.x1 + 276, y: 2, width: Math.max(240, c.cw * 2 - 260), height: 42 }, { sectionRole: 'header' }),
      ];
    },
  },
  {
    id: 'sec-nav-floating-dock',
    category: 'header',
    koName: '하단 플로팅 툴 독',
    description: 'macOS·크리에이티브 웹앱 스타일의 중앙 플로팅 액션 독',
    tags: ['독', '플로팅', '툴바', '내비게이션'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const dw = s.isMobile ? s.w : Math.min(460, s.w);
      return [
        makeSectionNode(
          'nav-floating-dock',
          { x: Math.round((w - dw) / 2), y: 0, width: dw, height: 58 },
          { sectionRole: 'header' },
        ),
      ];
    },
  },

  // ==================== HERO (+4) ====================
  {
    id: 'sec-hero-marquee-launch',
    category: 'hero',
    koName: '중앙 히어로 + 무한 마키 띠',
    description: '임팩트 헤드라인 아래 핵심 키워드 마키 띠가 흐르는 모던 런칭 히어로',
    tags: ['히어로', '마키', '런칭', 'SaaS'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('mkt-hero-centered', { x: s.x, y: 0, width: s.w, height: s.isMobile ? 290 : 330 }, { sectionRole: 'hero' }),
        makeSectionNode('mkt-marquee-strip', { x: s.x, y: s.isMobile ? 304 : 346, width: s.w, height: 60 }, { sectionRole: 'hero' }),
      ];
    },
  },
  {
    id: 'sec-hero-app-download',
    category: 'hero',
    koName: '모바일 앱 다운로드 · QR 히어로',
    description: '앱스토어/플레이스토어 배지와 QR 코드가 포함된 앱 프로모션 섹션',
    tags: ['앱다운로드', 'qr', '모바일앱', '홍보'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('mkt-app-download-banner', { x: s.x, y: 0, width: s.w, height: s.isMobile ? 250 : 230 }, { sectionRole: 'hero' }),
      ];
    },
  },
  {
    id: 'sec-hero-wedding-cover',
    category: 'hero',
    koName: '모바일 · 웹 청첩장 커버 히어로',
    description: '신랑·신부 성함과 예식 일시·장소를 우아하게 담은 청첩장 메인 커버',
    tags: ['청첩장', '웨딩', '초대장', '결혼식'],
    preferredDevice: 'mobile',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const cw = s.isMobile ? s.w : Math.min(480, s.w);
      const x = Math.round((w - cw) / 2);
      return [
        makeSectionNode('wedding-invitation-hero', { x, y: 0, width: cw, height: 370 }, { sectionRole: 'hero' }),
      ];
    },
  },
  {
    id: 'sec-hero-live-commerce',
    category: 'hero',
    koName: '라이브 커머스 방송 + 특가 상품',
    description: '생방송 플레이어와 우측 단독 특가 상품 카드를 나란히 구성한 라방 히어로',
    tags: ['라이브커머스', '라방', '쇼핑', '방송'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('commerce-live-stream', { x: c.x1, y: 0, width: c.cw, height: 340 }, { sectionRole: 'hero' }),
        ];
      }
      return [
        makeSectionNode('commerce-live-stream', { x: c.x1, y: 0, width: c.cw, height: 350 }, { sectionRole: 'hero' }),
        makeSectionNode('commerce-product-grid', { x: c.x2, y: 0, width: c.cw, height: 350 }, { sectionRole: 'hero' }),
      ];
    },
  },

  // ==================== FEATURES (+5) ====================
  {
    id: 'sec-feature-team-grid',
    category: 'features',
    koName: '팀원 · 연사 · 전문가 소개 그리드',
    description: '핵심 멤버와 연사진의 프로필·직함·약력을 보여주는 4열 카드 섹션',
    tags: ['팀원', '연사', '소개', '전문가'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('mkt-team-grid', { x: s.x, y: 0, width: s.w, height: s.isMobile ? 360 : 270 }, { sectionRole: 'features' }),
      ];
    },
  },
  {
    id: 'sec-feature-press-trust',
    category: 'features',
    koName: '언론 보도 + 신뢰 보장 4대 배지',
    description: '주요 매체 수상 내역과 환불·보안 보장 바를 함께 묶은 신뢰 섹션',
    tags: ['언론보도', '수상', '신뢰', '보장'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('mkt-press-badges', { x: s.x, y: 0, width: s.w, height: s.isMobile ? 160 : 116 }, { sectionRole: 'features' }),
        makeSectionNode('mkt-trust-guarantees', { x: s.x, y: s.isMobile ? 174 : 132, width: s.w, height: s.isMobile ? 150 : 108 }, { sectionRole: 'features' }),
      ];
    },
  },
  {
    id: 'sec-feature-brand-timeline',
    category: 'features',
    koName: '브랜드 연혁 · 마일스톤',
    description: '연도별 성장 스토리와 주요 이정표를 정리한 타임라인 섹션',
    tags: ['연혁', '마일스톤', '브랜드스토리'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('mkt-brand-timeline', { x: s.x, y: 0, width: s.w, height: s.isMobile ? 320 : 224 }, { sectionRole: 'features' }),
      ];
    },
  },
  {
    id: 'sec-feature-integrations',
    category: 'features',
    koName: '외부 앱 연동 생태계 그리드',
    description: 'Slack·Notion·GitHub·Figma 원클릭 연동 토글 카드 섹션',
    tags: ['연동', '슬랙', '노션', '플러그인'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('saas-integration-grid', { x: s.x, y: 0, width: s.w, height: s.isMobile ? 320 : 254 }, { sectionRole: 'features' }),
      ];
    },
  },
  {
    id: 'sec-feature-video-call-demo',
    category: 'features',
    koName: '화상 진료 · 원격 협업 콜 뷰',
    description: '실시간 화상 통화 그리드와 채팅/제어 UI가 결합된 원격 소통 섹션',
    tags: ['화상회의', '원격진료', '비대면', '콜'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('media-video-call', { x: c.x1, y: 0, width: c.cw, height: 240 }, { sectionRole: 'features' }),
          makeSectionNode('health-vitals-card', { x: c.x1, y: 256, width: c.cw, height: 156 }, { sectionRole: 'features' }),
        ];
      }
      const leftW = Math.round(c.cw * 1.25);
      const rightW = c.cw * 2 - leftW;
      return [
        makeSectionNode('media-video-call', { x: c.x1, y: 0, width: leftW, height: 290 }, { sectionRole: 'features' }),
        makeSectionNode('health-vitals-card', { x: c.x1 + leftW + 20, y: 0, width: rightW, height: 140 }, { sectionRole: 'features' }),
        makeSectionNode('health-medication-tracker', { x: c.x1 + leftW + 20, y: 154, width: rightW, height: 136 }, { sectionRole: 'features' }),
      ];
    },
  },

  // ==================== ADVANCED CHARTS & DASHBOARD (+7) ====================
  {
    id: 'sec-chart-cohort-waterfall',
    category: 'dashboard',
    koName: '코호트 리텐션 + 워터폴 손익 차트',
    description: 'SaaS 리텐션 매트릭스와 재무 손익(P&L) 워터폴 차트 2단 구성',
    tags: ['코호트', '리텐션', '워터폴', '손익', '차트'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('chart-cohort-matrix', { x: c.x1, y: 0, width: c.cw, height: 240 }, { sectionRole: 'dashboard' }),
          makeSectionNode('chart-waterfall', { x: c.x1, y: 256, width: c.cw, height: 230 }, { sectionRole: 'dashboard' }),
        ];
      }
      return [
        makeSectionNode('chart-cohort-matrix', { x: c.x1, y: 0, width: c.cw, height: 264 }, { sectionRole: 'dashboard' }),
        makeSectionNode('chart-waterfall', { x: c.x2, y: 0, width: c.cw, height: 264 }, { sectionRole: 'dashboard' }),
      ];
    },
  },
  {
    id: 'sec-chart-treemap-geo',
    category: 'dashboard',
    koName: '비중 트리맵 + 지역별 분포 랭킹',
    description: '세그먼트 면적 비중 트리맵과 국가/도시별 유입 랭킹 조합',
    tags: ['트리맵', '지역별', '글로벌', '마케팅'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('chart-treemap', { x: c.x1, y: 0, width: c.cw, height: 230 }, { sectionRole: 'dashboard' }),
          makeSectionNode('chart-geo-stats', { x: c.x1, y: 246, width: c.cw, height: 230 }, { sectionRole: 'dashboard' }),
        ];
      }
      return [
        makeSectionNode('chart-treemap', { x: c.x1, y: 0, width: c.cw, height: 264 }, { sectionRole: 'dashboard' }),
        makeSectionNode('chart-geo-stats', { x: c.x2, y: 0, width: c.cw, height: 264 }, { sectionRole: 'dashboard' }),
      ];
    },
  },
  {
    id: 'sec-chart-radar-scatter',
    category: 'dashboard',
    koName: '레이더 역량 분석 + 산점도 분포',
    description: '다차원 역량 평가 레이더 차트와 상관관계 산점도 차트 조합',
    tags: ['레이더', '산점도', '역량', '평가', '차트'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('chart-radar', { x: c.x1, y: 0, width: c.cw, height: 240 }, { sectionRole: 'dashboard' }),
          makeSectionNode('chart-scatter', { x: c.x1, y: 256, width: c.cw, height: 240 }, { sectionRole: 'dashboard' }),
        ];
      }
      return [
        makeSectionNode('chart-radar', { x: c.x1, y: 0, width: c.cw, height: 260 }, { sectionRole: 'dashboard' }),
        makeSectionNode('chart-scatter', { x: c.x2, y: 0, width: c.cw, height: 260 }, { sectionRole: 'dashboard' }),
      ];
    },
  },
  {
    id: 'sec-chart-stacked-goals',
    category: 'dashboard',
    koName: '누적 막대 차트 + 목표 대비 실적',
    description: '월별 세그먼트 누적 막대와 부서별 목표 달성 불릿 바 조합',
    tags: ['누적막대', '목표', '실적', 'KPI'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('chart-stacked-bar', { x: c.x1, y: 0, width: c.cw, height: 240 }, { sectionRole: 'dashboard' }),
          makeSectionNode('chart-goal-bullets', { x: c.x1, y: 256, width: c.cw, height: 224 }, { sectionRole: 'dashboard' }),
        ];
      }
      return [
        makeSectionNode('chart-stacked-bar', { x: c.x1, y: 0, width: c.cw, height: 258 }, { sectionRole: 'dashboard' }),
        makeSectionNode('chart-goal-bullets', { x: c.x2, y: 0, width: c.cw, height: 258 }, { sectionRole: 'dashboard' }),
      ];
    },
  },
  {
    id: 'sec-chart-sla-uptime',
    category: 'dashboard',
    koName: '90일 SLA 캘린더 + 가동률 상태바',
    description: '클라우드 상태 페이지용 90일 가동률 캘린더와 서비스별 SLA 상태바',
    tags: ['SLA', '가동률', '상태페이지', '장애'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode('chart-sla-calendar', { x: s.x, y: 0, width: s.w, height: 196 }, { sectionRole: 'dashboard' }),
        makeSectionNode('chart-uptime-bars', { x: s.x, y: 212, width: s.w, height: 156 }, { sectionRole: 'dashboard' }),
      ];
    },
  },
  {
    id: 'sec-trade-orderbook-desk',
    category: 'dashboard',
    koName: '실시간 시세 티커 + 호가창 + 환전 데스크',
    description: '트레이딩 프로용 실시간 티커, 매수/매도 호가창, 즉시 스왑 위젯 조합',
    tags: ['호가창', '트레이딩', '시세', '주식', '코인'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('chart-live-ticker', { x: s.x, y: 0, width: s.w, height: 52 }, { sectionRole: 'dashboard' }),
          makeSectionNode('trade-orderbook', { x: s.x, y: 66, width: s.w, height: 250 }, { sectionRole: 'dashboard' }),
          makeSectionNode('trade-swap-widget', { x: s.x, y: 332, width: s.w, height: 240 }, { sectionRole: 'dashboard' }),
        ];
      }
      return [
        makeSectionNode('chart-live-ticker', { x: s.x, y: 0, width: s.w, height: 50 }, { sectionRole: 'dashboard' }),
        makeSectionNode('trade-orderbook', { x: c.x1, y: 66, width: c.cw, height: 280 }, { sectionRole: 'dashboard' }),
        makeSectionNode('trade-swap-widget', { x: c.x2, y: 66, width: c.cw, height: 280 }, { sectionRole: 'dashboard' }),
      ];
    },
  },
  {
    id: 'sec-chart-compare-rings',
    category: 'dashboard',
    koName: '전월 대비 지표 + 다중 달성률 링',
    description: '기간 대비(YoY/MoM) 비교 카드와 원형 진행률 링을 나란히 배치',
    tags: ['전월대비', '링차트', '달성률', 'KPI'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode('chart-metric-compare', { x: c.x1, y: 0, width: c.cw, height: 170 }, { sectionRole: 'dashboard' }),
          makeSectionNode('chart-progress-rings', { x: c.x1, y: 186, width: c.cw, height: 200 }, { sectionRole: 'dashboard' }),
        ];
      }
      return [
        makeSectionNode('chart-metric-compare', { x: c.x1, y: 0, width: c.cw, height: 210 }, { sectionRole: 'dashboard' }),
        makeSectionNode('chart-progress-rings', { x: c.x2, y: 0, width: c.cw, height: 210 }, { sectionRole: 'dashboard' }),
      ];
    },
  },
];
