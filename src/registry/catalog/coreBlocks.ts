import type { CatalogItem, SandboxNode } from '@/types/studio';

const txt = (node: SandboxNode, key: string, fallback: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fallback;

export const CORE_CATALOG_ITEMS: CatalogItem[] = [
  // =========================================================================
  // 1. FRAMES & LAYOUT CONTAINERS (12)
  // =========================================================================
  {
    type: 'frame-browser',
    name: 'Browser Window Frame',
    koName: '브라우저 윈도우 프레임',
    category: 'frames',
    description: '주소창과 트래픽 라이트가 포함된 데스크톱 브라우저 쉘 컨테이너',
    tags: ['browser', 'window', 'desktop', 'frame', 'shell', '브라우저', '프레임', '창'],
    defaultSize: { width: 960, height: 600 },
    minSize: { width: 320, height: 220 },
    isContainer: true,
    defaultContainerMode: 'free-container',
    variants: [
      { id: 'mac', label: 'macOS 크롬' },
      { id: 'minimal', label: '미니멀 바' },
    ],
    defaultVariant: 'mac',
    defaultProps: { url: 'https://app.modu.design/dashboard', title: 'Workspace' },
    inspectorFields: [{ key: 'url', label: '주소 표시줄', type: 'text' }],
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        { key: 'body', label: '브라우저 본문에 넣기', acceptsTags: ['ANY_CONTENT'], flow: 'free' },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['nav-top-bar', 'nav-sidebar', 'chart-kpi-row', 'data-table'],
    },
    rendererFamily: 'frames',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `브라우저 윈도우 컨테이너 (URL: ${txt(n, 'url', 'app')})`
        : `Desktop browser window container (${txt(n, 'url', 'app')})`,
  },
  {
    type: 'frame-mobile',
    name: 'Mobile Device Frame',
    koName: '모바일 디바이스 프레임',
    category: 'frames',
    description: '상태바·Safe Area·홈 인디케이터를 포함한 모바일 앱 프레임',
    tags: ['mobile', 'iphone', 'android', 'app', 'device', '모바일', '폰', '앱'],
    defaultSize: { width: 390, height: 780 },
    minSize: { width: 320, height: 520 },
    isContainer: true,
    defaultContainerMode: 'free-container',
    variants: [
      { id: 'ios', label: 'iOS 다이내믹 아일랜드' },
      { id: 'android', label: 'Android M3' },
    ],
    defaultVariant: 'ios',
    defaultProps: { title: '홈', statusTime: '9:41' },
    inspectorFields: [{ key: 'title', label: '화면 타이틀', type: 'text' }],
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        {
          key: 'header',
          label: '모바일 상단 헤더',
          acceptsTags: ['NAV_ITEM', 'INLINE_INPUT', 'INLINE_ACTION'],
          maxItems: 2,
          flow: 'row',
        },
        { key: 'body', label: '모바일 본문 영역', acceptsTags: ['ANY_CONTENT'], flow: 'col' },
        {
          key: 'bottom',
          label: '하단 탭/독 영역',
          acceptsTags: ['NAV_ITEM', 'INLINE_ACTION'],
          maxItems: 1,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: [
        'nav-bottom-tabs',
        'fintech-balance-hero',
        'overlay-bottom-sheet',
        'ux-gesture-sticker',
      ],
    },
    rendererFamily: 'frames',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `모바일 앱 프레임 (${n.variant.toUpperCase()} Safe Area 포함, ${n.bounds.width}×${n.bounds.height}px)`
        : `Mobile app viewport frame (${n.variant.toUpperCase()} with Safe Area, ${n.bounds.width}x${n.bounds.height}px)`,
  },
  {
    type: 'frame-tablet',
    name: 'Tablet Device Frame',
    koName: '태블릿 프레임',
    category: 'frames',
    description: 'iPad/태블릿 2단 분할 앱 설계용 프레임',
    tags: ['tablet', 'ipad', 'frame', '태블릿', '아이패드'],
    defaultSize: { width: 768, height: 600 },
    minSize: { width: 520, height: 400 },
    isContainer: true,
    defaultContainerMode: 'free-container',
    variants: [
      { id: 'landscape', label: '가로형' },
      { id: 'portrait', label: '세로형' },
    ],
    defaultVariant: 'landscape',
    defaultProps: { title: 'Tablet Workspace' },
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        { key: 'body', label: '태블릿 콘텐츠', acceptsTags: ['ANY_CONTENT'], flow: 'free' },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['nav-icon-rail', 'data-master-detail'],
    },
    rendererFamily: 'frames',
    semanticSummary: (_, l) =>
      l === 'ko' ? '태블릿 반응형 앱 프레임' : 'Tablet responsive viewport frame',
  },
  {
    type: 'frame-app-shell',
    name: 'SaaS App Shell',
    koName: '앱 쉘 (사이드바+탑바+메인)',
    category: 'frames',
    description: '좌측 사이드바, 상단 헤더, 메인 작업 영역을 갖춘 표준 웹앱 쉘',
    tags: ['shell', 'layout', 'dashboard', 'sidebar', '앱쉘', '대시보드', '골격'],
    defaultSize: { width: 1120, height: 680 },
    minSize: { width: 520, height: 340 },
    isContainer: true,
    defaultContainerMode: 'free-container',
    variants: [
      { id: 'sidebar-left', label: '좌측 사이드바' },
      { id: 'topnav-only', label: '상단 네비형' },
    ],
    defaultVariant: 'sidebar-left',
    defaultProps: { brand: 'Acme Studio', pageTitle: '대시보드 개요' },
    inspectorFields: [
      { key: 'brand', label: '브랜드명', type: 'text' },
      { key: 'pageTitle', label: '페이지 제목', type: 'text' },
    ],
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        {
          key: 'header',
          label: '상단 헤더 슬롯',
          acceptsTags: ['INLINE_INPUT', 'INLINE_ACTION', 'NAV_ITEM'],
          maxItems: 3,
          flow: 'row',
        },
        {
          key: 'sidebar',
          label: '좌측 사이드바 슬롯',
          acceptsTags: ['NAV_ITEM', 'INLINE_ACTION'],
          maxItems: 3,
          flow: 'col',
        },
        { key: 'body', label: '메인 캔버스 영역', acceptsTags: ['ANY_CONTENT'], flow: 'col' },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['chart-kpi-row', 'chart-area', 'data-table', 'overlay-command-palette'],
    },
    rendererFamily: 'frames',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `SaaS 앱 쉘 (${n.variant}, 브랜드: ${txt(n, 'brand', 'Acme')})`
        : `SaaS Application Shell (${n.variant}, brand: ${txt(n, 'brand', 'Acme')})`,
  },
  {
    type: 'frame-card',
    name: 'Surface Card',
    koName: '카드 컨테이너',
    category: 'frames',
    description: '헤더·본문·푸터 소켓에 원하는 위젯을 조립할 수 있는 만능 카드',
    tags: ['card', 'container', 'panel', 'box', '카드', '컨테이너', '패널'],
    defaultSize: { width: 380, height: 260 },
    minSize: { width: 180, height: 110 },
    isContainer: true,
    defaultContainerMode: 'auto-col',
    variants: [
      { id: 'bordered', label: '보더 카드' },
      { id: 'elevated', label: '그림자 카드' },
      { id: 'muted', label: '뮤트 표면' },
    ],
    defaultVariant: 'bordered',
    defaultProps: { title: '섹션 카드', subtitle: '위젯이나 버튼을 끌어다 결합하세요' },
    inspectorFields: [
      { key: 'title', label: '카드 제목', type: 'text' },
      { key: 'subtitle', label: '설명', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      sockets: [
        {
          key: 'header',
          label: '카드 헤더 액션',
          acceptsTags: ['INLINE_ACTION', 'DECORATOR_BADGE'],
          maxItems: 2,
          flow: 'row',
        },
        { key: 'body', label: '카드 본문에 넣기', acceptsTags: ['ANY_CONTENT'], flow: 'col' },
        {
          key: 'footer',
          label: '카드 하단 버튼',
          acceptsTags: ['INLINE_ACTION', 'TOOLBAR_CONTROL'],
          maxItems: 2,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
      acceptsOverlays: true,
      acceptsStateLayers: true,
      recommendedAddons: ['btn-primary', 'chart-line', 'data-badge', 'overlay-empty-state'],
    },
    rendererFamily: 'frames',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `표면 카드 컨테이너 "${txt(n, 'title', '카드')}" (${n.variant})`
        : `Surface Card container "${txt(n, 'title', 'Card')}" (${n.variant})`,
  },
  {
    type: 'frame-glass-card',
    name: 'Glassmorphism Card',
    koName: '글래스 반투명 카드',
    category: 'frames',
    description: '배경 블러와 미세 하이라이트 테두리를 가진 반투명 오버레이 카드',
    tags: ['glass', 'blur', 'card', 'overlay', '글래스', '반투명'],
    defaultSize: { width: 340, height: 200 },
    minSize: { width: 160, height: 100 },
    isContainer: true,
    defaultContainerMode: 'auto-col',
    variants: [
      { id: 'frosted', label: '프로스트 글래스' },
      { id: 'tinted', label: '틴트 글래스' },
    ],
    defaultVariant: 'frosted',
    defaultProps: { title: '글래스 패널', subtitle: 'backdrop-blur 표면' },
    inspectorFields: [{ key: 'title', label: '제목', type: 'text' }],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      sockets: [{ key: 'body', label: '글래스 본문', acceptsTags: ['ANY_CONTENT'], flow: 'col' }],
      acceptsAttachments: true,
      recommendedAddons: ['chart-kpi-card', 'btn-primary'],
    },
    rendererFamily: 'frames',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `반투명 글래스 카드 "${txt(n, 'title', '글래스 패널')}"`
        : `Frosted glassmorphism surface card "${txt(n, 'title', 'Glass Panel')}"`,
  },
  {
    type: 'frame-bento-box',
    name: 'Bento Grid Container',
    koName: '벤토 그리드 컨테이너',
    category: 'frames',
    description: '여러 위젯을 2~4열 비대칭 벤토 타일로 자동 정렬하는 컨테이너',
    tags: ['bento', 'grid', 'layout', 'tiles', '벤토', '그리드'],
    defaultSize: { width: 760, height: 340 },
    minSize: { width: 280, height: 160 },
    isContainer: true,
    defaultContainerMode: 'auto-grid',
    variants: [
      { id: 'cols-3', label: '3열 벤토' },
      { id: 'cols-2', label: '2열 벤토' },
      { id: 'cols-4', label: '4열 벤토' },
    ],
    defaultVariant: 'cols-3',
    defaultProps: { title: '벤토 보드', columns: 3 },
    inspectorFields: [{ key: 'columns', label: '열 개수', type: 'number', min: 2, max: 4 }],
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        { key: 'body', label: '벤토 타일 추가', acceptsTags: ['ANY_CONTENT'], flow: 'grid' },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['chart-kpi-card', 'chart-sparkline', 'chart-donut', 'data-timeline'],
    },
    rendererFamily: 'frames',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `벤토 CSS Grid 컨테이너 (${String(n.props.columns ?? 3)}열)`
        : `Bento CSS Grid container (${String(n.props.columns ?? 3)} columns)`,
  },
  {
    type: 'frame-auto-row',
    name: 'Auto-Layout Row',
    koName: '가로 오토레이아웃 행',
    category: 'frames',
    description: '자식 블록을 가로 Flex Row로 일정 간격 정렬하는 조합 컨테이너',
    tags: ['row', 'flex', 'hstack', 'autolayout', '가로', '행', '오토레이아웃'],
    defaultSize: { width: 640, height: 120 },
    minSize: { width: 160, height: 56 },
    isContainer: true,
    defaultContainerMode: 'auto-row',
    variants: [
      { id: 'gap-md', label: '보통 간격' },
      { id: 'between', label: '양끝 정렬' },
    ],
    defaultVariant: 'gap-md',
    defaultProps: { label: 'Horizontal Stack' },
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        { key: 'body', label: '가로 행에 블록 추가', acceptsTags: ['ANY_CONTENT'], flow: 'row' },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['btn-primary', 'input-search', 'chart-kpi-card'],
    },
    rendererFamily: 'frames',
    semanticSummary: (_, l) =>
      l === 'ko'
        ? '가로 Auto-Layout Flex Row 컨테이너'
        : 'Horizontal Auto-Layout Flex Row container',
  },
  {
    type: 'frame-auto-col',
    name: 'Auto-Layout Column',
    koName: '세로 오토레이아웃 열',
    category: 'frames',
    description: '자식 블록을 세로 Flex Column으로 깔끔하게 쌓는 조합 컨테이너',
    tags: ['col', 'column', 'vstack', 'stack', 'autolayout', '세로', '열', '스택'],
    defaultSize: { width: 340, height: 360 },
    minSize: { width: 140, height: 100 },
    isContainer: true,
    defaultContainerMode: 'auto-col',
    variants: [
      { id: 'gap-md', label: '보통 간격' },
      { id: 'compact', label: '밀착 간격' },
    ],
    defaultVariant: 'gap-md',
    defaultProps: { label: 'Vertical Stack' },
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        { key: 'body', label: '세로 열에 블록 추가', acceptsTags: ['ANY_CONTENT'], flow: 'col' },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['input-text', 'btn-primary', 'data-list'],
    },
    rendererFamily: 'frames',
    semanticSummary: (_, l) =>
      l === 'ko'
        ? '세로 Auto-Layout Flex Column 컨테이너'
        : 'Vertical Auto-Layout Flex Column container',
  },
  {
    type: 'frame-split-pane',
    name: 'Resizable Split Pane',
    koName: '좌우 분할 페인',
    category: 'frames',
    description: '드래그 구분선으로 좌측/우측 비율을 나누는 워크스페이스 분할 패널',
    tags: ['split', 'pane', 'resizable', 'dual', '분할', '페인', '듀얼'],
    defaultSize: { width: 780, height: 380 },
    minSize: { width: 360, height: 180 },
    isContainer: true,
    defaultContainerMode: 'free-container',
    variants: [
      { id: '50-50', label: '50 : 50' },
      { id: '35-65', label: '35 : 65' },
      { id: '65-35', label: '65 : 35' },
    ],
    defaultVariant: '35-65',
    defaultProps: { leftTitle: '목록 / 컨트롤', rightTitle: '상세 / 프리뷰' },
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        { key: 'left', label: '좌측 페인에 넣기', acceptsTags: ['ANY_CONTENT'], flow: 'col' },
        { key: 'right', label: '우측 페인에 넣기', acceptsTags: ['ANY_CONTENT'], flow: 'col' },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['data-list', 'ai-artifact-viewer', 'chart-line'],
    },
    rendererFamily: 'frames',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `좌우 리사이즈 분할 페인 (${n.variant})`
        : `Resizable horizontal split pane (${n.variant})`,
  },
  {
    type: 'frame-section-band',
    name: 'Page Section Band',
    koName: '페이지 섹션 밴드',
    category: 'frames',
    description: '랜딩/대시보드 구획을 구분하는 타이틀+본문 섹션 영역',
    tags: ['section', 'band', 'wrapper', '섹션', '영역'],
    defaultSize: { width: 960, height: 280 },
    minSize: { width: 320, height: 120 },
    isContainer: true,
    defaultContainerMode: 'auto-col',
    variants: [
      { id: 'plain', label: '투명 배경' },
      { id: 'tinted', label: '연한 강조 배경' },
    ],
    defaultVariant: 'plain',
    defaultProps: {
      heading: '핵심 기능 섹션',
      subheading: '섹션 설명을 입력하거나 내부에 위젯을 조립하세요.',
    },
    inspectorFields: [
      { key: 'heading', label: '섹션 제목', type: 'text' },
      { key: 'subheading', label: '부제목', type: 'text' },
    ],
    composability: {
      providesTags: ['ANY_CONTENT'],
      sockets: [
        { key: 'body', label: '섹션 내부에 넣기', acceptsTags: ['ANY_CONTENT'], flow: 'col' },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['mkt-feature-bento', 'mkt-pricing'],
    },
    rendererFamily: 'frames',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `페이지 섹션 밴드 "${txt(n, 'heading', '섹션')}"`
        : `Page section band "${txt(n, 'heading', 'Section')}"`,
  },
  {
    type: 'frame-divider',
    name: 'Divider & Label',
    koName: '구분선 / 스페이서',
    category: 'frames',
    description: '시각적 구획을 나누는 수평 구분선 및 라벨',
    tags: ['divider', 'separator', 'hr', 'spacer', '구분선', '스페이서'],
    defaultSize: { width: 420, height: 28 },
    minSize: { width: 80, height: 16 },
    variants: [
      { id: 'line', label: '실선' },
      { id: 'labeled', label: '중앙 라벨' },
      { id: 'dashed', label: '점선' },
    ],
    defaultVariant: 'labeled',
    defaultProps: { label: '또는' },
    inspectorFields: [{ key: 'label', label: '구분 텍스트', type: 'text' }],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: false },
    rendererFamily: 'frames',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `구분선 (${n.variant}${n.variant === 'labeled' ? `: "${txt(n, 'label', '')}"` : ''})`
        : `Horizontal divider (${n.variant})`,
  },

  // =========================================================================
  // 2. ACTIONS & FORM INPUTS (18)
  // =========================================================================
  {
    type: 'btn-primary',
    name: 'Primary CTA Button',
    koName: '프라이머리 버튼',
    category: 'inputs',
    description: '화면 핵심 액션을 유도하는 고대비 CTA 버튼 (오버레이/배지 결합 가능)',
    tags: ['button', 'cta', 'action', 'primary', '버튼', '액션'],
    defaultSize: { width: 152, height: 42 },
    minSize: { width: 72, height: 32 },
    variants: [
      { id: 'solid', label: '솔리드 CTA' },
      { id: 'icon-left', label: '아이콘 포함' },
      { id: 'pill', label: '필 스타일' },
    ],
    defaultVariant: 'icon-left',
    defaultProps: { label: '새로 만들기', shortcut: '⌘N' },
    inspectorFields: [
      { key: 'label', label: '버튼 텍스트', type: 'text' },
      { key: 'shortcut', label: '단축키 힌트', type: 'text' },
    ],
    composability: {
      providesTags: ['INLINE_ACTION', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['overlay-modal', 'overlay-popover', 'overlay-tooltip', 'data-badge'],
    },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `Primary CTA 버튼 "${txt(n, 'label', '새로 만들기')}" (${n.variant})`
        : `Primary CTA Button "${txt(n, 'label', 'Create')}" (${n.variant})`,
  },
  {
    type: 'btn-secondary',
    name: 'Secondary / Ghost Button',
    koName: '보조 / 고스트 버튼',
    category: 'inputs',
    description: '보조 액션, 취소, 내보내기 등에 쓰는 아웃라인·고스트·위험 버튼',
    tags: ['button', 'secondary', 'outline', 'ghost', 'destructive', '보조버튼', '취소'],
    defaultSize: { width: 132, height: 40 },
    minSize: { width: 64, height: 30 },
    variants: [
      { id: 'outline', label: '아웃라인' },
      { id: 'ghost', label: '고스트' },
      { id: 'destructive', label: '삭제/위험' },
    ],
    defaultVariant: 'outline',
    defaultProps: { label: '내보내기' },
    inspectorFields: [{ key: 'label', label: '버튼 텍스트', type: 'text' }],
    composability: {
      providesTags: ['INLINE_ACTION', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['overlay-dropdown', 'overlay-confirm-dialog', 'overlay-tooltip'],
    },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `${n.variant} 보조 버튼 "${txt(n, 'label', '내보내기')}"`
        : `${n.variant} button "${txt(n, 'label', 'Export')}"`,
  },
  {
    type: 'btn-split',
    name: 'Split Action Button',
    koName: '스플릿 드롭다운 버튼',
    category: 'inputs',
    description: '기본 실행 버튼과 우측 화살표 옵션 메뉴가 결합된 버튼',
    tags: ['split', 'button', 'dropdown', '스플릿버튼', '드롭다운'],
    defaultSize: { width: 176, height: 42 },
    minSize: { width: 110, height: 34 },
    variants: [
      { id: 'primary', label: '강조형' },
      { id: 'outline', label: '아웃라인' },
    ],
    defaultVariant: 'primary',
    defaultProps: { label: '배포 실행' },
    inspectorFields: [{ key: 'label', label: '기본 액션', type: 'text' }],
    composability: {
      providesTags: ['INLINE_ACTION', 'TOOLBAR_CONTROL'],
      acceptsOverlays: true,
      recommendedAddons: ['overlay-dropdown'],
    },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `스플릿 드롭다운 버튼 "${txt(n, 'label', '배포 실행')}"`
        : `Split action button "${txt(n, 'label', 'Deploy')}"`,
  },
  {
    type: 'btn-group',
    name: 'Button Group / Toolbar',
    koName: '버튼 그룹',
    category: 'inputs',
    description: '연관된 2~4개 액션을 하나로 묶은 결합 버튼 바',
    tags: ['button group', 'toolbar', 'actions', '버튼그룹', '툴바'],
    defaultSize: { width: 240, height: 40 },
    minSize: { width: 140, height: 32 },
    variants: [
      { id: 'attached', label: '결합형' },
      { id: 'spaced', label: '분리형' },
    ],
    defaultVariant: 'attached',
    defaultProps: { items: '일간,주간,월간' },
    inspectorFields: [{ key: 'items', label: '버튼 목록 (쉼표 구분)', type: 'text' }],
    composability: {
      providesTags: ['INLINE_ACTION', 'TOOLBAR_CONTROL'],
      acceptsAttachments: true,
    },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `버튼 그룹 (${txt(n, 'items', '일간,주간,월간')})`
        : `Button group (${txt(n, 'items', 'Day,Week,Month')})`,
  },
  {
    type: 'btn-fab',
    name: 'Floating Action Button (FAB)',
    koName: '플로팅 액션 버튼 (FAB)',
    category: 'inputs',
    description: '화면 우하단에 떠서 핵심 생성/AI 액션을 즉시 호출하는 Material 3 스타일 FAB',
    tags: ['fab', 'floating', 'mobile', 'action', '플로팅', '생성버튼'],
    defaultSize: { width: 148, height: 52 },
    minSize: { width: 52, height: 52 },
    variants: [
      { id: 'extended', label: '확장형 (텍스트+아이콘)' },
      { id: 'circle', label: '원형 아이콘' },
    ],
    defaultVariant: 'extended',
    defaultProps: { label: '새 작성' },
    inspectorFields: [{ key: 'label', label: '라벨', type: 'text' }],
    composability: {
      providesTags: ['INLINE_ACTION', 'DECORATOR_BADGE'],
      acceptsOverlays: true,
      acceptsAttachments: true,
      recommendedAddons: ['overlay-bottom-sheet', 'overlay-modal', 'ux-motion-badge'],
    },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `플로팅 액션 버튼 FAB (${n.variant}: "${txt(n, 'label', '새 작성')}")`
        : `Floating Action Button (${n.variant})`,
  },
  {
    type: 'input-text',
    name: 'Text Input Field',
    koName: '텍스트 입력 필드',
    category: 'inputs',
    description: '라벨·플레이스홀더·도움말을 갖춘 표준 폼 입력 필드',
    tags: ['input', 'text', 'field', 'form', '인풋', '입력창', '폼'],
    defaultSize: { width: 280, height: 74 },
    minSize: { width: 140, height: 44 },
    variants: [
      { id: 'labeled', label: '라벨 + 도움말' },
      { id: 'compact', label: '단일 인풋' },
      { id: 'error', label: '유효성 에러 상태' },
    ],
    defaultVariant: 'labeled',
    defaultProps: {
      label: '이메일 주소',
      placeholder: 'name@company.com',
      helper: '업무용 이메일을 입력하세요',
    },
    inspectorFields: [
      { key: 'label', label: '필드 라벨', type: 'text' },
      { key: 'placeholder', label: '플레이스홀더', type: 'text' },
      { key: 'helper', label: '도움말', type: 'text' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'INLINE_INPUT', 'ANY_CONTENT'],
      acceptsOverlays: true,
      acceptsAttachments: true,
      recommendedAddons: ['btn-primary', 'overlay-tooltip'],
    },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `텍스트 입력 필드 "${txt(n, 'label', '이메일')}"`
        : `Text input field "${txt(n, 'label', 'Email')}"`,
  },
  {
    type: 'input-search',
    name: 'Search / Command Bar',
    koName: '검색 / 커맨드 입력창',
    category: 'inputs',
    description: '돋보기 아이콘과 ⌘K 단축키 힌트가 결합된 검색 바 (Navbar/Table 슬롯 결합 가능)',
    tags: ['search', 'command', 'filter', '검색', '검색창', '커맨드'],
    defaultSize: { width: 320, height: 42 },
    minSize: { width: 160, height: 34 },
    variants: [
      { id: 'cmdk', label: '⌘K 단축키형' },
      { id: 'pill', label: '둥근 검색창' },
    ],
    defaultVariant: 'cmdk',
    defaultProps: { placeholder: '컴포넌트, 프로젝트 검색...', shortcut: '⌘K' },
    inspectorFields: [{ key: 'placeholder', label: '검색 안내문', type: 'text' }],
    composability: {
      providesTags: ['INLINE_INPUT', 'TOOLBAR_CONTROL', 'FORM_FIELD'],
      acceptsOverlays: true,
      recommendedAddons: ['overlay-command-palette', 'overlay-popover'],
    },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `검색 바 ("${txt(n, 'placeholder', '검색...')}")`
        : `Search input bar ("${txt(n, 'placeholder', 'Search...')}")`,
  },
  {
    type: 'input-textarea',
    name: 'Multi-line Textarea',
    koName: '멀티라인 텍스트 영역',
    category: 'inputs',
    description: '긴 설명·메모·프롬프트 입력용 글자수 카운터 포함 텍스트 영역',
    tags: ['textarea', 'multiline', 'comment', 'memo', '텍스트영역', '메모'],
    defaultSize: { width: 340, height: 120 },
    minSize: { width: 180, height: 80 },
    variants: [
      { id: 'standard', label: '기본형' },
      { id: 'counter', label: '글자수 카운터' },
    ],
    defaultVariant: 'counter',
    defaultProps: {
      label: '상세 설명',
      placeholder: '요구사항이나 메모를 입력하세요...',
      count: '42 / 500',
    },
    inspectorFields: [
      { key: 'label', label: '라벨', type: 'text' },
      { key: 'placeholder', label: '플레이스홀더', type: 'text' },
    ],
    composability: { providesTags: ['FORM_FIELD', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `멀티라인 Textarea "${txt(n, 'label', '상세 설명')}"`
        : `Multi-line textarea "${txt(n, 'label', 'Description')}"`,
  },
  {
    type: 'input-otp',
    name: 'OTP / PIN Verification',
    koName: 'OTP 인증번호 입력',
    category: 'inputs',
    description: '6자리 본인인증·2FA 보안 코드 입력 슬롯',
    tags: ['otp', 'pin', '2fa', 'auth', 'verify', '인증번호', '보안코드'],
    defaultSize: { width: 310, height: 86 },
    minSize: { width: 220, height: 64 },
    variants: [
      { id: '6-digit', label: '6자리 분할' },
      { id: '4-digit', label: '4자리 PIN' },
    ],
    defaultVariant: '6-digit',
    defaultProps: { label: '이메일 인증 코드 6자리' },
    inspectorFields: [{ key: 'label', label: '안내 문구', type: 'text' }],
    composability: { providesTags: ['FORM_FIELD'], acceptsAttachments: true },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko' ? `OTP 코드 입력 (${n.variant})` : `OTP verification input (${n.variant})`,
  },
  {
    type: 'input-select',
    name: 'Select / Combobox',
    koName: '셀렉트 / 콤보박스',
    category: 'inputs',
    description: '단일·다중 선택 드롭다운 및 검색형 콤보박스',
    tags: ['select', 'dropdown', 'combobox', 'picker', '셀렉트', '선택', '드롭다운'],
    defaultSize: { width: 240, height: 68 },
    minSize: { width: 130, height: 38 },
    variants: [
      { id: 'single', label: '단일 선택' },
      { id: 'multi-tags', label: '멀티 태그 선택' },
    ],
    defaultVariant: 'single',
    defaultProps: { label: '상태 필터', value: '진행 중' },
    inspectorFields: [
      { key: 'label', label: '라벨', type: 'text' },
      { key: 'value', label: '선택 값', type: 'text' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'INLINE_INPUT', 'TOOLBAR_CONTROL'],
      acceptsOverlays: true,
      recommendedAddons: ['overlay-dropdown'],
    },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `셀렉트/콤보박스 "${txt(n, 'label', '선택')}" (${n.variant})`
        : `Select/Combobox "${txt(n, 'label', 'Select')}" (${n.variant})`,
  },
  {
    type: 'input-checkbox-group',
    name: 'Checkbox Group',
    koName: '체크박스 그룹',
    category: 'inputs',
    description: '다중 옵션 선택용 인터랙티브 체크박스 목록 (Play 모드 클릭 가능)',
    tags: ['checkbox', 'multi', 'form', '체크박스', '다중선택'],
    defaultSize: { width: 240, height: 124 },
    minSize: { width: 150, height: 80 },
    variants: [
      { id: 'list', label: '기본 목록' },
      { id: 'cards', label: '카드 체크박스' },
    ],
    defaultVariant: 'list',
    defaultProps: { label: '알림 수신 채널', items: '이메일 알림,Slack 웹훅,모바일 푸시' },
    inspectorFields: [
      { key: 'label', label: '그룹 제목', type: 'text' },
      { key: 'items', label: '옵션 목록 (쉼표)', type: 'text' },
    ],
    composability: { providesTags: ['FORM_FIELD'], acceptsAttachments: true },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `체크박스 그룹 "${txt(n, 'label', '옵션')}"`
        : `Checkbox group "${txt(n, 'label', 'Options')}"`,
  },
  {
    type: 'input-radio-cards',
    name: 'Radio Selection Cards',
    koName: '라디오 선택 카드',
    category: 'inputs',
    description: '요금제·역할·결제수단 단일 선택용 시각적 라디오 카드',
    tags: ['radio', 'choice', 'cards', 'plan', '라디오', '선택카드'],
    defaultSize: { width: 380, height: 112 },
    minSize: { width: 200, height: 76 },
    variants: [
      { id: 'horizontal', label: '가로 카드' },
      { id: 'vertical', label: '세로 리스트' },
    ],
    defaultVariant: 'horizontal',
    defaultProps: { items: '스타터|월 무료,프로|월 ₩29,000' },
    inspectorFields: [{ key: 'items', label: '옵션 (제목|부제, 쉼표)', type: 'text' }],
    composability: { providesTags: ['FORM_FIELD'], acceptsAttachments: true },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko' ? `라디오 선택 카드 (${n.variant})` : `Radio selection cards (${n.variant})`,
  },
  {
    type: 'input-switch',
    name: 'Toggle Switch Row',
    koName: '토글 스위치',
    category: 'inputs',
    description: '기능 ON/OFF 설정용 인터랙티브 토글 스위치 (Play 모드 토글 가능)',
    tags: ['switch', 'toggle', 'boolean', 'setting', '스위치', '토글'],
    defaultSize: { width: 280, height: 54 },
    minSize: { width: 150, height: 38 },
    variants: [
      { id: 'row', label: '라벨+설명 행' },
      { id: 'compact', label: '컴팩트 스위치' },
    ],
    defaultVariant: 'row',
    defaultProps: {
      label: '실시간 자동 저장',
      description: '변경 사항을 즉시 반영합니다',
      checked: true,
    },
    inspectorFields: [
      { key: 'label', label: '스위치 라벨', type: 'text' },
      { key: 'checked', label: '기본 켜짐', type: 'boolean' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'INLINE_ACTION', 'TOOLBAR_CONTROL'],
      acceptsAttachments: true,
    },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `토글 스위치 "${txt(n, 'label', '설정')}"`
        : `Toggle switch "${txt(n, 'label', 'Setting')}"`,
  },
  {
    type: 'input-slider',
    name: 'Range Slider Control',
    koName: '범위 슬라이더',
    category: 'inputs',
    description: '가격대·온도·투명도 등 연속 수치 조절 슬라이더 (Play 모드 드래그 가능)',
    tags: ['slider', 'range', 'number', 'filter', '슬라이더', '범위'],
    defaultSize: { width: 260, height: 62 },
    minSize: { width: 140, height: 44 },
    variants: [
      { id: 'single', label: '단일 값' },
      { id: 'dual', label: '최소~최대 범위' },
    ],
    defaultVariant: 'single',
    defaultProps: { label: '최대 예산', value: 65, unit: '만원' },
    inspectorFields: [
      { key: 'label', label: '라벨', type: 'text' },
      { key: 'value', label: '값 (0~100)', type: 'number', min: 0, max: 100 },
    ],
    composability: { providesTags: ['FORM_FIELD', 'AI_CONTROL'], acceptsAttachments: true },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `범위 슬라이더 "${txt(n, 'label', '범위')}"`
        : `Range slider "${txt(n, 'label', 'Range')}"`,
  },
  {
    type: 'input-date-picker',
    name: 'Date / Range Picker',
    koName: '날짜 / 기간 선택기',
    category: 'inputs',
    description: '대시보드 기간 필터 및 예약 폼용 날짜 범위 선택 위젯',
    tags: ['date', 'calendar', 'range', 'picker', '날짜', '기간', '달력'],
    defaultSize: { width: 260, height: 42 },
    minSize: { width: 170, height: 34 },
    variants: [
      { id: 'range', label: '기간 선택 (Start~End)' },
      { id: 'single', label: '단일 날짜' },
    ],
    defaultVariant: 'range',
    defaultProps: { value: '2026.11.01 — 2026.11.26' },
    inspectorFields: [{ key: 'value', label: '표시 기간', type: 'text' }],
    composability: {
      providesTags: ['FORM_FIELD', 'TOOLBAR_CONTROL', 'INLINE_INPUT'],
      acceptsOverlays: true,
      recommendedAddons: ['overlay-popover'],
    },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `날짜 선택기 (${n.variant}: ${txt(n, 'value', '')})`
        : `Date picker (${n.variant})`,
  },
  {
    type: 'input-color-picker',
    name: 'Color Swatch Picker',
    koName: '컬러 스와치 선택기',
    category: 'inputs',
    description: '브랜드 컬러·라벨 색상 선택용 HEX + 스와치 팔레트',
    tags: ['color', 'swatch', 'palette', 'picker', '색상', '컬러'],
    defaultSize: { width: 240, height: 84 },
    minSize: { width: 160, height: 60 },
    variants: [{ id: 'swatches', label: '스와치 그리드' }],
    defaultVariant: 'swatches',
    defaultProps: { label: '테마 포인트 색상', hex: '#2563EB' },
    inspectorFields: [{ key: 'hex', label: '선택 HEX', type: 'text' }],
    composability: { providesTags: ['FORM_FIELD', 'INLINE_INPUT'], acceptsAttachments: true },
    rendererFamily: 'inputs',
    semanticSummary: (_, l) => (l === 'ko' ? '컬러 스와치 피커' : 'Color swatch picker'),
  },
  {
    type: 'input-rating',
    name: 'Star Rating Input',
    koName: '별점 평가 위젯',
    category: 'inputs',
    description: '리뷰·만족도 평가용 5점 인터랙티브 별점 위젯',
    tags: ['rating', 'star', 'review', 'score', '별점', '평점'],
    defaultSize: { width: 190, height: 42 },
    minSize: { width: 120, height: 30 },
    variants: [
      { id: 'interactive', label: '입력형' },
      { id: 'summary', label: '요약 점수 포함' },
    ],
    defaultVariant: 'summary',
    defaultProps: { score: 4.8, count: '1,240' },
    composability: { providesTags: ['FORM_FIELD', 'DECORATOR_BADGE'], acceptsAttachments: true },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `별점 위젯 (${String(n.props.score ?? 4.8)}점)`
        : `Star rating widget (${String(n.props.score ?? 4.8)}/5)`,
  },
  {
    type: 'input-file-dropzone',
    name: 'File Upload Dropzone',
    koName: '파일 업로드 드롭존',
    category: 'inputs',
    description: '드래그앤드롭 파일 첨부·이미지 업로드 및 포맷 안내 영역',
    tags: ['upload', 'file', 'dropzone', 'attachment', '업로드', '파일', '드롭존'],
    defaultSize: { width: 340, height: 140 },
    minSize: { width: 200, height: 96 },
    variants: [
      { id: 'dashed', label: '점선 드롭존' },
      { id: 'compact-bar', label: '컴팩트 첨부바' },
    ],
    defaultVariant: 'dashed',
    defaultProps: {
      title: '파일을 끌어놓거나 클릭하여 업로드',
      subtitle: 'PNG, PDF, CSV 최대 25MB',
    },
    inspectorFields: [{ key: 'title', label: '안내 문구', type: 'text' }],
    composability: {
      providesTags: ['FORM_FIELD', 'AI_CONTROL', 'ANY_CONTENT'],
      acceptsStateLayers: true,
      acceptsAttachments: true,
    },
    rendererFamily: 'inputs',
    semanticSummary: (n, l) =>
      l === 'ko' ? `파일 업로드 드롭존 ("${txt(n, 'title', '')}")` : `File upload dropzone`,
  },

  // =========================================================================
  // 3. NAVIGATION & WAYFINDING (12)
  // =========================================================================
  {
    type: 'nav-top-bar',
    name: 'Top Navigation Bar',
    koName: '상단 네비게이션 바',
    category: 'navigation',
    description:
      '로고·메뉴 링크·우측 액션 소켓을 제공하는 글로벌 탑바 (검색창/아바타/버튼 결합 가능!)',
    tags: ['navbar', 'header', 'topbar', 'navigation', 'menu', '네비바', '헤더', '상단바'],
    defaultSize: { width: 1120, height: 64 },
    minSize: { width: 320, height: 48 },
    variants: [
      { id: 'saas', label: 'SaaS 앱 헤더' },
      { id: 'marketing', label: '랜딩 헤더' },
    ],
    defaultVariant: 'saas',
    defaultProps: { brand: 'Modu', links: '대시보드,프로젝트,분석,설정', cta: '업그레이드' },
    inspectorFields: [
      { key: 'brand', label: '로고/브랜드명', type: 'text' },
      { key: 'links', label: '메뉴 항목 (쉼표)', type: 'text' },
      { key: 'cta', label: '우측 CTA', type: 'text' },
    ],
    composability: {
      providesTags: ['NAV_ITEM'],
      sockets: [
        {
          key: 'center',
          label: '중앙 검색/메뉴 슬롯',
          acceptsTags: ['INLINE_INPUT', 'NAV_ITEM'],
          maxItems: 1,
          flow: 'row',
        },
        {
          key: 'right',
          label: '우측 액션 슬롯',
          acceptsTags: ['INLINE_ACTION', 'INLINE_INPUT', 'DECORATOR_BADGE'],
          maxItems: 3,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['input-search', 'btn-primary', 'data-avatar-stack', 'overlay-dropdown'],
    },
    rendererFamily: 'navigation',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `상단 글로벌 네비게이션 바 (브랜드: ${txt(n, 'brand', 'App')}, 메뉴: ${txt(n, 'links', '')})`
        : `Global top navigation bar (brand: ${txt(n, 'brand', 'App')}, links: ${txt(n, 'links', '')})`,
  },
  {
    type: 'nav-sidebar',
    name: 'Sidebar Navigation',
    koName: '사이드바 네비게이션',
    category: 'navigation',
    description: '워크스페이스 스위처·그룹 메뉴·하단 프로필이 포함된 접이식 좌측 사이드바',
    tags: ['sidebar', 'drawer', 'menu', 'aside', '사이드바', '메뉴'],
    defaultSize: { width: 248, height: 580 },
    minSize: { width: 180, height: 260 },
    variants: [
      { id: 'full', label: '표준 사이드바' },
      { id: 'compact', label: '컴팩트 밀도' },
    ],
    defaultVariant: 'full',
    defaultProps: {
      workspace: 'Product Team',
      items: '홈,인박스,분석 리포트,고객 관리,자동화,설정',
    },
    inspectorFields: [
      { key: 'workspace', label: '워크스페이스명', type: 'text' },
      { key: 'items', label: '메뉴 목록 (쉼표)', type: 'text' },
    ],
    composability: {
      providesTags: ['NAV_ITEM'],
      sockets: [
        {
          key: 'header',
          label: '사이드바 상단 슬롯',
          acceptsTags: ['INLINE_INPUT', 'INLINE_ACTION'],
          maxItems: 1,
          flow: 'col',
        },
        {
          key: 'footer',
          label: '사이드바 하단 슬롯',
          acceptsTags: ['INLINE_ACTION', 'DATA_WIDGET', 'DECORATOR_BADGE'],
          maxItems: 2,
          flow: 'col',
        },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['input-search', 'btn-primary', 'data-profile-card'],
    },
    rendererFamily: 'navigation',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `좌측 사이드바 네비게이션 (항목: ${txt(n, 'items', '')})`
        : `Collapsible left sidebar navigation (items: ${txt(n, 'items', '')})`,
  },
  {
    type: 'nav-icon-rail',
    name: 'Slim Icon Rail',
    koName: '슬림 아이콘 레일',
    category: 'navigation',
    description: '공간을 아끼는 64px 아이콘 전용 좌측 레일 (Linear/VS Code 패턴)',
    tags: ['rail', 'icon', 'sidebar', 'slim', '아이콘레일', '사이드레일'],
    defaultSize: { width: 64, height: 520 },
    minSize: { width: 52, height: 220 },
    variants: [{ id: 'default', label: '표준 64px' }],
    defaultVariant: 'default',
    defaultProps: { activeIndex: 0 },
    composability: {
      providesTags: ['NAV_ITEM'],
      acceptsOverlays: true,
      recommendedAddons: ['overlay-tooltip'],
    },
    rendererFamily: 'navigation',
    semanticSummary: (_, l) =>
      l === 'ko' ? '슬림 아이콘 네비게이션 레일 (64px)' : 'Slim 64px icon navigation rail',
  },
  {
    type: 'nav-bottom-tabs',
    name: 'Mobile Bottom Tab Bar',
    koName: '모바일 하단 탭 바',
    category: 'navigation',
    description: 'iOS/Android 표준 4~5개 핵심 목적지 하단 탭 네비게이션',
    tags: ['bottom', 'tabs', 'mobile', 'tabbar', '하단탭', '모바일네비'],
    defaultSize: { width: 374, height: 68 },
    minSize: { width: 260, height: 56 },
    variants: [
      { id: 'standard', label: '표준 하단바' },
      { id: 'floating', label: '플로팅 필 바' },
    ],
    defaultVariant: 'standard',
    defaultProps: { tabs: '홈,탐색,자산,알림,전체' },
    inspectorFields: [{ key: 'tabs', label: '탭 목록 (쉼표)', type: 'text' }],
    composability: { providesTags: ['NAV_ITEM'], acceptsAttachments: true },
    rendererFamily: 'navigation',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `모바일 하단 탭 바 (${txt(n, 'tabs', '')})`
        : `Mobile bottom tab bar (${txt(n, 'tabs', '')})`,
  },
  {
    type: 'nav-floating-dock',
    name: 'Floating Action Dock',
    koName: '플로팅 툴 독',
    category: 'navigation',
    description: '화면 하단 중앙에 떠 있는 macOS / Material 3 Expressive 스타일 툴바 독',
    tags: ['dock', 'floating', 'toolbar', 'macos', '독', '플로팅바'],
    defaultSize: { width: 340, height: 56 },
    minSize: { width: 200, height: 48 },
    variants: [
      { id: 'pill', label: '글래스 필 독' },
      { id: 'dark', label: '다크 콘트라스트 독' },
    ],
    defaultVariant: 'pill',
    defaultProps: { items: '선택,추가,주석,공유,실행' },
    composability: { providesTags: ['NAV_ITEM', 'TOOLBAR_CONTROL'], acceptsAttachments: true },
    rendererFamily: 'navigation',
    semanticSummary: (_, l) =>
      l === 'ko' ? '하단 중앙 플로팅 액션 독' : 'Bottom-centered floating action dock',
  },
  {
    type: 'nav-page-header',
    name: 'Page Header + Breadcrumbs',
    koName: '페이지 헤더 & 브레드크럼',
    category: 'navigation',
    description: '경로 표시(Breadcrumb), 페이지 제목, 설명, 우측 액션 슬롯이 통합된 상단 헤더',
    tags: ['header', 'breadcrumb', 'title', '페이지헤더', '브레드크럼'],
    defaultSize: { width: 820, height: 88 },
    minSize: { width: 300, height: 64 },
    variants: [
      { id: 'standard', label: '표준 헤더' },
      { id: 'with-tabs', label: '하단 보더형' },
    ],
    defaultVariant: 'standard',
    defaultProps: {
      breadcrumb: '워크스페이스 / 분석 / 매출 리포트',
      title: '월간 매출 대시보드',
      subtitle: '실시간 구독 지표와 전환율을 한눈에 확인하세요',
    },
    inspectorFields: [
      { key: 'breadcrumb', label: '경로', type: 'text' },
      { key: 'title', label: '제목', type: 'text' },
      { key: 'subtitle', label: '부제목', type: 'text' },
    ],
    composability: {
      providesTags: ['NAV_ITEM', 'ANY_CONTENT'],
      sockets: [
        {
          key: 'actions',
          label: '헤더 우측 액션 버튼',
          acceptsTags: ['INLINE_ACTION', 'TOOLBAR_CONTROL'],
          maxItems: 3,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['btn-primary', 'btn-secondary', 'input-date-picker'],
    },
    rendererFamily: 'navigation',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `페이지 헤더 "${txt(n, 'title', '')}" (경로: ${txt(n, 'breadcrumb', '')})`
        : `Page header "${txt(n, 'title', '')}"`,
  },
  {
    type: 'nav-tabs',
    name: 'Tab Navigation',
    koName: '탭 네비게이션',
    category: 'navigation',
    description: '뷰 전환용 인터랙티브 탭 바 (Play 모드에서 탭 클릭 전환 가능)',
    tags: ['tabs', 'switch', 'views', '탭', '탭바'],
    defaultSize: { width: 420, height: 46 },
    minSize: { width: 180, height: 36 },
    variants: [
      { id: 'underline', label: '언더라인' },
      { id: 'pills', label: '필 스타일' },
    ],
    defaultVariant: 'underline',
    defaultProps: { tabs: '개요,실시간 분석,결제 내역,설정' },
    inspectorFields: [{ key: 'tabs', label: '탭 항목 (쉼표)', type: 'text' }],
    composability: { providesTags: ['NAV_ITEM', 'TOOLBAR_CONTROL'], acceptsAttachments: true },
    rendererFamily: 'navigation',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `탭 네비게이션 (${n.variant}: ${txt(n, 'tabs', '')})`
        : `Tab bar (${n.variant}: ${txt(n, 'tabs', '')})`,
  },
  {
    type: 'nav-segmented',
    name: 'Segmented Control',
    koName: '세그먼트 컨트롤',
    category: 'navigation',
    description: '기간·정렬·뷰 모드(리스트/보드) 즉시 전환용 세그먼트 컨트롤',
    tags: ['segmented', 'toggle', 'switcher', '세그먼트', '뷰전환'],
    defaultSize: { width: 260, height: 40 },
    minSize: { width: 150, height: 34 },
    variants: [{ id: 'default', label: '표준 세그먼트' }],
    defaultVariant: 'default',
    defaultProps: { items: '리스트,보드,타임라인' },
    inspectorFields: [{ key: 'items', label: '항목 (쉼표)', type: 'text' }],
    composability: {
      providesTags: ['NAV_ITEM', 'TOOLBAR_CONTROL', 'INLINE_ACTION'],
      acceptsAttachments: true,
    },
    rendererFamily: 'navigation',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `세그먼트 컨트롤 (${txt(n, 'items', '')})`
        : `Segmented control (${txt(n, 'items', '')})`,
  },
  {
    type: 'nav-filter-bar',
    name: 'Filter Pill Toolbar',
    koName: '필터 칩 툴바',
    category: 'navigation',
    description: '검색·상태 필터 칩·정렬 버튼이 묶인 툴바 (DataTable 상단 슬롯에 바로 결합 가능!)',
    tags: ['filter', 'chips', 'toolbar', 'sort', '필터', '필터바', '툴바'],
    defaultSize: { width: 620, height: 48 },
    minSize: { width: 240, height: 40 },
    variants: [
      { id: 'pills', label: '필터 칩' },
      { id: 'with-search', label: '검색 포함' },
    ],
    defaultVariant: 'with-search',
    defaultProps: { filters: '전체,활성,대기중,완료됨' },
    inspectorFields: [{ key: 'filters', label: '필터 목록 (쉼표)', type: 'text' }],
    composability: { providesTags: ['TOOLBAR_CONTROL', 'NAV_ITEM'], acceptsAttachments: true },
    rendererFamily: 'navigation',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `필터 툴바 (${txt(n, 'filters', '')})`
        : `Filter pill toolbar (${txt(n, 'filters', '')})`,
  },
  {
    type: 'nav-stepper',
    name: 'Multi-Step Wizard Stepper',
    koName: '단계별 스테퍼',
    category: 'navigation',
    description: '온보딩·결제·가입 등 다단계 진행률 표시 스테퍼',
    tags: ['stepper', 'wizard', 'progress', 'steps', '스테퍼', '위저드', '단계'],
    defaultSize: { width: 580, height: 68 },
    minSize: { width: 260, height: 52 },
    variants: [
      { id: 'horizontal', label: '가로형' },
      { id: 'compact', label: '바 진행형' },
    ],
    defaultVariant: 'horizontal',
    defaultProps: { steps: '계정 정보,팀 설정,결제 수단,완료', currentStep: 2 },
    inspectorFields: [
      { key: 'steps', label: '단계 목록 (쉼표)', type: 'text' },
      { key: 'currentStep', label: '현재 단계', type: 'number', min: 1, max: 6 },
    ],
    composability: { providesTags: ['NAV_ITEM', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'navigation',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `다단계 스테퍼 (${txt(n, 'steps', '')}, 현재 ${String(n.props.currentStep ?? 2)}단계)`
        : `Multi-step wizard stepper`,
  },
  {
    type: 'nav-pagination',
    name: 'Pagination Bar',
    koName: '페이지네이션 바',
    category: 'navigation',
    description: '목록/테이블 하단 페이지 이동 컨트롤 (DataTable 하단 푸터 슬롯에 결합 가능!)',
    tags: ['pagination', 'pages', 'table', '페이지네이션', '페이징'],
    defaultSize: { width: 420, height: 46 },
    minSize: { width: 200, height: 36 },
    variants: [
      { id: 'numbered', label: '숫자 페이지' },
      { id: 'simple', label: '이전/다음' },
    ],
    defaultVariant: 'numbered',
    defaultProps: { summary: '총 248개 중 1-20 표시' },
    composability: { providesTags: ['TOOLBAR_CONTROL', 'NAV_ITEM'], acceptsAttachments: false },
    rendererFamily: 'navigation',
    semanticSummary: (_, l) => (l === 'ko' ? '페이지네이션 바' : 'Pagination navigation bar'),
  },
  {
    type: 'nav-toc',
    name: 'Table of Contents (Anchor)',
    koName: '문서 목차 (TOC)',
    category: 'navigation',
    description: '문서·설정 페이지 우측 고정 스크롤 스파이 목차',
    tags: ['toc', 'anchor', 'outline', 'docs', '목차', '문서'],
    defaultSize: { width: 210, height: 220 },
    minSize: { width: 150, height: 120 },
    variants: [{ id: 'left-bar', label: '좌측 하이라이트 선' }],
    defaultVariant: 'left-bar',
    defaultProps: { items: '개요,시작하기,컴포넌트 규칙,API 레퍼런스,자주 묻는 질문' },
    composability: { providesTags: ['NAV_ITEM'], acceptsAttachments: true },
    rendererFamily: 'navigation',
    semanticSummary: (_, l) =>
      l === 'ko' ? '스크롤 스파이 목차(TOC)' : 'Scroll-spy Table of Contents',
  },

  // =========================================================================
  // 4. DATA DISPLAY & LISTS (12)
  // =========================================================================
  {
    type: 'data-table',
    name: 'Interactive Data Table',
    koName: '데이터 테이블',
    category: 'data',
    description:
      '정렬·상태 배지·행 액션을 갖춘 엔터프라이즈 테이블 (필터바·페이지네이션·Empty상태·상세드로어 결합 가능!)',
    tags: ['table', 'grid', 'rows', 'data', 'crud', '테이블', '표', '목록'],
    defaultSize: { width: 760, height: 340 },
    minSize: { width: 280, height: 180 },
    variants: [
      { id: 'striped', label: '표준 테이블' },
      { id: 'compact', label: '고밀도 테이블' },
    ],
    defaultVariant: 'striped',
    defaultProps: { title: '최근 주문 및 고객 현황', columns: '고객명,플랜,상태,월 결제액' },
    inspectorFields: [
      { key: 'title', label: '테이블 제목', type: 'text' },
      { key: 'columns', label: '컬럼 헤더 (쉼표)', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      sockets: [
        {
          key: 'toolbar',
          label: '상단 검색/필터 툴바에 결합',
          acceptsTags: ['TOOLBAR_CONTROL', 'INLINE_INPUT', 'INLINE_ACTION'],
          maxItems: 2,
          flow: 'row',
        },
        {
          key: 'footer',
          label: '하단 페이지네이션 슬롯',
          acceptsTags: ['TOOLBAR_CONTROL'],
          maxItems: 1,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
      acceptsOverlays: true,
      acceptsStateLayers: true,
      recommendedAddons: [
        'nav-filter-bar',
        'nav-pagination',
        'overlay-drawer',
        'overlay-empty-state',
        'overlay-skeleton',
      ],
    },
    rendererFamily: 'data',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `데이터 테이블 "${txt(n, 'title', '목록')}" (컬럼: ${txt(n, 'columns', '')})`
        : `Enterprise Data Table "${txt(n, 'title', 'Table')}" (columns: ${txt(n, 'columns', '')})`,
  },
  {
    type: 'data-list',
    name: 'Structured Item List',
    koName: '아이템 리스트',
    category: 'data',
    description: '아바타·제목·보조 메타·우측 배지가 정리된 범용 목록',
    tags: ['list', 'feed', 'items', 'rows', '리스트', '목록'],
    defaultSize: { width: 380, height: 270 },
    minSize: { width: 220, height: 140 },
    variants: [
      { id: 'detailed', label: '아바타+메타' },
      { id: 'minimal', label: '심플 행' },
    ],
    defaultVariant: 'detailed',
    defaultProps: { title: '최근 업데이트', count: 4 },
    inspectorFields: [{ key: 'title', label: '목록 제목', type: 'text' }],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      acceptsStateLayers: true,
      recommendedAddons: ['overlay-drawer', 'overlay-empty-state', 'ux-gesture-sticker'],
    },
    rendererFamily: 'data',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `아이템 리스트 "${txt(n, 'title', '목록')}"`
        : `Structured item list "${txt(n, 'title', 'List')}"`,
  },
  {
    type: 'data-master-detail',
    name: 'Master-Detail Split View',
    koName: '마스터-디테일 리스트',
    category: 'data',
    description: '좌측 항목 선택 시 우측 상세 패널이 갱신되는 인박스/CRM 패턴',
    tags: ['master', 'detail', 'inbox', 'split', '마스터디테일', '인박스'],
    defaultSize: { width: 760, height: 380 },
    minSize: { width: 360, height: 220 },
    variants: [{ id: 'default', label: '표준 2단' }],
    defaultVariant: 'default',
    defaultProps: { title: '고객 문의 인박스' },
    composability: {
      providesTags: ['DATA_WIDGET'],
      acceptsStateLayers: true,
      acceptsAttachments: true,
    },
    rendererFamily: 'data',
    semanticSummary: (_, l) =>
      l === 'ko'
        ? '좌측 목록 + 우측 상세 마스터-디테일 뷰'
        : 'Master-Detail split list and detail view',
  },
  {
    type: 'data-tree-view',
    name: 'Hierarchical Tree View',
    koName: '계층 트리 뷰',
    category: 'data',
    description: '폴더·카테고리·레이어 탐색용 접이식 트리 목록',
    tags: ['tree', 'folder', 'hierarchy', 'explorer', '트리', '폴더'],
    defaultSize: { width: 260, height: 280 },
    minSize: { width: 170, height: 140 },
    variants: [{ id: 'files', label: '파일/폴더 트리' }],
    defaultVariant: 'files',
    defaultProps: { title: '프로젝트 탐색기' },
    composability: { providesTags: ['DATA_WIDGET', 'NAV_ITEM'], acceptsAttachments: true },
    rendererFamily: 'data',
    semanticSummary: (_, l) =>
      l === 'ko' ? '접이식 계층 트리 뷰' : 'Collapsible hierarchical tree view',
  },
  {
    type: 'data-timeline',
    name: 'Activity Timeline',
    koName: '액티비티 타임라인',
    category: 'data',
    description: '시간순 이벤트·배포·히스토리 로그를 보여주는 수직 타임라인',
    tags: ['timeline', 'activity', 'log', 'history', '타임라인', '히스토리', '활동'],
    defaultSize: { width: 340, height: 300 },
    minSize: { width: 220, height: 150 },
    variants: [{ id: 'vertical', label: '수직 타임라인' }],
    defaultVariant: 'vertical',
    defaultProps: { title: '최근 활동 로그' },
    inspectorFields: [{ key: 'title', label: '제목', type: 'text' }],
    composability: {
      providesTags: ['DATA_WIDGET'],
      acceptsStateLayers: true,
      acceptsAttachments: true,
    },
    rendererFamily: 'data',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `액티비티 타임라인 "${txt(n, 'title', '활동 로그')}"`
        : `Vertical activity timeline`,
  },
  {
    type: 'data-accordion',
    name: 'Accordion / FAQ Collapse',
    koName: '아코디언 / 접이식 패널',
    category: 'data',
    description:
      '클릭해 펼치고 접을 수 있는 점진적 공개(Progressive Disclosure) 패널 (Play 모드 동작)',
    tags: ['accordion', 'faq', 'collapse', 'disclosure', '아코디언', '접이식'],
    defaultSize: { width: 460, height: 220 },
    minSize: { width: 240, height: 120 },
    variants: [
      { id: 'bordered', label: '보더형' },
      { id: 'separated', label: '분리 카드형' },
    ],
    defaultVariant: 'bordered',
    defaultProps: {
      items:
        'AI 프롬프트는 어떻게 생성되나요?,모바일 반응형도 지원하나요?,팀원과 프로젝트를 공유할 수 있나요?',
    },
    inspectorFields: [{ key: 'items', label: '질문/제목 목록 (쉼표)', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'data',
    semanticSummary: (_, l) => (l === 'ko' ? '접이식 아코디언 패널' : 'Expandable accordion panel'),
  },
  {
    type: 'data-profile-card',
    name: 'User Profile Card',
    koName: '유저 프로필 카드',
    category: 'data',
    description: '아바타·이름·역할·핵심 지표·팔로우/메시지 버튼이 포함된 프로필 카드',
    tags: ['profile', 'user', 'avatar', 'account', '프로필', '유저'],
    defaultSize: { width: 300, height: 168 },
    minSize: { width: 200, height: 110 },
    variants: [
      { id: 'horizontal', label: '가로형' },
      { id: 'centered', label: '중앙 정렬' },
    ],
    defaultVariant: 'horizontal',
    defaultProps: {
      name: '김지현',
      role: 'Lead Product Designer',
      meta: '프로젝트 18 · 팔로워 1.2k',
    },
    inspectorFields: [
      { key: 'name', label: '이름', type: 'text' },
      { key: 'role', label: '역할', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['data-badge', 'btn-primary'],
    },
    rendererFamily: 'data',
    semanticSummary: (n, l) =>
      l === 'ko' ? `유저 프로필 카드 (${txt(n, 'name', '사용자')})` : `User profile card`,
  },
  {
    type: 'data-avatar-stack',
    name: 'Avatar / Collaborator Stack',
    koName: '아바타 스택',
    category: 'data',
    description: '겹쳐진 참여자 아바타 그룹 + 잔여 카운트 (Navbar 우측이나 카드 헤더에 결합 가능)',
    tags: ['avatar', 'users', 'team', 'collaborators', '아바타', '팀원'],
    defaultSize: { width: 160, height: 42 },
    minSize: { width: 90, height: 32 },
    variants: [
      { id: 'stack', label: '겹침 스택' },
      { id: 'single-status', label: '단일+온라인 점' },
    ],
    defaultVariant: 'stack',
    defaultProps: { extra: '+5' },
    composability: {
      providesTags: ['DECORATOR_BADGE', 'NAV_ITEM', 'INLINE_ACTION'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['data-badge', 'overlay-popover'],
    },
    rendererFamily: 'data',
    semanticSummary: (_, l) =>
      l === 'ko' ? '참여자 아바타 스택' : 'Overlapping collaborator avatar stack',
  },
  {
    type: 'data-badge',
    name: 'Status Badge / Tag Chip',
    koName: '상태 배지 / 알림 칩',
    category: 'data',
    description: '상태·카테고리·신규 알림 표시 배지 (다른 블록 위에 드롭하면 우상단에 찰싹 부착!)',
    tags: ['badge', 'chip', 'tag', 'pill', 'status', 'dot', '배지', '태그', '칩', '알림점'],
    defaultSize: { width: 96, height: 28 },
    minSize: { width: 48, height: 22 },
    variants: [
      { id: 'accent', label: '강조 배지' },
      { id: 'success', label: '성공/활성' },
      { id: 'warning', label: '주의/대기' },
      { id: 'destructive', label: '긴급/알림' },
    ],
    defaultVariant: 'success',
    defaultProps: { label: 'Live' },
    inspectorFields: [{ key: 'label', label: '배지 문구', type: 'text' }],
    composability: { providesTags: ['DECORATOR_BADGE'], acceptsAttachments: false },
    rendererFamily: 'data',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `상태 배지 "${txt(n, 'label', 'Live')}" (${n.variant})`
        : `Status badge "${txt(n, 'label', 'Live')}"`,
  },
  {
    type: 'data-media-card',
    name: 'Media Content Card',
    koName: '미디어 콘텐츠 카드',
    category: 'data',
    description: '상단 썸네일 + 카테고리 태그 + 제목 + 메타가 구성된 범용 아티클/코스 카드',
    tags: ['media', 'article', 'blog', 'card', '썸네일카드', '콘텐츠카드'],
    defaultSize: { width: 300, height: 280 },
    minSize: { width: 200, height: 180 },
    variants: [
      { id: 'vertical', label: '세로 카드' },
      { id: 'horizontal', label: '가로 카드' },
    ],
    defaultVariant: 'vertical',
    defaultProps: {
      tag: 'DESIGN SYSTEM',
      title: '컴포넌트 기반 AI 설계 가이드',
      meta: '5분 읽기 · 오늘',
    },
    inspectorFields: [
      { key: 'tag', label: '카테고리 태그', type: 'text' },
      { key: 'title', label: '제목', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
    },
    rendererFamily: 'data',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `미디어 콘텐츠 카드 "${txt(n, 'title', '')}"`
        : `Media content card "${txt(n, 'title', '')}"`,
  },
  {
    type: 'data-calendar',
    name: 'Calendar Month Grid',
    koName: '캘린더 / 일정 그리드',
    category: 'data',
    description: '월간 일정·예약·마감일을 한눈에 보여주는 달력 위젯',
    tags: ['calendar', 'schedule', 'month', 'booking', '캘린더', '달력', '일정'],
    defaultSize: { width: 340, height: 300 },
    minSize: { width: 240, height: 220 },
    variants: [
      { id: 'compact', label: '미니 달력' },
      { id: 'events', label: '일정 배지 포함' },
    ],
    defaultVariant: 'events',
    defaultProps: { month: '2026년 11월' },
    composability: {
      providesTags: ['DATA_WIDGET'],
      acceptsStateLayers: true,
      acceptsAttachments: true,
    },
    rendererFamily: 'data',
    semanticSummary: (n, l) =>
      l === 'ko' ? `월간 캘린더 위젯 (${txt(n, 'month', '2026년 11월')})` : `Monthly calendar grid`,
  },
  {
    type: 'data-code-block',
    name: 'Code / Diff Viewer',
    koName: '코드 / Diff 뷰어',
    category: 'data',
    description: '구문 강조·복사 버튼·라인 번호를 갖춘 개발자용 코드/Diff 패널',
    tags: ['code', 'diff', 'snippet', 'developer', '코드', '스니펫'],
    defaultSize: { width: 460, height: 210 },
    minSize: { width: 240, height: 120 },
    variants: [
      { id: 'code', label: '코드 스니펫' },
      { id: 'diff', label: 'Git Diff' },
    ],
    defaultVariant: 'code',
    defaultProps: { filename: 'AppShell.tsx', lang: 'TypeScript' },
    inspectorFields: [{ key: 'filename', label: '파일명', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'data',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `코드 뷰어 (${txt(n, 'filename', 'code.tsx')}, ${n.variant})`
        : `Code/Diff viewer (${txt(n, 'filename', 'code.tsx')})`,
  },
];
