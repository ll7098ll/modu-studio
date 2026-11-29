import type { CatalogItem, InspectorFieldSchema, SandboxNode } from '@/types/studio';

const txt = (node: SandboxNode, key: string, fallback: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fallback;

const countOf = (node: SandboxNode, key: string, separator: string) =>
  txt(node, key, '')
    .split(separator)
    .map((s) => s.trim())
    .filter(Boolean).length;

const text = (key: string, label: string): InspectorFieldSchema => ({ key, label, type: 'text' });
const area = (key: string, label: string): InspectorFieldSchema => ({
  key,
  label,
  type: 'textarea',
});

/**
 * States and work patterns (bundle D): the screens real products need around the happy
 * path — empty, loading, offline, no access, unsaved changes — and the everyday tools of
 * admin screens (bulk actions, filters, history). Aimed at pro mode, still named plainly
 * for easy mode. All sixteen are held to the full block contract in
 * `src/__tests__/catalogContract.test.tsx`.
 */
export const WORK_PATTERN_ITEMS: CatalogItem[] = [
  {
    type: 'data-bulk-actions',
    name: 'Bulk Action Bar',
    koName: '일괄 작업 바 (Bulk Actions)',
    category: 'data',
    description: '표에서 여러 줄을 고르면 나타나 고른 것을 한꺼번에 처리하게 하는 막대',
    tags: ['bulk', 'selection', 'actions', 'table', 'toolbar', '일괄', '선택', '한꺼번에', '표'],
    defaultSize: { width: 720, height: 52 },
    minSize: { width: 280, height: 40 },
    variants: [
      { id: 'bar', label: '표 위 막대' },
      { id: 'floating', label: '아래 떠 있는 막대' },
      { id: 'compact', label: '아이콘만' },
    ],
    defaultVariant: 'bar',
    defaultProps: { count: '3', items: '내보내기,보관,삭제', clearLabel: '선택 해제' },
    inspectorFields: [
      text('count', '고른 개수'),
      text('items', '작업 버튼 (쉼표로 구분, 마지막은 위험 동작)'),
      text('clearLabel', '선택 해제 글자'),
    ],
    composability: { providesTags: ['TOOLBAR_CONTROL', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `일괄 작업 바 — ${txt(n, 'count', '3')}개 선택, 작업 ${countOf(n, 'items', ',')}개 (${n.variant}, 선택이 0이면 숨김)`
        : `Bulk action bar — ${txt(n, 'count', '3')} selected, ${countOf(n, 'items', ',')} actions (${n.variant}, hidden when nothing is selected)`,
  },
  {
    type: 'data-table-empty',
    name: 'Empty Table State',
    koName: '빈 표 안내 (Empty Table)',
    category: 'data',
    description: '표에 아직 줄이 없을 때 머리 줄은 그대로 두고 이유와 다음 할 일을 알려주는 상태',
    tags: ['empty', 'table', 'zero', 'state', 'first-use', '빈표', '없음', '처음', '상태'],
    defaultSize: { width: 720, height: 280 },
    minSize: { width: 280, height: 180 },
    variants: [
      { id: 'first-use', label: '처음 사용' },
      { id: 'filtered', label: '조건에 맞는 것 없음' },
      { id: 'error', label: '불러오기 실패' },
    ],
    defaultVariant: 'first-use',
    primaryTextProp: 'title',
    defaultProps: {
      columns: '고객명,플랜,상태,가입일',
      title: '아직 고객이 없어요',
      body: '첫 고객을 추가하면 여기에 차례로 쌓여요.',
      cta: '고객 추가하기',
      secondary: '파일로 불러오기',
    },
    inspectorFields: [
      text('columns', '머리 줄 (쉼표로 구분)'),
      text('title', '안내 제목'),
      text('body', '안내 글'),
      text('cta', '주요 버튼 글자'),
      text('secondary', '보조 버튼 글자'),
    ],
    composability: { providesTags: ['STATE_LAYER', 'DATA_WIDGET'], acceptsAttachments: true },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `빈 표 상태 "${txt(n, 'title', '')}" (${n.variant}, 머리 줄 유지 + 다음 행동 버튼)`
        : `Empty table state "${txt(n, 'title', '')}" (${n.variant}, keeps header row + next-step action)`,
  },
  {
    type: 'input-error-summary',
    name: 'Form Error Summary',
    koName: '입력 오류 안내 (Error Summary)',
    category: 'inputs',
    description: '잘못 입력한 칸을 모아 알려주고 눌러서 그 칸으로 가게 하는 오류 안내',
    tags: ['error', 'validation', 'form', 'summary', 'invalid', '오류', '검증', '잘못', '입력'],
    defaultSize: { width: 420, height: 132 },
    minSize: { width: 240, height: 64 },
    variants: [
      { id: 'summary', label: '오류 모음 상자' },
      { id: 'field', label: '칸 하나의 오류' },
      { id: 'banner', label: '위쪽 띠' },
    ],
    defaultVariant: 'summary',
    primaryTextProp: 'title',
    defaultProps: {
      title: '입력한 내용을 확인해 주세요',
      items: '이메일 형식이 올바르지 않아요,비밀번호는 8자 이상이어야 해요',
      label: '이메일',
      value: 'hello@',
    },
    inspectorFields: [
      text('title', '안내 제목'),
      area('items', '오류 문장 (쉼표로 구분)'),
      text('label', '칸 이름 (칸 하나의 오류)'),
      text('value', '잘못 입력한 값 (칸 하나의 오류)'),
    ],
    composability: { providesTags: ['FORM_FIELD', 'STATE_LAYER'], acceptsAttachments: true },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `입력 오류 안내 — ${countOf(n, 'items', ',')}건 (${n.variant}, role="alert", 오류 칸에 aria-invalid와 포커스 이동)`
        : `Form error summary — ${countOf(n, 'items', ',')} errors (${n.variant}, role="alert", aria-invalid + focus on the field)`,
  },
  {
    type: 'overlay-page-loading',
    name: 'Full Page Loading',
    koName: '불러오는 중 화면 (Page Loading)',
    category: 'overlays',
    description: '화면 전체를 불러오는 동안 기다리게 하는 상태 (돌아가는 표시 · 진행 막대 · 뼈대)',
    tags: ['loading', 'spinner', 'progress', 'skeleton', 'wait', '로딩', '불러오는중', '기다림'],
    defaultSize: { width: 720, height: 360 },
    minSize: { width: 240, height: 160 },
    variants: [
      { id: 'spinner', label: '돌아가는 표시' },
      { id: 'progress', label: '진행 막대' },
      { id: 'skeleton', label: '뼈대 미리보기' },
    ],
    defaultVariant: 'spinner',
    defaultProps: { text: '자료를 불러오는 중이에요', percent: 64 },
    inspectorFields: [
      text('text', '안내 글'),
      { key: 'percent', label: '진행률 (진행 막대)', type: 'number', min: 0, max: 100 },
    ],
    composability: { providesTags: ['STATE_LAYER', 'OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `전체 화면 로딩 상태 (${n.variant}, aria-busy, 0.4초 이상 걸릴 때만 표시)`
        : `Full page loading state (${n.variant}, aria-busy, shown only after 400ms)`,
  },
  {
    type: 'overlay-offline',
    name: 'Offline Notice',
    koName: '인터넷 끊김 안내 (Offline)',
    category: 'overlays',
    description: '인터넷 연결이 끊겼을 때 알리고 다시 시도하게 하는 안내 (띠 · 전체 화면 · 알림)',
    tags: [
      'offline',
      'network',
      'connection',
      'retry',
      'error',
      '오프라인',
      '인터넷',
      '연결',
      '끊김',
    ],
    defaultSize: { width: 720, height: 56 },
    minSize: { width: 240, height: 44 },
    variants: [
      { id: 'banner', label: '위쪽 띠' },
      { id: 'screen', label: '전체 화면' },
      { id: 'toast', label: '작은 알림' },
    ],
    defaultVariant: 'banner',
    primaryTextProp: 'title',
    defaultProps: {
      title: '인터넷 연결이 끊겼어요',
      body: '연결되면 저장하지 못한 내용을 자동으로 올려요.',
      cta: '다시 시도',
    },
    inspectorFields: [
      text('title', '안내 제목'),
      text('body', '안내 글'),
      text('cta', '버튼 글자'),
    ],
    composability: { providesTags: ['STATE_LAYER', 'OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `오프라인 안내 "${txt(n, 'title', '')}" (${n.variant}, navigator.onLine 감지 · 재연결 시 자동 숨김)`
        : `Offline notice "${txt(n, 'title', '')}" (${n.variant}, watches navigator.onLine, hides on reconnect)`,
  },
  {
    type: 'overlay-no-results',
    name: 'No Search Results',
    koName: '검색 결과 없음 (No Results)',
    category: 'overlays',
    description: '찾는 결과가 없을 때 검색어를 보여주고 다른 검색어나 조건 초기화를 권하는 상태',
    tags: ['search', 'empty', 'no-results', 'zero', 'suggest', '검색', '결과없음', '없음'],
    defaultSize: { width: 560, height: 260 },
    minSize: { width: 240, height: 140 },
    variants: [
      { id: 'suggestions', label: '추천 검색어 포함' },
      { id: 'simple', label: '간단히' },
      { id: 'reset', label: '조건 초기화 버튼' },
    ],
    defaultVariant: 'suggestions',
    primaryTextProp: 'title',
    defaultProps: {
      query: '아이스 말차',
      title: '검색 결과가 없어요',
      body: '맞춤법을 확인하거나 더 짧은 말로 찾아보세요.',
      options: '말차 라떼,녹차,아이스 라떼',
      cta: '조건 초기화',
    },
    inspectorFields: [
      text('query', '검색어'),
      text('title', '안내 제목'),
      text('body', '안내 글'),
      text('options', '추천 검색어 (쉼표로 구분)'),
      text('cta', '초기화 버튼 글자'),
    ],
    composability: { providesTags: ['STATE_LAYER', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `검색 결과 없음 상태 — "${txt(n, 'query', '')}" (${n.variant})`
        : `No search results state — "${txt(n, 'query', '')}" (${n.variant})`,
  },
  {
    type: 'overlay-no-access',
    name: 'No Access / Permission Denied',
    koName: '권한 없음 안내 (No Access)',
    category: 'overlays',
    description: '볼 수 없는 화면에서 이유를 알려주고 권한 요청이나 로그인으로 이끄는 상태',
    tags: ['permission', 'access', 'denied', '403', 'locked', 'login', '권한', '접근', '잠김'],
    defaultSize: { width: 560, height: 280 },
    minSize: { width: 240, height: 160 },
    variants: [
      { id: 'locked', label: '잠긴 화면' },
      { id: 'request', label: '권한 요청' },
      { id: 'login', label: '로그인 필요' },
    ],
    defaultVariant: 'locked',
    primaryTextProp: 'title',
    defaultProps: {
      title: '이 화면은 볼 수 없어요',
      body: '관리자만 볼 수 있는 화면이에요. 필요하면 권한을 요청하세요.',
      cta: '권한 요청하기',
      secondary: '홈으로 가기',
      owner: '관리자: 박서연',
    },
    inspectorFields: [
      text('title', '안내 제목'),
      text('body', '안내 글'),
      text('cta', '주요 버튼 글자'),
      text('secondary', '보조 버튼 글자'),
      text('owner', '담당자 (권한 요청)'),
    ],
    composability: { providesTags: ['STATE_LAYER', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `권한 없음(403) 상태 "${txt(n, 'title', '')}" (${n.variant})`
        : `No access (403) state "${txt(n, 'title', '')}" (${n.variant})`,
  },
  {
    type: 'overlay-upload-dialog',
    name: 'Upload Dialog',
    koName: '파일 올리기 창 (Upload Dialog)',
    category: 'overlays',
    description: '파일을 끌어 놓거나 골라 올리고 파일마다 진행 상황을 보여주는 창',
    tags: ['upload', 'file', 'dialog', 'progress', 'dropzone', '업로드', '파일', '올리기', '첨부'],
    defaultSize: { width: 480, height: 340 },
    minSize: { width: 260, height: 200 },
    variants: [
      { id: 'progress', label: '올리는 중' },
      { id: 'dropzone', label: '파일 놓는 곳' },
      { id: 'done', label: '모두 완료' },
    ],
    defaultVariant: 'progress',
    primaryTextProp: 'title',
    defaultProps: {
      title: '파일 올리기',
      hint: '파일을 끌어 놓거나 눌러서 고르세요 · 최대 20MB',
      items: '3분기 보고서.pdf|2.4MB|100;매장 사진.jpg|5.1MB|62;계약서 초안.docx|820KB|18',
      cta: '완료',
      cancel: '취소',
    },
    inspectorFields: [
      text('title', '창 제목'),
      text('hint', '안내 글'),
      area('items', '파일 이름|크기|진행률 (세미콜론으로 구분)'),
      text('cta', '완료 버튼 글자'),
      text('cancel', '취소 버튼 글자'),
    ],
    composability: { providesTags: ['OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `파일 업로드 창 — 파일 ${countOf(n, 'items', ';')}개 (${n.variant}, 파일별 진행률 · 실패 시 다시 시도)`
        : `Upload dialog — ${countOf(n, 'items', ';')} files (${n.variant}, per-file progress, retry on failure)`,
  },
  {
    type: 'overlay-notification-popover',
    name: 'Notification Popover',
    koName: '알림 모음 창 (Notifications)',
    category: 'overlays',
    description: '종 아이콘을 누르면 펼쳐져 안 읽은 알림과 지난 알림을 보여주는 작은 창',
    tags: ['notifications', 'bell', 'popover', 'inbox', 'unread', '알림', '종', '안읽음', '소식'],
    defaultSize: { width: 360, height: 360 },
    minSize: { width: 260, height: 200 },
    variants: [
      { id: 'list', label: '목록' },
      { id: 'tabs', label: '탭으로 나눔' },
      { id: 'empty', label: '알림 없음' },
    ],
    defaultVariant: 'list',
    primaryTextProp: 'title',
    defaultProps: {
      title: '알림',
      items:
        '박서연님이 댓글을 남겼어요|5분 전;3분기 보고서가 승인됐어요|1시간 전;결제 수단이 곧 만료돼요|어제;새 팀원 2명이 들어왔어요|3일 전',
      unread: 2,
      markAll: '모두 읽음',
      emptyText: '새 알림이 없어요',
    },
    inspectorFields: [
      text('title', '창 제목'),
      area('items', '알림 글|시간 (세미콜론으로 구분)'),
      { key: 'unread', label: '안 읽은 개수', type: 'number', min: 0, max: 9 },
      text('markAll', '모두 읽음 글자'),
      text('emptyText', '알림 없음 글 (알림 없음)'),
    ],
    composability: { providesTags: ['OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `알림 모음 팝오버 — ${countOf(n, 'items', ';')}건 중 ${String(n.props.unread ?? 2)}건 안 읽음 (${n.variant})`
        : `Notification popover — ${String(n.props.unread ?? 2)} unread of ${countOf(n, 'items', ';')} (${n.variant})`,
  },
  {
    type: 'nav-user-menu',
    name: 'User Account Menu',
    koName: '내 계정 메뉴 (User Menu)',
    category: 'navigation',
    description: '프로필 사진을 누르면 펼쳐져 이름 · 이메일과 설정 · 로그아웃을 보여주는 메뉴',
    tags: ['user', 'account', 'avatar', 'menu', 'profile', 'logout', '계정', '프로필', '로그아웃'],
    defaultSize: { width: 260, height: 300 },
    minSize: { width: 200, height: 160 },
    variants: [
      { id: 'dropdown', label: '펼친 메뉴' },
      { id: 'workspace', label: '팀 바꾸기 포함' },
      { id: 'compact', label: '이름만' },
    ],
    defaultVariant: 'dropdown',
    primaryTextProp: 'name',
    defaultProps: {
      name: '김하늘',
      email: 'haneul@example.com',
      items: '내 프로필,설정,요금제,도움말,로그아웃',
      workspace: '모두 디자인팀',
    },
    inspectorFields: [
      text('name', '이름'),
      text('email', '이메일'),
      area('items', '메뉴 (쉼표로 구분, 마지막은 로그아웃)'),
      text('workspace', '팀 이름 (팀 바꾸기 포함)'),
    ],
    composability: { providesTags: ['NAV_ITEM', 'OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `사용자 계정 메뉴 — ${txt(n, 'name', '')}, 항목 ${countOf(n, 'items', ',')}개 (${n.variant}, role="menu")`
        : `User account menu — ${txt(n, 'name', '')}, ${countOf(n, 'items', ',')} items (${n.variant}, role="menu")`,
  },
  {
    type: 'nav-language-switcher',
    name: 'Language Switcher',
    koName: '언어 바꾸기 (Language Switcher)',
    category: 'navigation',
    description: '화면 글자를 다른 나라 말로 바꾸는 선택기 (펼침 목록 · 나란히 · 지구본 버튼)',
    tags: ['language', 'locale', 'i18n', 'translate', 'globe', '언어', '번역', '나라', '지구본'],
    defaultSize: { width: 200, height: 172 },
    minSize: { width: 96, height: 32 },
    variants: [
      { id: 'dropdown', label: '펼침 목록' },
      { id: 'inline', label: '나란히' },
      { id: 'button', label: '지구본 버튼' },
    ],
    defaultVariant: 'dropdown',
    defaultProps: { options: '한국어,English,日本語,中文', current: '한국어' },
    inspectorFields: [text('options', '언어 (쉼표로 구분)'), text('current', '지금 언어')],
    composability: { providesTags: ['NAV_ITEM', 'TOOLBAR_CONTROL'], acceptsAttachments: false },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `언어 선택기 — 현재 ${txt(n, 'current', '')}, ${countOf(n, 'options', ',')}개 언어 (${n.variant}, 각 언어는 그 언어로 표기 · lang 속성)`
        : `Language switcher — ${txt(n, 'current', '')}, ${countOf(n, 'options', ',')} languages (${n.variant}, endonyms + lang attribute)`,
  },
  {
    type: 'input-date-range-presets',
    name: 'Date Range with Presets',
    koName: '기간 빠르게 고르기 (Date Presets)',
    category: 'inputs',
    description: '"지난 7일"처럼 자주 쓰는 기간을 한 번에 고르고 고른 날짜를 보여주는 입력',
    tags: ['date', 'range', 'presets', 'period', 'calendar', '기간', '날짜', '지난7일', '이번달'],
    defaultSize: { width: 520, height: 92 },
    minSize: { width: 240, height: 40 },
    variants: [
      { id: 'chips', label: '칩으로 고르기' },
      { id: 'sidebar', label: '목록과 달력' },
      { id: 'compact', label: '한 칸으로' },
    ],
    defaultVariant: 'chips',
    defaultProps: {
      label: '기간',
      options: '오늘,지난 7일,지난 30일,이번 달,직접 선택',
      current: '지난 7일',
      value: '2026.11.23 – 11.29',
    },
    inspectorFields: [
      text('label', '입력 이름'),
      text('options', '기간 보기 (쉼표로 구분)'),
      text('current', '고른 기간'),
      text('value', '날짜 표시'),
    ],
    composability: {
      providesTags: ['FORM_FIELD', 'TOOLBAR_CONTROL'],
      acceptsAttachments: true,
      acceptsOverlays: true,
    },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `기간 선택 — ${txt(n, 'current', '')} (${txt(n, 'value', '')}), 빠른 보기 ${countOf(n, 'options', ',')}개 (${n.variant})`
        : `Date range picker — ${txt(n, 'current', '')} (${txt(n, 'value', '')}), ${countOf(n, 'options', ',')} presets (${n.variant})`,
  },
  {
    type: 'data-filter-builder',
    name: 'Filter Builder',
    koName: '조건 만들기 (Filter Builder)',
    category: 'data',
    description: '항목 · 비교 · 값을 한 줄씩 이어 붙여 여러 조건으로 목록을 거르는 도구',
    tags: ['filter', 'builder', 'query', 'conditions', 'rules', '필터', '조건', '거르기', '검색'],
    defaultSize: { width: 620, height: 188 },
    minSize: { width: 280, height: 96 },
    variants: [
      { id: 'rows', label: '줄마다 조건' },
      { id: 'chips', label: '조건 칩' },
      { id: 'compact', label: '한 줄 요약' },
    ],
    defaultVariant: 'rows',
    defaultProps: {
      items: '상태|이(가)|진행 중;금액|보다 큼|50만 원;담당자|포함|박서연',
      matchLabel: '모든 조건에 맞는 것',
      addLabel: '조건 추가',
      apply: '적용',
    },
    inspectorFields: [
      area('items', '항목|비교|값 (세미콜론으로 구분)'),
      text('matchLabel', '맞춤 방식 글자'),
      text('addLabel', '조건 추가 글자'),
      text('apply', '적용 버튼 글자'),
    ],
    composability: { providesTags: ['TOOLBAR_CONTROL', 'FORM_FIELD'], acceptsAttachments: true },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `조건 필터 빌더 — 조건 ${countOf(n, 'items', ';')}개, "${txt(n, 'matchLabel', '')}" (${n.variant})`
        : `Filter builder — ${countOf(n, 'items', ';')} conditions, "${txt(n, 'matchLabel', '')}" (${n.variant})`,
  },
  {
    type: 'overlay-unsaved-bar',
    name: 'Unsaved Changes Bar',
    koName: '저장 안 됨 알림 줄 (Unsaved Changes)',
    category: 'overlays',
    description: '고친 내용이 아직 저장되지 않았음을 알리고 저장 · 되돌리기를 고르게 하는 줄',
    tags: ['unsaved', 'changes', 'save', 'discard', 'dirty', '저장', '변경', '되돌리기', '경고'],
    defaultSize: { width: 640, height: 56 },
    minSize: { width: 260, height: 44 },
    variants: [
      { id: 'bottom', label: '아래 떠 있는 줄' },
      { id: 'top', label: '위쪽 띠' },
      { id: 'dialog', label: '나가기 전 확인 창' },
    ],
    defaultVariant: 'bottom',
    primaryTextProp: 'text',
    defaultProps: {
      text: '저장하지 않은 변경 사항이 3개 있어요',
      save: '저장',
      discard: '되돌리기',
      title: '저장하지 않고 나갈까요?',
    },
    inspectorFields: [
      text('text', '안내 글'),
      text('save', '저장 버튼 글자'),
      text('discard', '되돌리기 버튼 글자'),
      text('title', '확인 창 제목 (나가기 전 확인 창)'),
    ],
    composability: { providesTags: ['STATE_LAYER', 'OVERLAY_PANEL'], acceptsAttachments: false },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `저장 안 됨 경고 (${n.variant}) — 페이지 이탈 시 beforeunload 확인, ⌘S로 저장`
        : `Unsaved changes warning (${n.variant}) — beforeunload confirm on leave, ⌘S saves`,
  },
  {
    type: 'data-version-history',
    name: 'Version History',
    koName: '변경 기록 (Version History)',
    category: 'data',
    description: '문서나 설정의 예전 버전을 시간 순서로 보여주고 골라서 되돌리게 하는 목록',
    tags: ['version', 'history', 'restore', 'revision', 'timeline', '버전', '기록', '되돌리기'],
    defaultSize: { width: 360, height: 300 },
    minSize: { width: 240, height: 140 },
    variants: [
      { id: 'timeline', label: '시간 순서 선' },
      { id: 'list', label: '목록' },
      { id: 'compare', label: '바뀐 내용 비교' },
    ],
    defaultVariant: 'timeline',
    defaultProps: {
      items:
        '지금 버전|김하늘|방금;가격표 문구 수정|박서연|오늘 14:20;새 사진 3장 추가|이민수|어제;처음 만듦|김하늘|11월 2일',
      restore: '이 버전으로 되돌리기',
      before: '월 9,900원',
      after: '월 12,000원',
    },
    inspectorFields: [
      area('items', '바뀐 내용|누가|언제 (세미콜론으로 구분)'),
      text('restore', '되돌리기 글자'),
      text('before', '바뀌기 전 (바뀐 내용 비교)'),
      text('after', '바뀐 뒤 (바뀐 내용 비교)'),
    ],
    composability: { providesTags: ['DATA_WIDGET'], acceptsAttachments: true },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `버전 기록 ${countOf(n, 'items', ';')}개 (${n.variant}, 되돌리기 전 확인 필요)`
        : `Version history x${countOf(n, 'items', ';')} (${n.variant}, confirm before restoring)`,
  },
  {
    type: 'data-activity-log',
    name: 'Activity Log',
    koName: '활동 기록 (Activity Log)',
    category: 'data',
    description: '누가 언제 무엇을 했는지 줄지어 보여주는 기록 (감사 기록 · 팀 활동)',
    tags: ['activity', 'audit', 'log', 'feed', 'history', 'events', '활동', '기록', '감사로그'],
    defaultSize: { width: 620, height: 280 },
    minSize: { width: 260, height: 140 },
    variants: [
      { id: 'feed', label: '흐름' },
      { id: 'table', label: '표' },
      { id: 'compact', label: '촘촘하게' },
    ],
    defaultVariant: 'feed',
    defaultProps: {
      items:
        '박서연|가격을 바꿨어요|아메리카노|10분 전;이민수|새로 추가했어요|딸기 케이크|1시간 전;김하늘|삭제했어요|겨울 한정 메뉴|어제;정유진|권한을 바꿨어요|이민수 → 편집자|2일 전',
      columns: '누가,무엇을,대상,언제',
    },
    inspectorFields: [
      area('items', '누가|무엇을|대상|언제 (세미콜론으로 구분)'),
      text('columns', '표 머리 줄 (표)'),
    ],
    composability: { providesTags: ['DATA_WIDGET'], acceptsAttachments: true },
    rendererFamily: 'work',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `활동(감사) 기록 ${countOf(n, 'items', ';')}건 (${n.variant}, 최신순 · 무한 스크롤)`
        : `Activity (audit) log x${countOf(n, 'items', ';')} (${n.variant}, newest first, infinite scroll)`,
  },
];

export const WORK_PATTERN_TYPES: string[] = WORK_PATTERN_ITEMS.map((item) => item.type);
