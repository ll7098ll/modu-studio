import type { CatalogItem, SandboxNode } from '@/types/studio';

const txt = (node: SandboxNode, key: string, fallback: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fallback;

export const EXPERIENCE_CATALOG_ITEMS: CatalogItem[] = [
  // =========================================================================
  // 10. MEDIA, SOCIAL & GEO (8)
  // =========================================================================
  {
    type: 'media-image',
    name: 'Image / Illustration Frame',
    koName: '이미지 플레이스홀더',
    category: 'media',
    description: '비율·캡션·배지 부착이 자유로운 시각 미디어 프레임',
    tags: ['image', 'photo', 'media', 'placeholder', '이미지', '사진'],
    defaultSize: { width: 360, height: 220 },
    minSize: { width: 80, height: 60 },
    variants: [
      { id: 'landscape', label: '가로형' },
      { id: 'hero-mock', label: '앱 목업 일러스트' },
    ],
    defaultVariant: 'landscape',
    defaultProps: { caption: '16:9 Product Visual' },
    inspectorFields: [{ key: 'caption', label: '이미지 설명/프롬프트', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'media',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `이미지 프레임 ("${txt(n, 'caption', 'Visual')}")`
        : `Image placeholder ("${txt(n, 'caption', 'Visual')}")`,
  },
  {
    type: 'media-video-player',
    name: 'Video Player Frame',
    koName: '비디오 플레이어',
    category: 'media',
    description: '재생 버튼·타임라인 스크러버·볼륨·전체화면 컨트롤이 포함된 영상 플레이어',
    tags: ['video', 'player', 'media', 'youtube', '비디오', '동영상', '플레이어'],
    defaultSize: { width: 480, height: 280 },
    minSize: { width: 240, height: 150 },
    variants: [{ id: 'default', label: '표준 플레이어' }],
    defaultVariant: 'default',
    defaultProps: { title: '제품 데모 영상 · 02:45' },
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'media',
    semanticSummary: (n, l) =>
      l === 'ko' ? `비디오 플레이어 ("${txt(n, 'title', '')}")` : `Video player frame`,
  },
  {
    type: 'media-audio-player',
    name: 'Audio / Podcast Player',
    koName: '오디오 / 팟캐스트 플레이어',
    category: 'media',
    description: '커버 썸네일·트랙 정보·재생/스킵·파형 바가 포함된 오디오 바',
    tags: ['audio', 'podcast', 'music', 'player', '오디오', '음악', '팟캐스트'],
    defaultSize: { width: 380, height: 92 },
    minSize: { width: 240, height: 72 },
    variants: [{ id: 'bar', label: '컴팩트 바' }],
    defaultVariant: 'bar',
    defaultProps: { title: 'EP.14 AI 시대의 디자인 시스템', artist: 'Design Cast · 14:20 / 32:00' },
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'media',
    semanticSummary: (_, l) =>
      l === 'ko' ? '오디오/팟캐스트 플레이어 바' : 'Audio / podcast player bar',
  },
  {
    type: 'media-gallery',
    name: 'Photo Masonry Gallery',
    koName: '포토 갤러리 그리드',
    category: 'media',
    description: '여러 장의 이미지를 비대칭 타일로 배치한 미디어 갤러리',
    tags: ['gallery', 'masonry', 'photos', 'grid', '갤러리', '사진첩'],
    defaultSize: { width: 520, height: 280 },
    minSize: { width: 240, height: 160 },
    variants: [{ id: 'bento', label: '벤토 갤러리' }],
    defaultVariant: 'bento',
    defaultProps: {},
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
    },
    rendererFamily: 'media',
    semanticSummary: (_, l) => (l === 'ko' ? '미디어 포토 갤러리 그리드' : 'Photo gallery grid'),
  },
  {
    type: 'media-social-post',
    name: 'Social Post Card',
    koName: '소셜 피드 포스트',
    category: 'media',
    description: '작성자·본문·첨부 미디어·좋아요/댓글/공유 액션 바 포함 SNS 카드',
    tags: ['social', 'post', 'feed', 'sns', '소셜', '피드', '게시글'],
    defaultSize: { width: 440, height: 250 },
    minSize: { width: 260, height: 160 },
    variants: [{ id: 'card', label: '미디어 포함 포스트' }],
    defaultVariant: 'card',
    defaultProps: {
      author: '박서준 · @seojun',
      body: '오늘 성수동 팝업 공간 다녀왔는데 동선부터 조명, 시그니처 메뉴까지 디테일이 정말 인상적이었어요.',
    },
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['media-comment-thread'],
    },
    rendererFamily: 'media',
    semanticSummary: (_, l) =>
      l === 'ko'
        ? '소셜 피드 포스트 카드 (좋아요/댓글/공유 포함)'
        : 'Social post card with engagement actions',
  },
  {
    type: 'media-comment-thread',
    name: 'Comment Thread',
    koName: '댓글 스레드',
    category: 'media',
    description: '중첩 답글과 빠른 댓글 입력창이 포함된 협업/커뮤니티 댓글 목록',
    tags: ['comments', 'thread', 'discussion', 'reply', '댓글', '스레드'],
    defaultSize: { width: 420, height: 230 },
    minSize: { width: 240, height: 140 },
    variants: [{ id: 'nested', label: '답글 중첩형' }],
    defaultVariant: 'nested',
    defaultProps: { title: '댓글 12개' },
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsStateLayers: true },
    rendererFamily: 'media',
    semanticSummary: (_, l) =>
      l === 'ko' ? '중첩 댓글 스레드 및 입력창' : 'Nested comment thread with reply box',
  },
  {
    type: 'media-video-call',
    name: 'Video Call Participant Grid',
    koName: '화상 회의 그리드',
    category: 'media',
    description: '참여자 비디오 타일과 하단 마이크/카메라/화면공유 컨트롤 바',
    tags: ['video call', 'zoom', 'meet', 'conference', '화상회의', '미팅'],
    defaultSize: { width: 580, height: 340 },
    minSize: { width: 280, height: 200 },
    variants: [{ id: '2x2', label: '2×2 참여자 그리드' }],
    defaultVariant: '2x2',
    defaultProps: { room: '디자인 리뷰 위클리 (4명)' },
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'media',
    semanticSummary: (_, l) =>
      l === 'ko'
        ? '화상 회의 참여자 타일 그리드 + 콜 컨트롤 바'
        : 'Video call grid with call controls',
  },
  {
    type: 'media-map-explorer',
    name: 'Interactive Map Explorer',
    koName: '지도 탐색기 (핀 포함)',
    category: 'media',
    description:
      '가격/위치 핀·줌 컨트롤·현재 지역 재검색 버튼이 포함된 지도 탐색 뷰 (리스트와 합체 가능!)',
    tags: ['map', 'geo', 'location', 'airbnb', 'pins', '지도', '위치', '탐색'],
    defaultSize: { width: 480, height: 340 },
    minSize: { width: 240, height: 180 },
    variants: [{ id: 'pins', label: '가격 핀 지도' }],
    defaultVariant: 'pins',
    defaultProps: { location: '서울 성수동 주변 · 24개 장소' },
    inspectorFields: [{ key: 'location', label: '지역명', type: 'text' }],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
      recommendedAddons: ['commerce-product-card', 'overlay-popover'],
    },
    rendererFamily: 'media',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `인터랙티브 지도 탐색기 (${txt(n, 'location', '지도')})`
        : `Interactive map explorer with location pins`,
  },

  // =========================================================================
  // 11. OVERLAYS, SHEETS & SYSTEM STATES (12)
  // =========================================================================
  {
    type: 'overlay-modal',
    name: 'Modal Dialog',
    koName: '모달 다이얼로그',
    category: 'overlays',
    description: '버튼/카드 위에 드롭하면 클릭 트리거가 자동 결합되는 중앙 모달 창',
    tags: ['modal', 'dialog', 'popup', 'overlay', '모달', '다이얼로그', '팝업'],
    defaultSize: { width: 440, height: 280 },
    minSize: { width: 260, height: 160 },
    isContainer: true,
    defaultContainerMode: 'auto-col',
    variants: [
      { id: 'form', label: '폼/액션 모달' },
      { id: 'confirm', label: '확인 모달' },
    ],
    defaultVariant: 'form',
    defaultProps: {
      title: '새 프로젝트 생성',
      subtitle: '프로젝트 이름과 기본 템플릿을 선택하세요.',
      confirm: '생성하기',
    },
    inspectorFields: [
      { key: 'title', label: '모달 제목', type: 'text' },
      { key: 'confirm', label: '확인 버튼', type: 'text' },
    ],
    composability: {
      providesTags: ['OVERLAY_PANEL', 'ANY_CONTENT'],
      sockets: [
        {
          key: 'body',
          label: '모달 본문에 위젯/폼 넣기',
          acceptsTags: ['FORM_FIELD', 'DATA_WIDGET', 'ANY_CONTENT'],
          flow: 'col',
        },
        {
          key: 'footer',
          label: '모달 푸터 액션',
          acceptsTags: ['INLINE_ACTION'],
          maxItems: 2,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
      recommendedAddons: ['input-text', 'input-select', 'btn-primary'],
    },
    rendererFamily: 'overlays',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `모달 다이얼로그 "${txt(n, 'title', '모달')}"`
        : `Modal Dialog "${txt(n, 'title', 'Modal')}"`,
  },
  {
    type: 'overlay-confirm-dialog',
    name: 'Destructive Confirm Alert',
    koName: '삭제/위험 확인 경고창',
    category: 'overlays',
    description: '비가역적 작업(삭제/해지) 전 안전 확인을 요청하는 Alert Dialog',
    tags: ['confirm', 'alert', 'delete', 'warning', '확인창', '삭제경고'],
    defaultSize: { width: 380, height: 186 },
    minSize: { width: 260, height: 140 },
    variants: [{ id: 'destructive', label: '위험 작업 확인' }],
    defaultVariant: 'destructive',
    defaultProps: {
      title: '정말 삭제하시겠습니까?',
      body: '삭제된 프로젝트와 스냅샷은 복구할 수 없습니다.',
      cta: '영구 삭제',
    },
    composability: { providesTags: ['OVERLAY_PANEL'], acceptsAttachments: true },
    rendererFamily: 'overlays',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `위험 확인 Alert Dialog ("${txt(n, 'title', '')}")`
        : `Destructive confirmation AlertDialog`,
  },
  {
    type: 'overlay-drawer',
    name: 'Slide-over Side Drawer',
    koName: '슬라이드 사이드 드로어',
    category: 'overlays',
    description: '테이블 행이나 버튼에 드롭해 상세 보기·필터 편집용 우측 슬라이드 패널 결합',
    tags: ['drawer', 'sheet', 'slideover', 'panel', '드로어', '사이드패널'],
    defaultSize: { width: 380, height: 500 },
    minSize: { width: 260, height: 240 },
    isContainer: true,
    defaultContainerMode: 'auto-col',
    variants: [{ id: 'right', label: '우측 슬라이드' }],
    defaultVariant: 'right',
    defaultProps: { title: '항목 상세 정보', subtitle: 'ID #ORD-2049' },
    inspectorFields: [{ key: 'title', label: '드로어 제목', type: 'text' }],
    composability: {
      providesTags: ['OVERLAY_PANEL', 'ANY_CONTENT'],
      sockets: [
        { key: 'body', label: '드로어 본문 영역', acceptsTags: ['ANY_CONTENT'], flow: 'col' },
        {
          key: 'footer',
          label: '하단 고정 액션',
          acceptsTags: ['INLINE_ACTION'],
          maxItems: 2,
          flow: 'row',
        },
      ],
      acceptsAttachments: true,
    },
    rendererFamily: 'overlays',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `우측 슬라이드 드로어 "${txt(n, 'title', '상세')}"`
        : `Right slide-over drawer "${txt(n, 'title', 'Details')}"`,
  },
  {
    type: 'overlay-bottom-sheet',
    name: 'Mobile Bottom Sheet (Detents)',
    koName: '모바일 바텀 시트',
    category: 'overlays',
    description: '드래그 핸들과 높이 스냅 단계(25%/50%/90% Detent)가 표기된 모바일 시트',
    tags: ['bottom sheet', 'mobile', 'detent', 'drawer', '바텀시트', '모바일시트'],
    defaultSize: { width: 374, height: 300 },
    minSize: { width: 260, height: 160 },
    isContainer: true,
    defaultContainerMode: 'auto-col',
    variants: [
      { id: 'half', label: '50% 하프 시트' },
      { id: 'full', label: '90% 확장 시트' },
    ],
    defaultVariant: 'half',
    defaultProps: { title: '송금할 계좌 선택', detents: '25% / 50% / 90%' },
    inspectorFields: [{ key: 'title', label: '시트 제목', type: 'text' }],
    composability: {
      providesTags: ['OVERLAY_PANEL', 'ANY_CONTENT'],
      sockets: [
        { key: 'body', label: '바텀 시트 내부에 넣기', acceptsTags: ['ANY_CONTENT'], flow: 'col' },
      ],
      acceptsAttachments: true,
    },
    rendererFamily: 'overlays',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `모바일 바텀 시트 "${txt(n, 'title', '')}" (Detents: ${txt(n, 'detents', '50%/90%')})`
        : `Mobile Bottom Sheet with detents (${txt(n, 'detents', '50%/90%')})`,
  },
  {
    type: 'overlay-command-palette',
    name: 'Command Palette (⌘K)',
    koName: '커맨드 팔레트 (⌘K)',
    category: 'overlays',
    description: '키보드 중심 파워유저용 즉시 검색·명령 실행 모달',
    tags: ['command', 'palette', 'spotlight', 'cmdk', '커맨드팔레트', '단축키'],
    defaultSize: { width: 480, height: 300 },
    minSize: { width: 280, height: 180 },
    variants: [{ id: 'default', label: '표준 ⌘K' }],
    defaultVariant: 'default',
    defaultProps: { placeholder: '명령어 또는 화면 이동 검색...' },
    composability: { providesTags: ['OVERLAY_PANEL', 'NAV_ITEM'], acceptsAttachments: true },
    rendererFamily: 'overlays',
    semanticSummary: (_, l) =>
      l === 'ko' ? '키보드 커맨드 팔레트 (⌘K)' : 'Keyboard Command Palette (Cmd+K)',
  },
  {
    type: 'overlay-popover',
    name: 'Anchored Popover Card',
    koName: '팝오버 카드',
    category: 'overlays',
    description: '버튼·필터 위에 드롭하면 클릭 앵커 오버레이로 자동 연결되는 팝오버',
    tags: ['popover', 'floating', 'anchor', 'card', '팝오버'],
    defaultSize: { width: 270, height: 170 },
    minSize: { width: 170, height: 100 },
    isContainer: true,
    defaultContainerMode: 'auto-col',
    variants: [{ id: 'default', label: '표준 팝오버' }],
    defaultVariant: 'default',
    defaultProps: { title: '빠른 필터 설정', body: '표시할 컬럼과 정렬 기준을 선택하세요.' },
    composability: {
      providesTags: ['OVERLAY_PANEL'],
      sockets: [
        {
          key: 'body',
          label: '팝오버 내용',
          acceptsTags: ['FORM_FIELD', 'INLINE_ACTION'],
          flow: 'col',
        },
      ],
    },
    rendererFamily: 'overlays',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `앵커 팝오버 "${txt(n, 'title', '팝오버')}"`
        : `Anchored popover "${txt(n, 'title', 'Popover')}"`,
  },
  {
    type: 'overlay-dropdown',
    name: 'Dropdown / Context Menu',
    koName: '드롭다운 / 컨텍스트 메뉴',
    category: 'overlays',
    description: '액션 버튼·테이블 행에 결합하는 단축키 포함 메뉴 목록',
    tags: ['dropdown', 'context menu', 'menu', 'actions', '드롭다운', '메뉴'],
    defaultSize: { width: 210, height: 184 },
    minSize: { width: 140, height: 110 },
    variants: [{ id: 'default', label: '아이콘+단축키' }],
    defaultVariant: 'default',
    defaultProps: { items: '편집하기|⌘E,복제하기|⌘D,링크 복사|⌘L,삭제하기|⌫' },
    inspectorFields: [{ key: 'items', label: '메뉴 (라벨|단축키, 쉼표)', type: 'text' }],
    composability: { providesTags: ['OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'overlays',
    semanticSummary: (_, l) =>
      l === 'ko' ? '드롭다운/컨텍스트 액션 메뉴' : 'Dropdown / context action menu',
  },
  {
    type: 'overlay-tooltip',
    name: 'Tooltip Bubble',
    koName: '툴팁 말풍선',
    category: 'overlays',
    description: '버튼·아이콘 위에 드롭하면 호버(Hover) 도움말로 자동 결합되는 툴팁',
    tags: ['tooltip', 'hint', 'hover', '툴팁', '도움말'],
    defaultSize: { width: 180, height: 38 },
    minSize: { width: 96, height: 28 },
    variants: [{ id: 'dark', label: '고대비 다크' }],
    defaultVariant: 'dark',
    defaultProps: { text: '클릭하여 필터 초기화 (R)' },
    inspectorFields: [{ key: 'text', label: '툴팁 내용', type: 'text' }],
    composability: { providesTags: ['OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'overlays',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `호버 툴팁 ("${txt(n, 'text', '')}")`
        : `Hover tooltip ("${txt(n, 'text', '')}")`,
  },
  {
    type: 'overlay-toast',
    name: 'Toast Notification Stack',
    koName: '토스트 알림 스택',
    category: 'overlays',
    description: '저장·복사·실행취소 피드백을 제공하는 일시적 토스트 배너',
    tags: ['toast', 'snackbar', 'notification', 'feedback', '토스트', '피드백'],
    defaultSize: { width: 320, height: 64 },
    minSize: { width: 200, height: 48 },
    variants: [
      { id: 'success', label: '성공 토스트' },
      { id: 'undo', label: '실행 취소 버튼 포함' },
      { id: 'error', label: '에러 토스트' },
    ],
    defaultVariant: 'undo',
    defaultProps: { title: '변경 사항이 저장되었습니다', action: '실행 취소' },
    inspectorFields: [{ key: 'title', label: '메시지', type: 'text' }],
    composability: { providesTags: ['OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'overlays',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `토스트 알림 (${n.variant}: "${txt(n, 'title', '')}")`
        : `Toast notification (${n.variant})`,
  },
  {
    type: 'overlay-alert-banner',
    name: 'Inline Alert / Status Banner',
    koName: '인라인 알림 / 에러 배너',
    category: 'overlays',
    description: '안내·주의·에러 상태 배너 (데이터 블록 위에 드롭하면 Error 상태 레이어로 결합!)',
    tags: ['alert', 'banner', 'error', 'warning', 'info', '알림배너', '에러', '경고'],
    defaultSize: { width: 560, height: 68 },
    minSize: { width: 220, height: 48 },
    variants: [
      { id: 'info', label: '정보 안내' },
      { id: 'warning', label: '주의 경고' },
      { id: 'error', label: '에러 + 재시도' },
    ],
    defaultVariant: 'error',
    defaultProps: {
      title: '데이터를 불러오지 못했습니다',
      detail: '네트워크 연결을 확인하고 다시 시도해주세요.',
      action: '다시 시도',
    },
    inspectorFields: [{ key: 'title', label: '알림 제목', type: 'text' }],
    composability: { providesTags: ['STATE_LAYER', 'ANY_CONTENT'], acceptsAttachments: false },
    rendererFamily: 'overlays',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `인라인 알림 배너 (${n.variant}: "${txt(n, 'title', '')}")`
        : `Inline alert banner (${n.variant})`,
  },
  {
    type: 'overlay-empty-state',
    name: 'Empty State Placeholder',
    koName: '빈 화면 (Empty State)',
    category: 'overlays',
    description:
      '데이터가 없을 때의 안내+CTA (테이블/차트/리스트 위에 드롭하면 Empty 상태 레이어로 결합!)',
    tags: ['empty', 'zero state', 'blank', 'state', '빈화면', '데이터없음'],
    defaultSize: { width: 420, height: 220 },
    minSize: { width: 200, height: 140 },
    variants: [{ id: 'centered', label: '아이콘+CTA 중앙형' }],
    defaultVariant: 'centered',
    defaultProps: {
      title: '아직 등록된 항목이 없습니다',
      subtitle: '첫 번째 데이터를 추가하거나 템플릿을 불러오세요.',
      cta: '첫 항목 만들기',
    },
    inspectorFields: [
      { key: 'title', label: '빈 상태 제목', type: 'text' },
      { key: 'cta', label: '액션 버튼', type: 'text' },
    ],
    composability: {
      providesTags: ['STATE_LAYER', 'DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: false,
    },
    rendererFamily: 'overlays',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `Empty State ("${txt(n, 'title', '')}", CTA: "${txt(n, 'cta', '')}")`
        : `Empty State ("${txt(n, 'title', '')}")`,
  },
  {
    type: 'overlay-skeleton',
    name: 'Loading Skeleton Block',
    koName: '로딩 스켈레톤 상태',
    category: 'overlays',
    description:
      'CLS 방지 로딩 스켈레톤 (테이블/차트/카드 위에 드롭하면 Loading 상태 레이어로 결합!)',
    tags: ['skeleton', 'loading', 'shimmer', 'state', '스켈레톤', '로딩'],
    defaultSize: { width: 400, height: 180 },
    minSize: { width: 160, height: 80 },
    variants: [
      { id: 'card', label: '카드 스켈레톤' },
      { id: 'rows', label: '리스트/테이블 행' },
    ],
    defaultVariant: 'rows',
    defaultProps: { label: 'Loading Skeleton (CLS=0)' },
    composability: { providesTags: ['STATE_LAYER', 'ANY_CONTENT'], acceptsAttachments: false },
    rendererFamily: 'overlays',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `로딩 스켈레톤 (${n.variant}, 레이아웃 시프트 방지)`
        : `Loading skeleton (${n.variant}, CLS-safe)`,
  },

  // =========================================================================
  // 12. UX SANDBOX STICKERS & BLUEPRINT ANNOTATIONS (12 ★)
  // =========================================================================
  {
    type: 'ux-pin',
    name: 'UX Intent Pin',
    koName: 'UX 의도 핀 (📌)',
    category: 'ux',
    description:
      '비즈니스 규칙·데이터 조건·카피 의도를 꽂아두는 번호 핀 (블록 위에 드롭하면 자동 부착!)',
    tags: ['pin', 'note', 'ux', 'spec', 'annotation', '핀', '주석', '의도'],
    defaultSize: { width: 220, height: 82 },
    minSize: { width: 140, height: 56 },
    variants: [
      { id: 'data-rule', label: '데이터 규칙' },
      { id: 'ux-flow', label: 'UX 흐름' },
      { id: 'a11y', label: '접근성' },
      { id: 'copy', label: '카피 가이드' },
    ],
    defaultVariant: 'data-rule',
    defaultProps: { title: '실시간 갱신 규칙', note: '30초 폴링, 증감률은 색상+화살표 병기' },
    inspectorFields: [
      { key: 'title', label: '핀 제목', type: 'text' },
      { key: 'note', label: '상세 명세', type: 'textarea' },
    ],
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `UX 핀 [${n.variant}] "${txt(n, 'title', '')}": ${txt(n, 'note', '')}`
        : `UX Pin [${n.variant}] "${txt(n, 'title', '')}": ${txt(n, 'note', '')}`,
  },
  {
    type: 'ux-sticky-note',
    name: 'UX Sticky Note',
    koName: 'UX 포스트잇 메모',
    category: 'ux',
    description: '화면 여백이나 컴포넌트 옆에 기획 의도·제약조건을 적는 자유 메모지',
    tags: ['sticky', 'note', 'memo', 'comment', '메모', '포스트잇'],
    defaultSize: { width: 220, height: 140 },
    minSize: { width: 140, height: 90 },
    variants: [
      { id: 'amber', label: '앰버 메모' },
      { id: 'blue', label: '블루 스펙' },
      { id: 'emerald', label: '그린 체크' },
    ],
    defaultVariant: 'amber',
    defaultProps: {
      title: '기획 의도 메모',
      note: '첫 방문 사용자에게는 온보딩 툴팁이 먼저 노출되어야 합니다.',
    },
    inspectorFields: [
      { key: 'title', label: '제목', type: 'text' },
      { key: 'note', label: '메모 내용', type: 'textarea' },
    ],
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `UX 메모 "${txt(n, 'title', '')}": ${txt(n, 'note', '')}`
        : `UX Sticky Note: ${txt(n, 'note', '')}`,
  },
  {
    type: 'ux-gesture-sticker',
    name: 'Touch / Pointer Gesture Sticker',
    koName: '제스처 스티커 (스와이프/롱프레스)',
    category: 'ux',
    description: '블록 위에 붙여 스와이프 삭제·당겨서 새로고침·롱프레스·드래그 정렬 UX를 선언',
    tags: [
      'gesture',
      'swipe',
      'pull to refresh',
      'long press',
      'hover',
      '제스처',
      '스와이프',
      '터치',
    ],
    defaultSize: { width: 176, height: 38 },
    minSize: { width: 110, height: 30 },
    variants: [
      { id: 'swipe-left', label: '👈 좌측 스와이프 액션' },
      { id: 'pull-refresh', label: '👇 당겨서 새로고침' },
      { id: 'long-press', label: '⏱ 롱프레스 메뉴' },
      { id: 'drag-reorder', label: '✋ 드래그 순서변경' },
      { id: 'hover-reveal', label: '🖱 호버 시 액션 노출' },
    ],
    defaultVariant: 'swipe-left',
    defaultProps: { detail: '좌측 스와이프로 보관/삭제 버튼 노출' },
    inspectorFields: [{ key: 'detail', label: '제스처 동작 설명', type: 'text' }],
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `UX 제스처 [${n.variant}]: ${txt(n, 'detail', '')}`
        : `UX Gesture [${n.variant}]: ${txt(n, 'detail', '')}`,
  },
  {
    type: 'ux-motion-badge',
    name: 'Motion & Transition Sticker',
    koName: '모션 / 트랜지션 스티커',
    category: 'ux',
    description: '스프링 물리·공유 요소 모핑·스티키 축소·낙관적 UI 패턴을 컴포넌트에 부착',
    tags: ['motion', 'animation', 'spring', 'morph', 'optimistic', '모션', '애니메이션', '전환'],
    defaultSize: { width: 186, height: 38 },
    minSize: { width: 110, height: 30 },
    variants: [
      { id: 'spring', label: '⚡ Spring Physics' },
      { id: 'morph', label: '🔄 Shared Element Morph' },
      { id: 'sticky-shrink', label: '📌 Scroll Sticky Shrink' },
      { id: 'optimistic', label: '🚀 Optimistic UI' },
      { id: 'progressive', label: '📂 Progressive Disclosure' },
    ],
    defaultVariant: 'spring',
    defaultProps: { detail: 'power2.out 220ms 부드러운 안착 (reduced-motion 대응)' },
    inspectorFields: [{ key: 'detail', label: '모션 상세', type: 'text' }],
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `UX 모션/패턴 [${n.variant}]: ${txt(n, 'detail', '')}`
        : `Motion/Pattern [${n.variant}]: ${txt(n, 'detail', '')}`,
  },
  {
    type: 'ux-haptic-tag',
    name: 'Haptic / Feedback Cue Tag',
    koName: '햅틱 / 피드백 태그',
    category: 'ux',
    description: '모바일 터치 시 Light Tap·Rigid Impact·성공 햅틱 피드백 명시',
    tags: ['haptic', 'tactile', 'feedback', 'mobile', '햅틱', '진동'],
    defaultSize: { width: 152, height: 34 },
    minSize: { width: 100, height: 28 },
    variants: [
      { id: 'light', label: 'Light Tap' },
      { id: 'rigid', label: 'Rigid Impact' },
      { id: 'success', label: 'Success Pulse' },
    ],
    defaultVariant: 'light',
    defaultProps: { detail: '토글/선택 확정 시 가벼운 햅틱' },
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko' ? `햅틱 피드백 [${n.variant}]` : `Haptic feedback [${n.variant}]`,
  },
  {
    type: 'ux-focal-ring',
    name: 'Visual Hierarchy Priority Tag',
    koName: '시선 우선순위 배지 (#1/#2)',
    category: 'ux',
    description: 'AI가 화면에서 가장 먼저 눈에 띄게(Focal Point) 설계해야 할 순위를 지정',
    tags: ['focal', 'priority', 'hierarchy', 'attention', '시선', '우선순위', '강조'],
    defaultSize: { width: 146, height: 34 },
    minSize: { width: 92, height: 28 },
    variants: [
      { id: 'p1', label: '★ 시선 1순위' },
      { id: 'p2', label: '● 시선 2순위' },
      { id: 'p3', label: '○ 시선 3순위' },
    ],
    defaultVariant: 'p1',
    defaultProps: { label: '시선 1순위 (Focal)' },
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko' ? `시각 우선순위 강조 (${n.variant})` : `Visual focal priority (${n.variant})`,
  },
  {
    type: 'ux-fold-line',
    name: 'Above-the-Fold Guide Line',
    koName: '스크롤 폴드 가이드선',
    category: 'ux',
    description: '첫 화면(Above the Fold)에 반드시 보여야 하는 경계를 명시하는 수평 가이드',
    tags: ['fold', 'above the fold', 'viewport', 'guide', '폴드선', '첫화면'],
    defaultSize: { width: 1120, height: 26 },
    minSize: { width: 260, height: 20 },
    variants: [{ id: 'default', label: 'Above the Fold 기준선' }],
    defaultVariant: 'default',
    defaultProps: { label: '▲ Above the Fold — 핵심 가치와 Primary CTA는 이 선 위에 노출' },
    inspectorFields: [{ key: 'label', label: '가이드 문구', type: 'text' }],
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `Above-the-Fold 경계선 (Y=${n.bounds.y}px)`
        : `Above-the-Fold boundary line (Y=${n.bounds.y}px)`,
  },
  {
    type: 'ux-dimension-ruler',
    name: 'Dimension / Spacing Callout',
    koName: '치수 / 여백 콜아웃',
    category: 'ux',
    description: '특정 여백(예: 24px gap)이나 최대 폭(max-w-7xl)을 명시적으로 고정 지시',
    tags: ['ruler', 'dimension', 'spacing', 'margin', 'padding', '치수', '여백'],
    defaultSize: { width: 200, height: 30 },
    minSize: { width: 80, height: 24 },
    variants: [
      { id: 'horizontal', label: '가로 치수' },
      { id: 'vertical', label: '세로 치수' },
    ],
    defaultVariant: 'horizontal',
    defaultProps: { label: 'gap: 24px / max-w: 1200px' },
    inspectorFields: [{ key: 'label', label: '치수 명세', type: 'text' }],
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `치수/여백 제약 (${txt(n, 'label', '')})`
        : `Spacing/Dimension constraint (${txt(n, 'label', '')})`,
  },
  {
    type: 'ux-responsive-tag',
    name: 'Responsive Breakpoint Rule',
    koName: '반응형 변환 규칙 태그',
    category: 'ux',
    description: '모바일 전환 시 동작(1열 스택/드로어 접힘/가로 스크롤/숨김)을 블록에 부착',
    tags: ['responsive', 'mobile', 'breakpoint', 'stack', '반응형', '모바일규칙'],
    defaultSize: { width: 190, height: 34 },
    minSize: { width: 120, height: 28 },
    variants: [
      { id: 'stack', label: '📱 Mobile → 1열 스택' },
      { id: 'drawer', label: '📱 Mobile → 드로어 접힘' },
      { id: 'scroll-x', label: '📱 Mobile → 가로 스크롤' },
      { id: 'hide', label: '📱 Mobile → 숨김' },
    ],
    defaultVariant: 'stack',
    defaultProps: { detail: '768px 미만에서 세로 1열 전환' },
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `반응형 규칙 [${n.variant}]: ${txt(n, 'detail', '')}`
        : `Responsive rule [${n.variant}]`,
  },
  {
    type: 'ux-a11y-tag',
    name: 'Accessibility (WCAG) Spec Tag',
    koName: '접근성(WCAG) 규칙 스티커',
    category: 'ux',
    description: '포커스 트랩·스크린리더 aria-live·키보드 네비게이션 요구사항 부착',
    tags: ['a11y', 'wcag', 'accessibility', 'aria', 'keyboard', '접근성', '키보드'],
    defaultSize: { width: 186, height: 34 },
    minSize: { width: 120, height: 28 },
    variants: [
      { id: 'keyboard', label: '⌨️ 키보드 포커스 트랩' },
      { id: 'aria-live', label: '🔊 aria-live 실시간 알림' },
      { id: 'contrast', label: '👁 고대비 4.5:1 필수' },
    ],
    defaultVariant: 'keyboard',
    defaultProps: { detail: 'Tab 순환 + Esc 닫기 지원' },
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `접근성 요구 [${n.variant}]: ${txt(n, 'detail', '')}`
        : `Accessibility spec [${n.variant}]`,
  },
  {
    type: 'ux-persona-badge',
    name: 'User Persona / Context Card',
    koName: '페르소나 / 사용 맥락 카드',
    category: 'ux',
    description: '이 화면을 쓰는 핵심 사용자와 사용 환경(이동 중/업무 데스크 등)을 캔버스에 명시',
    tags: ['persona', 'user', 'context', 'journey', '페르소나', '타겟유저'],
    defaultSize: { width: 250, height: 96 },
    minSize: { width: 180, height: 72 },
    variants: [{ id: 'default', label: '유저 컨텍스트' }],
    defaultVariant: 'default',
    defaultProps: {
      persona: '바쁜 PM / 프로덕트 디자이너',
      context: '데스크톱에서 5분 내 기획 시안 조립',
    },
    inspectorFields: [
      { key: 'persona', label: '타겟 페르소나', type: 'text' },
      { key: 'context', label: '사용 맥락', type: 'text' },
    ],
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `타겟 페르소나: ${txt(n, 'persona', '')} (${txt(n, 'context', '')})`
        : `Target Persona: ${txt(n, 'persona', '')}`,
  },
  {
    type: 'ux-state-matrix-note',
    name: 'State Transition Spec Card',
    koName: '상태 전환 미니 명세표',
    category: 'ux',
    description: 'Idle → Loading → Success / Error 상태 머신 전이 규칙을 캔버스에 직접 배치',
    tags: ['state machine', 'transition', 'flow', 'logic', '상태머신', '상태전환'],
    defaultSize: { width: 270, height: 112 },
    minSize: { width: 190, height: 80 },
    variants: [{ id: 'default', label: '상태 전이 카드' }],
    defaultVariant: 'default',
    defaultProps: {
      title: '상태 머신 흐름',
      flow: 'Idle → Loading(Skeleton) → Success / Error(Retry)',
    },
    inspectorFields: [{ key: 'flow', label: '상태 전이 흐름', type: 'text' }],
    composability: { providesTags: ['UX_STICKER'] },
    rendererFamily: 'ux',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `상태 전환 명세: ${txt(n, 'flow', '')}`
        : `State transition flow: ${txt(n, 'flow', '')}`,
  },
];
