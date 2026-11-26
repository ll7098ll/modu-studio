import type { CatalogItem, SandboxNode } from '@/types/studio';

const txt = (node: SandboxNode, key: string, fallback: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fallback;

export const ICON_CHOICES = [
  { label: 'Sparkles (AI/강조)', value: 'Sparkles' },
  { label: 'Home (홈)', value: 'Home' },
  { label: 'Search (검색)', value: 'Search' },
  { label: 'Bell (알림)', value: 'Bell' },
  { label: 'Settings (설정)', value: 'Settings' },
  { label: 'User (사용자)', value: 'User' },
  { label: 'Heart (좋아요)', value: 'Heart' },
  { label: 'Star (즐겨찾기)', value: 'Star' },
  { label: 'Check (체크)', value: 'Check' },
  { label: 'Plus (추가)', value: 'Plus' },
  { label: 'ArrowRight (화살표)', value: 'ArrowRight' },
  { label: 'Mail (메일)', value: 'Mail' },
  { label: 'Calendar (달력)', value: 'Calendar' },
  { label: 'Clock (시간)', value: 'Clock' },
  { label: 'Folder (폴더)', value: 'Folder' },
  { label: 'FileText (문서)', value: 'FileText' },
  { label: 'Image (이미지)', value: 'Image' },
  { label: 'Play (재생)', value: 'Play' },
  { label: 'Download (다운로드)', value: 'Download' },
  { label: 'Upload (업로드)', value: 'Upload' },
  { label: 'Share2 (공유)', value: 'Share2' },
  { label: 'Lock (잠금)', value: 'Lock' },
  { label: 'Shield (보안)', value: 'Shield' },
  { label: 'Zap (번개/빠름)', value: 'Zap' },
  { label: 'Globe (글로벌)', value: 'Globe' },
  { label: 'CreditCard (결제)', value: 'CreditCard' },
  { label: 'ShoppingCart (장바구니)', value: 'ShoppingCart' },
  { label: 'MessageSquare (채팅)', value: 'MessageSquare' },
  { label: 'BarChart3 (차트)', value: 'BarChart3' },
  { label: 'Layers (레이어)', value: 'Layers' },
  { label: 'Code (코드)', value: 'Code' },
  { label: 'Terminal (터미널)', value: 'Terminal' },
  { label: 'Trash2 (삭제)', value: 'Trash2' },
  { label: 'Edit3 (편집)', value: 'Edit3' },
  { label: 'Sun (라이트)', value: 'Sun' },
  { label: 'Moon (다크)', value: 'Moon' },
];

/**
 * 21 Canonical shadcn/ui & Frontend Atomic Primitives completing 100% coverage
 * of the official shadcn/ui component registry + Lucide Icon & Box atoms.
 */
export const SHADCN_PRIMITIVE_ITEMS: CatalogItem[] = [
  {
    type: 'ui-icon',
    name: 'Icon',
    koName: 'UI 아이콘 (Lucide)',
    category: 'typography',
    description: '크기·색상·배경 프레임과 36종 Lucide 아이콘을 선택해 배치하는 단독 아이콘 요소',
    tags: ['shadcn', 'icon', 'lucide', 'svg', 'symbol', '아이콘', '심볼', '기호', 'ㅇㅇㅋ'],
    defaultSize: { width: 48, height: 48 },
    minSize: { width: 24, height: 24 },
    variants: [
      { id: 'tinted', label: '소프트 배경' },
      { id: 'plain', label: '아이콘만' },
      { id: 'circle', label: '원형 배지' },
      { id: 'solid', label: '솔리드 강조' },
    ],
    defaultVariant: 'tinted',
    defaultProps: { iconName: 'Sparkles', strokeWidth: 2 },
    inspectorFields: [
      { key: 'iconName', label: '아이콘 선택 (Lucide)', type: 'select', options: ICON_CHOICES },
      { key: 'strokeWidth', label: '선 굵기 (1.5~3)', type: 'number', min: 1, max: 3 },
    ],
    composability: {
      providesTags: ['INLINE_ACTION', 'DECORATOR_BADGE', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `Lucide 아이콘 요소 (${txt(n, 'iconName', 'Sparkles')}, ${n.variant})`
        : `Lucide UI Icon (${txt(n, 'iconName', 'Sparkles')}, ${n.variant})`,
  },
  {
    type: 'ui-box',
    name: 'Box',
    koName: '박스 · 도형 컨테이너',
    category: 'frames',
    description: '배경색·테두리·곡률을 자유롭게 조절해 레이아웃 영역이나 패널을 잡는 기본 박스',
    tags: [
      'shadcn',
      'box',
      'div',
      'surface',
      'rectangle',
      'container',
      '박스',
      '도형',
      '영역',
      'ㅂㅅ',
    ],
    defaultSize: { width: 280, height: 180 },
    minSize: { width: 48, height: 36 },
    isContainer: true,
    defaultContainerMode: 'free-container',
    variants: [
      { id: 'surface', label: '기본 서피스' },
      { id: 'muted', label: '뮤트 배경' },
      { id: 'dashed', label: '점선 가이드' },
      { id: 'accent', label: '강조 배경' },
    ],
    defaultVariant: 'surface',
    defaultProps: { label: '' },
    primaryTextProp: 'label',
    inspectorFields: [{ key: 'label', label: '내부 안내 라벨 (선택)', type: 'text' }],
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [{ key: 'body', label: '박스 내부', acceptsTags: ['ANY_CONTENT'], flow: 'free' }],
      acceptsAttachments: true,
      acceptsOverlays: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `기본 박스 컨테이너 (${n.variant}${txt(n, 'label', '') ? `: ${txt(n, 'label', '')}` : ''})`
        : `Primitive Box container (${n.variant})`,
  },
  {
    type: 'ui-icon-button',
    name: 'Icon Button',
    koName: '아이콘 버튼',
    category: 'inputs',
    description: '툴바·카드 헤더·액션 영역에 쓰는 정사각 shadcn/ui 아이콘 전용 버튼',
    tags: ['shadcn', 'button', 'icon', 'action', '아이콘버튼', '버튼', 'ㅂㅌ'],
    defaultSize: { width: 40, height: 40 },
    minSize: { width: 28, height: 28 },
    variants: [
      { id: 'outline', label: 'Outline' },
      { id: 'default', label: 'Default (Primary)' },
      { id: 'secondary', label: 'Secondary' },
      { id: 'ghost', label: 'Ghost' },
      { id: 'destructive', label: 'Destructive' },
    ],
    defaultVariant: 'outline',
    defaultProps: { iconName: 'Plus', ariaLabel: '항목 추가' },
    inspectorFields: [
      { key: 'iconName', label: '아이콘', type: 'select', options: ICON_CHOICES },
      { key: 'ariaLabel', label: '접근성 라벨 (aria-label)', type: 'text' },
    ],
    composability: {
      providesTags: ['INLINE_ACTION', 'TOOLBAR_CONTROL'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['overlay-tooltip', 'overlay-popover', 'overlay-dropdown'],
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Icon Button (${txt(n, 'iconName', 'Plus')}, ${n.variant})`
        : `shadcn/ui Icon Button (${txt(n, 'iconName', 'Plus')}, ${n.variant})`,
  },
  {
    type: 'ui-avatar',
    name: 'Avatar',
    koName: '아바타 (Avatar)',
    category: 'data',
    description: '사용자 프로필 이미지 또는 이니셜 폴백과 상태 점을 표시하는 원형 아바타',
    tags: ['shadcn', 'avatar', 'profile', 'user', '아바타', '프로필', 'ㅇㅂㅌ'],
    defaultSize: { width: 48, height: 48 },
    minSize: { width: 28, height: 28 },
    variants: [
      { id: 'initials', label: '이니셜 + 온라인' },
      { id: 'square', label: '둥근 사각' },
      { id: 'ring', label: '강조 링' },
    ],
    defaultVariant: 'initials',
    defaultProps: { initials: 'JH', status: 'online' },
    primaryTextProp: 'initials',
    inspectorFields: [{ key: 'initials', label: '이니셜 (2글자)', type: 'text' }],
    composability: {
      providesTags: ['INLINE_ACTION', 'NAV_ITEM', 'DATA_WIDGET'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['ui-hover-card', 'overlay-dropdown'],
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Avatar (${txt(n, 'initials', 'JH')}, ${n.variant})`
        : `shadcn/ui Avatar (${txt(n, 'initials', 'JH')}, ${n.variant})`,
  },
  {
    type: 'ui-checkbox',
    name: 'Checkbox',
    koName: '체크박스 (Checkbox)',
    category: 'inputs',
    description: '단일 동의·선택 항목과 설명 텍스트를 표시하는 기본 shadcn/ui 체크박스',
    tags: ['shadcn', 'checkbox', 'check', 'form', '체크박스', '동의', 'ㅊㅋ'],
    defaultSize: { width: 260, height: 44 },
    minSize: { width: 120, height: 32 },
    variants: [
      { id: 'with-desc', label: '설명 포함' },
      { id: 'simple', label: '라벨만' },
    ],
    defaultVariant: 'with-desc',
    defaultProps: {
      label: '이용약관 및 개인정보 처리방침 동의',
      description: '필수 항목에 동의해야 다음 단계로 진행합니다.',
      checked: true,
    },
    primaryTextProp: 'label',
    inspectorFields: [
      { key: 'label', label: '체크박스 라벨', type: 'text' },
      { key: 'description', label: '보조 설명', type: 'text' },
      { key: 'checked', label: '기본 체크 여부', type: 'boolean' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'INLINE_INPUT', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Checkbox ("${txt(n, 'label', '동의')}", ${n.props.checked ? '체크됨' : '미체크'})`
        : `shadcn/ui Checkbox ("${txt(n, 'label', 'Accept terms')}")`,
  },
  {
    type: 'ui-radio-group',
    name: 'Radio Group',
    koName: '라디오 그룹 (Radio Group)',
    category: 'inputs',
    description: '여러 옵션 중 단 하나를 선택하는 클래식 수직 shadcn/ui 라디오 버튼 목록',
    tags: ['shadcn', 'radio', 'radio-group', 'option', 'form', '라디오', '선택', 'ㄹㄷㅇ'],
    defaultSize: { width: 240, height: 112 },
    minSize: { width: 140, height: 80 },
    variants: [
      { id: 'vertical', label: '세로 목록' },
      { id: 'horizontal', label: '가로 나열' },
    ],
    defaultVariant: 'vertical',
    defaultProps: { options: '기본 알림,중요 알림만,알림 끄기' },
    inspectorFields: [{ key: 'options', label: '옵션 목록 (쉼표 구분)', type: 'text' }],
    composability: {
      providesTags: ['FORM_FIELD', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn RadioGroup (${txt(n, 'options', '옵션')})`
        : `shadcn/ui RadioGroup (${txt(n, 'options', 'options')})`,
  },
  {
    type: 'ui-label',
    name: 'Label',
    koName: '폼 라벨 (Label)',
    category: 'typography',
    description: '입력 필드 상단에 배치하는 접근성 표준 라벨과 필수(*) 표시',
    tags: ['shadcn', 'label', 'form', 'field', '라벨', '필드명', 'ㄹㅂ'],
    defaultSize: { width: 160, height: 24 },
    minSize: { width: 64, height: 20 },
    variants: [
      { id: 'required', label: '필수(*) 표시' },
      { id: 'plain', label: '일반 라벨' },
      { id: 'optional', label: '(선택) 표시' },
    ],
    defaultVariant: 'required',
    defaultProps: { text: '이메일 주소' },
    primaryTextProp: 'text',
    inspectorFields: [{ key: 'text', label: '라벨 텍스트', type: 'text' }],
    composability: {
      providesTags: ['FORM_FIELD', 'ANY_CONTENT'],
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Label ("${txt(n, 'text', '이메일 주소')}")`
        : `shadcn/ui Label ("${txt(n, 'text', 'Email')}")`,
  },
  {
    type: 'ui-form-field',
    name: 'Field / Form Item',
    koName: '폼 필드 (라벨+입력+에러)',
    category: 'inputs',
    description: 'Label · Input · Helper Text · Validation 에러가 하나로 묶인 표준 폼 필드',
    tags: ['shadcn', 'form', 'field', 'validation', 'error', '폼', '필드', '유효성', 'ㅍ'],
    defaultSize: { width: 320, height: 92 },
    minSize: { width: 180, height: 76 },
    variants: [
      { id: 'default', label: '도움말 표시' },
      { id: 'error', label: '유효성 에러' },
    ],
    defaultVariant: 'default',
    defaultProps: {
      label: '워크스페이스 URL',
      placeholder: 'my-team',
      helper: '영문 소문자와 하이픈(-)만 사용할 수 있습니다.',
      errorText: '이미 사용 중인 워크스페이스 주소입니다.',
    },
    primaryTextProp: 'label',
    inspectorFields: [
      { key: 'label', label: '필드 라벨', type: 'text' },
      { key: 'placeholder', label: '플레이스홀더', type: 'text' },
      { key: 'helper', label: '도움말 문구', type: 'text' },
      { key: 'errorText', label: '에러 문구', type: 'text' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Form Field ("${txt(n, 'label', '필드')}", ${n.variant})`
        : `shadcn/ui Form Field ("${txt(n, 'label', 'Field')}", ${n.variant})`,
  },
  {
    type: 'ui-input-group',
    name: 'Input Group',
    koName: '인풋 그룹 (접두/접미 결합)',
    category: 'inputs',
    description: 'https:// 접두사, 아이콘 또는 우측 제출 버튼이 결합된 복합 입력 필드',
    tags: ['shadcn', 'input-group', 'addon', 'prefix', 'suffix', '인풋그룹', '입력', 'ㅇㅍ'],
    defaultSize: { width: 340, height: 40 },
    minSize: { width: 180, height: 34 },
    variants: [
      { id: 'prefix-url', label: '앞 접두사 (https://)' },
      { id: 'suffix-action', label: '우측 액션 버튼' },
      { id: 'currency', label: '통화 (₩ / KRW)' },
    ],
    defaultVariant: 'prefix-url',
    defaultProps: { prefix: 'https://', placeholder: 'app.example.com', actionLabel: '구독' },
    primaryTextProp: 'placeholder',
    inspectorFields: [
      { key: 'prefix', label: '앞 접두사', type: 'text' },
      { key: 'placeholder', label: '입력 안내', type: 'text' },
      { key: 'actionLabel', label: '우측 버튼 문구', type: 'text' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'INLINE_INPUT', 'TOOLBAR_CONTROL'],
      acceptsAttachments: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Input Group (${n.variant}: ${txt(n, 'prefix', 'https://')})`
        : `shadcn/ui Input Group (${n.variant})`,
  },
  {
    type: 'ui-progress',
    name: 'Progress',
    koName: '프로그레스 바 (Progress)',
    category: 'data',
    description: '작업·업로드·목표 달성률을 퍼센트로 시각화하는 수평 진행률 막대',
    tags: ['shadcn', 'progress', 'bar', 'loading', 'percent', '진행률', '프로그레스', 'ㅈㅎㄹ'],
    defaultSize: { width: 280, height: 38 },
    minSize: { width: 120, height: 18 },
    variants: [
      { id: 'with-label', label: '라벨 + % 표시' },
      { id: 'minimal', label: '바(Bar)만' },
    ],
    defaultVariant: 'with-label',
    defaultProps: { label: '스토리지 사용량', value: 68 },
    primaryTextProp: 'label',
    inspectorFields: [
      { key: 'label', label: '항목 라벨', type: 'text' },
      { key: 'value', label: '진행률 (0~100)', type: 'number', min: 0, max: 100 },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Progress (${txt(n, 'label', '진행률')} ${String(n.props.value ?? 68)}%)`
        : `shadcn/ui Progress (${String(n.props.value ?? 68)}%)`,
  },
  {
    type: 'ui-spinner',
    name: 'Spinner',
    koName: '로딩 스피너 (Spinner)',
    category: 'overlays',
    description: '비동기 처리 중임을 알리는 깔끔한 회전 로딩 스피너 인디케이터',
    tags: ['shadcn', 'spinner', 'loading', 'loader', '스피너', '로딩', 'ㅅㅍㄴ'],
    defaultSize: { width: 160, height: 40 },
    minSize: { width: 40, height: 32 },
    variants: [
      { id: 'inline', label: '아이콘 + 문구' },
      { id: 'badge', label: '배지형' },
      { id: 'icon-only', label: '스피너만' },
    ],
    defaultVariant: 'inline',
    defaultProps: { text: '불러오는 중...' },
    primaryTextProp: 'text',
    inspectorFields: [{ key: 'text', label: '로딩 문구', type: 'text' }],
    composability: {
      providesTags: ['STATE_LAYER', 'INLINE_ACTION', 'ANY_CONTENT'],
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Spinner ("${txt(n, 'text', '불러오는 중...')}")`
        : `shadcn/ui Spinner ("${txt(n, 'text', 'Loading...')}")`,
  },
  {
    type: 'ui-toggle',
    name: 'Toggle',
    koName: '토글 버튼 (Toggle)',
    category: 'inputs',
    description: '눌림(ON/OFF) 상태를 유지하는 단일 서식·북마크 토글 버튼',
    tags: ['shadcn', 'toggle', 'press', 'bold', 'bookmark', '토글', 'ㅌㄱ'],
    defaultSize: { width: 112, height: 36 },
    minSize: { width: 36, height: 32 },
    variants: [
      { id: 'outline', label: 'Outline' },
      { id: 'default', label: 'Ghost / Soft' },
    ],
    defaultVariant: 'outline',
    defaultProps: { label: '북마크', iconName: 'Bookmark', pressed: true },
    primaryTextProp: 'label',
    inspectorFields: [
      { key: 'label', label: '버튼 텍스트', type: 'text' },
      { key: 'pressed', label: '기본 눌림(ON)', type: 'boolean' },
    ],
    composability: {
      providesTags: ['INLINE_ACTION', 'TOOLBAR_CONTROL'],
      acceptsAttachments: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Toggle 버튼 ("${txt(n, 'label', '북마크')}")`
        : `shadcn/ui Toggle ("${txt(n, 'label', 'Bookmark')}")`,
  },
  {
    type: 'ui-toggle-group',
    name: 'Toggle Group',
    koName: '토글 그룹 (Toggle Group)',
    category: 'inputs',
    description: '굵게·기울임·밑줄 또는 정렬 아이콘을 묶어 선택하는 shadcn/ui 토글 그룹',
    tags: ['shadcn', 'toggle-group', 'toolbar', 'format', 'align', '토글그룹', '정렬', 'ㅌㄱ'],
    defaultSize: { width: 156, height: 36 },
    minSize: { width: 108, height: 32 },
    variants: [
      { id: 'format', label: '서식 (B / I / U)' },
      { id: 'align', label: '정렬 (좌 / 중 / 우)' },
      { id: 'view', label: '뷰 전환 (목록 / 그리드)' },
    ],
    defaultVariant: 'format',
    defaultProps: {},
    composability: {
      providesTags: ['TOOLBAR_CONTROL', 'INLINE_ACTION'],
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko' ? `shadcn Toggle Group (${n.variant})` : `shadcn/ui Toggle Group (${n.variant})`,
  },
  {
    type: 'ui-collapsible',
    name: 'Collapsible',
    koName: '접기/펼치기 (Collapsible)',
    category: 'data',
    description: '항목 헤더를 클릭해 보조 콘텐츠를 접고 펼치는 컴팩트 패널',
    tags: ['shadcn', 'collapsible', 'disclosure', 'expand', 'fold', '접기', '펼치기', 'ㅈㄱ'],
    defaultSize: { width: 320, height: 156 },
    minSize: { width: 200, height: 96 },
    variants: [
      { id: 'open', label: '펼침 상태' },
      { id: 'closed', label: '접힘 상태' },
    ],
    defaultVariant: 'open',
    defaultProps: {
      title: '연결된 저장소 3개',
      items: '@shadcn/ui,@radix-ui/primitives,@tanstack/table',
    },
    primaryTextProp: 'title',
    inspectorFields: [
      { key: 'title', label: '헤더 제목', type: 'text' },
      { key: 'items', label: '항목 (쉼표 구분)', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Collapsible ("${txt(n, 'title', '항목')}")`
        : `shadcn/ui Collapsible ("${txt(n, 'title', 'Repositories')}")`,
  },
  {
    type: 'ui-hover-card',
    name: 'Hover Card',
    koName: '호버 카드 (Hover Card)',
    category: 'overlays',
    description: '링크·사용자명 위에 마우스를 올리면 상세 프로필 요약을 띄우는 플로팅 카드',
    tags: ['shadcn', 'hover-card', 'preview', 'profile', 'popover', '호버카드', 'ㅎㅂ'],
    defaultSize: { width: 300, height: 128 },
    minSize: { width: 220, height: 100 },
    variants: [{ id: 'profile', label: '프로필 미리보기' }],
    defaultVariant: 'profile',
    defaultProps: {
      handle: '@modu_design',
      bio: 'UI/UX 블록 조립과 AI 프롬프트 엔지니어링 스튜디오',
      meta: '2026년 11월 가입',
    },
    primaryTextProp: 'handle',
    inspectorFields: [
      { key: 'handle', label: '핸들/제목', type: 'text' },
      { key: 'bio', label: '요약 소개', type: 'text' },
      { key: 'meta', label: '메타 정보', type: 'text' },
    ],
    composability: {
      providesTags: ['OVERLAY_PANEL', 'DATA_WIDGET'],
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Hover Card (${txt(n, 'handle', '@user')})`
        : `shadcn/ui Hover Card (${txt(n, 'handle', '@user')})`,
  },
  {
    type: 'ui-context-menu',
    name: 'Context Menu',
    koName: '컨텍스트 메뉴 (우클릭)',
    category: 'overlays',
    description: '우클릭 시 단축키 힌트와 구분선·삭제 액션을 표시하는 팝업 메뉴',
    tags: ['shadcn', 'context-menu', 'right-click', 'menu', '컨텍스트메뉴', '우클릭', 'ㅁㄴ'],
    defaultSize: { width: 220, height: 196 },
    minSize: { width: 170, height: 140 },
    variants: [{ id: 'default', label: '표준 메뉴' }],
    defaultVariant: 'default',
    defaultProps: { items: '뒤로 가기|⌘[,앞으로 가기|⌘],새로고침|⌘R,---,복사하기|⌘C,삭제하기|⌫' },
    inspectorFields: [{ key: 'items', label: '메뉴 항목 (이름|단축키, --- 구분선)', type: 'text' }],
    composability: {
      providesTags: ['OVERLAY_PANEL'],
    },
    rendererFamily: 'shadcn',
    semanticSummary: (_, l) =>
      l === 'ko' ? 'shadcn Context Menu (우클릭 단축키 메뉴)' : 'shadcn/ui Context Menu',
  },
  {
    type: 'ui-menubar',
    name: 'Menubar',
    koName: '메뉴바 (Menubar)',
    category: 'navigation',
    description: '데스크톱 앱 상단의 파일 · 편집 · 보기 · 프로파일 표준 메뉴바',
    tags: ['shadcn', 'menubar', 'desktop', 'menu', 'nav', '메뉴바', 'ㅁㄴㅂ'],
    defaultSize: { width: 320, height: 38 },
    minSize: { width: 180, height: 34 },
    variants: [{ id: 'default', label: '표준 메뉴바' }],
    defaultVariant: 'default',
    defaultProps: { items: '파일,편집,보기,프로파일' },
    inspectorFields: [{ key: 'items', label: '메뉴 항목 (쉼표 구분)', type: 'text' }],
    composability: {
      providesTags: ['NAV_ITEM', 'TOOLBAR_CONTROL'],
      acceptsOverlays: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Menubar (${txt(n, 'items', '파일,편집,보기')})`
        : `shadcn/ui Menubar (${txt(n, 'items', 'File,Edit,View')})`,
  },
  {
    type: 'ui-navigation-menu',
    name: 'Navigation Menu',
    koName: '네비게이션 메뉴 (드롭다운)',
    category: 'navigation',
    description: '하위 드롭다운 트리거(Chevron)와 링크를 포함하는 shadcn/ui 상단 메뉴',
    tags: ['shadcn', 'navigation-menu', 'navbar', 'menu', 'dropdown', '네비게이션', 'ㄴㅂ'],
    defaultSize: { width: 420, height: 42 },
    minSize: { width: 240, height: 36 },
    variants: [{ id: 'default', label: '드롭다운 트리거' }],
    defaultVariant: 'default',
    defaultProps: { items: '시작하기,컴포넌트,문서,가격' },
    inspectorFields: [{ key: 'items', label: '메뉴 링크 (쉼표 구분)', type: 'text' }],
    composability: {
      providesTags: ['NAV_ITEM', 'TOOLBAR_CONTROL'],
      acceptsOverlays: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn Navigation Menu (${txt(n, 'items', '시작하기,컴포넌트,문서')})`
        : `shadcn/ui Navigation Menu (${txt(n, 'items', 'Getting started,Components,Docs')})`,
  },
  {
    type: 'ui-aspect-ratio',
    name: 'Aspect Ratio',
    koName: '비율 컨테이너 (16:9)',
    category: 'media',
    description: '이미지·영상을 16:9, 4:3, 1:1 고정 비율로 깔끔하게 감싸는 프레임',
    tags: ['shadcn', 'aspect-ratio', 'ratio', '16:9', 'media', 'frame', '비율', '이미지'],
    defaultSize: { width: 320, height: 180 },
    minSize: { width: 120, height: 80 },
    variants: [
      { id: '16/9', label: '16 : 9 와이드' },
      { id: '4/3', label: '4 : 3 표준' },
      { id: '1/1', label: '1 : 1 정사각' },
    ],
    defaultVariant: '16/9',
    defaultProps: { caption: 'Hero Visual Cover' },
    primaryTextProp: 'caption',
    inspectorFields: [{ key: 'caption', label: '미디어 라벨', type: 'text' }],
    composability: {
      providesTags: ['ANY_CONTENT', 'DATA_WIDGET'],
      acceptsAttachments: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn AspectRatio (${n.variant} 비율 미디어 컨테이너)`
        : `shadcn/ui AspectRatio (${n.variant})`,
  },
  {
    type: 'ui-scroll-area',
    name: 'Scroll Area',
    koName: '스크롤 영역 (Scroll Area)',
    category: 'frames',
    description: '일관된 커스텀 스크롤바와 구분선 목록을 담은 고정 높이 스크롤 영역',
    tags: ['shadcn', 'scroll-area', 'scroll', 'list', 'container', '스크롤', 'ㅅㅋㄹ'],
    defaultSize: { width: 240, height: 210 },
    minSize: { width: 160, height: 120 },
    isContainer: true,
    defaultContainerMode: 'auto-col',
    variants: [{ id: 'vertical', label: '세로 스크롤' }],
    defaultVariant: 'vertical',
    defaultProps: { title: '버전 태그', items: 'v2.4.0,v2.3.2,v2.3.1,v2.2.0,v2.1.4,v2.0.0' },
    primaryTextProp: 'title',
    inspectorFields: [
      { key: 'title', label: '영역 제목', type: 'text' },
      { key: 'items', label: '항목 (쉼표 구분)', type: 'text' },
    ],
    composability: {
      providesTags: ['ANY_CONTENT', 'DATA_WIDGET'],
      sockets: [
        { key: 'body', label: '스크롤 내부 항목', acceptsTags: ['ANY_CONTENT'], flow: 'col' },
      ],
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn ScrollArea ("${txt(n, 'title', '목록')}")`
        : `shadcn/ui ScrollArea ("${txt(n, 'title', 'Tags')}")`,
  },
  {
    type: 'ui-table',
    name: 'Table',
    koName: '기본 테이블 (Table)',
    category: 'data',
    description: '필터 없이 가볍고 깔끔하게 데이터를 보여주는 시맨틱 shadcn/ui 기본 표',
    tags: ['shadcn', 'table', 'rows', 'invoice', 'data', '테이블', '표', 'ㅌㅇㅂ'],
    defaultSize: { width: 460, height: 210 },
    minSize: { width: 260, height: 140 },
    variants: [
      { id: 'default', label: '표준 + 합계 푸터' },
      { id: 'striped', label: '줄무늬' },
    ],
    defaultVariant: 'default',
    defaultProps: { caption: '최근 결제 내역 요약', totalLabel: '합계', totalAmount: '₩1,250,000' },
    primaryTextProp: 'caption',
    inspectorFields: [
      { key: 'caption', label: '테이블 캡션', type: 'text' },
      { key: 'totalAmount', label: '하단 합계 값', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsStateLayers: true,
      acceptsAttachments: true,
    },
    rendererFamily: 'shadcn',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `shadcn 기본 Table ("${txt(n, 'caption', '테이블')}")`
        : `shadcn/ui semantic Table ("${txt(n, 'caption', 'Table')}")`,
  },
];
