import { nanoid } from 'nanoid';
import { getCatalogItem } from '@/registry/catalog';
import type { SandboxNode } from '@/types/studio';

export interface TextPairingRecipe {
  id: string;
  koName: string;
  badge: string;
  previewTitle: string;
  previewSub: string;
  buildNodes: (artboardWidth: number) => SandboxNode[];
}

function makeTextNode(
  componentType: string,
  bounds: { x: number; y: number; width: number; height: number },
  props: Record<string, unknown>,
  styleOverride?: SandboxNode['styleOverride'],
): SandboxNode {
  const item = getCatalogItem(componentType);
  return {
    id: nanoid(10),
    markId: 'B-00',
    componentType,
    category: item?.category ?? 'typography',
    name: item?.koName ?? componentType,
    parentId: null,
    compositionRole: 'root',
    activeStatePreview: 'default',
    childIds: [],
    slots: {},
    attachmentIds: [],
    boundOverlayIds: [],
    stateLayerIds: {},
    containerMode: 'none',
    bounds,
    zIndex: 5,
    locked: false,
    visible: true,
    opacity: 1,
    variant: item?.defaultVariant ?? 'default',
    props: { ...(item?.defaultProps ?? {}), ...props },
    styleOverride,
    ux: {
      emphasis: 'primary',
      states: [],
      interactions: [],
      gestures: [],
      motion: 'none',
      responsive: { mobileBehavior: 'auto-adapt', sticky: 'none' },
    },
  };
}

function span(w: number) {
  const isMobile = w <= 520;
  const pad = isMobile ? 16 : 80;
  return { x: pad, w: Math.max(240, w - pad * 2), isMobile };
}

