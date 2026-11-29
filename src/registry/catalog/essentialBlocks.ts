import type { CatalogItem, SandboxNode } from '@/types/studio';

const txt = (node: SandboxNode, key: string, fallback: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fallback;

const countOf = (node: SandboxNode, key: string, fallback: string) =>
  txt(node, key, fallback)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean).length;

/**
 * Everyday essentials (bundle A): the plain pieces a beginner reaches for first.
 *
 * The catalog was rich in niche domain blocks but thin here, so these 18 fill the gap.
 * Every block in this file must meet the full contract checked by
 * `src/__tests__/catalogContract.test.tsx`: 3+ variants, inspector fields, a dedicated
 * mini glyph, real React export, a hand-written easy name, and a swap group.
 */
export const ESSENTIAL_CATALOG_ITEMS: CatalogItem[] = [
  // =========================================================================
  // 1. TEXT (4)
  // =========================================================================
  {
    type: 'typo-bullet-list',
    name: 'Bullet List',
    koName: '글머리 목록 (Bullet List)',
    category: 'typography',
    description: '짧은 항목 여러 개를 점이나 줄표로 줄지어 보여주는 기본 목록',
    tags: ['bullet', 'list', 'ul', 'items', 'text', '글머리', '목록', '불릿', '나열', '글자'],
    defaultSize: { width: 320, height: 96 },
    minSize: { width: 140, height: 44 },
    variants: [
      { id: 'dot', label: '점' },
      { id: 'dash', label: '줄표' },
      { id: 'arrow', label: '화살표' },
    ],
    defaultVariant: 'dot',
    primaryTextProp: 'items',
    defaultProps: { items: '무료 주차 2시간,반려동물 동반 가능,단체석 예약 가능' },
    inspectorFields: [{ key: 'items', label: '항목 (쉼표로 구분)', type: 'textarea' }],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `글머리 목록 ${countOf(n, 'items', '')}개 항목 (${n.variant})`
        : `Bullet list with ${countOf(n, 'items', '')} items (${n.variant})`,
  },
  {
    type: 'typo-caption',
    name: 'Caption / Helper Text',
    koName: '작은 설명 글 (Caption)',
    category: 'typography',
    description: '사진이나 입력칸 아래에 덧붙이는 작은 보조 설명 글',
    tags: ['caption', 'helper', 'hint', 'small', 'note', 'text', '캡션', '설명', '도움말', '주석'],
    defaultSize: { width: 280, height: 24 },
    minSize: { width: 80, height: 18 },
    variants: [
      { id: 'muted', label: '흐린 글씨' },
      { id: 'info', label: '안내 아이콘' },
      { id: 'error', label: '오류 안내' },
    ],
    defaultVariant: 'muted',
    primaryTextProp: 'text',
    defaultProps: { text: '부가세가 포함된 가격이에요.' },
    inspectorFields: [{ key: 'text', label: '설명 글', type: 'text' }],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `작은 설명 글 "${txt(n, 'text', '')}" (${n.variant})`
        : `Caption text "${txt(n, 'text', '')}" (${n.variant})`,
  },
  {
    type: 'typo-price',
    name: 'Price Text',
    koName: '가격 글자 (Price)',
    category: 'typography',
    description: '판매가를 크게 쓰고 할인율·원래 가격·단위를 함께 보여주는 가격 표시',
    tags: ['price', 'cost', 'sale', 'discount', 'amount', '가격', '금액', '할인', '정가', '세일'],
    defaultSize: { width: 240, height: 44 },
    minSize: { width: 96, height: 28 },
    variants: [
      { id: 'sale', label: '할인 가격' },
      { id: 'simple', label: '가격만' },
      { id: 'unit', label: '단위 포함' },
    ],
    defaultVariant: 'sale',
    primaryTextProp: 'price',
    defaultProps: { price: '12,000원', original: '15,000원', discount: '20%', unit: '1인분' },
    inspectorFields: [
      { key: 'price', label: '판매 가격', type: 'text' },
      { key: 'original', label: '원래 가격 (할인 가격에서 표시)', type: 'text' },
      { key: 'discount', label: '할인율 (할인 가격에서 표시)', type: 'text' },
      { key: 'unit', label: '단위 (단위 포함에서 표시)', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `가격 표시 ${txt(n, 'price', '')} (${n.variant})`
        : `Price text ${txt(n, 'price', '')} (${n.variant})`,
  },
  {
    type: 'typo-highlight',
    name: 'Highlighted Text',
    koName: '형광펜 강조 글 (Highlight)',
    category: 'typography',
    description: '한 줄 글에서 핵심 단어만 형광펜·밑줄·색 상자로 강조하는 문구',
    tags: ['highlight', 'marker', 'mark', 'emphasis', 'underline', '형광펜', '강조', '밑줄'],
    defaultSize: { width: 380, height: 44 },
    minSize: { width: 140, height: 28 },
    variants: [
      { id: 'marker', label: '형광펜' },
      { id: 'underline', label: '굵은 밑줄' },
      { id: 'box', label: '색 상자' },
    ],
    defaultVariant: 'marker',
    primaryTextProp: 'highlight',
    defaultProps: { before: '오늘 주문하면 ', highlight: '내일 도착', after: '해요' },
    inspectorFields: [
      { key: 'before', label: '앞 글', type: 'text' },
      { key: 'highlight', label: '강조할 글', type: 'text' },
      { key: 'after', label: '뒤 글', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `강조 문구 "${txt(n, 'before', '')}[${txt(n, 'highlight', '')}]${txt(n, 'after', '')}" (${n.variant})`
        : `Highlighted phrase with "${txt(n, 'highlight', '')}" emphasised (${n.variant})`,
  },

  // =========================================================================
  // 2. PRESSABLE (5)
  // =========================================================================
  {
    type: 'btn-text',
    name: 'Text / Link Button',
    koName: '글자 버튼 (Text Button)',
    category: 'inputs',
    description: '상자 없이 글자만 보이는 가벼운 버튼 ("더 보기", "전체 보기" 같은 이동용)',
    tags: ['button', 'text', 'link', 'ghost', 'more', '글자버튼', '더보기', '링크', '버튼'],
    defaultSize: { width: 96, height: 32 },
    minSize: { width: 48, height: 24 },
    variants: [
      { id: 'arrow', label: '화살표 붙임' },
      { id: 'underline', label: '밑줄' },
      { id: 'plain', label: '글자만' },
    ],
    defaultVariant: 'arrow',
    primaryTextProp: 'label',
    defaultProps: { label: '더 보기' },
    inspectorFields: [{ key: 'label', label: '버튼 글자', type: 'text' }],
    composability: {
      providesTags: ['INLINE_ACTION', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `글자 버튼 "${txt(n, 'label', '더 보기')}" (${n.variant})`
        : `Text button "${txt(n, 'label', 'More')}" (${n.variant})`,
  },
  {
    type: 'btn-danger',
    name: 'Destructive Button',
    koName: '삭제 버튼 (Destructive)',
    category: 'inputs',
    description: '삭제·탈퇴·취소처럼 되돌리기 어려운 행동에 쓰는 빨간 경고 버튼',
    tags: ['button', 'danger', 'destructive', 'delete', 'remove', '삭제', '탈퇴', '위험', '버튼'],
    defaultSize: { width: 128, height: 42 },
    minSize: { width: 64, height: 32 },
    variants: [
      { id: 'icon', label: '휴지통 아이콘' },
      { id: 'solid', label: '빨간 바탕' },
      { id: 'outline', label: '빨간 테두리' },
    ],
    defaultVariant: 'icon',
    primaryTextProp: 'label',
    defaultProps: { label: '삭제하기' },
    inspectorFields: [{ key: 'label', label: '버튼 글자', type: 'text' }],
    composability: {
      providesTags: ['INLINE_ACTION', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['overlay-confirm-dialog', 'overlay-toast'],
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `삭제(위험) 버튼 "${txt(n, 'label', '삭제하기')}" (${n.variant}) — 누르기 전 확인 필요`
        : `Destructive button "${txt(n, 'label', 'Delete')}" (${n.variant}) — confirm before acting`,
  },
  {
    type: 'btn-like',
    name: 'Like / Save Button',
    koName: '좋아요 · 찜 버튼 (Like)',
    category: 'inputs',
    description: '하트나 책갈피를 눌러 좋아요·찜을 표시하고 숫자를 함께 보여주는 버튼',
    tags: ['like', 'heart', 'favorite', 'save', 'bookmark', 'wish', '좋아요', '찜', '하트', '저장'],
    defaultSize: { width: 96, height: 36 },
    minSize: { width: 36, height: 28 },
    variants: [
      { id: 'heart-count', label: '하트와 숫자' },
      { id: 'icon-only', label: '하트만' },
      { id: 'bookmark', label: '책갈피 찜' },
    ],
    defaultVariant: 'heart-count',
    defaultProps: { count: '128', label: '찜하기', active: false },
    inspectorFields: [
      { key: 'count', label: '숫자 (하트와 숫자에서 표시)', type: 'text' },
      { key: 'label', label: '글자 (책갈피 찜에서 표시)', type: 'text' },
      { key: 'active', label: '눌린 상태로 보기', type: 'boolean' },
    ],
    composability: {
      providesTags: ['INLINE_ACTION', 'TOOLBAR_CONTROL'],
      acceptsAttachments: true,
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `좋아요·찜 토글 버튼 (${n.variant}, ${n.props.active ? '눌림' : '안 눌림'})`
        : `Like/save toggle button (${n.variant}, ${n.props.active ? 'active' : 'inactive'})`,
  },
  {
    type: 'btn-share',
    name: 'Share Button',
    koName: '공유 버튼 (Share)',
    category: 'inputs',
    description: '페이지를 다른 사람에게 보내는 버튼 (버튼 하나, 아이콘 줄, 주소 복사 중 선택)',
    tags: ['share', 'send', 'copy', 'link', 'sns', '공유', '보내기', '링크복사', '주소복사'],
    defaultSize: { width: 176, height: 40 },
    minSize: { width: 96, height: 32 },
    variants: [
      { id: 'button', label: '공유 버튼 하나' },
      { id: 'icon-row', label: '아이콘 줄' },
      { id: 'copy-link', label: '주소 복사' },
    ],
    defaultVariant: 'button',
    primaryTextProp: 'label',
    defaultProps: { label: '공유하기', url: 'modu.studio/s/cafe', copyLabel: '복사' },
    inspectorFields: [
      { key: 'label', label: '버튼 글자', type: 'text' },
      { key: 'url', label: '주소 (주소 복사에서 표시)', type: 'text' },
      { key: 'copyLabel', label: '복사 버튼 글자', type: 'text' },
    ],
    composability: {
      providesTags: ['INLINE_ACTION', 'TOOLBAR_CONTROL'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['overlay-toast', 'overlay-action-sheet'],
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `공유 버튼 (${n.variant}) — 링크 복사·메시지·메일 공유`
        : `Share control (${n.variant}) — copy link, message, mail`,
  },
  {
    type: 'btn-sticky-cta',
    name: 'Sticky Bottom CTA Bar',
    koName: '하단 고정 버튼 (Sticky Bar)',
    category: 'inputs',
    description: '화면을 내려도 맨 아래에 붙어 있는 구매·예약 버튼 줄 (휴대폰 화면에 잘 맞아요)',
    tags: ['sticky', 'bottom', 'cta', 'bar', 'buy', 'mobile', '하단고정', '구매', '예약', '버튼'],
    defaultSize: { width: 390, height: 72 },
    minSize: { width: 240, height: 56 },
    variants: [
      { id: 'with-price', label: '가격과 버튼' },
      { id: 'single', label: '버튼 하나' },
      { id: 'dual', label: '버튼 두 개' },
    ],
    defaultVariant: 'with-price',
    primaryTextProp: 'label',
    defaultProps: {
      label: '예약하기',
      secondaryLabel: '문의하기',
      caption: '총 결제 금액',
      price: '32,000원',
    },
    inspectorFields: [
      { key: 'label', label: '주요 버튼 글자', type: 'text' },
      { key: 'secondaryLabel', label: '보조 버튼 글자 (버튼 두 개에서 표시)', type: 'text' },
      { key: 'caption', label: '가격 설명 (가격과 버튼에서 표시)', type: 'text' },
      { key: 'price', label: '가격 (가격과 버튼에서 표시)', type: 'text' },
    ],
    composability: {
      providesTags: ['INLINE_ACTION', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `화면 하단 고정 CTA 바 "${txt(n, 'label', '예약하기')}" (${n.variant}, position: sticky bottom)`
        : `Sticky bottom CTA bar "${txt(n, 'label', 'Book')}" (${n.variant}, position: sticky bottom)`,
  },

  // =========================================================================
  // 3. INPUTS (6)
  // =========================================================================
  {
    type: 'input-choice-chips',
    name: 'Choice Chips',
    koName: '고르는 칩 (Choice Chips)',
    category: 'inputs',
    description: '몇 가지 보기 중에서 눌러 고르는 알약 모양 선택지 (하나 또는 여러 개)',
    tags: ['chips', 'choice', 'select', 'filter', 'option', 'pill', '칩', '선택', '고르기', '보기'],
    defaultSize: { width: 340, height: 72 },
    minSize: { width: 160, height: 34 },
    variants: [
      { id: 'single', label: '하나만 고르기' },
      { id: 'multi', label: '여러 개 고르기' },
      { id: 'filled', label: '진한 색 채움' },
    ],
    defaultVariant: 'single',
    defaultProps: { label: '어떤 분위기를 원하세요?', options: '조용한,활기찬,아늑한,모던한' },
    inspectorFields: [
      { key: 'label', label: '질문 글 (비우면 숨김)', type: 'text' },
      { key: 'options', label: '보기 (쉼표로 구분)', type: 'textarea' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'INLINE_INPUT', 'TOOLBAR_CONTROL', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `선택 칩 ${countOf(n, 'options', '')}개 (${n.variant === 'multi' ? '다중 선택' : '단일 선택'})`
        : `Choice chips x${countOf(n, 'options', '')} (${n.variant === 'multi' ? 'multi-select' : 'single-select'})`,
  },
  {
    type: 'input-multi-select',
    name: 'Multi-Select Field',
    koName: '여러 개 고르기 (Multi-Select)',
    category: 'inputs',
    description: '목록에서 여러 항목을 골라 한 칸에 모아 보여주는 선택 입력칸',
    tags: ['multiselect', 'select', 'dropdown', 'tags', 'checkbox', '다중선택', '여러개', '선택'],
    defaultSize: { width: 300, height: 64 },
    minSize: { width: 180, height: 40 },
    variants: [
      { id: 'chips', label: '고른 것을 칩으로' },
      { id: 'count', label: '고른 개수로' },
      { id: 'summary', label: '글자로 요약' },
    ],
    defaultVariant: 'chips',
    defaultProps: {
      label: '관심 분야',
      options: '디자인,개발,마케팅,기획,영상',
      selectedCount: 2,
      placeholder: '선택하세요',
    },
    inspectorFields: [
      { key: 'label', label: '입력칸 이름', type: 'text' },
      { key: 'options', label: '보기 (쉼표로 구분)', type: 'textarea' },
      { key: 'selectedCount', label: '고른 개수', type: 'number', min: 0, max: 8 },
      { key: 'placeholder', label: '아무것도 안 골랐을 때 글', type: 'text' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'INLINE_INPUT', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['overlay-dropdown', 'overlay-popover'],
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `다중 선택 입력칸 "${txt(n, 'label', '')}" — ${countOf(n, 'options', '')}개 보기 중 ${String(n.props.selectedCount ?? 2)}개 선택 (${n.variant})`
        : `Multi-select field "${txt(n, 'label', '')}" — ${String(n.props.selectedCount ?? 2)} of ${countOf(n, 'options', '')} selected (${n.variant})`,
  },
  {
    type: 'input-amount',
    name: 'Amount Input',
    koName: '금액 입력 (Amount)',
    category: 'inputs',
    description: '큰 숫자로 금액을 받고 "+1만" 같은 빠른 버튼으로 채우는 입력칸',
    tags: ['amount', 'money', 'currency', 'price', 'number', '금액', '송금', '충전', '후원', '원'],
    defaultSize: { width: 320, height: 116 },
    minSize: { width: 200, height: 64 },
    variants: [
      { id: 'presets', label: '빠른 금액 버튼' },
      { id: 'plain', label: '금액만' },
      { id: 'balance', label: '잔액 표시' },
    ],
    defaultVariant: 'presets',
    primaryTextProp: 'value',
    defaultProps: {
      label: '보낼 금액',
      value: '50,000',
      unit: '원',
      options: '+1만,+5만,+10만,전액',
      caption: '보낼 수 있는 금액 1,250,000원',
    },
    inspectorFields: [
      { key: 'label', label: '입력칸 이름', type: 'text' },
      { key: 'value', label: '금액', type: 'text' },
      { key: 'unit', label: '단위', type: 'text' },
      { key: 'options', label: '빠른 금액 버튼 (쉼표로 구분)', type: 'text' },
      { key: 'caption', label: '잔액 안내 (잔액 표시에서 표시)', type: 'text' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'INLINE_INPUT', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `금액 입력칸 "${txt(n, 'label', '')}" ${txt(n, 'value', '')}${txt(n, 'unit', '원')} (${n.variant}, 숫자 키패드·천 단위 쉼표)`
        : `Amount input "${txt(n, 'label', '')}" ${txt(n, 'value', '')} (${n.variant}, numeric keypad, thousands separator)`,
  },
  {
    type: 'input-image-upload',
    name: 'Image Upload',
    koName: '사진 올리기 (Image Upload)',
    category: 'inputs',
    description: '사진을 골라 올리고 올린 사진을 작은 그림으로 미리 보여주는 입력칸',
    tags: ['image', 'photo', 'upload', 'avatar', 'thumbnail', '사진', '이미지', '올리기', '첨부'],
    defaultSize: { width: 320, height: 112 },
    minSize: { width: 160, height: 72 },
    variants: [
      { id: 'grid', label: '여러 장 올리기' },
      { id: 'avatar', label: '프로필 사진' },
      { id: 'cover', label: '큰 사진 한 장' },
    ],
    defaultVariant: 'grid',
    defaultProps: {
      label: '사진 올리기',
      hint: '최대 5장까지 올릴 수 있어요',
      photoCount: 2,
      action: '사진 바꾸기',
    },
    inspectorFields: [
      { key: 'label', label: '입력칸 이름', type: 'text' },
      { key: 'hint', label: '안내 글', type: 'text' },
      { key: 'photoCount', label: '올린 사진 수 (여러 장 올리기)', type: 'number', min: 0, max: 5 },
      { key: 'action', label: '버튼 글자 (프로필 사진)', type: 'text' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `사진 업로드 입력칸 "${txt(n, 'label', '')}" (${n.variant}, 미리보기 썸네일 포함)`
        : `Image upload field "${txt(n, 'label', '')}" (${n.variant}, with preview thumbnails)`,
  },
  {
    type: 'input-scale',
    name: 'Rating Scale / NPS',
    koName: '만족도 고르기 (Rating Scale)',
    category: 'inputs',
    description: '숫자나 표정 중 하나를 눌러 만족도·추천 의향을 답하는 설문 입력',
    tags: ['scale', 'survey', 'nps', 'satisfaction', 'feedback', '만족도', '설문', '평가', '추천'],
    defaultSize: { width: 340, height: 100 },
    minSize: { width: 220, height: 60 },
    variants: [
      { id: 'numbers', label: '숫자 1~5' },
      { id: 'faces', label: '표정 5개' },
      { id: 'nps', label: '추천 점수 0~10' },
    ],
    defaultVariant: 'numbers',
    defaultProps: {
      label: '오늘 서비스는 어떠셨나요?',
      lowLabel: '별로예요',
      highLabel: '최고예요',
      selected: 4,
    },
    inspectorFields: [
      { key: 'label', label: '질문 글', type: 'text' },
      { key: 'lowLabel', label: '낮은 쪽 설명', type: 'text' },
      { key: 'highLabel', label: '높은 쪽 설명', type: 'text' },
      { key: 'selected', label: '고른 점수', type: 'number', min: 0, max: 10 },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `만족도 척도 입력 "${txt(n, 'label', '')}" (${n.variant === 'nps' ? '0~10 NPS' : '1~5 척도'}, 라디오 그룹)`
        : `Rating scale "${txt(n, 'label', '')}" (${n.variant === 'nps' ? '0-10 NPS' : '1-5 scale'}, radio group)`,
  },
  {
    type: 'input-card-number',
    name: 'Card Number Input',
    koName: '카드 번호 입력 (Card Input)',
    category: 'inputs',
    description: '카드 번호·유효기간·보안코드를 받는 결제 입력칸 (저장된 카드 모습도 있어요)',
    tags: ['card', 'credit', 'payment', 'cvc', 'expiry', 'checkout', '카드', '결제', '유효기간'],
    defaultSize: { width: 340, height: 116 },
    minSize: { width: 240, height: 44 },
    variants: [
      { id: 'stacked', label: '두 줄로' },
      { id: 'inline', label: '한 줄로' },
      { id: 'saved', label: '저장된 카드' },
    ],
    defaultVariant: 'stacked',
    defaultProps: {
      label: '카드 정보',
      number: '0000 0000 0000 0000',
      expiry: 'MM / YY',
      cvc: 'CVC',
      savedCard: '끝자리 4242 카드',
      action: '변경',
    },
    inspectorFields: [
      { key: 'label', label: '입력칸 이름', type: 'text' },
      { key: 'number', label: '카드 번호 안내 글', type: 'text' },
      { key: 'expiry', label: '유효기간 안내 글', type: 'text' },
      { key: 'cvc', label: '보안코드 안내 글', type: 'text' },
      { key: 'savedCard', label: '저장된 카드 이름', type: 'text' },
      { key: 'action', label: '저장된 카드 버튼 글자', type: 'text' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `카드 결제 정보 입력칸 (${n.variant}) — 번호 자동 띄어쓰기, autocomplete="cc-number"`
        : `Card payment fields (${n.variant}) — auto-spaced number, autocomplete="cc-number"`,
  },

  // =========================================================================
  // 4. BOXES & TAGS (3)
  // =========================================================================
  {
    type: 'frame-grid',
    name: 'Equal Column Grid',
    koName: '칸 나누기 격자 (Grid)',
    category: 'frames',
    description: '안에 넣은 것을 2·3·4칸으로 똑같이 나눠 줄 세우는 투명한 틀',
    tags: ['grid', 'columns', 'layout', 'row', 'equal', '격자', '그리드', '칸', '나누기', '열'],
    defaultSize: { width: 720, height: 200 },
    minSize: { width: 240, height: 96 },
    isContainer: true,
    defaultContainerMode: 'auto-grid',
    variants: [
      { id: 'cols-3', label: '3칸' },
      { id: 'cols-2', label: '2칸' },
      { id: 'cols-4', label: '4칸' },
    ],
    defaultVariant: 'cols-3',
    defaultProps: { gap: 16 },
    inspectorFields: [{ key: 'gap', label: '칸 사이 간격 (px)', type: 'number', min: 0, max: 48 }],
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [{ key: 'body', label: '칸에 넣기', acceptsTags: ['ANY_CONTENT'], flow: 'grid' }],
      acceptsAttachments: true,
      recommendedAddons: ['frame-card', 'media-image', 'data-media-card'],
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) => {
      const cols = n.variant === 'cols-2' ? 2 : n.variant === 'cols-4' ? 4 : 3;
      return l === 'ko'
        ? `${cols}칸 균등 CSS Grid 컨테이너 (gap ${String(n.props.gap ?? 16)}px, 모바일에서 1칸)`
        : `${cols}-column equal CSS Grid container (gap ${String(n.props.gap ?? 16)}px, 1 column on mobile)`;
    },
  },
  {
    type: 'frame-spacer',
    name: 'Spacer',
    koName: '빈 공간 (Spacer)',
    category: 'frames',
    description: '내용 사이를 띄워 숨 쉴 틈을 주는 빈 칸 (점이나 짧은 선 장식도 고를 수 있어요)',
    tags: ['spacer', 'space', 'gap', 'margin', 'blank', '빈공간', '여백', '간격', '띄우기'],
    defaultSize: { width: 320, height: 48 },
    minSize: { width: 16, height: 8 },
    variants: [
      { id: 'blank', label: '아무것도 없음' },
      { id: 'dots', label: '점 세 개' },
      { id: 'short-line', label: '짧은 선' },
    ],
    defaultVariant: 'blank',
    defaultProps: { hint: '빈 공간' },
    inspectorFields: [{ key: 'hint', label: '편집 중에만 보이는 메모', type: 'text' }],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: false },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `세로 여백 ${Math.round(n.bounds.height)}px (${n.variant === 'blank' ? '빈 공간' : '장식 구분'})`
        : `Vertical spacer ${Math.round(n.bounds.height)}px (${n.variant === 'blank' ? 'empty' : 'decorative break'})`,
  },
  {
    type: 'data-tag-list',
    name: 'Tag List',
    koName: '꼬리표 묶음 (Tag List)',
    category: 'data',
    description: '주제어나 특징을 짧은 꼬리표 여러 개로 나란히 보여주는 묶음',
    tags: ['tag', 'tags', 'hashtag', 'keyword', 'label', 'chip', '꼬리표', '태그', '해시태그'],
    defaultSize: { width: 340, height: 32 },
    minSize: { width: 120, height: 24 },
    variants: [
      { id: 'soft', label: '연한 바탕' },
      { id: 'outline', label: '테두리만' },
      { id: 'solid', label: '진한 색' },
    ],
    defaultVariant: 'soft',
    primaryTextProp: 'items',
    defaultProps: { items: '#브런치,#디저트,#주차 가능,#반려동물 동반' },
    inspectorFields: [{ key: 'items', label: '꼬리표 (쉼표로 구분)', type: 'textarea' }],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: false,
    },
    rendererFamily: 'essential',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `꼬리표(태그) ${countOf(n, 'items', '')}개 묶음 (${n.variant})`
        : `Tag list with ${countOf(n, 'items', '')} tags (${n.variant})`,
  },
];

/** Types covered by the full block contract (see catalogContract.test.tsx). */
export const ESSENTIAL_BLOCK_TYPES: string[] = ESSENTIAL_CATALOG_ITEMS.map((item) => item.type);
