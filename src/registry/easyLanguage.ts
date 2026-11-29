import type { TemplateFacet } from '@/components/preview/templatePreview';
import type { SectionCategoryId } from '@/registry/sections/sectionRecipes';
import type { ArtboardDocument, CatalogItem, SandboxNode } from '@/types/studio';

/**
 * Plain-language layer for Easy mode.
 * People who do not know UI vocabulary should still be able to pick the right piece:
 *  - easyText(): swaps jargon inside existing names/descriptions for everyday words
 *  - SECTION_GROUPS / ELEMENT_GROUPS: grouping by "where it goes" and "what it is for"
 *  - GUIDE_KINDS: the recommended top-to-bottom order for each kind of page
 * The original (industry) term is still shown small next to the easy one, so users learn it over time.
 */

/* ----------------------------- Jargon glossary ---------------------------- */

const GLOSSARY: Array<[RegExp, string]> = [
  [/히어로/g, '첫인상 소개'],
  [/CTA/g, '행동 유도'],
  [/벤토/g, '모자이크'],
  [/KPI/g, '핵심 숫자'],
  [/브레드크럼/g, '현재 위치 표시'],
  [/캐러셀/g, '넘겨보기'],
  [/아코디언/g, '접었다 펴는 목록'],
  [/FAQ/g, '자주 묻는 질문'],
  [/푸터/g, '맨 아래 정보'],
  [/헤더/g, '맨 위 줄'],
  [/네비게이션|내비게이션/g, '메뉴'],
  [/마키/g, '흐르는 글자'],
  [/온보딩/g, '첫 사용 안내'],
  [/위저드/g, '단계별 안내'],
  [/프라이머리/g, '주요'],
  [/세컨더리/g, '보조'],
  [/고스트/g, '테두리'],
  [/토글/g, '켜고 끄는'],
  [/모달/g, '팝업 창'],
  [/드롭다운/g, '펼침 목록'],
  [/스테퍼/g, '단계 표시'],
  [/페이지네이션/g, '쪽 번호'],
  [/아바타/g, '프로필 사진'],
  [/사이드바/g, '옆 메뉴'],
  [/스플릿/g, '좌우 나눔'],
  [/그리드/g, '모음'],
  [/특장점/g, '장점'],
  [/컨테이너/g, '상자'],
  [/오토레이아웃/g, '자동 정렬'],
  [/글래스/g, '반투명'],
  [/플로팅/g, '떠 있는'],
  [/위젯/g, '작은 도구'],
  [/툴바/g, '도구 줄'],
  [/타임라인/g, '시간 순서'],
  [/레일/g, '가로 줄'],
  [/에디토리얼/g, '잡지풍'],
  [/쇼케이스/g, '크게 보여주기'],
  [/세그먼트/g, '구간 선택'],
  [/인풋/g, '입력칸'],
  [/셀렉트/g, '고르기 목록'],
  [/콤보박스/g, '검색되는 목록'],
  [/슬라이더/g, '밀어서 조절'],
  [/스위치/g, '켜고 끄기'],
  [/스피너/g, '기다림 표시'],
  [/프로그레스/g, '진행률'],
  [/컴포넌트/g, '부품'],
  [/레이아웃/g, '배치'],
];

