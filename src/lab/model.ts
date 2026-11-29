/**
 * Phase 0 reference draft — data model for the guided "lego" page.
 * A page is an ordered list of sections. Each section owns its parts (on/off),
 * easy presets (title size, spacing, background) and directly edited texts.
 */

export type SectionKind =
  | 'nav'
  | 'hero'
  | 'stats'
  | 'menu'
  | 'story'
  | 'reviews'
  | 'visit'
  | 'footer';

export type Tone = 'light' | 'tint' | 'dark';
export type MoodId = 'warm' | 'mint' | 'mono' | 'night';
export type StepPreset = 'small' | 'normal' | 'large';

export interface SectionState {
  id: string;
  kind: SectionKind;
  tone: Tone;
  titleSize: number;
  padY: number;
  variant: string;
  parts: Record<string, boolean>;
  texts: Record<string, string>;
}

export interface PageState {
  mood: MoodId;
  sections: SectionState[];
}

export interface SectionDef {
  kind: SectionKind;
  /** Plain-language name shown first. */
  easyName: string;
  /** Industry term, shown small so people pick it up naturally. */
  proName: string;
  /** One line: when and why you would add this. */
  why: string;
  /** Where it sits on a page — the grouping people can reason about without jargon. */
  group: '맨 위' | '첫인상' | '내용' | '믿음' | '행동 유도' | '맨 아래';
  hasTitle: boolean;
  /** Plain label for the size control when the big text is not a title. */
  titleLabel?: string;
  hasPad: boolean;
  defaults: { tone: Tone; titleSize: number; padY: number; variant: string };
  parts: Array<{ id: string; label: string }>;
  variants: Array<{ id: string; label: string }>;
}

/** Recommended top-to-bottom order for a shop introduction page. */
export const SECTION_ORDER: SectionKind[] = [
  'nav',
  'hero',
  'stats',
  'menu',
  'story',
  'reviews',
  'visit',
  'footer',
];

export const SECTION_DEFS: Record<SectionKind, SectionDef> = {
  nav: {
    kind: 'nav',
    easyName: '맨 위 메뉴',
    proName: '내비게이션 바',
    why: '어느 위치에서든 원하는 곳으로 바로 갈 수 있게 해 줘요.',
    group: '맨 위',
    hasTitle: false,
    hasPad: false,
    defaults: { tone: 'light', titleSize: 22, padY: 0, variant: 'default' },
    parts: [{ id: 'cta', label: '예약 버튼' }],
    variants: [],
  },
  hero: {
    kind: 'hero',
    easyName: '첫인상 소개',
    proName: '히어로',
    why: '처음 온 사람이 3초 안에 "무엇을 하는 곳인지" 알게 해 줘요.',
    group: '첫인상',
    hasTitle: true,
    hasPad: true,
    defaults: { tone: 'light', titleSize: 68, padY: 72, variant: 'split' },
    parts: [
      { id: 'eyebrow', label: '작은 머리말' },
      { id: 'secondary', label: '보조 버튼' },
      { id: 'trust', label: '별점 · 영업 정보' },
      { id: 'floatCard', label: '오늘의 원두 카드' },
    ],
    variants: [
      { id: 'split', label: '글 왼쪽 · 그림 오른쪽' },
      { id: 'centered', label: '가운데 정렬' },
    ],
  },
  stats: {
    kind: 'stats',
    easyName: '숫자로 자랑하기',
    proName: '지표 띠',
    why: '기억에 남을 숫자 세 개로 믿음을 줘요.',
    group: '내용',
    hasTitle: true,
    titleLabel: '숫자 크기',
    hasPad: true,
    defaults: { tone: 'dark', titleSize: 52, padY: 64, variant: 'default' },
    parts: [],
    variants: [],
  },
  menu: {
    kind: 'menu',
    easyName: '대표 메뉴',
    proName: '상품 카드 그리드',
    why: '가장 자신 있는 것 서너 가지를 그림과 함께 보여 줘요.',
    group: '내용',
    hasTitle: true,
    hasPad: true,
    defaults: { tone: 'light', titleSize: 42, padY: 104, variant: 'default' },
    parts: [
      { id: 'desc', label: '메뉴 설명' },
      { id: 'price', label: '가격' },
      { id: 'more', label: '전체 메뉴 링크' },
    ],
    variants: [],
  },
  story: {
    kind: 'story',
    easyName: '가게 이야기',
    proName: '소개 스플릿',
    why: '어떻게 만드는지, 왜 믿을 만한지 들려줘요.',
    group: '내용',
    hasTitle: true,
    hasPad: true,
    defaults: { tone: 'tint', titleSize: 42, padY: 112, variant: 'art-left' },
    parts: [
      { id: 'checks', label: '체크 목록' },
      { id: 'badge', label: '연도 배지' },
    ],
    variants: [
      { id: 'art-left', label: '그림 왼쪽' },
      { id: 'art-right', label: '그림 오른쪽' },
    ],
  },
  reviews: {
    kind: 'reviews',
    easyName: '손님 후기',
    proName: '고객 후기 카드',
    why: '내 말보다 다른 손님의 말이 더 믿음을 줘요.',
    group: '믿음',
    hasTitle: true,
    hasPad: true,
    defaults: { tone: 'light', titleSize: 42, padY: 104, variant: 'default' },
    parts: [
      { id: 'rating', label: '별점' },
      { id: 'source', label: '후기 출처' },
    ],
    variants: [],
  },
  visit: {
    kind: 'visit',
    easyName: '오시는 길 · 예약',
    proName: '행동 유도(CTA)',
    why: '마음이 생긴 사람이 바로 찾아오거나 예약하게 해 줘요.',
    group: '행동 유도',
    hasTitle: true,
    hasPad: true,
    defaults: { tone: 'dark', titleSize: 42, padY: 104, variant: 'default' },
    parts: [
      { id: 'map', label: '지도' },
      { id: 'call', label: '전화 버튼' },
    ],
    variants: [],
  },
  footer: {
    kind: 'footer',
    easyName: '맨 아래 정보',
    proName: '푸터',
    why: '연락처와 사업자 정보처럼 꼭 있어야 하는 내용을 모아 둬요.',
    group: '맨 아래',
    hasTitle: false,
    hasPad: true,
    defaults: { tone: 'light', titleSize: 22, padY: 64, variant: 'default' },
    parts: [
      { id: 'sns', label: 'SNS 링크' },
      { id: 'biz', label: '사업자 정보' },
    ],
    variants: [],
  },
};

