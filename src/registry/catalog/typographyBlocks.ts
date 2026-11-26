import type { CatalogItem, SandboxNode } from '@/types/studio';

const txt = (node: SandboxNode, key: string, fallback: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fallback;

export const TYPOGRAPHY_CATALOG_ITEMS: CatalogItem[] = [
  {
    type: 'typo-h1',
    name: 'Heading H1 (Hero Title)',
    koName: '대제목 (Heading H1)',
    category: 'typography',
    description: '랜딩 히어로나 페이지 최상단의 가장 큰 메인 타이틀 텍스트',
    tags: ['h1', 'heading', 'title', 'display', 'text', '대제목', '타이틀', '헤드라인', '글자'],
    defaultSize: { width: 460, height: 64 },
    minSize: { width: 120, height: 34 },
    variants: [
      { id: 'bold', label: '굵은 Display' },
      { id: 'tight', label: '타이트 에디토리얼' },
    ],
    defaultVariant: 'bold',
    primaryTextProp: 'text',
    defaultProps: { text: '더 빠르고 정확하게 UI를 설계하세요' },
    inspectorFields: [{ key: 'text', label: '제목 문구', type: 'text' }],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko' ? `H1 대제목 "${txt(n, 'text', '')}"` : `H1 Hero Heading "${txt(n, 'text', '')}"`,
  },
  {
    type: 'typo-h2',
    name: 'Heading H2 (Section Title)',
    koName: '중제목 (Heading H2)',
    category: 'typography',
    description: '각 섹션과 대시보드 패널의 주제를 알리는 중제목',
    tags: ['h2', 'heading', 'section', 'title', 'text', '중제목', '섹션제목', '글자'],
    defaultSize: { width: 340, height: 46 },
    minSize: { width: 100, height: 28 },
    variants: [{ id: 'default', label: '표준 H2' }],
    defaultVariant: 'default',
    primaryTextProp: 'text',
    defaultProps: { text: '핵심 성장 지표 요약' },
    inspectorFields: [{ key: 'text', label: '중제목 문구', type: 'text' }],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `H2 중제목 "${txt(n, 'text', '')}"`
        : `H2 Section Heading "${txt(n, 'text', '')}"`,
  },
  {
    type: 'typo-h3',
    name: 'Heading H3 (Subheading)',
    koName: '소제목 (Heading H3)',
    category: 'typography',
    description: '카드·폼 그룹·서브 섹션에 쓰는 깔끔한 소제목',
    tags: ['h3', 'subheading', 'title', 'text', '소제목', '부제목', '글자'],
    defaultSize: { width: 260, height: 36 },
    minSize: { width: 80, height: 24 },
    variants: [{ id: 'default', label: '표준 H3' }],
    defaultVariant: 'default',
    primaryTextProp: 'text',
    defaultProps: { text: '상세 옵션 설정' },
    inspectorFields: [{ key: 'text', label: '소제목 문구', type: 'text' }],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko' ? `H3 소제목 "${txt(n, 'text', '')}"` : `H3 Subheading "${txt(n, 'text', '')}"`,
  },
  {
    type: 'typo-paragraph',
    name: 'Body Paragraph',
    koName: '본문 단락 (Paragraph)',
    category: 'typography',
    description: '설명·소개·안내 문구를 담는 자유 리사이즈 본문 텍스트',
    tags: ['paragraph', 'body', 'copy', 'text', '본문', '문단', '설명', '텍스트'],
    defaultSize: { width: 380, height: 84 },
    minSize: { width: 120, height: 36 },
    variants: [
      { id: 'regular', label: '기본 본문' },
      { id: 'muted', label: '보조 설명 (Muted)' },
    ],
    defaultVariant: 'regular',
    primaryTextProp: 'text',
    defaultProps: {
      text: '원하는 UI 컴포넌트를 자유롭게 끌어다 배치하고 크기와 색상을 조절하면, AI가 그대로 구현할 수 있는 블루프린트를 자동 생성합니다.',
    },
    inspectorFields: [{ key: 'text', label: '본문 내용', type: 'textarea' }],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `본문 텍스트 "${txt(n, 'text', '').slice(0, 40)}"`
        : `Body paragraph "${txt(n, 'text', '').slice(0, 40)}"`,
  },
  {
    type: 'typo-eyebrow',
    name: 'Eyebrow / Category Label',
    koName: '상단 라벨 (Eyebrow)',
    category: 'typography',
    description: '제목 위에 얹어 카테고리·신규 버전·강조 키워드를 표시하는 캡션 필',
    tags: ['eyebrow', 'label', 'caption', 'pill', 'kicker', '라벨', '캡션', '뱃지'],
    defaultSize: { width: 180, height: 30 },
    minSize: { width: 80, height: 22 },
    variants: [
      { id: 'pill', label: '배지 필형' },
      { id: 'plain', label: '텍스트 전용' },
    ],
    defaultVariant: 'pill',
    primaryTextProp: 'text',
    defaultProps: { text: 'NEW · v2.0 RELEASE' },
    inspectorFields: [{ key: 'text', label: '라벨 문구', type: 'text' }],
    composability: { providesTags: ['DECORATOR_BADGE', 'ANY_CONTENT'] },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko' ? `섹션 라벨 "${txt(n, 'text', '')}"` : `Eyebrow label "${txt(n, 'text', '')}"`,
  },
  {
    type: 'typo-blockquote',
    name: 'Blockquote / Pull Quote',
    koName: '인용구 (Blockquote)',
    category: 'typography',
    description: '좌측 강조선과 출처가 포함된 고객 추천사·핵심 문구 인용 블록',
    tags: ['quote', 'blockquote', 'citation', '인용구', '인용', '추천문'],
    defaultSize: { width: 420, height: 96 },
    minSize: { width: 180, height: 60 },
    variants: [{ id: 'left-bar', label: '좌측 보더 강조' }],
    defaultVariant: 'left-bar',
    primaryTextProp: 'text',
    defaultProps: {
      text: '좋은 디자인은 말로 설명하기 전에 눈으로 구조를 먼저 합의하는 데서 시작합니다.',
      author: '— Product Design Team',
    },
    inspectorFields: [
      { key: 'text', label: '인용 문구', type: 'textarea' },
      { key: 'author', label: '출처/작성자', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko' ? `인용구 "${txt(n, 'text', '').slice(0, 36)}"` : `Blockquote`,
  },
  {
    type: 'typo-callout',
    name: 'Callout Notice Box',
    koName: '강조 콜아웃 박스 (Callout)',
    category: 'typography',
    description: '팁·주의사항·핵심 요약을 아이콘과 배경 박스로 강조하는 노션형 콜아웃',
    tags: ['callout', 'tip', 'notice', 'box', 'notion', '콜아웃', '팁', '안내박스'],
    defaultSize: { width: 420, height: 82 },
    minSize: { width: 180, height: 52 },
    variants: [
      { id: 'info', label: '정보 팁' },
      { id: 'warning', label: '주의 강조' },
      { id: 'success', label: '성공 포인트' },
    ],
    defaultVariant: 'info',
    primaryTextProp: 'text',
    defaultProps: {
      title: '도움말 팁',
      text: '컴포넌트를 더블클릭하면 캔버스 위에서 글자를 바로 수정할 수 있습니다.',
    },
    inspectorFields: [
      { key: 'title', label: '콜아웃 제목', type: 'text' },
      { key: 'text', label: '안내 내용', type: 'textarea' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `콜아웃 박스 (${n.variant}: "${txt(n, 'title', '')}")`
        : `Callout notice box (${n.variant})`,
  },
  {
    type: 'typo-checklist',
    name: 'Feature Checklist Bullets',
    koName: '체크 불릿 리스트 (Checklist)',
    category: 'typography',
    description: '요금제 혜택이나 핵심 특장점을 체크 아이콘과 함께 나열하는 목록',
    tags: ['bullets', 'checklist', 'features', 'list', '체크리스트', '불릿', '특장점'],
    defaultSize: { width: 300, height: 118 },
    minSize: { width: 160, height: 70 },
    variants: [{ id: 'check', label: '체크 아이콘' }],
    defaultVariant: 'check',
    primaryTextProp: 'items',
    defaultProps: {
      items:
        '205종 이상 UI 컴포넌트 제공,글자 크기·색상 레이어별 정밀 편집,원클릭 AI 스펙 + SoM 캡처',
    },
    inspectorFields: [{ key: 'items', label: '항목 (쉼표 구분)', type: 'textarea' }],
    composability: { providesTags: ['ANY_CONTENT'] },
    rendererFamily: 'typography',
    semanticSummary: (_, l) =>
      l === 'ko' ? '체크 아이콘 불릿 목록' : 'Checkmark feature bullet list',
  },
  {
    type: 'typo-kv-pair',
    name: 'Key-Value Stat Pair',
    koName: '라벨-수치 쌍 (Key-Value)',
    category: 'typography',
    description: '작은 라벨과 큰 강조 숫자를 깔끔하게 짝지은 요약 스탯 블록',
    tags: ['stat', 'metric', 'key value', 'number', '수치', '라벨값'],
    defaultSize: { width: 180, height: 68 },
    minSize: { width: 110, height: 48 },
    variants: [{ id: 'stacked', label: '상하 스택' }],
    defaultVariant: 'stacked',
    primaryTextProp: 'value',
    defaultProps: { label: '월간 활성 팀', value: '3,840+' },
    inspectorFields: [
      { key: 'label', label: '라벨', type: 'text' },
      { key: 'value', label: '강조 값', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `스탯 쌍 (${txt(n, 'label', '')}: ${txt(n, 'value', '')})`
        : `Key-Value stat (${txt(n, 'label', '')}: ${txt(n, 'value', '')})`,
  },
  {
    type: 'typo-icon-row',
    name: 'Icon + Text Highlight Row',
    koName: '아이콘 + 텍스트 행',
    category: 'typography',
    description: '좌측 아이콘 배지와 우측 제목·설명이 짝지어진 기능 설명 행',
    tags: ['icon', 'feature', 'row', 'text', '아이콘텍스트', '기능행'],
    defaultSize: { width: 320, height: 64 },
    minSize: { width: 160, height: 44 },
    variants: [{ id: 'default', label: '좌측 아이콘 박스' }],
    defaultVariant: 'default',
    primaryTextProp: 'title',
    defaultProps: {
      title: '실시간 반응형 적응',
      desc: '크기를 늘리거나 줄이면 내부 배치가 자동 최적화됩니다.',
    },
    inspectorFields: [
      { key: 'title', label: '제목', type: 'text' },
      { key: 'desc', label: '설명', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `아이콘+텍스트 행 "${txt(n, 'title', '')}"`
        : `Icon+Text highlight row "${txt(n, 'title', '')}"`,
  },
  {
    type: 'typo-link',
    name: 'Inline Action Link',
    koName: '텍스트 링크 (Action Link)',
    category: 'typography',
    description: '자세히 보기·외부 문서 이동 등에 쓰는 화살표 포함 인라인 링크',
    tags: ['link', 'anchor', 'href', 'more', '링크', '더보기'],
    defaultSize: { width: 140, height: 32 },
    minSize: { width: 72, height: 24 },
    variants: [
      { id: 'arrow', label: '화살표 포함' },
      { id: 'underline', label: '언더라인' },
    ],
    defaultVariant: 'arrow',
    primaryTextProp: 'text',
    defaultProps: { text: '자세히 알아보기' },
    inspectorFields: [{ key: 'text', label: '링크 문구', type: 'text' }],
    composability: { providesTags: ['INLINE_ACTION', 'ANY_CONTENT'], acceptsOverlays: true },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko' ? `텍스트 링크 "${txt(n, 'text', '')}"` : `Action link "${txt(n, 'text', '')}"`,
  },
  {
    type: 'typo-kbd',
    name: 'Keyboard Shortcut Pill (Kbd)',
    koName: '단축키 힌트 (Kbd)',
    category: 'typography',
    description: '⌘K, Shift+A 등 키보드 단축키를 시각적으로 안내하는 키캡 뱃지',
    tags: ['kbd', 'shortcut', 'hotkey', 'keycap', '단축키', '키캡'],
    defaultSize: { width: 120, height: 32 },
    minSize: { width: 56, height: 24 },
    variants: [{ id: 'default', label: '키캡 스타일' }],
    defaultVariant: 'default',
    primaryTextProp: 'text',
    defaultProps: { text: '⌘ + K' },
    inspectorFields: [{ key: 'text', label: '단축키', type: 'text' }],
    composability: { providesTags: ['DECORATOR_BADGE', 'ANY_CONTENT'] },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `키보드 단축키 배지 (${txt(n, 'text', '⌘K')})`
        : `Keyboard shortcut badge (${txt(n, 'text', '⌘K')})`,
  },
  {
    type: 'typo-brand-logo',
    name: 'Brand Logo Wordmark',
    koName: '브랜드 로고 워드마크',
    category: 'typography',
    description: '심볼 마크와 브랜드 타이포를 조합한 헤더·푸터용 로고 블록',
    tags: ['logo', 'brand', 'wordmark', 'mark', '로고', '브랜드'],
    defaultSize: { width: 170, height: 42 },
    minSize: { width: 96, height: 28 },
    variants: [
      { id: 'mark-text', label: '아이콘+워드마크' },
      { id: 'text-only', label: '워드마크 전용' },
    ],
    defaultVariant: 'mark-text',
    primaryTextProp: 'text',
    defaultProps: { text: 'Modu' },
    inspectorFields: [{ key: 'text', label: '브랜드명', type: 'text' }],
    composability: { providesTags: ['NAV_ITEM', 'ANY_CONTENT'] },
    rendererFamily: 'typography',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `브랜드 로고 "${txt(n, 'text', 'Brand')}"`
        : `Brand logo wordmark "${txt(n, 'text', 'Brand')}"`,
  },
  {
    type: 'typo-numbered-steps',
    name: 'Numbered Process Steps',
    koName: '번호 프로세스 목록 (1-2-3)',
    category: 'typography',
    description: '서비스 이용 방법이나 온보딩 3단계를 1·2·3 숫자와 함께 안내하는 리스트',
    tags: ['steps', 'numbered', 'how it works', 'process', '단계', '이용방법'],
    defaultSize: { width: 360, height: 156 },
    minSize: { width: 200, height: 100 },
    variants: [{ id: 'vertical', label: '세로 단계 리스트' }],
    defaultVariant: 'vertical',
    primaryTextProp: 'items',
    defaultProps: {
      items:
        '컴포넌트를 캔버스에 드래그,글자 크기·색상 및 UX 상태 지정,AI 프롬프트와 SoM 캡처 복사',
    },
    inspectorFields: [{ key: 'items', label: '단계 내용 (쉼표 구분)', type: 'textarea' }],
    composability: { providesTags: ['ANY_CONTENT'] },
    rendererFamily: 'typography',
    semanticSummary: (_, l) =>
      l === 'ko' ? '번호 매김 3단계 안내 목록' : 'Numbered process step list',
  },
];