/** Rewrites UI jargon inside a Korean label/description with everyday words. */
export function easyText(text: string): string {
  let out = text;
  for (const [pattern, plain] of GLOSSARY) out = out.replace(pattern, plain);
  // "FAQ (자주 묻는 질문)" would become "자주 묻는 질문 (자주 묻는 질문)" — drop the echo
  return out
    .replace(/^(.+?)\s*\(\1\)$/, '$1')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/* --------------------------- Section categories --------------------------- */

export const CATEGORY_EASY_NAME: Record<SectionCategoryId, string> = {
  header: '맨 위 메뉴',
  hero: '첫인상 소개',
  features: '장점 · 소개',
  commerce: '상품 · 예약',
  pricing: '가격표',
  social: '후기 · 소식',
  'cta-auth': '행동 유도 · 문의',
  'auth-system': '로그인 · 가입',
  footer: '맨 아래 정보',
  dashboard: '숫자 · 차트',
  data: '표 · 문서',
  'webapp-collab': '채팅 · 일정',
  'webapp-studio': '편집 도구',
  'ai-dev': 'AI · 개발 도구',
  'mobile-app': '휴대폰 전용',
  'tablet-kiosk': '태블릿 · 무인 주문',
};

export interface SectionGroup {
  id: string;
  label: string;
  hint: string;
  categories: SectionCategoryId[];
}

/** Sections grouped by where they sit on a page — reasoning that needs no vocabulary. */
export const SECTION_GROUPS: SectionGroup[] = [
  { id: 'top', label: '맨 위', hint: '로고와 메뉴가 들어가는 첫 줄이에요', categories: ['header'] },
  {
    id: 'first',
    label: '첫인상',
    hint: '무엇을 하는 곳인지 크게 소개해요',
    categories: ['hero'],
  },
  {
    id: 'content',
    label: '내용',
    hint: '장점, 상품, 가격처럼 본문이 되는 부분이에요',
    categories: ['features', 'commerce', 'pricing'],
  },
  { id: 'trust', label: '믿음', hint: '후기와 소식으로 믿음을 줘요', categories: ['social'] },
  {
    id: 'action',
    label: '행동 유도',
    hint: '문의, 가입, 로그인으로 이끌어요',
    categories: ['cta-auth', 'auth-system'],
  },
  {
    id: 'bottom',
    label: '맨 아래',
    hint: '연락처와 사업자 정보를 모아요',
    categories: ['footer'],
  },
  {
    id: 'app',
    label: '앱 · 관리 화면',
    hint: '숫자, 표, 채팅처럼 프로그램 화면에 쓰는 부분이에요',
    categories: [
      'dashboard',
      'data',
      'webapp-collab',
      'webapp-studio',
      'ai-dev',
      'mobile-app',
      'tablet-kiosk',
    ],
  },
];

/* ------------------------------- Elements -------------------------------- */

export interface ElementGroup {
  id: string;
  label: string;
  hint: string;
  match: (item: CatalogItem) => boolean;
}

const PRESSABLE = /^(btn-|ui-toggle|ui-icon-button)/;

/** The dozen pieces most pages are built from, shown first so nobody scrolls 340 items. */
export const POPULAR_ELEMENT_TYPES = [
  'btn-primary',
  'typo-h1',
  'typo-paragraph',
  'media-image',
  'input-text',
  'typo-bullet-list',
  'frame-card',
  'data-list',
  'data-table',
  'nav-tabs',
  'data-badge',
  'frame-divider',
];

/** Hand-written names + "when to use" for the popular pieces. Others fall back to easyText(). */
const ELEMENT_OVERRIDES: Record<string, { name: string; when: string }> = {
  'btn-primary': { name: '주요 버튼', when: '가장 눌렀으면 하는 행동 하나에 써요' },
  'btn-secondary': { name: '보조 버튼', when: '덜 중요한 두 번째 선택지에 써요' },
  'typo-h1': { name: '큰 제목', when: '페이지에서 가장 먼저 읽히는 한 줄이에요' },
  'typo-h2': { name: '중간 제목', when: '내용 묶음마다 붙이는 제목이에요' },
  'typo-h3': { name: '작은 제목', when: '카드나 항목 하나의 제목이에요' },
  'typo-paragraph': { name: '본문 글', when: '설명을 풀어서 쓸 때 써요' },
  'media-image': { name: '사진', when: '상품이나 공간을 보여줄 때 써요' },
  'input-text': { name: '글 입력칸', when: '이름, 이메일처럼 짧은 글을 받을 때 써요' },
  'input-search': { name: '검색창', when: '찾을 내용을 입력받을 때 써요' },
  'frame-card': { name: '카드 상자', when: '관련된 내용을 한 덩어리로 묶을 때 써요' },
  'data-list': { name: '목록', when: '같은 종류를 줄지어 보여줄 때 써요' },
  'data-table': { name: '표', when: '여러 항목을 칸에 맞춰 비교할 때 써요' },
  'nav-tabs': { name: '탭 메뉴', when: '같은 자리에서 내용을 바꿔 볼 때 써요' },
  'data-badge': { name: '상태 표시', when: '새 글, 품절 같은 짧은 상태를 알릴 때 써요' },
  'frame-divider': { name: '구분선', when: '내용 사이를 나눌 때 써요' },
  // Everyday essentials (bundle A)
  'typo-bullet-list': { name: '글머리 목록', when: '짧은 항목 몇 개를 점 찍어 나열할 때 써요' },
  'typo-caption': { name: '작은 설명 글', when: '사진이나 입력칸 아래에 덧붙이는 말이에요' },
  'typo-price': { name: '가격 글자', when: '가격을 크게, 할인 전 가격은 작게 보여줄 때 써요' },
  'typo-highlight': { name: '형광펜 강조', when: '한 줄에서 꼭 읽혔으면 하는 단어를 칠해요' },
  'btn-text': { name: '글자 버튼', when: '"더 보기"처럼 가볍게 이동시킬 때 써요' },
  'btn-danger': { name: '삭제 버튼', when: '지우기, 탈퇴처럼 되돌리기 어려운 행동에 써요' },
  'btn-like': { name: '좋아요 · 찜 버튼', when: '마음에 드는 것을 표시하게 할 때 써요' },
  'btn-share': { name: '공유 버튼', when: '이 화면을 다른 사람에게 보내게 할 때 써요' },
  'btn-sticky-cta': {
    name: '하단 고정 버튼',
    when: '화면을 내려도 구매 · 예약 버튼이 늘 보이게 할 때 써요',
  },
  'input-choice-chips': { name: '고르는 칩', when: '몇 가지 보기 중에서 눌러 고르게 할 때 써요' },
  'input-multi-select': {
    name: '여러 개 고르기',
    when: '긴 목록에서 여러 항목을 고르게 할 때 써요',
  },
  'input-amount': { name: '금액 입력', when: '보낼 돈, 충전할 돈처럼 금액을 받을 때 써요' },
  'input-image-upload': { name: '사진 올리기', when: '프로필이나 후기 사진을 받을 때 써요' },
  'input-scale': { name: '만족도 고르기', when: '"얼마나 만족하셨나요?"를 물을 때 써요' },
  'input-card-number': { name: '카드 번호 입력', when: '결제할 카드 정보를 받을 때 써요' },
  'frame-grid': { name: '칸 나누기 격자', when: '카드나 사진을 2~4칸으로 똑같이 줄 세울 때 써요' },
  'frame-spacer': { name: '빈 공간', when: '내용 사이를 넉넉히 띄우고 싶을 때 써요' },
  'data-tag-list': { name: '꼬리표 묶음', when: '특징이나 주제어를 짧게 여러 개 붙일 때 써요' },
};

export const ELEMENT_GROUPS: ElementGroup[] = [
  {
    id: 'popular',
    label: '자주 쓰는 것',
    hint: '대부분의 화면은 이 열두 가지로 만들어요',
    match: (item) => POPULAR_ELEMENT_TYPES.includes(item.type),
  },
  {
    id: 'text',
    label: '글자',
    hint: '제목, 본문, 강조 문구',
    match: (item) => item.category === 'typography',
  },
  {
    id: 'press',
    label: '누르는 것',
    hint: '버튼처럼 눌러서 무언가를 하는 것',
    match: (item) => item.category === 'inputs' && PRESSABLE.test(item.type),
  },
  {
    id: 'input',
    label: '입력받는 것',
    hint: '글, 날짜, 선택을 받는 칸',
    match: (item) => item.category === 'inputs' && !PRESSABLE.test(item.type),
  },
  {
    id: 'media',
    label: '사진 · 영상',
    hint: '이미지, 동영상, 갤러리',
    match: (item) => item.category === 'media',
  },
  {
    id: 'box',
    label: '상자 · 틀',
    hint: '다른 것을 담거나 나누는 바탕',
    match: (item) => item.category === 'frames',
  },
  {
    id: 'nav',
    label: '메뉴 · 이동',
    hint: '다른 곳으로 가게 해 주는 것',
    match: (item) => item.category === 'navigation',
  },
  {
    id: 'list',
    label: '표 · 목록',
    hint: '여러 항목을 정리해 보여주는 것',
    match: (item) => item.category === 'data',
  },
  {
    id: 'chart',
    label: '숫자 · 차트',
    hint: '수치를 그림으로 보여주는 것',
    match: (item) => item.category === 'charts',
  },
  {
    id: 'shop',
    label: '상품 · 홍보',
    hint: '상품 카드, 가격, 홍보 문구',
    match: (item) => item.category === 'commerce' || item.category === 'marketing',
  },
  {
    id: 'work',
    label: '업무 · AI',
    hint: '업무용 화면과 AI 대화 부품',
    match: (item) => item.category === 'saas' || item.category === 'ai',
  },
  {
    id: 'notice',
    label: '알림 · 팝업',
    hint: '잠깐 떠서 알려 주는 것',
    match: (item) => item.category === 'overlays',
  },
];

export function getEasyElement(item: CatalogItem): { name: string; when: string; proName: string } {
  const proName = item.koName.split('(')[0].trim();
  const override = ELEMENT_OVERRIDES[item.type];
  if (override) return { ...override, proName };
  return {
    name: easyText(proName),
    when: easyText(item.description.split('(')[0].trim()),
    proName,
  };
}

/* ------------------------------- Path guide ------------------------------- */

export type GuideKindId = 'shop' | 'landing' | 'commerce' | 'dashboard' | 'mobile-app';

export interface GuideStep {
  id: string;
  label: string;
  why: string;
  categories: SectionCategoryId[];
}

export interface GuideKind {
  id: GuideKindId;
  label: string;
  steps: GuideStep[];
}

const STEP_TOP: GuideStep = {
  id: 'top',
  label: '맨 위 메뉴',
  why: '어디서든 원하는 곳으로 바로 가게 해 줘요.',
  categories: ['header'],
};
const STEP_FIRST: GuideStep = {
  id: 'first',
  label: '첫인상 소개',
  why: '처음 온 사람이 3초 안에 "무엇을 하는 곳인지" 알게 해 줘요.',
  categories: ['hero'],
};
const STEP_REVIEWS: GuideStep = {
  id: 'reviews',
  label: '후기 · 소식',
  why: '내 말보다 다른 사람의 말이 더 믿음을 줘요.',
  categories: ['social'],
};
const STEP_ACTION: GuideStep = {
  id: 'action',
  label: '문의 · 가입 유도',
  why: '마음이 생긴 사람이 바로 행동하게 해 줘요.',
  categories: ['cta-auth'],
};
const STEP_BOTTOM: GuideStep = {
  id: 'bottom',
  label: '맨 아래 정보',
  why: '연락처와 사업자 정보처럼 꼭 있어야 하는 내용을 모아요.',
  categories: ['footer'],
};

export const GUIDE_KINDS: GuideKind[] = [
  {
    id: 'shop',
    label: '가게 소개',
    steps: [
      STEP_TOP,
      STEP_FIRST,
      {
        id: 'goods',
        label: '대표 메뉴 · 상품',
        why: '가장 자신 있는 것 몇 가지를 그림과 함께 보여 줘요.',
        categories: ['commerce'],
      },
      {
        id: 'story',
        label: '가게 이야기 · 장점',
        why: '어떻게 만드는지, 왜 믿을 만한지 들려줘요.',
        categories: ['features'],
      },
      STEP_REVIEWS,
      STEP_ACTION,
      STEP_BOTTOM,
    ],
  },
  {
    id: 'landing',
    label: '서비스 소개',
    steps: [
      STEP_TOP,
      STEP_FIRST,
      {
        id: 'features',
        label: '장점 소개',
        why: '무엇이 좋은지 서너 가지로 나눠 보여 줘요.',
        categories: ['features'],
      },
      {
        id: 'pricing',
        label: '가격표',
        why: '얼마인지 숨기지 않으면 망설임이 줄어요.',
        categories: ['pricing'],
      },
      STEP_REVIEWS,
      STEP_ACTION,
      STEP_BOTTOM,
    ],
  },
  {
    id: 'commerce',
    label: '쇼핑몰',
    steps: [
      STEP_TOP,
      {
        ...STEP_FIRST,
        label: '대표 배너',
        why: '지금 가장 알리고 싶은 상품이나 행사를 크게 보여 줘요.',
      },
      {
        id: 'goods',
        label: '상품 진열',
        why: '사진, 이름, 가격을 한눈에 비교하게 해 줘요.',
        categories: ['commerce'],
      },
      {
        id: 'benefits',
        label: '혜택 · 장점',
        why: '무료 배송, 교환 같은 안심 요소를 알려 줘요.',
        categories: ['features', 'pricing'],
      },
      STEP_REVIEWS,
      STEP_BOTTOM,
    ],
  },
  {
    id: 'dashboard',
    label: '관리자 화면',
    steps: [
      { ...STEP_TOP, label: '맨 위 제목 줄', why: '지금 어느 화면인지와 주요 버튼을 보여 줘요.' },
      {
        id: 'numbers',
        label: '핵심 숫자 · 차트',
        why: '가장 먼저 확인할 수치를 크게 보여 줘요.',
        categories: ['dashboard'],
      },
      {
        id: 'tables',
        label: '표 · 목록',
        why: '자세한 내용을 줄지어 살펴보게 해 줘요.',
        categories: ['data'],
      },
      {
        id: 'tools',
        label: '업무 도구',
        why: '채팅, 일정, 편집처럼 직접 일하는 부분이에요.',
        categories: ['webapp-collab', 'webapp-studio', 'ai-dev'],
      },
    ],
  },
  {
    id: 'mobile-app',
    label: '휴대폰 앱',
    steps: [
      { ...STEP_TOP, why: '화면 제목과 뒤로 가기, 알림 같은 기본 버튼이 들어가요.' },
      {
        id: 'app-main',
        label: '앱 첫 화면',
        why: '앱을 열자마자 보이는 가장 중요한 내용이에요.',
        categories: ['mobile-app', 'hero'],
      },
      {
        id: 'goods',
        label: '상품 · 예약',
        why: '고르고 예약하고 결제하는 부분이에요.',
        categories: ['commerce'],
      },
      STEP_REVIEWS,
      {
        id: 'login',
        label: '로그인 · 가입',
        why: '내 정보로 들어오는 문이에요.',
        categories: ['auth-system', 'cta-auth'],
      },
    ],
  },
];

/** Start-screen purposes: what the user wants to make, in their own words. */
export interface StartPurpose {
  id: string;
  label: string;
  desc: string;
  facet: TemplateFacet;
  guideKind: GuideKindId;
  /** Seed sentence for the one-line auto composer. */
  prompt: string;
  device: 'desktop' | 'mobile';
}

export const START_PURPOSES: StartPurpose[] = [
  {
    id: 'shop',
    label: '가게 · 브랜드 소개',
    desc: '카페, 식당, 미용실, 병원처럼 찾아오는 곳',
    facet: 'local-booking',
    guideKind: 'shop',
    prompt: '동네 카페 소개와 자리 예약 웹',
    device: 'desktop',
  },
  {
    id: 'landing',
    label: '서비스 · 제품 소개',
    desc: '새로 만든 서비스나 제품을 알리는 한 장짜리',
    facet: 'landing',
    guideKind: 'landing',
    prompt: '새 서비스 출시 소개 랜딩 페이지',
    device: 'desktop',
  },
  {
    id: 'commerce',
    label: '쇼핑몰',
    desc: '상품을 진열하고 장바구니에 담아 결제',
    facet: 'commerce',
    guideKind: 'commerce',
    prompt: '생활용품 쇼핑몰',
    device: 'desktop',
  },
  {
    id: 'app',
    label: '휴대폰 앱 화면',
    desc: '손에 들고 쓰는 세로 화면',
    facet: 'mobile',
    guideKind: 'mobile-app',
    prompt: '수업 예약 모바일 앱',
    device: 'mobile',
  },
  {
    id: 'dashboard',
    label: '관리자 · 통계 화면',
    desc: '매출, 고객, 주문을 한눈에 보는 화면',
    facet: 'dashboard',
    guideKind: 'dashboard',
    prompt: '매출 분석 대시보드 및 어드민',
    device: 'desktop',
  },
  {
    id: 'portfolio',
    label: '포트폴리오 · 자기소개',
    desc: '내 작업과 경력을 보여주는 페이지',
    facet: 'portfolio',
    guideKind: 'landing',
    prompt: '디자이너 포트폴리오 개인 소개 웹',
    device: 'desktop',
  },
  {
    id: 'event',
    label: '행사 · 모임 안내',
    desc: '청첩장, 세미나, 동호회 모집',
    facet: 'event-community',
    guideKind: 'landing',
    prompt: '세미나 행사 안내와 참가 신청 웹',
    device: 'desktop',
  },
  {
    id: 'tool',
    label: '업무 도구 · 웹앱',
    desc: '채팅, 일정, 메모처럼 직접 쓰는 프로그램',
    facet: 'webapp-productivity',
    guideKind: 'dashboard',
    prompt: '팀 일정 관리와 할 일 플래너 웹앱',
    device: 'desktop',
  },
];

/* ------------------- Reading what is already on the page ------------------ */

const TYPE_ROLE_RULES: Array<[RegExp, SectionCategoryId]> = [
  [/^nav-(top-bar|page-header|mobile-header|tabs|filter-bar)/, 'header'],
  [/^mkt-hero/, 'hero'],
  [/^mkt-footer/, 'footer'],
  [/^mkt-pricing|^mkt-comparison/, 'pricing'],
  [/^mkt-testimonials/, 'social'],
  [/^mkt-(cta-banner|auth-card)/, 'cta-auth'],
  [/^mkt-/, 'features'],
  [/^chart-/, 'dashboard'],
  [/^data-/, 'data'],
  [/^commerce-/, 'commerce'],
];

/** Which kind of section a node belongs to (recipe tag first, then a type-name fallback). */
export function roleOfNode(node: SandboxNode): SectionCategoryId | null {
  if (node.sectionRole && node.sectionRole in CATEGORY_EASY_NAME) {
    return node.sectionRole as SectionCategoryId;
  }
  for (const [pattern, role] of TYPE_ROLE_RULES) {
    if (pattern.test(node.componentType)) return role;
  }
  return null;
}

/** Best-guess page kind when the user never said what they are making. */
export function inferGuideKind(artboard: ArtboardDocument | undefined): GuideKindId {
  if (!artboard) return 'shop';
  const roles = new Set<SectionCategoryId>();
  for (const node of Object.values(artboard.nodes)) {
    const role = roleOfNode(node);
    if (role) roles.add(role);
  }
  if (artboard.preset === 'mobile') return 'mobile-app';
  if (
    roles.has('dashboard') ||
    roles.has('data') ||
    roles.has('webapp-collab') ||
    roles.has('webapp-studio') ||
    roles.has('ai-dev')
  ) {
    return 'dashboard';
  }
  if (roles.has('pricing')) return 'landing';
  return 'shop';
}

const GUIDE_KIND_STORAGE_PREFIX = 'modu-guide-kind:';

export function loadGuideKind(projectId: string): GuideKindId | null {
  try {
    const saved = window.localStorage.getItem(GUIDE_KIND_STORAGE_PREFIX + projectId);
    return GUIDE_KINDS.some((k) => k.id === saved) ? (saved as GuideKindId) : null;
  } catch {
    return null;
  }
}

export function saveGuideKind(projectId: string, kind: GuideKindId): void {
  try {
    window.localStorage.setItem(GUIDE_KIND_STORAGE_PREFIX + projectId, kind);
  } catch {
    // ignore storage errors
  }
}