export const GROUP_ORDER: SectionDef['group'][] = [
  '맨 위',
  '첫인상',
  '내용',
  '믿음',
  '행동 유도',
  '맨 아래',
];

export const MOODS: Array<{ id: MoodId; label: string; desc: string; swatches: string[] }> = [
  {
    id: 'warm',
    label: '따뜻한 로스터리',
    desc: '크림 바탕에 구운 벽돌색 포인트',
    swatches: ['#fbf7f0', '#f3eadc', '#c2512a', '#2a1d16'],
  },
  {
    id: 'mint',
    label: '산뜻한 숲',
    desc: '밝은 민트 바탕에 짙은 초록 포인트',
    swatches: ['#f6faf7', '#e6f1ea', '#17694a', '#0f2a20'],
  },
  {
    id: 'mono',
    label: '또렷한 모노',
    desc: '흰 바탕과 검정, 파란 포인트 하나',
    swatches: ['#fafafa', '#efefec', '#1f3fff', '#111111'],
  },
  {
    id: 'night',
    label: '깊은 밤',
    desc: '어두운 바탕에 호박색 포인트',
    swatches: ['#17130f', '#261f19', '#f0a13a', '#f6ecdf'],
  },
];

export function createSection(kind: SectionKind): SectionState {
  const def = SECTION_DEFS[kind];
  return {
    id: kind,
    kind,
    ...def.defaults,
    parts: Object.fromEntries(def.parts.map((p) => [p.id, true])),
    texts: {},
  };
}

export function createInitialPage(kinds: SectionKind[]): PageState {
  return { mood: 'warm', sections: kinds.map(createSection) };
}

const TITLE_FACTORS: Record<StepPreset, number> = { small: 0.82, normal: 1, large: 1.18 };
const PAD_FACTORS: Record<StepPreset, number> = { small: 0.6, normal: 1, large: 1.4 };

export function titlePresetValue(kind: SectionKind, preset: StepPreset): number {
  return Math.round(SECTION_DEFS[kind].defaults.titleSize * TITLE_FACTORS[preset]);
}

export function padPresetValue(kind: SectionKind, preset: StepPreset): number {
  return Math.round((SECTION_DEFS[kind].defaults.padY * PAD_FACTORS[preset]) / 4) * 4;
}

/** Which easy preset the exact number currently matches, or null when hand-tuned. */
export function matchPreset(
  value: number,
  resolve: (preset: StepPreset) => number,
): StepPreset | null {
  return (['small', 'normal', 'large'] as const).find((p) => resolve(p) === value) ?? null;
}

/** Insert a new section at the place the recommended order says it belongs. */
export function insertInOrder(sections: SectionState[], kind: SectionKind): SectionState[] {
  if (sections.some((s) => s.kind === kind)) return sections;
  const rank = SECTION_ORDER.indexOf(kind);
  const next = [...sections];
  let at = next.length;
  for (let i = 0; i < next.length; i++) {
    if (SECTION_ORDER.indexOf(next[i].kind) > rank) {
      at = i;
      break;
    }
  }
  next.splice(at, 0, createSection(kind));
  return next;
}
