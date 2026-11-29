import type { CatalogItem, SandboxNode } from '@/types/studio';

const txt = (node: SandboxNode, key: string, fallback: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fallback;

const countOf = (node: SandboxNode, key: string, separator: string) =>
  txt(node, key, '')
    .split(separator)
    .map((s) => s.trim())
    .filter(Boolean).length;

/**
 * Phone-app parts (bundle C): the pieces a phone screen is actually built from — list rows,
 * chat, pull-to-refresh, widgets, notifications — which the catalog barely had.
 *
 * Categories stay at the existing thirteen; easy mode gathers these under "휴대폰 전용"
 * (see ELEMENT_GROUPS). All fourteen are held to the full block contract in
 * `src/__tests__/catalogContract.test.tsx`.
 */
export const MOBILE_APP_ITEMS: CatalogItem[] = [
  {
    type: 'mobile-list-row',
    name: 'List Row / Settings Cell',
    koName: '설정 줄 (List Row)',
    category: 'data',
    description: '누르면 다음 화면으로 가거나 그 자리에서 켜고 끄는 휴대폰 목록의 한 줄',
    tags: ['row', 'cell', 'list', 'settings', 'mobile', '설정', '목록', '한줄', '휴대폰', '모바일'],
    defaultSize: { width: 358, height: 56 },
    minSize: { width: 200, height: 44 },
    variants: [
      { id: 'chevron', label: '다음으로 가기' },
      { id: 'toggle', label: '켜고 끄기' },
      { id: 'value', label: '값 표시' },
      { id: 'danger', label: '빨간 글자' },
    ],
    defaultVariant: 'chevron',
    primaryTextProp: 'label',
    defaultProps: { label: '알림 설정', value: '켜짐', active: true },
    inspectorFields: [
      { key: 'label', label: '줄 이름', type: 'text' },
      { key: 'value', label: '오른쪽 값 (값 표시)', type: 'text' },
      { key: 'active', label: '켜진 상태로 보기 (켜고 끄기)', type: 'boolean' },
    ],
    composability: {
      providesTags: ['NAV_ITEM', 'DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `휴대폰 목록 한 줄 "${txt(n, 'label', '')}" (${n.variant}, 터치 영역 44px 이상)`
        : `Mobile list row "${txt(n, 'label', '')}" (${n.variant}, 44px+ touch target)`,
  },
  {
    type: 'mobile-grouped-list',
    name: 'Grouped List',
    koName: '묶음 목록 (Grouped List)',
    category: 'data',
    description: '설정 화면처럼 비슷한 줄 여러 개를 둥근 상자 하나에 모아 보여주는 목록',
    tags: ['list', 'grouped', 'settings', 'inset', 'mobile', '묶음', '설정', '목록', '휴대폰'],
    defaultSize: { width: 358, height: 244 },
    minSize: { width: 220, height: 120 },
    variants: [
      { id: 'inset', label: '둥근 상자' },
      { id: 'icons', label: '아이콘 포함' },
      { id: 'plain', label: '줄만' },
    ],
    defaultVariant: 'inset',
    primaryTextProp: 'title',
    defaultProps: {
      title: '내 계정',
      items: '프로필 수정|;알림 설정|켜짐;결제 수단|카드 1개;언어|한국어',
      footer: '앱 버전 1.2.0',
    },
    inspectorFields: [
      { key: 'title', label: '묶음 이름', type: 'text' },
      { key: 'items', label: '줄 이름|오른쪽 값 (세미콜론으로 구분)', type: 'textarea' },
      { key: 'footer', label: '아래 작은 글', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `휴대폰 묶음 목록 "${txt(n, 'title', '')}" — ${countOf(n, 'items', ';')}줄 (${n.variant})`
        : `Mobile grouped list "${txt(n, 'title', '')}" — ${countOf(n, 'items', ';')} rows (${n.variant})`,
  },
  {
    type: 'mobile-chat-bubble',
    name: 'Chat Bubbles',
    koName: '말풍선 대화 (Chat Bubbles)',
    category: 'media',
    description: '주고받은 말을 왼쪽과 오른쪽 말풍선으로 순서대로 보여주는 대화 영역',
    tags: ['chat', 'bubble', 'message', 'talk', 'mobile', '말풍선', '대화', '메시지', '채팅'],
    defaultSize: { width: 358, height: 250 },
    minSize: { width: 220, height: 96 },
    variants: [
      { id: 'thread', label: '주고받는 대화' },
      { id: 'support', label: '상담 대화' },
      { id: 'compact', label: '촘촘하게' },
    ],
    defaultVariant: 'thread',
    defaultProps: {
      items:
        '상대|안녕하세요! 토요일 2시 예약이 맞나요?;나|네, 두 명으로 맞아요.;상대|확인했어요. 창가 자리로 준비해 둘게요.',
      name: '모두 카페',
      time: '오후 2:14',
      readLabel: '읽음',
    },
    inspectorFields: [
      { key: 'items', label: '상대|말 또는 나|말 (세미콜론으로 구분)', type: 'textarea' },
      { key: 'name', label: '상대 이름 (상담 대화)', type: 'text' },
      { key: 'time', label: '시간', type: 'text' },
      { key: 'readLabel', label: '읽음 표시 글자', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `말풍선 대화 ${countOf(n, 'items', ';')}개 (${n.variant}, 새 메시지는 아래에 추가되고 자동 스크롤)`
        : `Chat bubbles x${countOf(n, 'items', ';')} (${n.variant}, new messages append and auto-scroll)`,
  },
  {
    type: 'mobile-chat-input',
    name: 'Message Input Bar',
    koName: '메시지 입력 줄 (Message Bar)',
    category: 'inputs',
    description: '화면 맨 아래에 붙어 글을 쓰고 보내는 입력 줄 (사진 첨부 · 음성 버튼 선택)',
    tags: ['chat', 'input', 'message', 'send', 'composer', 'mobile', '메시지', '입력', '보내기'],
    defaultSize: { width: 358, height: 56 },
    minSize: { width: 220, height: 44 },
    variants: [
      { id: 'simple', label: '입력과 보내기' },
      { id: 'attach', label: '사진 첨부 포함' },
      { id: 'voice', label: '음성 버튼 포함' },
    ],
    defaultVariant: 'simple',
    primaryTextProp: 'placeholder',
    defaultProps: { placeholder: '메시지를 입력하세요', send: '보내기' },
    inspectorFields: [
      { key: 'placeholder', label: '안내 글', type: 'text' },
      { key: 'send', label: '보내기 버튼 이름', type: 'text' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'INLINE_INPUT', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `메시지 입력 줄 (${n.variant}, 화면 하단 고정 · 키보드 위로 올라옴)`
        : `Message input bar (${n.variant}, sticky bottom, rises above the keyboard)`,
  },
  {
    type: 'mobile-swipe-row',
    name: 'Swipe Action Rows',
    koName: '밀어서 지우는 줄 (Swipe Actions)',
    category: 'data',
    description: '목록의 줄을 옆으로 밀면 지우기 · 보관 같은 버튼이 드러나는 모습',
    tags: ['swipe', 'delete', 'archive', 'row', 'gesture', 'mobile', '밀기', '지우기', '보관'],
    defaultSize: { width: 358, height: 196 },
    minSize: { width: 220, height: 64 },
    variants: [
      { id: 'delete', label: '지우기' },
      { id: 'two-actions', label: '보관과 지우기' },
      { id: 'mark-read', label: '왼쪽에서 읽음 표시' },
    ],
    defaultVariant: 'delete',
    defaultProps: {
      items:
        '주문하신 메뉴가 준비됐어요|10분 전;이번 주 새 메뉴 소식|어제;포인트가 곧 사라져요|3일 전',
      deleteLabel: '지우기',
      archiveLabel: '보관',
      readLabel: '읽음',
    },
    inspectorFields: [
      { key: 'items', label: '줄 이름|시간 (세미콜론으로 구분)', type: 'textarea' },
      { key: 'deleteLabel', label: '지우기 버튼 이름', type: 'text' },
      { key: 'archiveLabel', label: '보관 버튼 이름', type: 'text' },
      { key: 'readLabel', label: '읽음 버튼 이름', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `밀어서 동작하는 목록 ${countOf(n, 'items', ';')}줄 (${n.variant}, 스와이프 제스처 + 같은 동작의 버튼 대안 필요)`
        : `Swipe-action list x${countOf(n, 'items', ';')} (${n.variant}, swipe gesture plus a button alternative)`,
  },
  {
    type: 'mobile-pull-refresh',
    name: 'Pull to Refresh',
    koName: '당겨서 새로고침 (Pull to Refresh)',
    category: 'overlays',
    description: '화면을 아래로 당겼을 때 목록 위에 나타나는 새로고침 안내와 진행 표시',
    tags: ['pull', 'refresh', 'reload', 'loading', 'mobile', '당기기', '새로고침', '불러오기'],
    defaultSize: { width: 358, height: 72 },
    minSize: { width: 160, height: 44 },
    variants: [
      { id: 'pulling', label: '당기는 중' },
      { id: 'loading', label: '불러오는 중' },
      { id: 'done', label: '완료' },
    ],
    defaultVariant: 'pulling',
    defaultProps: {
      pullText: '당겨서 새로고침',
      loadingText: '새 소식을 불러오는 중이에요',
      doneText: '방금 새로 고쳤어요',
    },
    inspectorFields: [
      { key: 'pullText', label: '당기는 중 글', type: 'text' },
      { key: 'loadingText', label: '불러오는 중 글', type: 'text' },
      { key: 'doneText', label: '완료 글', type: 'text' },
    ],
    composability: { providesTags: ['STATE_LAYER', 'ANY_CONTENT'], acceptsAttachments: false },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `당겨서 새로고침 표시 (${n.variant}) — 당김 → 불러오는 중 → 완료 세 상태`
        : `Pull-to-refresh indicator (${n.variant}) — pulling → loading → done states`,
  },
  {
    type: 'mobile-page-dots',
    name: 'Page Indicator Dots',
    koName: '쪽 표시 점 (Page Dots)',
    category: 'navigation',
    description: '옆으로 넘겨 보는 화면에서 전체 몇 쪽 중 지금 몇 번째인지 알려주는 점',
    tags: ['dots', 'indicator', 'pager', 'carousel', 'page', 'mobile', '점', '쪽', '넘기기'],
    defaultSize: { width: 120, height: 24 },
    minSize: { width: 48, height: 16 },
    variants: [
      { id: 'dots', label: '점' },
      { id: 'pill', label: '긴 알약' },
      { id: 'numbers', label: '숫자' },
    ],
    defaultVariant: 'dots',
    defaultProps: { total: 5, current: 2 },
    inspectorFields: [
      { key: 'total', label: '전체 쪽 수', type: 'number', min: 2, max: 8 },
      { key: 'current', label: '지금 쪽', type: 'number', min: 1, max: 8 },
    ],
    composability: {
      providesTags: ['NAV_ITEM', 'TOOLBAR_CONTROL', 'DECORATOR_BADGE'],
      acceptsAttachments: false,
    },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `쪽 표시 ${String(n.props.current ?? 2)} / ${String(n.props.total ?? 5)} (${n.variant})`
        : `Page indicator ${String(n.props.current ?? 2)} of ${String(n.props.total ?? 5)} (${n.variant})`,
  },
  {
    type: 'mobile-home-widget',
    name: 'Home Screen Widget',
    koName: '홈 화면 위젯 (Home Widget)',
    category: 'data',
    description: '앱을 열지 않아도 휴대폰 홈 화면에서 핵심 정보를 바로 보여주는 작은 카드',
    tags: ['widget', 'home', 'glance', 'summary', 'mobile', '위젯', '홈화면', '요약', '휴대폰'],
    defaultSize: { width: 170, height: 170 },
    minSize: { width: 120, height: 120 },
    variants: [
      { id: 'number', label: '큰 글자' },
      { id: 'progress', label: '진행 고리' },
      { id: 'list', label: '짧은 목록' },
    ],
    defaultVariant: 'number',
    primaryTextProp: 'value',
    defaultProps: {
      appName: '모두 카페',
      title: '다음 예약',
      value: '오늘 14:00',
      caption: '창가 자리 · 2명',
      percent: 60,
      items: '아메리카노,크루아상,소금빵',
    },
    inspectorFields: [
      { key: 'appName', label: '앱 이름', type: 'text' },
      { key: 'title', label: '작은 제목', type: 'text' },
      { key: 'value', label: '큰 글자', type: 'text' },
      { key: 'caption', label: '설명 한 줄', type: 'text' },
      { key: 'percent', label: '진행률 (진행 고리)', type: 'number', min: 0, max: 100 },
      { key: 'items', label: '목록 (쉼표로 구분, 짧은 목록)', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `홈 화면 위젯 "${txt(n, 'title', '')}: ${txt(n, 'value', '')}" (${n.variant}, 눌러서 앱의 해당 화면 열기)`
        : `Home screen widget "${txt(n, 'title', '')}: ${txt(n, 'value', '')}" (${n.variant}, tap deep-links into the app)`,
  },
  {
    type: 'mobile-push-notification',
    name: 'Push Notification',
    koName: '잠금 화면 알림 (Push Notification)',
    category: 'overlays',
    description: '앱 밖 잠금 화면이나 화면 위쪽에 뜨는 알림 한 장 (버튼 포함 · 여러 장 겹침 선택)',
    tags: ['push', 'notification', 'banner', 'lock', 'alert', 'mobile', '알림', '푸시', '잠금화면'],
    defaultSize: { width: 358, height: 104 },
    minSize: { width: 240, height: 64 },
    variants: [
      { id: 'banner', label: '알림 한 장' },
      { id: 'actions', label: '버튼 포함' },
      { id: 'stack', label: '여러 장 겹침' },
    ],
    defaultVariant: 'banner',
    primaryTextProp: 'title',
    defaultProps: {
      appName: '모두 카페',
      title: '주문하신 메뉴가 준비됐어요',
      body: '카운터에서 받아 가세요.',
      time: '지금',
      actionPrimary: '확인',
      actionSecondary: '나중에',
    },
    inspectorFields: [
      { key: 'appName', label: '앱 이름', type: 'text' },
      { key: 'title', label: '알림 제목', type: 'text' },
      { key: 'body', label: '알림 내용', type: 'text' },
      { key: 'time', label: '시간', type: 'text' },
      { key: 'actionPrimary', label: '주요 버튼 (버튼 포함)', type: 'text' },
      { key: 'actionSecondary', label: '보조 버튼 (버튼 포함)', type: 'text' },
    ],
    composability: { providesTags: ['OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `푸시 알림 "${txt(n, 'title', '')}" (${n.variant}, 누르면 관련 화면으로 이동)`
        : `Push notification "${txt(n, 'title', '')}" (${n.variant}, tap opens the related screen)`,
  },
  {
    type: 'mobile-filter-sheet',
    name: 'Filter Bottom Sheet',
    koName: '화면 아래 필터 (Filter Sheet)',
    category: 'overlays',
    description: '아래에서 올라와 정렬과 조건을 고르게 하고 "결과 보기"로 닫는 필터 창',
    tags: ['filter', 'sheet', 'bottom', 'sort', 'options', 'mobile', '필터', '정렬', '조건'],
    defaultSize: { width: 390, height: 400 },
    minSize: { width: 260, height: 220 },
    variants: [
      { id: 'chips', label: '칩으로 고르기' },
      { id: 'list', label: '목록에서 체크' },
      { id: 'range', label: '가격 범위 포함' },
    ],
    defaultVariant: 'chips',
    primaryTextProp: 'title',
    defaultProps: {
      title: '필터',
      items: '정렬|추천순,가까운 순,별점순;종류|카페,식당,빵집,술집',
      rangeLabel: '가격',
      rangeValue: '5천 원 – 2만 원',
      apply: '결과 24개 보기',
      reset: '초기화',
    },
    inspectorFields: [
      { key: 'title', label: '창 제목', type: 'text' },
      { key: 'items', label: '조건 이름|보기,보기 (세미콜론으로 구분)', type: 'textarea' },
      { key: 'rangeLabel', label: '범위 이름 (가격 범위 포함)', type: 'text' },
      { key: 'rangeValue', label: '범위 값 (가격 범위 포함)', type: 'text' },
      { key: 'apply', label: '적용 버튼 글자', type: 'text' },
      { key: 'reset', label: '초기화 글자', type: 'text' },
    ],
    composability: { providesTags: ['OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `하단 필터 시트 "${txt(n, 'title', '')}" — 조건 ${countOf(n, 'items', ';')}묶음 (${n.variant}, 적용 버튼에 결과 수 표시)`
        : `Filter bottom sheet "${txt(n, 'title', '')}" — ${countOf(n, 'items', ';')} groups (${n.variant}, apply button shows result count)`,
  },
  {
    type: 'mobile-splash',
    name: 'Splash Screen',
    koName: '시작 화면 (Splash)',
    category: 'overlays',
    description: '앱을 켠 직후 로고와 한 줄 소개를 잠깐 보여주는 첫 화면',
    tags: ['splash', 'launch', 'logo', 'loading', 'intro', 'mobile', '시작화면', '로고', '첫화면'],
    defaultSize: { width: 390, height: 640 },
    minSize: { width: 240, height: 320 },
    variants: [
      { id: 'logo', label: '가운데 로고' },
      { id: 'accent', label: '색 바탕' },
      { id: 'picture', label: '그림 포함' },
    ],
    defaultVariant: 'logo',
    primaryTextProp: 'brand',
    defaultProps: { brand: '모두 카페', tagline: '매일 굽는 빵과 커피', version: '버전 1.2.0' },
    inspectorFields: [
      { key: 'brand', label: '앱 이름', type: 'text' },
      { key: 'tagline', label: '한 줄 소개', type: 'text' },
      { key: 'version', label: '버전 글자', type: 'text' },
    ],
    composability: { providesTags: ['OVERLAY_PANEL', 'ANY_CONTENT'], acceptsAttachments: false },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `앱 시작(스플래시) 화면 "${txt(n, 'brand', '')}" (${n.variant}, 1~2초 뒤 첫 화면으로 전환)`
        : `App splash screen "${txt(n, 'brand', '')}" (${n.variant}, transitions to home after 1-2s)`,
  },
  {
    type: 'mobile-profile-header',
    name: 'Profile Header',
    koName: '프로필 머리 (Profile Header)',
    category: 'data',
    description: '내 정보 화면 맨 위에 사진, 이름, 한 줄 소개와 숫자 요약을 보여주는 영역',
    tags: ['profile', 'header', 'user', 'avatar', 'account', 'mobile', '프로필', '내정보', '사진'],
    defaultSize: { width: 358, height: 232 },
    minSize: { width: 240, height: 120 },
    variants: [
      { id: 'centered', label: '가운데 정렬' },
      { id: 'side', label: '사진 왼쪽' },
      { id: 'cover', label: '배경 그림 포함' },
    ],
    defaultVariant: 'centered',
    primaryTextProp: 'name',
    defaultProps: {
      name: '김하늘',
      handle: '@haneul',
      bio: '빵과 커피를 좋아해요.',
      items: '24|방문;1.2천|포인트;8|쿠폰',
      action: '프로필 수정',
    },
    inspectorFields: [
      { key: 'name', label: '이름', type: 'text' },
      { key: 'handle', label: '계정 이름', type: 'text' },
      { key: 'bio', label: '한 줄 소개', type: 'text' },
      { key: 'items', label: '숫자|이름 (세미콜론으로 구분)', type: 'text' },
      { key: 'action', label: '버튼 글자', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `프로필 머리 영역 — ${txt(n, 'name', '')} ${txt(n, 'handle', '')} (${n.variant})`
        : `Profile header — ${txt(n, 'name', '')} ${txt(n, 'handle', '')} (${n.variant})`,
  },
  {
    type: 'mobile-icon-grid',
    name: 'Quick Menu Icon Grid',
    koName: '빠른 메뉴 격자 (Icon Grid)',
    category: 'navigation',
    description: '자주 쓰는 기능을 아이콘과 짧은 이름으로 모아 한 번에 들어가게 하는 메뉴',
    tags: ['menu', 'icons', 'grid', 'shortcut', 'launcher', 'mobile', '빠른메뉴', '바로가기'],
    defaultSize: { width: 358, height: 176 },
    minSize: { width: 220, height: 80 },
    variants: [
      { id: 'grid-4', label: '4칸씩' },
      { id: 'grid-3', label: '3칸씩' },
      { id: 'row', label: '한 줄로 넘기기' },
    ],
    defaultVariant: 'grid-4',
    defaultProps: { items: '예약,포장 주문,쿠폰,선물하기,매장 찾기,이벤트,후기,고객센터' },
    inspectorFields: [{ key: 'items', label: '메뉴 이름 (쉼표로 구분)', type: 'textarea' }],
    composability: {
      providesTags: ['NAV_ITEM', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `빠른 메뉴 아이콘 ${countOf(n, 'items', ',')}개 (${n.variant})`
        : `Quick menu icon grid x${countOf(n, 'items', ',')} (${n.variant})`,
  },
  {
    type: 'mobile-search-suggest',
    name: 'Search Suggestions',
    koName: '검색 추천어 (Search Suggestions)',
    category: 'inputs',
    description: '검색창을 눌렀을 때 최근에 찾은 말과 지금 인기 있는 검색어를 보여주는 영역',
    tags: [
      'search',
      'suggest',
      'recent',
      'trending',
      'keyword',
      'mobile',
      '검색',
      '추천어',
      '인기',
    ],
    defaultSize: { width: 358, height: 250 },
    minSize: { width: 220, height: 96 },
    variants: [
      { id: 'both', label: '최근과 인기' },
      { id: 'recent', label: '최근 검색만' },
      { id: 'ranking', label: '인기 순위만' },
    ],
    defaultVariant: 'both',
    defaultProps: {
      recentTitle: '최근 검색',
      items: '크루아상,아이스 라떼,소금빵',
      trendingTitle: '인기 검색어',
      options: '딸기 케이크,말차 라떼,휘낭시에,바닐라 라떼,베이글',
      clearLabel: '모두 지우기',
    },
    inspectorFields: [
      { key: 'recentTitle', label: '최근 검색 제목', type: 'text' },
      { key: 'items', label: '최근 검색어 (쉼표로 구분)', type: 'text' },
      { key: 'trendingTitle', label: '인기 검색어 제목', type: 'text' },
      { key: 'options', label: '인기 검색어 (쉼표로 구분)', type: 'text' },
      { key: 'clearLabel', label: '지우기 글자', type: 'text' },
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'ANY_CONTENT'],
      acceptsAttachments: true,
    },
    rendererFamily: 'mobile',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `검색 추천어 영역 (${n.variant}) — 최근 ${countOf(n, 'items', ',')}개, 인기 ${countOf(n, 'options', ',')}개`
        : `Search suggestions (${n.variant}) — ${countOf(n, 'items', ',')} recent, ${countOf(n, 'options', ',')} trending`,
  },
];

export const MOBILE_APP_TYPES: string[] = MOBILE_APP_ITEMS.map((item) => item.type);
