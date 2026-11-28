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
];
