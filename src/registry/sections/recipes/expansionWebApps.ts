import type { SectionRecipe } from '../sectionRecipes';
import { contentSpan, makeSectionNode, twoCol } from './recipeHelpers';

/**
 * 30 Expansion Section Recipes for Modern Interactive Web Apps:
 * AI-Native Apps (8) + Productivity & Collaboration (10) + Creative Tools & Dev Workbenches (12).
 * All recipes produce zero overlaps and zero overflows across 1280px, 980px, and 390px.
 */
export const EXPANSION_WEB_APP_RECIPES: SectionRecipe[] = [
  // ==================== AI-NATIVE WEB APPS (8) ====================
  {
    id: 'sec-app-vibe-chat-stream',
    category: 'ai-dev',
    koName: '바이브코딩 AI 채팅 · 프롬프트 컴포저',
    description:
      'AI 스트리밍 대화, 추천 프롬프트 칩, 멀티모달 입력 독이 결합된 바이브코딩 좌측 패널',
    tags: ['바이브코딩', 'bolt', 'v0', 'lovable', 'AI챗', '프롬프트'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'ai-chat-stream',
          { x: s.x, y: 0, width: s.w, height: 392 },
          { sectionRole: 'ai-dev', name: 'AI 앱 생성 대화' },
        ),
        makeSectionNode(
          'ai-suggestion-chips',
          { x: s.x, y: 408, width: s.w, height: 48 },
          { sectionRole: 'ai-dev' },
        ),
        makeSectionNode(
          'ai-prompt-composer',
          { x: s.x, y: 472, width: s.w, height: 128 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-vibe-preview-stage',
    category: 'ai-dev',
    koName: '바이브코딩 라이브 프리뷰 + 배포 상태',
    description: '생성된 웹앱의 실시간 브라우저 프리뷰와 배포 상태 리스트를 결합한 스테이지',
    tags: ['바이브코딩', '라이브프리뷰', '배포', 'AI앱'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-vibe-preview',
          { x: s.x, y: 0, width: s.w, height: 480 },
          { sectionRole: 'ai-dev' },
        ),
        makeSectionNode(
          'dev-deployment-list',
          { x: s.x, y: 496, width: s.w, height: 224 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-notebook-qa',
    category: 'ai-dev',
    koName: 'AI 리서치 질의 · 출처 인용 · 노트',
    description: 'NotebookLM형 소스 기반 질의 스트림과 근거 인용 출처 카드를 결합한 리서치 섹션',
    tags: ['노트북', 'notebooklm', '리서치', '인용', 'AI'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'ai-chat-stream',
          { x: s.x, y: 0, width: s.w, height: 344 },
          { sectionRole: 'ai-dev', name: '소스 기반 리서치 Q&A' },
        ),
        makeSectionNode(
          'ai-citations',
          { x: s.x, y: 360, width: s.w, height: 128 },
          { sectionRole: 'ai-dev' },
        ),
        makeSectionNode(
          'ai-prompt-composer',
          { x: s.x, y: 504, width: s.w, height: 120 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-meeting-transcript',
    category: 'ai-dev',
    koName: 'AI 회의 녹음 전사 · 화자 분리 · 액션 아이템',
    description: '클로바노트/Granola형 오디오 파형 화자 전사와 자동 추출 회의록 액션 카드 조합',
    tags: ['회의록', '녹음', '전사', '클로바노트', 'AI요약'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-audio-transcript',
          { x: s.x, y: 0, width: s.w, height: 440 },
          { sectionRole: 'ai-dev' },
        ),
        makeSectionNode(
          'saas-meeting-notes',
          { x: s.x, y: 456, width: s.w, height: 224 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-ai-writing-stage',
    category: 'ai-dev',
    koName: 'AI 문서 공동편집 코파일럿 캔버스',
    description: '인라인 AI 문장 다듬기 제안과 프롬프트 컴포저가 결합된 문서 작성 캔버스',
    tags: ['AI글쓰기', '문서편집', '코파일럿', '캔버스'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-ai-doc-canvas',
          { x: s.x, y: 0, width: s.w, height: 448 },
          { sectionRole: 'ai-dev' },
        ),
        makeSectionNode(
          'ai-prompt-composer',
          { x: s.x, y: 464, width: s.w, height: 128 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-ai-video-stage',
    category: 'webapp-studio',
    koName: '생성형 AI 영상 프리뷰 · 프롬프트 스튜디오',
    description:
      'AI 영상 플레이어 프리뷰와 씬 생성 프롬프트 입력 바를 결합한 스튜디오 메인 스테이지',
    tags: ['AI영상', 'runway', 'heygen', '숏폼', '비디오'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'media-video-player',
          { x: s.x, y: 0, width: s.w, height: 344 },
          { sectionRole: 'webapp-studio', props: { title: 'AI 생성 씬 프리뷰 · 16:9 4K' } },
        ),
        makeSectionNode(
          'ai-prompt-composer',
          { x: s.x, y: 360, width: s.w, height: 128 },
          { sectionRole: 'webapp-studio' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-chatbot-builder',
    category: 'ai-dev',
    koName: 'AI 고객상담 챗봇 시뮬레이터 + 지식 소스',
    description: '실시간 챗봇 대화 시뮬레이션과 연결된 RAG 문서를 한 화면에서 검증하는 빌더 섹션',
    tags: ['챗봇', '채널톡', 'dify', '고객상담', 'AI'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-chatbot-simulator',
          { x: s.x, y: 0, width: s.w, height: 360 },
          { sectionRole: 'ai-dev' },
        ),
        makeSectionNode(
          'ai-rag-sources',
          { x: s.x, y: 376, width: s.w, height: 232 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-ai-code-review',
    category: 'ai-dev',
    koName: 'AI PR 코드 Diff 리뷰 + 승인 가드레일',
    description:
      '코드 변경점 Diff와 AI 리팩토링 제안 및 최종 머지 승인 카드를 결합한 개발 리뷰 섹션',
    tags: ['코드리뷰', 'PR', 'diff', 'AI개발', '리팩토링'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'dev-code-diff',
          { x: s.x, y: 0, width: s.w, height: 288 },
          { sectionRole: 'ai-dev' },
        ),
        makeSectionNode(
          'ai-hitl-approval',
          { x: s.x, y: 304, width: s.w, height: 216 },
          {
            sectionRole: 'ai-dev',
            props: {
              action: 'PR #1284 결제 웹훅 재시도 패치 자동 머지',
              tool: 'gh pr merge 1284 --squash',
            },
          },
        ),
      ];
    },
  },

  // ==================== COLLABORATION & PRODUCTIVITY (10) ====================
  {
    id: 'sec-app-slack-chat',
    category: 'webapp-collab',
    koName: '팀 채널 실시간 채팅 · 스레드 뷰',
    description: '슬랙/디스코드형 팀 채널 대화 스트림과 스레드 답글 입력 섹션',
    tags: ['슬랙', '디스코드', '채팅', '메신저', '팀협업'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-channel-chat',
          { x: s.x, y: 0, width: s.w, height: 592 },
          { sectionRole: 'webapp-collab' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-mail-reader-stage',
    category: 'webapp-collab',
    koName: '이메일 스레드 본문 + AI 스마트 답장',
    description: 'Superhuman/Gmail형 3단 이메일 클라이언트의 우측 본문 및 원클릭 답장 뷰',
    tags: ['이메일', '메일', 'superhuman', '인박스', 'AI답장'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-mail-reader',
          { x: s.x, y: 0, width: s.w, height: 592 },
          { sectionRole: 'webapp-collab' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-calendar-week',
    category: 'webapp-collab',
    koName: '주간 타임블록 캘린더 + 오늘 집중 태스크',
    description: 'Notion Calendar/Sunsama형 주간 타임그리드와 회의 액션 리스트 조합',
    tags: ['캘린더', '타임블록', '일정', '플래너', '생산성'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-calendar-timegrid',
          { x: s.x, y: 0, width: s.w, height: 480 },
          { sectionRole: 'webapp-collab' },
        ),
        makeSectionNode(
          'saas-meeting-notes',
          { x: s.x, y: 496, width: s.w, height: 200 },
          { sectionRole: 'webapp-collab' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-cal-booking',
    category: 'webapp-collab',
    koName: '미팅 예약 링크 · 가용 시간대 + 캘린더 연동',
    description: 'Cal.com/Calendly형 예약 이벤트 슬롯 관리와 외부 캘린더 앱 연동 카드 조합',
    tags: ['미팅예약', 'cal', 'calendly', '스케줄러', '예약링크'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-booking-slots',
          { x: s.x, y: 0, width: s.w, height: 376 },
          { sectionRole: 'webapp-collab' },
        ),
        makeSectionNode(
          'saas-integration-grid',
          { x: s.x, y: 392, width: s.w, height: 240 },
          { sectionRole: 'webapp-collab', props: { title: '연동된 캘린더 · 화상 회의 도구' } },
        ),
      ];
    },
  },
  {
    id: 'sec-app-notion-db-views',
    category: 'webapp-collab',
    koName: '노션형 멀티뷰 DB (표/보드/캘린더) + 위키',
    description: '노션 스타일 멀티뷰 데이터베이스와 문서 콜아웃을 조합한 올인원 워크스페이스',
    tags: ['노션', '데이터베이스', '위키', '문서', '협업'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-notion-db',
          { x: s.x, y: 0, width: s.w, height: 424 },
          { sectionRole: 'webapp-collab' },
        ),
        makeSectionNode(
          'saas-doc-callout-wiki',
          { x: s.x, y: 440, width: s.w, height: 224 },
          { sectionRole: 'webapp-collab' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-pomodoro-hub',
    category: 'webapp-collab',
    koName: '포모도로 집중 타이머 + 데일리 습관 루틴',
    description: '25분 집중 타이머·앰비언트 사운드 믹서와 오늘 완료할 루틴 체크리스트 조합',
    tags: ['포모도로', '집중', '타이머', '백색소음', '루틴'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-pomodoro-timer',
          { x: s.x, y: 0, width: s.w, height: 360 },
          { sectionRole: 'webapp-collab' },
        ),
        makeSectionNode(
          'mobile-habit-grid',
          { x: s.x, y: 376, width: s.w, height: 232 },
          { sectionRole: 'webapp-collab', props: { title: '오늘의 딥워크 & 집중 루틴' } },
        ),
      ];
    },
  },
  {
    id: 'sec-app-bookmark-reader',
    category: 'webapp-collab',
    koName: '아티클 북마크 · 하이라이트 리더 뷰',
    description: 'Readwise/Raindrop형 저장 아티클 본문 하이라이트와 메모 정리 섹션',
    tags: ['북마크', 'readwise', 'raindrop', '아티클', '리더'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-bookmark-reader',
          { x: s.x, y: 0, width: s.w, height: 432 },
          { sectionRole: 'webapp-collab' },
        ),
        makeSectionNode(
          'media-comment-thread',
          { x: s.x, y: 448, width: s.w, height: 216 },
          { sectionRole: 'webapp-collab', props: { title: '내 하이라이트 메모 & 태그 노트' } },
        ),
      ];
    },
  },
  {
    id: 'sec-app-second-brain',
    category: 'webapp-collab',
    koName: '세컨드 브레인 데일리 저널 + 습관 히트맵',
    description: '데일리 회고 노트, 습관 체크 그리드, 목표 달성 링을 결합한 개인 지식관리 섹션',
    tags: ['세컨드브레인', '저널', '회고', '습관', 'PKM'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode(
            'webapp-ai-doc-canvas',
            { x: c.x1, y: 0, width: c.cw, height: 320 },
            {
              sectionRole: 'webapp-collab',
              props: { docTitle: '오늘의 데일리 저널 · 2026.11.29', tone: '차분한 회고' },
            },
          ),
          makeSectionNode(
            'mobile-habit-grid',
            { x: c.x1, y: 336, width: c.cw, height: 232 },
            {
              sectionRole: 'webapp-collab',
            },
          ),
        ];
      }
      return [
        makeSectionNode(
          'webapp-ai-doc-canvas',
          { x: c.x1, y: 0, width: c.cw, height: 360 },
          {
            sectionRole: 'webapp-collab',
            props: { docTitle: '오늘의 데일리 저널 · 2026.11.29', tone: '차분한 회고' },
          },
        ),
        makeSectionNode(
          'mobile-habit-grid',
          { x: c.x2, y: 0, width: c.cw, height: 360 },
          {
            sectionRole: 'webapp-collab',
          },
        ),
        makeSectionNode(
          'chart-heatmap',
          { x: c.x1, y: 376, width: c.cw * 2 + 20, height: 224 },
          {
            sectionRole: 'webapp-collab',
            props: { title: '연간 저널 · 습관 기록 히트맵' },
          },
        ),
      ];
    },
  },
  {
    id: 'sec-app-loom-video-review',
    category: 'webapp-collab',
    koName: '비동기 화면 녹화 비디오 + 타임스탬프 피드백',
    description: 'Loom형 화면 녹화 플레이어와 타임스탬프 댓글 스레드를 결합한 비동기 협업 섹션',
    tags: ['loom', '화면녹화', '비동기협업', '비디오피드백'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'media-video-player',
          { x: s.x, y: 0, width: s.w, height: 328 },
          {
            sectionRole: 'webapp-collab',
            props: { title: 'v2.4 신규 대시보드 UX 워크스루 (04:18)' },
          },
        ),
        makeSectionNode(
          'media-comment-thread',
          { x: s.x, y: 344, width: s.w, height: 240 },
          { sectionRole: 'webapp-collab', props: { title: '타임스탬프 피드백 · 이모지 리액션' } },
        ),
      ];
    },
  },
  {
    id: 'sec-app-subscription-cashflow',
    category: 'webapp-collab',
    koName: '개인 구독 고정비 · 월간 예산 · 저축 목표',
    description:
      '월간 고정 구독비, 카테고리 지출 예산, 저축 목표를 한눈에 추적하는 개인 금융 웹 섹션',
    tags: ['구독관리', '고정비', '가계부', '현금흐름', '예산'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode(
            'fintech-budget-ring',
            { x: c.x1, y: 0, width: c.cw, height: 232 },
            { sectionRole: 'webapp-collab' },
          ),
          makeSectionNode(
            'fintech-savings-goal',
            { x: c.x1, y: 248, width: c.cw, height: 192 },
            { sectionRole: 'webapp-collab' },
          ),
        ];
      }
      return [
        makeSectionNode(
          'fintech-budget-ring',
          { x: c.x1, y: 0, width: c.cw, height: 248 },
          { sectionRole: 'webapp-collab' },
        ),
        makeSectionNode(
          'fintech-savings-goal',
          { x: c.x2, y: 0, width: c.cw, height: 248 },
          { sectionRole: 'webapp-collab' },
        ),
        makeSectionNode(
          'data-table',
          { x: c.x1, y: 264, width: c.cw * 2 + 20, height: 280 },
          {
            sectionRole: 'webapp-collab',
            props: {
              title: '정기 결제 구독 목록 (다음 결제일순)',
              columns: '서비스,카테고리,결제일,월 금액',
            },
          },
        ),
      ];
    },
  },

  // ==================== CREATIVE TOOLS, BUILDERS & DEV WORKBENCHES (12) ====================
  {
    id: 'sec-app-whiteboard-stage',
    category: 'webapp-studio',
    koName: '무한 화이트보드 · 포스트잇 협업 스테이지',
    description: 'Miro/FigJam형 실시간 멀티플레이어 화이트보드 캔버스 섹션',
    tags: ['화이트보드', 'miro', 'figjam', '브레인스토밍', '협업툴'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-whiteboard-canvas',
          { x: s.x, y: 0, width: s.w, height: 592 },
          { sectionRole: 'webapp-studio' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-form-builder',
    category: 'webapp-studio',
    koName: '노코드 설문 · 폼 블록 에디터 스테이지',
    description: 'Tally/Typeform형 드래그 질문 블록과 조건 분기 폼 빌더 캔버스',
    tags: ['폼빌더', '설문', 'tally', 'typeform', '노코드'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-form-canvas',
          { x: s.x, y: 0, width: s.w, height: 592 },
          { sectionRole: 'webapp-studio' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-slide-editor',
    category: 'webapp-studio',
    koName: '16:9 슬라이드 덱 · 프레젠테이션 스테이지',
    description: 'Gamma/Pitch형 16:9 슬라이드 편집 캔버스와 AI 레이아웃 변환 툴바',
    tags: ['슬라이드', '피치덱', 'gamma', 'pitch', '발표자료'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-slide-stage',
          { x: s.x, y: 0, width: s.w, height: 560 },
          { sectionRole: 'webapp-studio' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-design-tokens',
    category: 'webapp-studio',
    koName: '디자인 시스템 토큰 · 팔레트 & CSS 출력',
    description: '컬러·타이포·반경 디자인 토큰과 실시간 Tailwind/CSS 변수 내보내기 섹션',
    tags: ['디자인토큰', '디자인시스템', '팔레트', 'CSS', 'tailwind'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-token-palette',
          { x: s.x, y: 0, width: s.w, height: 424 },
          { sectionRole: 'webapp-studio' },
        ),
        makeSectionNode(
          'saas-changelog-feed',
          { x: s.x, y: 440, width: s.w, height: 200 },
          { sectionRole: 'webapp-studio', props: { title: '토큰 배포 버전 히스토리' } },
        ),
      ];
    },
  },
  {
    id: 'sec-app-sql-table',
    category: 'ai-dev',
    koName: '웹 SQL 쿼리 · 데이터베이스 테이블 그리드',
    description: 'Supabase/Airtable형 SQL 실행 바와 실시간 행 편집 스프레드시트',
    tags: ['SQL', 'supabase', 'DB', '테이블', '데이터그리드'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-sql-grid',
          { x: s.x, y: 0, width: s.w, height: 488 },
          { sectionRole: 'ai-dev' },
        ),
        makeSectionNode(
          'dev-schema-erd',
          { x: s.x, y: 504, width: s.w, height: 224 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-postman-workbench',
    category: 'ai-dev',
    koName: '웹 API 클라이언트 · HTTP 요청/응답 워크벤치',
    description: 'Postman/Hoppscotch형 HTTP 메서드, 헤더/바디 탭, JSON 응답 뷰 조합',
    tags: ['API', 'postman', 'REST', 'HTTP', '개발자툴'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-api-client',
          { x: s.x, y: 0, width: s.w, height: 448 },
          { sectionRole: 'ai-dev' },
        ),
        makeSectionNode(
          'saas-webhook-log',
          { x: s.x, y: 464, width: s.w, height: 224 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-log-apm',
    category: 'ai-dev',
    koName: '실시간 로그 탐색기 · APM 에러 모니터링',
    description: 'Datadog/Sentry형 실시간 로그 볼륨 차트, 에러 로그 스트림, 서비스 가동률 조합',
    tags: ['로그', 'APM', 'sentry', 'datadog', '모니터링'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'webapp-log-stream',
          { x: s.x, y: 0, width: s.w, height: 456 },
          { sectionRole: 'ai-dev' },
        ),
        makeSectionNode(
          'dev-service-health',
          { x: s.x, y: 472, width: s.w, height: 224 },
          { sectionRole: 'ai-dev' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-coding-practice',
    category: 'webapp-studio',
    koName: '인터랙티브 코딩 문제 · 코드 에디터 · 채점',
    description: 'LeetCode/Codecademy형 실습 과제, 코드 Diff/에디터, 테스트 실행 터미널 조합',
    tags: ['코딩실습', '알고리즘', '에디터', '테스트', '에듀테크'],
    preferredDevice: 'desktop',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'dev-code-diff',
          { x: s.x, y: 0, width: s.w, height: 320 },
          { sectionRole: 'webapp-studio' },
        ),
        makeSectionNode(
          'saas-terminal',
          { x: s.x, y: 336, width: s.w, height: 248 },
          { sectionRole: 'webapp-studio' },
        ),
      ];
    },
  },
  {
    id: 'sec-app-music-catalog',
    category: 'webapp-studio',
    koName: '음악 · Lo-Fi 스트리밍 앨범 & 트랙 라이브러리',
    description: 'Spotify Web형 추천 플레이리스트 캐러셀과 트랙 목록 테이블 조합',
    tags: ['음악', 'spotify', 'lofi', '플레이리스트', '스트리밍'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'media-carousel',
          { x: s.x, y: 0, width: s.w, height: 264 },
          {
            sectionRole: 'webapp-studio',
            props: {
              title: '오늘의 딥워크 Lo-Fi & 집중 플레이리스트',
              subtitle: '코딩·디자인 작업에 맞춘 112bpm 무가사 인스트루멘탈 큐레이션',
            },
          },
        ),
        makeSectionNode(
          'data-table',
          { x: s.x, y: 280, width: s.w, height: 288 },
          {
            sectionRole: 'webapp-studio',
            props: {
              title: '지금 많이 듣는 집중 트랙',
              columns: '트랙명,아티스트,앨범,재생시간',
            },
          },
        ),
      ];
    },
  },
  {
    id: 'sec-app-resume-builder',
    category: 'webapp-studio',
    koName: '실시간 이력서 입력 · 경력 체크리스트',
    description: '좌우 분할 이력서 빌더에서 경력·프로젝트·기술 스택을 편집하는 섹션',
    tags: ['이력서', 'CV', '포트폴리오', '빌더', '취업'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'input-wizard-form',
          { x: s.x, y: 0, width: s.w, height: 288 },
          { sectionRole: 'webapp-studio', props: { title: '경력 · 핵심 프로젝트 입력' } },
        ),
        makeSectionNode(
          'mkt-brand-timeline',
          { x: s.x, y: 304, width: s.w, height: 264 },
          { sectionRole: 'webapp-studio', props: { heading: '경력 타임라인 미리보기' } },
        ),
      ];
    },
  },
  {
    id: 'sec-app-invoice-maker',
    category: 'webapp-studio',
    koName: '견적서 · 인보이스 항목 편집 & 실시간 프리뷰',
    description: '프리랜서/에이전시용 청구 항목 입력과 세금계산서 인보이스 실시간 미리보기',
    tags: ['견적서', '인보이스', '청구서', '세금계산서', '마이크로SaaS'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const s = contentSpan(w);
      return [
        makeSectionNode(
          'saas-invoice-preview',
          { x: s.x, y: 0, width: s.w, height: 320 },
          { sectionRole: 'webapp-studio' },
        ),
        makeSectionNode(
          'data-table',
          { x: s.x, y: 336, width: s.w, height: 248 },
          {
            sectionRole: 'webapp-studio',
            props: {
              title: '최근 발행 견적 · 정산 내역',
              columns: '문서번호,클라이언트,상태,청구액',
            },
          },
        ),
      ];
    },
  },
  {
    id: 'sec-app-seo-shortlink-stats',
    category: 'webapp-studio',
    koName: '웹사이트 SEO · 단축 URL 성과 진단 패널',
    description: '핵심 웹 바이탈/클릭 성과 링 차트와 링크·페이지 진단 목록을 결합한 유틸리티 섹션',
    tags: ['SEO', '단축링크', 'UTM', '성능진단', '마이크로SaaS'],
    preferredDevice: 'both',
    buildNodes: (w) => {
      const c = twoCol(w, 20);
      if (c.isMobile) {
        return [
          makeSectionNode(
            'chart-progress-rings',
            { x: c.x1, y: 0, width: c.cw, height: 216 },
            { sectionRole: 'webapp-studio' },
          ),
          makeSectionNode(
            'data-table',
            { x: c.x1, y: 232, width: c.cw, height: 280 },
            { sectionRole: 'webapp-studio' },
          ),
        ];
      }
      return [
        makeSectionNode(
          'chart-progress-rings',
          { x: c.x1, y: 0, width: c.cw, height: 240 },
          { sectionRole: 'webapp-studio' },
        ),
        makeSectionNode(
          'chart-geo-stats',
          { x: c.x2, y: 0, width: c.cw, height: 240 },
          { sectionRole: 'webapp-studio' },
        ),
        makeSectionNode(
          'data-table',
          { x: c.x1, y: 256, width: c.cw * 2 + 20, height: 280 },
          { sectionRole: 'webapp-studio' },
        ),
      ];
    },
  },
];
