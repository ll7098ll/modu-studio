import type { CatalogCategory, CatalogItem, SandboxNode, SocketTag } from '@/types/studio';

const txt = (node: SandboxNode, key: string, fb: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fb;

interface WebAppBlockSpec {
  type: string;
  name: string;
  koName: string;
  category: CatalogCategory;
  description: string;
  tags: string[];
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  variants?: Array<{ id: string; label: string }>;
  primaryTextProp?: string;
  defaultProps?: Record<string, unknown>;
  inspectorFields?: CatalogItem['inspectorFields'];
  providesTags?: SocketTag[];
  acceptsAttachments?: boolean;
  acceptsOverlays?: boolean;
  acceptsStateLayers?: boolean;
}

const SPECS: WebAppBlockSpec[] = [
  // ================= ① 협업 · 메시징 · 캘린더 (6) =================
  {
    type: 'webapp-channel-chat',
    name: 'Team Channel Chat Stream',
    koName: '팀 채널 실시간 채팅 · 스레드',
    category: 'saas',
    description: '슬랙/디스코드형 채널 헤더, 메시지 스트림, 이모지 반응, 스레드 답글 입력 바',
    tags: ['chat', 'slack', 'discord', 'channel', 'messenger', '채팅', '메신저', '슬랙', '스레드'],
    w: 680,
    h: 520,
    minW: 320,
    minH: 260,
    variants: [
      { id: 'channel', label: '팀 채널' },
      { id: 'thread', label: '스레드 집중' },
    ],
    primaryTextProp: 'channel',
    defaultProps: {
      channel: '# product-launch',
      topic: 'v2.4 출시 일정 및 실시간 디자인 QA 공유 채널',
      onlineCount: 18,
    },
    inspectorFields: [
      { key: 'channel', label: '채널명', type: 'text' },
      { key: 'topic', label: '채널 설명', type: 'text' },
      { key: 'onlineCount', label: '접속 인원', type: 'number', min: 1, max: 999 },
    ],
    acceptsOverlays: true,
    acceptsStateLayers: true,
  },
  {
    type: 'webapp-mail-list',
    name: 'Split Inbox Message List',
    koName: '이메일 · 인박스 스플릿 리스트',
    category: 'data',
    description: '읽지 않음·중요·AI 요약 태그가 붙은 Superhuman/Linear형 좌측 메시지 리스트',
    tags: ['inbox', 'email', 'mail', 'triage', '이메일', '메일함', '인박스', '알림'],
    w: 312,
    h: 640,
    minW: 240,
    minH: 260,
    variants: [
      { id: 'email', label: '이메일 인박스' },
      { id: 'triage', label: '이슈 트리아지' },
    ],
    primaryTextProp: 'title',
    defaultProps: {
      title: '받은편지함 · 미확인 4',
      filter: '중요,AI 요약,첨부파일',
    },
    inspectorFields: [
      { key: 'title', label: '인박스 제목', type: 'text' },
      { key: 'filter', label: '필터 탭', type: 'text' },
    ],
    acceptsStateLayers: true,
  },
  {
    type: 'webapp-mail-reader',
    name: 'Email Thread Viewer & AI Reply',
    koName: '메일 본문 뷰어 · AI 빠른 답장',
    category: 'saas',
    description: '발신자 메타, 본문 스레드, 첨부 파일과 원클릭 AI 스마트 답장 칩을 갖춘 뷰어',
    tags: ['email', 'reader', 'reply', 'ai-reply', '메일본문', '빠른답장', '이메일'],
    w: 680,
    h: 520,
    minW: 320,
    minH: 260,
    variants: [{ id: 'default', label: '스레드 뷰어' }],
    primaryTextProp: 'subject',
    defaultProps: {
      subject: '[협업 제안] Q4 엔터프라이즈 파일럿 도입 일정 확인 요청',
      sender: '김서연 · 프로덕트 리드 <sy.kim@acme.kr>',
      summary: 'AI 요약: 다음 주 화요일 14시 킥오프 미팅 확정 및 보안 체크리스트 송부 요청',
    },
    inspectorFields: [
      { key: 'subject', label: '제목', type: 'text' },
      { key: 'sender', label: '발신자', type: 'text' },
      { key: 'summary', label: 'AI 1줄 요약', type: 'text' },
    ],
  },
  {
    type: 'webapp-calendar-timegrid',
    name: 'Weekly Time-Block Calendar Grid',
    koName: '주간 타임블록 캘린더 그리드',
    category: 'saas',
    description: 'Notion Calendar/Sunsama형 시간대별 일정 블록, 집중 시간, 화상 미팅 링크 그리드',
    tags: ['calendar', 'timeblock', 'schedule', 'planner', '캘린더', '타임블록', '일정', '스케줄'],
    w: 720,
    h: 520,
    minW: 320,
    minH: 280,
    variants: [
      { id: 'week', label: '주간 타임블록' },
      { id: 'day', label: '일간 집중 뷰' },
    ],
    primaryTextProp: 'title',
    defaultProps: {
      title: '2026년 11월 4주차 · 집중 스케줄',
      timezone: 'KST (UTC+9)',
    },
    inspectorFields: [
      { key: 'title', label: '캘린더 제목', type: 'text' },
      { key: 'timezone', label: '시간대', type: 'text' },
    ],
  },
  {
    type: 'webapp-booking-slots',
    name: 'Meeting Booking Link & Availability',
    koName: '미팅 예약 링크 · 가용 시간대 설정',
    category: 'commerce',
    description: 'Cal.com/Calendly형 예약 이벤트 유형, 요일별 가용 시간, 화상 링크 자동 생성 패널',
    tags: [
      'booking',
      'cal',
      'calendly',
      'meeting',
      'scheduler',
      '미팅예약',
      '예약링크',
      '스케줄러',
    ],
    w: 640,
    h: 420,
    minW: 300,
    minH: 240,
    variants: [
      { id: 'manage', label: '예약 링크 관리' },
      { id: 'public', label: '공개 예약 선택' },
    ],
    primaryTextProp: 'title',
    defaultProps: {
      title: '30분 프로덕트 커피챗 · 데모 미팅',
      slug: 'cal.app/minsu/30min-demo',
      duration: '30분 · Google Meet 자동 생성',
    },
    inspectorFields: [
      { key: 'title', label: '미팅 제목', type: 'text' },
      { key: 'slug', label: '예약 URL', type: 'text' },
      { key: 'duration', label: '진행 시간/방식', type: 'text' },
    ],
  },
  {
    type: 'webapp-thread-inspector',
    name: 'Right Detail & Properties Inspector',
    koName: '우측 이슈 · 채널 속성 인스펙터',
    category: 'saas',
    description: 'Linear/Slack형 우측 사이드 패널: 상태, 담당자, 우선순위, 라벨, 연관 링크 관리',
    tags: ['inspector', 'properties', 'linear', 'details', '인스펙터', '속성패널', '이슈상세'],
    w: 272,
    h: 620,
    minW: 220,
    minH: 240,
    variants: [
      { id: 'issue', label: '이슈 속성' },
      { id: 'channel', label: '채널 정보' },
    ],
    primaryTextProp: 'title',
    defaultProps: {
      title: 'PRO-412 · 결제 웹훅 재시도',
      status: '진행 중 (In Progress)',
      priority: '긴급 (Urgent)',
      assignee: '박도현 · 백엔드',
    },
    inspectorFields: [
      { key: 'title', label: '항목 제목', type: 'text' },
      { key: 'status', label: '상태', type: 'text' },
      { key: 'assignee', label: '담당자', type: 'text' },
    ],
  },

  // ================= ② 크리에이티브 툴 · 에디터 · 노코드 빌더 (6) =================
  {
    type: 'webapp-whiteboard-canvas',
    name: 'Infinite Whiteboard & Sticky Canvas',
    koName: '무한 화이트보드 · 포스트잇 캔버스',
    category: 'media',
    description:
      'Miro/FigJam형 도트 그리드 캔버스, 멀티플레이어 커서, 포스트잇, 연결 화살표, 줌 독',
    tags: [
      'whiteboard',
      'miro',
      'figjam',
      'diagram',
      'canvas',
      '화이트보드',
      '포스트잇',
      '다이어그램',
    ],
    w: 760,
    h: 520,
    minW: 320,
    minH: 280,
    variants: [
      { id: 'brainstorm', label: '브레인스토밍 보드' },
      { id: 'retro', label: '스프린트 회고 보드' },
    ],
    primaryTextProp: 'title',
    defaultProps: {
      title: 'Q1 서비스 플로우 브레인스토밍',
      cursors: '지수,민호,현우',
    },
    inspectorFields: [
      { key: 'title', label: '보드 제목', type: 'text' },
      { key: 'cursors', label: '접속자 커서', type: 'text' },
    ],
  },
  {
    type: 'webapp-form-canvas',
    name: 'No-Code Form & Survey Builder',
    koName: '노코드 설문 · 폼 에디터 캔버스',
    category: 'inputs',
    description: 'Tally/Typeform형 드래그 질문 블록, 분기 로직 배지, 실시간 응답 미리보기 캔버스',
    tags: ['form', 'survey', 'tally', 'typeform', 'builder', '설문', '폼빌더', '노코드'],
    w: 720,
    h: 520,
    minW: 320,
    minH: 280,
    variants: [
      { id: 'editor', label: '블록 에디터' },
      { id: 'preview', label: '응답 미리보기' },
    ],
    primaryTextProp: 'title',
    defaultProps: {
      title: '신규 온보딩 만족도 & 기능 우선순위 설문',
      questionCount: 6,
      completionRate: '84.2%',
    },
    inspectorFields: [
      { key: 'title', label: '설문 제목', type: 'text' },
      { key: 'completionRate', label: '예상 완료율', type: 'text' },
    ],
  },
  {
    type: 'webapp-video-timeline',
    name: 'Multi-Track Video & Audio Timeline',
    koName: '멀티트랙 영상 · 오디오 타임라인',
    category: 'media',
    description:
      'CapCut/Descript형 비디오·자막·오디오 파형 멀티트랙, 플레이헤드, 컷 편집 컨트롤 바',
    tags: ['video', 'timeline', 'editor', 'capcut', 'audio', '영상편집', '타임라인', '숏폼'],
    w: 1120,
    h: 168,
    minW: 320,
    minH: 136,
    variants: [
      { id: 'video', label: '영상 + 자막 + BGM' },
      { id: 'audio', label: '보이스 · 팟캐스트 트랙' },
    ],
    primaryTextProp: 'project',
    defaultProps: {
      project: '신제품_런칭_릴스_최종.mp4',
      duration: '00:42 / 01:15',
    },
    inspectorFields: [
      { key: 'project', label: '클립/프로젝트명', type: 'text' },
      { key: 'duration', label: '재생 위치', type: 'text' },
    ],
  },
  {
    type: 'webapp-slide-stage',
    name: 'Presentation Slide Deck Stage',
    koName: '16:9 프레젠테이션 슬라이드 스테이지',
    category: 'media',
    description: 'Gamma/Pitch형 16:9 슬라이드 캔버스, 발표자 노트, AI 레이아웃 리디자인 툴바',
    tags: [
      'slide',
      'deck',
      'presentation',
      'gamma',
      'pitch',
      '슬라이드',
      '발표자료',
      '프레젠테이션',
    ],
    w: 760,
    h: 500,
    minW: 320,
    minH: 260,
    variants: [
      { id: 'pitch', label: 'IR 피치덱' },
      { id: 'newsletter', label: '뉴스레터 캔버스' },
    ],
    primaryTextProp: 'slideTitle',
    defaultProps: {
      slideTitle: '2026 Q4 프로덕트 성장 전략 & 로드맵',
      slideIndex: '03 / 14',
      subtitle: '월간 활성 워크스페이스 3.4배 성장과 AI 자동화 도입 성과',
    },
    inspectorFields: [
      { key: 'slideTitle', label: '슬라이드 제목', type: 'text' },
      { key: 'subtitle', label: '보조 설명', type: 'text' },
      { key: 'slideIndex', label: '페이지 번호', type: 'text' },
    ],
  },
  {
    type: 'webapp-inspector-panel',
    name: 'Creative Tool Properties Inspector',
    koName: '크리에이티브 툴 우측 속성 인스펙터',
    category: 'frames',
    description: 'Figma/Webflow/CapCut형 레이아웃·배색·타이포·모션·내보내기 우측 속성 패널',
    tags: ['inspector', 'properties', 'figma', 'studio', 'tool', '인스펙터', '속성', '에디터'],
    w: 248,
    h: 620,
    minW: 210,
    minH: 260,
    variants: [
      { id: 'design', label: '디자인 · 스타일' },
      { id: 'video', label: '미디어 · 효과' },
      { id: 'form', label: '로직 · 분기 설정' },
    ],
    primaryTextProp: 'title',
    defaultProps: {
      title: '선택 레이어 속성',
      sectionA: '크기 · 여백 (Auto)',
      sectionB: '채우기 · 테두리 · 반경',
    },
    inspectorFields: [
      { key: 'title', label: '패널 제목', type: 'text' },
      { key: 'sectionA', label: '상단 섹션', type: 'text' },
      { key: 'sectionB', label: '중단 섹션', type: 'text' },
    ],
  },
  {
    type: 'webapp-token-palette',
    name: 'Design System Token & CSS Studio',
    koName: '디자인 토큰 · 컬러·타이포 스튜디오',
    category: 'saas',
    description: '시맨틱 컬러 스케일, 타이포 계층, 반경 토큰 실시간 미리보기 및 CSS 변수 복사기',
    tags: [
      'tokens',
      'design-system',
      'tailwind',
      'palette',
      '디자인토큰',
      '디자인시스템',
      '팔레트',
    ],
    w: 740,
    h: 480,
    minW: 320,
    minH: 260,
    variants: [{ id: 'default', label: '토큰 + CSS 출력' }],
    primaryTextProp: 'title',
    defaultProps: {
      title: 'Core Brand Design Tokens v3.2',
      format: 'CSS Variables / Tailwind v4',
    },
    inspectorFields: [
      { key: 'title', label: '시스템명', type: 'text' },
      { key: 'format', label: '출력 형식', type: 'text' },
    ],
  },

  // ================= ③ AI 네이티브 앱 · 리서치 · 바이브코딩 (6) =================
  {
    type: 'webapp-vibe-preview',
    name: 'Vibe-Coding Live App Preview',
    koName: '바이브코딩 라이브 프리뷰 · 배포 뷰',
    category: 'ai',
    description:
      'Bolt/v0/Lovable형 브라우저 주소창, 코드↔프리뷰 탭, 데스크톱/모바일 토글, 원클릭 배포',
    tags: ['vibe', 'bolt', 'v0', 'lovable', 'preview', '바이브코딩', '라이브프리뷰', '웹빌더'],
    w: 504,
    h: 640,
    minW: 300,
    minH: 280,
    variants: [
      { id: 'preview', label: '라이브 프리뷰' },
      { id: 'code', label: '코드 보기' },
    ],
    primaryTextProp: 'url',
    defaultProps: {
      url: 'https://preview-8x2a.app.local/dashboard',
      appTitle: '생성된 실시간 구독 트래커 앱',
      status: '빌드 완료 · 0 에러',
    },
    inspectorFields: [
      { key: 'url', label: '프리뷰 URL', type: 'text' },
      { key: 'appTitle', label: '앱 이름', type: 'text' },
      { key: 'status', label: '빌드 상태', type: 'text' },
    ],
    acceptsStateLayers: true,
  },
  {
    type: 'webapp-source-notebook',
    name: 'AI Research Source Notebook Panel',
    koName: 'AI 리서치 멀티 소스 · 인용 패널',
    category: 'ai',
    description: 'NotebookLM형 PDF·웹페이지·유튜브 영상 소스 체크리스트, 오디오 브리핑 생성 버튼',
    tags: ['notebooklm', 'research', 'sources', 'citations', '노트북', '리서치', '소스관리', 'AI'],
    w: 224,
    h: 620,
    minW: 200,
    minH: 260,
    variants: [{ id: 'default', label: '소스 체크리스트' }],
    primaryTextProp: 'title',
    defaultProps: {
      title: '리서치 소스 (5)',
      audioSummary: 'AI 팟캐스트 요약 (12:40)',
    },
    inspectorFields: [
      { key: 'title', label: '패널 제목', type: 'text' },
      { key: 'audioSummary', label: '오디오 브리핑', type: 'text' },
    ],
  },
  {
    type: 'webapp-audio-transcript',
    name: 'AI Meeting Transcript & Speaker Notes',
    koName: 'AI 회의록 화자 분리 전사 · 파형',
    category: 'ai',
    description:
      '클로바노트/Granola형 오디오 파형, 화자별 타임스탬프 스크립트, AI 핵심 결정사항 추출',
    tags: ['transcript', 'meeting', 'audio', 'clova', 'granola', '회의록', '녹음', '전사', '요약'],
    w: 680,
    h: 520,
    minW: 320,
    minH: 260,
    variants: [{ id: 'default', label: '화자 전사 + 요약' }],
    primaryTextProp: 'title',
    defaultProps: {
      title: '주간 프로덕트 리뷰 미팅 · 42분 녹음',
      speakers: '화자 3명 감지 · 한국어 99.2%',
    },
    inspectorFields: [
      { key: 'title', label: '회의 제목', type: 'text' },
      { key: 'speakers', label: '인식 상태', type: 'text' },
    ],
    acceptsStateLayers: true,
  },
  {
    type: 'webapp-ai-doc-canvas',
    name: 'AI Collaborative Document Canvas',
    koName: 'AI 공동편집 · 인라인 제안 문서 캔버스',
    category: 'ai',
    description:
      'Notion AI/ChatGPT Canvas형 본문 에디터, 인라인 문장 다듬기 Diff 카드, 톤·길이 슬라이더',
    tags: ['writing', 'canvas', 'copilot', 'doc', 'editor', '글쓰기', '문서편집', '코파일럿'],
    w: 504,
    h: 640,
    minW: 300,
    minH: 280,
    variants: [{ id: 'default', label: '문서 + 인라인 제안' }],
    primaryTextProp: 'docTitle',
    defaultProps: {
      docTitle: '2026 신규 기능 런칭 보도자료 초안',
      tone: '전문적 · 간결하게',
    },
    inspectorFields: [
      { key: 'docTitle', label: '문서 제목', type: 'text' },
      { key: 'tone', label: 'AI 톤 설정', type: 'text' },
    ],
    acceptsStateLayers: true,
  },
  {
    type: 'webapp-prompt-presets',
    name: 'AI Model & Prompt Preset Dock',
    koName: 'AI 모델 · 파라미터 · 프롬프트 프리셋 바',
    category: 'ai',
    description:
      '모델 선택, Temperature/토큰 제어, 역할 프리셋 카드를 한곳에서 관리하는 AI 설정 패널',
    tags: ['prompt', 'model', 'preset', 'llm', 'settings', '프롬프트', '모델설정', '파라미터'],
    w: 240,
    h: 580,
    minW: 200,
    minH: 240,
    variants: [{ id: 'default', label: '모델 & 프리셋' }],
    primaryTextProp: 'title',
    defaultProps: {
      title: '모델 · 프롬프트 프리셋',
      model: 'Gemini 2.5 Pro · 128k',
    },
    inspectorFields: [
      { key: 'title', label: '패널 제목', type: 'text' },
      { key: 'model', label: '선택 모델', type: 'text' },
    ],
  },
  {
    type: 'webapp-chatbot-simulator',
    name: 'AI Chatbot Flow & Widget Simulator',
    koName: 'AI 고객상담 챗봇 시뮬레이터 · 위젯',
    category: 'ai',
    description: '채널톡/Dify형 지식 연동 챗봇 테스트 대화창, 핸드오프 규칙, 사이트 임베드 프리뷰',
    tags: ['chatbot', 'widget', 'support', 'dify', 'channeltalk', '챗봇', '고객상담', '시뮬레이터'],
    w: 680,
    h: 480,
    minW: 320,
    minH: 260,
    variants: [{ id: 'default', label: '플로우 + 위젯 테스트' }],
    primaryTextProp: 'botName',
    defaultProps: {
      botName: '루나 AI 상담 에이전트',
      resolutionRate: '자동 해결률 87.4%',
    },
    inspectorFields: [
      { key: 'botName', label: '챗봇 이름', type: 'text' },
      { key: 'resolutionRate', label: '자동 해결 지표', type: 'text' },
    ],
    acceptsStateLayers: true,
  },

  // ================= ④ 데이터 · 개발자 · 개인 생산성 유틸리티 (6) =================
  {
    type: 'webapp-notion-db',
    name: 'Notion Multi-View Database',
    koName: '노션형 멀티뷰 데이터베이스 (표/보드/갤러리)',
    category: 'data',
    description:
      '표·보드·캘린더·갤러리 뷰 전환 탭, 멀티 속성 태그, 인라인 필터·정렬을 갖춘 워크스페이스 DB',
    tags: ['notion', 'database', 'table', 'board', 'pkm', '노션', '데이터베이스', '멀티뷰'],
    w: 940,
    h: 500,
    minW: 320,
    minH: 260,
    variants: [
      { id: 'table', label: '표 보기' },
      { id: 'board', label: '보드 보기' },
    ],
    primaryTextProp: 'title',
    defaultProps: {
      title: '제품 로드맵 & 콘텐츠 파이프라인 DB',
      views: '전체 표,상태별 보드,월간 캘린더,갤러리',
    },
    inspectorFields: [
      { key: 'title', label: '데이터베이스명', type: 'text' },
      { key: 'views', label: '뷰 탭 목록', type: 'text' },
    ],
    acceptsStateLayers: true,
  },
  {
    type: 'webapp-sql-grid',
    name: 'Web SQL Editor & Data Spreadsheet',
    koName: '웹 SQL 쿼리 · DB 테이블 데이터 그리드',
    category: 'data',
    description:
      'Supabase/Airtable형 상단 SQL 쿼리 실행 바 + 타입 배지 컬럼 + 실시간 행 편집 스프레드시트',
    tags: ['sql', 'supabase', 'airtable', 'database', 'grid', '데이터베이스', '테이블', '쿼리'],
    w: 760,
    h: 520,
    minW: 320,
    minH: 260,
    variants: [{ id: 'default', label: 'SQL + 테이블 그리드' }],
    primaryTextProp: 'tableName',
    defaultProps: {
      tableName: 'public.subscriptions (4,820 rows)',
      query:
        'SELECT id, org_name, plan, mrr_krw, status FROM subscriptions ORDER BY mrr_krw DESC LIMIT 50;',
    },
    inspectorFields: [
      { key: 'tableName', label: '테이블명', type: 'text' },
      { key: 'query', label: 'SQL 쿼리', type: 'textarea' },
    ],
    acceptsStateLayers: true,
  },
  {
    type: 'webapp-api-client',
    name: 'HTTP API Client Request Workbench',
    koName: '웹 API 클라이언트 · 요청/응답 워크벤치',
    category: 'saas',
    description:
      'Postman/Hoppscotch형 HTTP 메서드·URL 바, Params/Headers/Body 탭, 200 OK JSON 응답 뷰',
    tags: ['api', 'postman', 'http', 'rest', 'json', '개발자', '요청테스트', '워크벤치'],
    w: 760,
    h: 520,
    minW: 320,
    minH: 260,
    variants: [
      { id: 'rest', label: 'REST JSON' },
      { id: 'graphql', label: 'GraphQL' },
    ],
    primaryTextProp: 'endpoint',
    defaultProps: {
      method: 'POST',
      endpoint: 'https://api.service.dev/v2/workspaces/sync',
      latency: '200 OK · 84ms · 2.4KB',
    },
    inspectorFields: [
      { key: 'method', label: 'HTTP 메서드', type: 'text' },
      { key: 'endpoint', label: '엔드포인트 URL', type: 'text' },
      { key: 'latency', label: '응답 상태', type: 'text' },
    ],
  },
  {
    type: 'webapp-log-stream',
    name: 'Real-Time Log Explorer & Stack Trace',
    koName: '실시간 로그 탐색기 · 에러 스택 APM',
    category: 'data',
    description: 'Datadog/Sentry형 로그 쿼리 필터, 에러 볼륨 히스토그램, 레벨별 실시간 로그 스트림',
    tags: ['logs', 'apm', 'sentry', 'datadog', 'observability', '로그', '에러추적', '모니터링'],
    w: 760,
    h: 520,
    minW: 320,
    minH: 260,
    variants: [{ id: 'default', label: '로그 스트림 + 스택' }],
    primaryTextProp: 'query',
    defaultProps: {
      query: 'service:checkout-api env:prod status:error',
      errorRate: '0.14% (최근 1시간 18건)',
    },
    inspectorFields: [
      { key: 'query', label: '로그 필터 쿼리', type: 'text' },
      { key: 'errorRate', label: '에러 지표', type: 'text' },
    ],
    acceptsStateLayers: true,
  },
  {
    type: 'webapp-pomodoro-timer',
    name: 'Pomodoro Focus Timer & Sound Mixer',
    koName: '포모도로 집중 타이머 · 백색소음 믹서',
    category: 'saas',
    description:
      '25분 집중 원형 타이머, 오늘 집중 세션 카운트, 빗소리·카페·Lo-Fi 앰비언트 사운드 슬라이더',
    tags: ['pomodoro', 'focus', 'timer', 'lofi', 'ambient', '포모도로', '집중타이머', '백색소음'],
    w: 720,
    h: 440,
    minW: 300,
    minH: 240,
    variants: [
      { id: 'focus', label: '집중 25:00' },
      { id: 'break', label: '휴식 05:00' },
    ],
    primaryTextProp: 'task',
    defaultProps: {
      task: '디자인 시스템 v3 컴포넌트 명세 작성',
      timer: '18:42',
      sessions: '오늘 4 / 6 세션 완료',
    },
    inspectorFields: [
      { key: 'task', label: '현재 집중 작업', type: 'text' },
      { key: 'timer', label: '남은 시간', type: 'text' },
      { key: 'sessions', label: '완료 세션', type: 'text' },
    ],
  },
  {
    type: 'webapp-bookmark-reader',
    name: 'Bookmark & Highlight Reader Feed',
    koName: '아티클 북마크 · 하이라이트 리더 뷰',
    category: 'data',
    description:
      'Readwise/Raindrop형 저장 아티클 카드, 형광펜 하이라이트 메모, 태그 정리 및 읽기 진행률',
    tags: [
      'bookmark',
      'readwise',
      'raindrop',
      'reader',
      'highlights',
      '북마크',
      '아티클',
      '하이라이트',
    ],
    w: 680,
    h: 520,
    minW: 320,
    minH: 260,
    variants: [
      { id: 'reader', label: '하이라이트 리더' },
      { id: 'cards', label: '북마크 카드' },
    ],
    primaryTextProp: 'title',
    defaultProps: {
      title: 'Local-First 소프트웨어가 차세대 웹앱의 표준이 되는 이유',
      source: 'inkandswitch.com · 읽는 시간 8분 · 하이라이트 4개',
    },
    inspectorFields: [
      { key: 'title', label: '아티클 제목', type: 'text' },
      { key: 'source', label: '출처 · 메타', type: 'text' },
    ],
  },
];

export const WEB_APP_CATALOG_BLOCKS: CatalogItem[] = SPECS.map((s) => ({
  type: s.type,
  name: s.name,
  koName: s.koName,
  category: s.category,
  description: s.description,
  tags: s.tags,
  defaultSize: { width: s.w, height: s.h },
  minSize: { width: s.minW ?? Math.min(220, s.w), height: s.minH ?? Math.min(120, s.h) },
  variants: s.variants ?? [{ id: 'default', label: '기본' }],
  defaultVariant: s.variants?.[0]?.id ?? 'default',
  defaultProps: s.defaultProps ?? {},
  primaryTextProp: s.primaryTextProp,
  inspectorFields: s.inspectorFields,
  composability: {
    providesTags: s.providesTags ?? ['DATA_WIDGET', 'ANY_CONTENT'],
    acceptsAttachments: s.acceptsAttachments ?? true,
    acceptsOverlays: s.acceptsOverlays,
    acceptsStateLayers: s.acceptsStateLayers,
  },
  rendererFamily: 'webapp',
  semanticSummary: (n, l) =>
    l === 'ko'
      ? `${s.koName} (${txt(n, s.primaryTextProp ?? 'title', s.koName)})`
      : `${s.name} (${txt(n, s.primaryTextProp ?? 'title', s.name)})`,
}));