export const TEXT_PAIRINGS: TextPairingRecipe[] = [
  {
    id: 'tp-hero-headline-cta',
    koName: '배지 + 대제목 + CTA 조합',
    badge: '랜딩 타이틀',
    previewTitle: '더 쉽게 만드는 첫 화면',
    previewSub: 'NEW · 핵심 가치 설명 + 시작 버튼',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode(
          'typo-eyebrow',
          { x: s.x, y: 0, width: 210, height: 28 },
          { text: 'NEW · 2026 EDITION' },
        ),
        makeTextNode(
          'typo-h1',
          { x: s.x, y: 36, width: s.w, height: 64 },
          { text: '클릭만으로 완성하는 프로덕트 디자인' },
        ),
        makeTextNode(
          'typo-paragraph',
          { x: s.x, y: 108, width: Math.min(640, s.w), height: 64 },
          {
            text: '복잡한 도구 학습 없이 원하는 템플릿과 섹션을 골라 내 브랜드에 맞게 3분 만에 편집하세요.',
          },
        ),
        makeTextNode(
          'btn-primary',
          { x: s.x, y: 184, width: 170, height: 44 },
          { label: '무료로 시작하기' },
        ),
      ];
    },
  },
  {
    id: 'tp-section-heading',
    koName: '섹션 중앙 제목 + 부제',
    badge: '섹션 헤더',
    previewTitle: '핵심 기능 한눈에 보기',
    previewSub: '모든 섹션 위에 깔끔하게 얹는 제목 세트',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode(
          'typo-eyebrow',
          { x: s.x, y: 0, width: 180, height: 28 },
          { text: 'WHY CHOOSE US' },
        ),
        makeTextNode(
          'typo-h2',
          { x: s.x, y: 34, width: s.w, height: 48 },
          { text: '실무에서 바로 쓰이는 핵심 기능' },
        ),
        makeTextNode(
          'typo-paragraph',
          { x: s.x, y: 88, width: Math.min(620, s.w), height: 52 },
          {
            text: '불필요한 설정은 줄이고 꼭 필요한 자동화만 담아 작업 시간을 획기적으로 단축합니다.',
          },
        ),
      ];
    },
  },
  {
    id: 'tp-kpi-trio',
    koName: '숫자 강조 3열 통계',
    badge: '신뢰 숫자',
    previewTitle: '98.4% · 12,400+ · 3분',
    previewSub: '핵심 성과를 크고 또렷하게 강조',
    buildNodes: (w) => {
      const s = span(w);
      const cw = s.isMobile ? s.w : Math.floor((s.w - 32) / 3);
      const data = [
        { label: '고객 만족도', value: '98.4%' },
        { label: '누적 제작 화면', value: '48,200+' },
        { label: '평균 완성 시간', value: '3분 20초' },
      ];
      return data.map((d, i) =>
        makeTextNode(
          'typo-kv-pair',
          {
            x: s.isMobile ? s.x : s.x + i * (cw + 16),
            y: s.isMobile ? i * 78 : 0,
            width: cw,
            height: 70,
          },
          d,
        ),
      );
    },
  },
  {
    id: 'tp-quote-editorial',
    koName: '에디토리얼 추천 인용구',
    badge: '추천사',
    previewTitle: '"기획 시간이 절반으로 줄었습니다"',
    previewSub: '— 프로덕트 디자인 리드',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode(
          'typo-blockquote',
          { x: s.x, y: 0, width: Math.min(720, s.w), height: 108 },
          {
            text: '템플릿과 섹션을 조합하기만 했는데 팀 전체가 바로 합의할 수 있는 시안이 10분 만에 나왔습니다.',
            author: '— 김서연 · 프로덕트 디자인 리드',
          },
        ),
      ];
    },
  },
  {
    id: 'tp-checklist-cta',
    koName: '장점 체크리스트 + 버튼',
    badge: '전환 유도',
    previewTitle: '✓ 3가지 핵심 혜택 요약',
    previewSub: '체크리스트 + 바로 시작 버튼',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode(
          'typo-h3',
          { x: s.x, y: 0, width: s.w, height: 36 },
          { text: '지금 시작하면 바로 누리는 혜택' },
        ),
        makeTextNode(
          'typo-checklist',
          { x: s.x, y: 44, width: Math.min(480, s.w), height: 118 },
          {
            items:
              '100종 이상 템플릿과 섹션 무제한 조합,원클릭 브랜드 컬러·업종 카피 자동 채우기,PNG 이미지와 React 코드 즉시 내보내기',
          },
        ),
        makeTextNode(
          'btn-primary',
          { x: s.x, y: 174, width: 180, height: 42 },
          { label: '지금 혜택 받기' },
        ),
      ];
    },
  },
  {
    id: 'tp-tip-callout',
    koName: '안내 콜아웃 + 자세히 링크',
    badge: '안내 박스',
    previewTitle: '💡 알아두면 좋은 이용 안내',
    previewSub: '강조 알림 박스와 이동 링크',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode(
          'typo-callout',
          { x: s.x, y: 0, width: Math.min(640, s.w), height: 88 },
          {
            title: '안내 사항',
            text: '모든 변경 내용은 브라우저에 자동 저장되며 언제든 실행 취소(Ctrl+Z)할 수 있습니다.',
          },
        ),
        makeTextNode(
          'typo-link',
          { x: s.x, y: 98, width: 180, height: 30 },
          { text: '이용 가이드 자세히 보기 →' },
        ),
      ];
    },
  },
  {
    id: 'tp-3step-guide',
    koName: '3단계 이용 안내 목록',
    badge: '절차 안내',
    previewTitle: '1. 선택 → 2. 수정 → 3. 완성',
    previewSub: '번호가 매겨진 깔끔한 스텝 설명',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode(
          'typo-h3',
          { x: s.x, y: 0, width: s.w, height: 36 },
          { text: '단 3단계로 끝나는 간편 워크플로우' },
        ),
        makeTextNode(
          'typo-numbered-steps',
          { x: s.x, y: 44, width: Math.min(560, s.w), height: 156 },
          {
            items:
              '원하는 업종 템플릿과 섹션을 클릭해 조합,브랜드 이름과 색상을 원클릭으로 자동 적용,이미지로 공유하거나 코드·AI 스펙으로 내보내기',
          },
        ),
      ];
    },
  },
  {
    id: 'tp-brand-slogan',
    koName: '브랜드 로고 + 슬로건',
    badge: '브랜드 헤더',
    previewTitle: 'MODU STUDIO',
    previewSub: '브랜드 워드마크와 한 줄 정체성',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode(
          'typo-brand-logo',
          { x: s.x, y: 0, width: 220, height: 44 },
          { text: 'Modu Studio' },
        ),
        makeTextNode(
          'typo-paragraph',
          { x: s.x, y: 50, width: Math.min(520, s.w), height: 52 },
          { text: '누구나 쉽고 아름답게 프로덕트 화면을 조합하는 올인원 스튜디오' },
        ),
      ];
    },
  },
  {
    id: 'tp-feature-icon-pair',
    koName: '아이콘 포인트 2줄 강조',
    badge: '포인트 요약',
    previewTitle: '⚡ 빠른 자동 적용 + 🎨 완벽한 조화',
    previewSub: '아이콘과 짧은 설명 2개 세트',
    buildNodes: (w) => {
      const s = span(w);
      const cw = s.isMobile ? s.w : Math.floor((s.w - 20) / 2);
      return [
        makeTextNode(
          'typo-icon-row',
          { x: s.x, y: 0, width: cw, height: 68 },
          {
            title: '원클릭 자동 배색',
            desc: '로고나 스크린샷 한 장으로 조화로운 팔레트를 자동 적용합니다.',
          },
        ),
        makeTextNode(
          'typo-icon-row',
          { x: s.isMobile ? s.x : s.x + cw + 20, y: s.isMobile ? 78 : 0, width: cw, height: 68 },
          {
            title: '모바일 자동 변환',
            desc: '완성한 웹 화면을 1초 만에 390px 모바일 화면으로 전환합니다.',
          },
        ),
      ];
    },
  },
  {
    id: 'tp-dual-cta-bar',
    koName: '듀얼 액션 버튼 세트',
    badge: '버튼 조합',
    previewTitle: '[시작하기]  [자세히 보기]',
    previewSub: '메인 강조 버튼 + 보조 버튼 짝꿍',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode(
          'btn-primary',
          { x: s.x, y: 0, width: 164, height: 44 },
          { label: '무료로 시작하기' },
        ),
        makeTextNode(
          'btn-secondary',
          { x: s.x + 176, y: 0, width: 146, height: 44 },
          { label: '데모 둘러보기' },
        ),
      ];
    },
  },
  {
    id: 'tp-promo-badge-price',
    koName: '할인 배지 + 가격 강조',
    badge: '프로모션',
    previewTitle: 'LIMITED 30% · ₩29,000',
    previewSub: '얼리버드·할인 특가 강조용 조합',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode(
          'data-badge',
          { x: s.x, y: 0, width: 120, height: 28 },
          { label: '얼리버드 30% OFF' },
        ),
        makeTextNode(
          'typo-kv-pair',
          { x: s.x, y: 36, width: 240, height: 74 },
          { label: '월 정기 구독 특가', value: '₩29,000' },
        ),
        makeTextNode(
          'btn-primary',
          { x: s.x, y: 120, width: 200, height: 44 },
          { label: '특가로 지금 신청' },
        ),
      ];
    },
  },
  {
    id: 'tp-divider-caption',
    koName: '섹션 구분선 + 소제목',
    badge: '구분선',
    previewTitle: '──── 다음 섹션 ────',
    previewSub: '내용을 깔끔하게 나누는 구분선 세트',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode(
          'frame-divider',
          { x: s.x, y: 0, width: s.w, height: 28 },
          { label: '상세 안내' },
        ),
        makeTextNode(
          'typo-h3',
          { x: s.x, y: 38, width: s.w, height: 36 },
          { text: '추가로 확인해 보세요' },
        ),
      ];
    },
  },
  // ---- Expansion Text Pairings (+12 -> Total 24) ----
  {
    id: 'tp-pdp-spec-header',
    koName: '상세페이지 셀링포인트 + 가격',
    badge: '상세페이지',
    previewTitle: 'BEST · ₩38,000 (28% OFF)',
    previewSub: '할인 배지 + 상품 타이틀 + 핵심 요약 3줄',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode('data-badge', { x: s.x, y: 0, width: 132, height: 26 }, { label: '오늘 출발 · 28% OFF' }),
        makeTextNode(
          'typo-h2',
          { x: s.x, y: 34, width: s.w, height: 46 },
          { text: '글로우 배리어 시그니처 리추얼 세트' },
        ),
        makeTextNode(
          'typo-kv-pair',
          { x: s.x, y: 88, width: 240, height: 68 },
          { label: '회원 단독 특가 (무료배송)', value: '₩38,000' },
        ),
      ];
    },
  },
  {
    id: 'tp-event-datetime-place',
    koName: '행사 일시 · 장소 · 참가비 안내',
    badge: '행사 안내',
    previewTitle: '12.19(토) 14:00 · COEX 서울',
    previewSub: '컨퍼런스·웨비나·팝업스토어 필수 정보 3열',
    buildNodes: (w) => {
      const s = span(w);
      const cw = s.isMobile ? s.w : Math.floor((s.w - 32) / 3);
      const rows = [
        { label: '일시', value: '2026.12.19 (토) 14:00' },
        { label: '장소', value: '코엑스 오디토리움 & 온라인' },
        { label: '참가 혜택', value: '얼리버드 30% + VOD' },
      ];
      return rows.map((d, i) =>
        makeTextNode(
          'typo-kv-pair',
          {
            x: s.isMobile ? s.x : s.x + i * (cw + 16),
            y: s.isMobile ? i * 76 : 0,
            width: cw,
            height: 68,
          },
          d,
        ),
      );
    },
  },
  {
    id: 'tp-wedding-date-greeting',
    koName: '청첩장 초대 인사말 + 예식 정보',
    badge: '웨딩 · 초대',
    previewTitle: '소중한 분들을 초대합니다',
    previewSub: '정중한 인사말 + 예식 일시·장소 조판',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode('typo-eyebrow', { x: s.x, y: 0, width: 170, height: 26 }, { text: 'INVITATION' }),
        makeTextNode(
          'typo-h2',
          { x: s.x, y: 34, width: s.w, height: 46 },
          { text: '두 사람이 하나 되는 소중한 날에 초대합니다' },
        ),
        makeTextNode(
          'typo-paragraph',
          { x: s.x, y: 88, width: Math.min(540, s.w), height: 74 },
          {
            text: '서로 다른 길을 걸어온 두 사람이 이제 같은 곳을 바라보며 걸어가려 합니다. 귀한 걸음으로 축복해 주시면 감사하겠습니다.',
          },
        ),
      ];
    },
  },
  {
    id: 'tp-release-note-block',
    koName: '버전 릴리즈 공지 세트',
    badge: '업데이트',
    previewTitle: 'v2.5 업데이트 · 무엇이 달라졌나요?',
    previewSub: '버전 배지 + 핵심 변경사항 체크리스트',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode('data-badge', { x: s.x, y: 0, width: 120, height: 26 }, { label: 'RELEASE v2.5' }),
        makeTextNode('typo-h3', { x: s.x, y: 34, width: s.w, height: 36 }, { text: '이번 업데이트의 핵심 개선사항' }),
        makeTextNode(
          'typo-checklist',
          { x: s.x, y: 78, width: Math.min(560, s.w), height: 112 },
          { items: '멀티 레이아웃 쉘(사이드바·문서 TOC·태블릿) 지원,332종 컴포넌트와 160종 템플릿 확장,React + Tailwind 코드 추출 품질 4배 향상' },
        ),
      ];
    },
  },
  {
    id: 'tp-author-bio-strip',
    koName: '전문가 · 작성자 프로필 요약',
    badge: '프로필',
    previewTitle: '정민수 · 프로덕트 전략 & 리드',
    previewSub: '작성자 소개 + 전문 경력 2줄',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode('typo-eyebrow', { x: s.x, y: 0, width: 160, height: 26 }, { text: 'ABOUT AUTHOR' }),
        makeTextNode('typo-h3', { x: s.x, y: 34, width: s.w, height: 36 }, { text: '김서연 · 디자인 시스템 아키텍트' }),
        makeTextNode(
          'typo-paragraph',
          { x: s.x, y: 76, width: Math.min(580, s.w), height: 60 },
          { text: '10년간 핀테크·SaaS 프로덕트 디자인 시스템을 구축했으며, 40+ 스타트업의 MVP 출시를 도왔습니다.' },
        ),
      ];
    },
  },
  {
    id: 'tp-comparison-pros-cons',
    koName: 'Before vs After 2열 비교 카피',
    badge: '전후 비교',
    previewTitle: '기존 방식 vs 새로운 방식',
    previewSub: '도입 전후 차이를 한눈에 대비하는 2열 블록',
    buildNodes: (w) => {
      const s = span(w);
      const cw = s.isMobile ? s.w : Math.floor((s.w - 20) / 2);
      return [
        makeTextNode(
          'typo-callout',
          { x: s.x, y: 0, width: cw, height: 92 },
          { title: '기존 방식의 한계', text: '매번 백지에서 와이어프레임을 그리고 개발자와 스펙 오차로 수차례 재작업' },
        ),
        makeTextNode(
          'typo-callout',
          { x: s.isMobile ? s.x : s.x + cw + 20, y: s.isMobile ? 104 : 0, width: cw, height: 92 },
          { title: '도입 후 변화', text: '업종 템플릿과 레고 섹션으로 3분 만에 시안 완성 후 코드·AI 스펙 즉시 추출' },
        ),
      ];
    },
  },
  {
    id: 'tp-review-highlight-quote',
    koName: '베스트 고객 리뷰 하이라이트',
    badge: '리뷰 강조',
    previewTitle: '★★★★★ "재구매 3번째입니다"',
    previewSub: '별점 배지 + 실제 구매자 추천 인용구',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode('data-badge', { x: s.x, y: 0, width: 144, height: 26 }, { label: '★ 5.0 · 베스트 리뷰' }),
        makeTextNode(
          'typo-blockquote',
          { x: s.x, y: 34, width: Math.min(680, s.w), height: 104 },
          { text: '기대 이상으로 마감 퀄리티가 뛰어나고 배송도 다음 날 바로 도착했습니다. 주변 지인들에게도 추천했어요.', author: '— 이지현 · 실제 구매 인증 고객' },
        ),
      ];
    },
  },
  {
    id: 'tp-warning-policy-box',
    koName: '유의사항 · 환불 규정 안내',
    badge: '안내 · 규정',
    previewTitle: '⚠ 예약 및 취소·환불 안내',
    previewSub: '예약/결제 페이지 하단 필수 정책 콜아웃',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode(
          'typo-callout',
          { x: s.x, y: 0, width: Math.min(680, s.w), height: 96 },
          { title: '예약 변경 및 환불 규정', text: '이용일 3일 전까지 100% 무료 취소 가능하며, 당일 노쇼 및 24시간 이내 취소 시 수수료가 발생할 수 있습니다.' },
        ),
      ];
    },
  },
  {
    id: 'tp-metric-hero-big',
    koName: '초대형 단일 숫자 임팩트',
    badge: '핵심 수치',
    previewTitle: '99.98% SLA 무중단 운영',
    previewSub: '가장 강력한 숫자 1개와 보조 설명 집중 배치',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode('typo-eyebrow', { x: s.x, y: 0, width: 180, height: 26 }, { text: 'PROVEN RELIABILITY' }),
        makeTextNode('typo-h1', { x: s.x, y: 34, width: s.w, height: 64 }, { text: '99.98% 글로벌 무중단 가동률' }),
        makeTextNode(
          'typo-paragraph',
          { x: s.x, y: 104, width: Math.min(560, s.w), height: 52 },
          { text: '전 세계 35개 엣지 리전에서 자동 장애 복구와 실시간 모니터링으로 서비스를 보호합니다.' },
        ),
      ];
    },
  },
  {
    id: 'tp-cta-urgency-strip',
    koName: '마감 임박 프로모션 + CTA',
    badge: '전환 집중',
    previewTitle: '오늘 자정 마감 · 얼리버드 혜택',
    previewSub: '긴급 배지 + 혜택 제목 + 원클릭 신청 버튼',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode('data-badge', { x: s.x, y: 0, width: 140, height: 26 }, { label: 'D-DAY · 마감 임박' }),
        makeTextNode('typo-h2', { x: s.x, y: 34, width: s.w, height: 46 }, { text: '지금 신청하면 첫 달 무료 + 1:1 온보딩 지원' }),
        makeTextNode('btn-primary', { x: s.x, y: 90, width: 196, height: 44 }, { label: '지금 혜택 받고 시작 →' }),
      ];
    },
  },
  {
    id: 'tp-press-quote-trio',
    koName: '언론 · 전문가 한 줄 평 3열',
    badge: '미디어 평',
    previewTitle: '"올해 가장 빠른 프로덕트 툴"',
    previewSub: '신뢰 매체 3곳의 짧은 추천 문구 조합',
    buildNodes: (w) => {
      const s = span(w);
      const cw = s.isMobile ? s.w : Math.floor((s.w - 32) / 3);
      const quotes = [
        { title: 'TechCrunch', desc: '"기획에서 프론트엔드 코드까지의 간극을 단숨에 줄였다."' },
        { title: 'Red Dot Award', desc: '"모듈형 UX와 접근성 기준을 동시에 충족한 인터페이스."' },
        { title: '아웃스탠딩', desc: '"비디자이너 창업자에게 가장 현실적인 디자인 스튜디오."' },
      ];
      return quotes.map((q, i) =>
        makeTextNode(
          'typo-icon-row',
          {
            x: s.isMobile ? s.x : s.x + i * (cw + 16),
            y: s.isMobile ? i * 82 : 0,
            width: cw,
            height: 74,
          },
          q,
        ),
      );
    },
  },
  {
    id: 'tp-legal-footer-note',
    koName: '사업자 정보 · 고객센터 하단 문구',
    badge: '사업자 고지',
    previewTitle: '고객센터 1588-0000 · 평일 10~18시',
    previewSub: '한국형 쇼핑몰/서비스 필수 하단 안내 세트',
    buildNodes: (w) => {
      const s = span(w);
      return [
        makeTextNode('frame-divider', { x: s.x, y: 0, width: s.w, height: 24 }, { label: '고객센터 · 사업자 정보' }),
        makeTextNode(
          'typo-paragraph',
          { x: s.x, y: 32, width: s.w, height: 64 },
          {
            text: '(주)모두스튜디오 | 대표: 홍길동 | 사업자등록번호: 123-45-67890 | 서울특별시 성동구 연무장길 42 | 고객센터: 1588-0000 (평일 10:00~18:00)',
          },
        ),
      ];
    },
  },
];
