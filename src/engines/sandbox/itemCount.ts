import type { PromptLanguage, SandboxNode } from '@/types/studio';

export interface CountControlSpec {
  id: string;
  label: string;
  unit?: string;
  kind: 'delimited-list' | 'number';
  propKey: string;
  separator?: string;
  min: number;
  max: number;
  defaultCount: number;
  defaultRaw?: string;
  samplePool?: string[];
}

export interface ResolvedCountControl {
  spec: CountControlSpec;
  count: number;
}

const REGISTRY: Record<string, CountControlSpec[]> = {
  // ---- Charts & Metrics ----
  'chart-kpi-row': [
    {
      id: 'cards',
      label: '카드',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'metrics',
      separator: ';',
      min: 1,
      max: 6,
      defaultCount: 4,
      defaultRaw:
        '월 매출(MRR)|₩84.2M|+14.2%;활성 유저|12,480|+8.4%;전환율|4.82%|+0.6%;이탈률|1.18%|-0.3%',
      samplePool: [
        '월 매출(MRR)|₩84.2M|+14.2%',
        '활성 유저|12,480|+8.4%',
        '전환율|4.82%|+0.6%',
        '이탈률|1.18%|-0.3%',
        '신규 가입|1,840|+21.5%',
        '순추천지수|74|+6.0',
      ],
    },
  ],
  'chart-bar': [
    {
      id: 'bars',
      label: '막대',
      unit: '개',
      kind: 'number',
      propKey: 'barCount',
      min: 3,
      max: 12,
      defaultCount: 7,
    },
  ],
  'chart-uptime-bars': [
    {
      id: 'bars',
      label: '일수',
      unit: '일',
      kind: 'number',
      propKey: 'barCount',
      min: 7,
      max: 60,
      defaultCount: 30,
    },
  ],
  'chart-funnel': [
    {
      id: 'stages',
      label: '단계',
      unit: '개',
      kind: 'number',
      propKey: 'stageCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],

  // ---- Data Display & Tables ----
  'data-table': [
    {
      id: 'rows',
      label: '행',
      unit: '행',
      kind: 'number',
      propKey: 'rowCount',
      min: 1,
      max: 10,
      defaultCount: 4,
    },
    {
      id: 'cols',
      label: '열',
      unit: '열',
      kind: 'delimited-list',
      propKey: 'columns',
      separator: ',',
      min: 2,
      max: 6,
      defaultCount: 4,
      defaultRaw: '고객명,플랜,상태,월 결제액',
      samplePool: ['고객명', '플랜', '상태', '월 결제액', '담당자', '갱신일'],
    },
  ],
  'ui-table': [
    {
      id: 'rows',
      label: '행',
      unit: '행',
      kind: 'number',
      propKey: 'rowCount',
      min: 1,
      max: 8,
      defaultCount: 3,
    },
  ],
  'data-list': [
    {
      id: 'items',
      label: '항목',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 1,
      max: 8,
      defaultCount: 4,
    },
  ],
  'data-timeline': [
    {
      id: 'items',
      label: '이벤트',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 1,
      max: 6,
      defaultCount: 3,
    },
  ],
  'data-accordion': [
    {
      id: 'items',
      label: '항목',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 1,
      max: 7,
      defaultCount: 3,
      defaultRaw: '질문 1,질문 2,질문 3',
      samplePool: [
        '어떻게 코드로 내보내나요?',
        '팀원과 실시간 공유가 되나요?',
        '커스텀 디자인 토큰을 쓸 수 있나요?',
        '모바일 반응형은 자동 지원되나요?',
        '요금제 변경은 언제든 가능한가요?',
        '온프레미스 배포를 지원하나요?',
        'AI 모델 제한이 있나요?',
      ],
    },
  ],
  'data-avatar-stack': [
    {
      id: 'avatars',
      label: '인원',
      unit: '명',
      kind: 'number',
      propKey: 'count',
      min: 1,
      max: 7,
      defaultCount: 3,
    },
  ],
  'data-leaderboard': [
    {
      id: 'items',
      label: '순위',
      unit: '명',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 3,
    },
  ],

  // ---- Navigation ----
  'nav-top-bar': [
    {
      id: 'links',
      label: '메뉴',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'links',
      separator: ',',
      min: 1,
      max: 8,
      defaultCount: 4,
      defaultRaw: '대시보드,프로젝트,분석,설정',
      samplePool: ['대시보드', '프로젝트', '분석', '고객', '문서', '요금제', '팀', '설정'],
    },
  ],
  'nav-sidebar': [
    {
      id: 'items',
      label: '메뉴',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 2,
      max: 10,
      defaultCount: 4,
      defaultRaw: '홈,분석,고객,설정',
      samplePool: ['홈', '분석', '프로젝트', '고객', '결제', '알림', '문서', '팀', '연동', '설정'],
    },
  ],
  'nav-bottom-tabs': [
    {
      id: 'tabs',
      label: '탭',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'tabs',
      separator: ',',
      min: 2,
      max: 6,
      defaultCount: 5,
      defaultRaw: '홈,탐색,자산,알림,전체',
      samplePool: ['홈', '탐색', '자산', '알림', '전체', 'MY'],
    },
  ],
  'nav-floating-dock': [
    {
      id: 'items',
      label: '도구',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 2,
      max: 7,
      defaultCount: 5,
      defaultRaw: '선택,추가,주석,공유,실행',
      samplePool: ['선택', '추가', '주석', '공유', '실행', '내보내기', '설정'],
    },
  ],
  'nav-tabs': [
    {
      id: 'tabs',
      label: '탭',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'tabs',
      separator: ',',
      min: 2,
      max: 7,
      defaultCount: 3,
      defaultRaw: '개요,분석,설정',
      samplePool: ['개요', '분석', '로그', '멤버', '권한', '연동', '설정'],
    },
  ],
  'nav-segmented': [
    {
      id: 'items',
      label: '옵션',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 2,
      max: 5,
      defaultCount: 3,
      defaultRaw: '리스트,보드,타임라인',
      samplePool: ['리스트', '보드', '타임라인', '캘린더', '차트'],
    },
  ],
  'nav-filter-bar': [
    {
      id: 'filters',
      label: '필터',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'filters',
      separator: ',',
      min: 2,
      max: 8,
      defaultCount: 4,
      defaultRaw: '전체,활성,대기,완료',
      samplePool: ['전체', '활성', '진행 중', '대기', '완료', '보류', '보관', '중요'],
    },
  ],
  'nav-stepper': [
    {
      id: 'steps',
      label: '단계',
      unit: '단계',
      kind: 'delimited-list',
      propKey: 'steps',
      separator: ',',
      min: 2,
      max: 6,
      defaultCount: 4,
      defaultRaw: '계정,팀 설정,결제,완료',
      samplePool: ['계정', '팀 설정', '플랜', '결제', '확인', '완료'],
    },
  ],
  'nav-toc': [
    {
      id: 'items',
      label: '목차',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 2,
      max: 8,
      defaultCount: 4,
      defaultRaw: '개요,시작하기,API,FAQ',
      samplePool: ['개요', '시작하기', '아키텍처', 'API', '예제', '보안', '성능', 'FAQ'],
    },
  ],
  'nav-breadcrumb': [
    {
      id: 'path',
      label: '경로',
      unit: '단계',
      kind: 'delimited-list',
      propKey: 'path',
      separator: ',',
      min: 2,
      max: 6,
      defaultCount: 3,
      defaultRaw: '홈,카테고리,상세',
      samplePool: ['홈', '워크스페이스', '프로젝트', '상세', '설정', '권한'],
    },
  ],
  'nav-fab-speed-dial': [
    {
      id: 'items',
      label: '액션',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 1,
      max: 5,
      defaultCount: 3,
      defaultRaw: '새 문서,업로드,AI 초안',
      samplePool: ['새 문서', '업로드', 'AI 초안', '팀 초대', '공유'],
    },
  ],

  // ---- Inputs & Controls ----
  'btn-group': [
    {
      id: 'items',
      label: '버튼',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 2,
      max: 6,
      defaultCount: 3,
      defaultRaw: '일간,주간,월간',
      samplePool: ['일간', '주간', '월간', '분기', '연간', '전체'],
    },
  ],
  'input-otp': [
    {
      id: 'digits',
      label: '자릿수',
      unit: '자리',
      kind: 'number',
      propKey: 'digits',
      min: 4,
      max: 8,
      defaultCount: 6,
    },
  ],
  'input-rating': [
    {
      id: 'score',
      label: '별점',
      unit: '점',
      kind: 'number',
      propKey: 'score',
      min: 1,
      max: 5,
      defaultCount: 5,
    },
  ],
  'input-checkbox-group': [
    {
      id: 'items',
      label: '항목',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 1,
      max: 7,
      defaultCount: 3,
      defaultRaw: '이메일,Slack,푸시',
      samplePool: ['이메일', 'Slack', '푸시', 'SMS', '웹훅', '주간 요약', '보안 알림'],
    },
  ],
  'input-radio-cards': [
    {
      id: 'items',
      label: '카드',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 2,
      max: 4,
      defaultCount: 2,
      defaultRaw: '스타터|월 무료,프로|월 ₩29,000',
      samplePool: ['스타터|월 무료', '프로|월 ₩29,000', '팀|월 ₩79,000', '엔터프라이즈|별도 문의'],
    },
  ],
  'input-tag-chips': [
    {
      id: 'tags',
      label: '태그',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'tags',
      separator: ',',
      min: 1,
      max: 8,
      defaultCount: 3,
      defaultRaw: 'UI/UX,AI,반응형',
      samplePool: [
        'UI/UX',
        'AI',
        '반응형',
        'React',
        'TypeScript',
        '디자인시스템',
        '프로토타입',
        '접근성',
      ],
    },
  ],
  'input-autocomplete': [
    {
      id: 'items',
      label: '추천',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 2,
      max: 7,
      defaultCount: 3,
      defaultRaw: '추천 1,추천 2,추천 3',
      samplePool: [
        '대시보드 템플릿',
        '결제 퍼널 화면',
        '모바일 커머스',
        'AI 챗봇 위젯',
        '데이터 테이블',
        '사용자 설정',
        '로그인 카드',
      ],
    },
  ],
  'frame-bento-box': [
    {
      id: 'columns',
      label: '컬럼',
      unit: '열',
      kind: 'number',
      propKey: 'columns',
      min: 1,
      max: 4,
      defaultCount: 3,
    },
  ],

  // ---- Marketing & Landing ----
  'mkt-pricing': [
    {
      id: 'tiers',
      label: '요금제',
      unit: '개',
      kind: 'number',
      propKey: 'tierCount',
      min: 1,
      max: 4,
      defaultCount: 3,
    },
  ],
  'mkt-feature-bento': [
    {
      id: 'cards',
      label: '카드',
      unit: '개',
      kind: 'number',
      propKey: 'cardCount',
      min: 2,
      max: 6,
      defaultCount: 2,
    },
  ],
  'mkt-testimonials': [
    {
      id: 'cards',
      label: '후기',
      unit: '개',
      kind: 'number',
      propKey: 'cardCount',
      min: 1,
      max: 4,
      defaultCount: 3,
    },
  ],
  'mkt-stats-banner': [
    {
      id: 'stats',
      label: '지표',
      unit: '개',
      kind: 'number',
      propKey: 'statCount',
      min: 2,
      max: 5,
      defaultCount: 3,
    },
  ],
  'mkt-bento-editorial': [
    {
      id: 'cards',
      label: '아티클',
      unit: '개',
      kind: 'number',
      propKey: 'cardCount',
      min: 1,
      max: 4,
      defaultCount: 3,
    },
  ],

  // ---- SaaS & Commerce ----
  'saas-kanban': [
    {
      id: 'columns',
      label: '컬럼',
      unit: '열',
      kind: 'delimited-list',
      propKey: 'columns',
      separator: ',',
      min: 2,
      max: 5,
      defaultCount: 3,
      defaultRaw: 'Backlog,In Progress,Done',
      samplePool: ['Backlog', 'In Progress', 'Review', 'QA', 'Done'],
    },
  ],
  'saas-gantt': [
    {
      id: 'rows',
      label: '트랙',
      unit: '개',
      kind: 'number',
      propKey: 'rowCount',
      min: 2,
      max: 6,
      defaultCount: 3,
    },
  ],
  'saas-onboarding-checklist': [
    {
      id: 'items',
      label: '항목',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  'saas-notification-center': [
    {
      id: 'items',
      label: '알림',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 1,
      max: 6,
      defaultCount: 3,
    },
  ],
  'saas-team-roles': [
    {
      id: 'items',
      label: '멤버',
      unit: '명',
      kind: 'number',
      propKey: 'itemCount',
      min: 1,
      max: 6,
      defaultCount: 3,
    },
  ],
  'commerce-product-grid': [
    {
      id: 'items',
      label: '상품',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 3,
    },
  ],
  'fintech-transactions': [
    {
      id: 'items',
      label: '내역',
      unit: '건',
      kind: 'number',
      propKey: 'itemCount',
      min: 1,
      max: 8,
      defaultCount: 4,
    },
  ],

  // ---- Typography & AI ----
  'typo-checklist': [
    {
      id: 'items',
      label: '항목',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 1,
      max: 7,
      defaultCount: 3,
      defaultRaw: '항목 1,항목 2,항목 3',
      samplePool: [
        'WCAG 2.1 AA 명도 대비 준수',
        '반응형 브레이크포인트 검증',
        '키보드 내비게이션 지원',
        '로딩·빈 상태·에러 UI 포함',
        'DESIGN.md 토큰 동기화',
        '모바일 44px 터치 타겟',
        '화면 간 플로우 연결 완료',
      ],
    },
  ],
  'typo-numbered-steps': [
    {
      id: 'items',
      label: '단계',
      unit: '단계',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 2,
      max: 6,
      defaultCount: 3,
      defaultRaw: '1단계,2단계,3단계',
      samplePool: [
        '프로젝트 기획 선택',
        '디자인 시스템 설정',
        'UI 블록 조립',
        '화면 플로우 연결',
        '자동 품질 검수',
        '코드·AI 스펙 내보내기',
      ],
    },
  ],
  'ai-citations': [
    {
      id: 'sources',
      label: '출처',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'sources',
      separator: ',',
      min: 1,
      max: 6,
      defaultCount: 3,
      defaultRaw: '[1] 문서 A,[2] 문서 B,[3] 문서 C',
      samplePool: [
        '[1] DESIGN.md',
        '[2] 제품 기획서',
        '[3] 사용자 리서치',
        '[4] WCAG 2.1 가이드',
        '[5] 벤치마크 리포트',
        '[6] API 명세',
      ],
    },
  ],
  'ai-suggestion-chips': [
    {
      id: 'chips',
      label: '칩',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'chips',
      separator: ',',
      min: 1,
      max: 6,
      defaultCount: 3,
      defaultRaw: '✨ 요약 생성,📊 차트 분석,🎨 리디자인',
      samplePool: [
        '✨ 요약 생성',
        '📊 차트 분석',
        '🎨 리디자인',
        '🔍 접근성 검수',
        '⚡ 코드 추출',
        '🧪 테스트 작성',
      ],
    },
  ],
  'ai-context-pills': [
    {
      id: 'items',
      label: '컨텍스트',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 1,
      max: 6,
      defaultCount: 2,
      defaultRaw: '@DESIGN.md,@schema.ts',
      samplePool: [
        '@DESIGN.md',
        '@schema.ts',
        '@App.tsx',
        '@tokens.css',
        '@README.md',
        '@routes.ts',
      ],
    },
  ],

  // ---- shadcn/ui Primitives ----
  'ui-radio-group': [
    {
      id: 'options',
      label: '옵션',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'options',
      separator: ',',
      min: 2,
      max: 6,
      defaultCount: 3,
      defaultRaw: '기본 알림,중요 알림만,알림 끄기',
      samplePool: [
        '기본 알림',
        '중요 알림만',
        '알림 끄기',
        '방해금지 예약',
        '이메일만',
        'Slack 연동',
      ],
    },
  ],
  'ui-collapsible': [
    {
      id: 'items',
      label: '항목',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 1,
      max: 6,
      defaultCount: 3,
      defaultRaw: '@shadcn/ui,@radix-ui/primitives,@tanstack/table',
      samplePool: [
        '@shadcn/ui',
        '@radix-ui/primitives',
        '@tanstack/table',
        'lucide-react',
        'tailwindcss',
        'zustand',
      ],
    },
  ],
  'ui-menubar': [
    {
      id: 'items',
      label: '메뉴',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 2,
      max: 7,
      defaultCount: 4,
      defaultRaw: '파일,편집,보기,프로파일',
      samplePool: ['파일', '편집', '보기', '삽입', '레이어', '프로파일', '도움말'],
    },
  ],
  'ui-navigation-menu': [
    {
      id: 'items',
      label: '메뉴',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 2,
      max: 7,
      defaultCount: 4,
      defaultRaw: '시작하기,컴포넌트,문서,가격',
      samplePool: ['시작하기', '컴포넌트', '템플릿', '문서', '요금제', '블로그', '커뮤니티'],
    },
  ],
  'ui-scroll-area': [
    {
      id: 'items',
      label: '항목',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 2,
      max: 10,
      defaultCount: 6,
      defaultRaw: 'v2.4.0,v2.3.2,v2.3.1,v2.2.0,v2.1.4,v2.0.0',
      samplePool: [
        'v2.4.0',
        'v2.3.2',
        'v2.3.1',
        'v2.2.0',
        'v2.1.4',
        'v2.0.0',
        'v1.9.5',
        'v1.8.0',
        'v1.7.2',
        'v1.6.0',
      ],
    },
  ],

  // ---- Industry Blocks & Media ----
  'health-vitals-card': [
    {
      id: 'items',
      label: '지표',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  'health-doctor-card': [
    {
      id: 'slots',
      label: '시간대',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'slots',
      separator: ',',
      min: 2,
      max: 5,
      defaultCount: 3,
      defaultRaw: '10:30,14:00,16:30',
      samplePool: ['10:30', '14:00', '16:30', '18:00', '19:30'],
    },
  ],
  'health-symptom-checker': [
    {
      id: 'symptoms',
      label: '증상',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'symptoms',
      separator: ',',
      min: 2,
      max: 8,
      defaultCount: 5,
      defaultRaw: '발열,기침,두통,근육통,소화불량',
      samplePool: ['발열', '기침', '두통', '근육통', '소화불량', '인후통', '피로감', '어지러움'],
    },
  ],
  'dev-deployment-list': [
    {
      id: 'items',
      label: '배포',
      unit: '건',
      kind: 'number',
      propKey: 'itemCount',
      min: 1,
      max: 6,
      defaultCount: 3,
    },
  ],
  'edu-quiz-card': [
    {
      id: 'options',
      label: '보기',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'options',
      separator: ',',
      min: 2,
      max: 5,
      defaultCount: 4,
      defaultRaw: '3.0 : 1,4.5 : 1,7.0 : 1,2.0 : 1',
      samplePool: ['3.0 : 1', '4.5 : 1', '7.0 : 1', '2.0 : 1', '1.5 : 1'],
    },
  ],
  'edu-assignment-list': [
    {
      id: 'items',
      label: '과제',
      unit: '건',
      kind: 'number',
      propKey: 'itemCount',
      min: 1,
      max: 6,
      defaultCount: 3,
    },
  ],
  'hr-candidate-card': [
    {
      id: 'skills',
      label: '스킬',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'skills',
      separator: ',',
      min: 1,
      max: 7,
      defaultCount: 3,
      defaultRaw: 'React,TypeScript,Design System',
      samplePool: [
        'React',
        'TypeScript',
        'Design System',
        'Tailwind',
        'Next.js',
        'Figma',
        'Accessibility',
      ],
    },
  ],
  'media-episode-list': [
    {
      id: 'items',
      label: '트랙',
      unit: '곡',
      kind: 'number',
      propKey: 'itemCount',
      min: 1,
      max: 6,
      defaultCount: 3,
    },
  ],
  'media-carousel': [
    {
      id: 'slides',
      label: '슬라이드',
      unit: '장',
      kind: 'number',
      propKey: 'slideCount',
      min: 2,
      max: 6,
      defaultCount: 3,
    },
  ],
  'iot-device-grid': [
    {
      id: 'items',
      label: '기기',
      unit: '대',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  // ---- Expansion Blocks (Phase 1) ----
  'mkt-marquee-strip': [
    {
      id: 'items',
      label: '문구',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 3,
      max: 8,
      defaultCount: 5,
      defaultRaw: '99.98% SLA 보장,실시간 AI 동기화,WCAG AA 접근성,1초 원클릭 배포,50,000+ 팀 신뢰',
      samplePool: [
        '99.98% SLA 보장',
        '실시간 AI 동기화',
        'WCAG AA 접근성',
        '1초 원클릭 배포',
        '50,000+ 팀 신뢰',
        '무료 체험 지원',
        '엔터프라이즈 보안',
        '24/7 전담 서포트',
      ],
    },
  ],
  'mkt-team-grid': [
    {
      id: 'items',
      label: '인원',
      unit: '명',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  'mkt-brand-timeline': [
    {
      id: 'items',
      label: '연혁',
      unit: '단계',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  'chart-goal-bullets': [
    {
      id: 'items',
      label: '지표',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  'chart-geo-stats': [
    {
      id: 'items',
      label: '지역',
      unit: '곳',
      kind: 'number',
      propKey: 'itemCount',
      min: 3,
      max: 6,
      defaultCount: 5,
    },
  ],
  'saas-okr-tracker': [
    {
      id: 'items',
      label: '핵심결과',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 5,
      defaultCount: 3,
    },
  ],
  'saas-meeting-notes': [
    {
      id: 'items',
      label: '액션',
      unit: '건',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  'saas-file-manager': [
    {
      id: 'items',
      label: '파일',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 8,
      defaultCount: 6,
    },
  ],
  'saas-changelog-feed': [
    {
      id: 'items',
      label: '릴리즈',
      unit: '건',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 5,
      defaultCount: 3,
    },
  ],
  'saas-live-activity': [
    {
      id: 'items',
      label: '활동',
      unit: '건',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  'saas-integration-grid': [
    {
      id: 'items',
      label: '앱',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 3,
      max: 6,
      defaultCount: 6,
    },
  ],
  'commerce-spec-compare': [
    {
      id: 'items',
      label: '모델',
      unit: '종',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 3,
      defaultCount: 3,
    },
  ],
  'commerce-wishlist-bar': [
    {
      id: 'items',
      label: '상품',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 5,
      defaultCount: 4,
    },
  ],
  'ai-rag-sources': [
    {
      id: 'items',
      label: '소스',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  'dev-env-vars-panel': [
    {
      id: 'items',
      label: '변수',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  'logistics-fleet-monitor': [
    {
      id: 'items',
      label: '차량',
      unit: '대',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  'public-service-status': [
    {
      id: 'items',
      label: '신청',
      unit: '건',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],
  'mobile-habit-grid': [
    {
      id: 'items',
      label: '습관',
      unit: '개',
      kind: 'number',
      propKey: 'itemCount',
      min: 2,
      max: 6,
      defaultCount: 4,
    },
  ],

  // ---- Everyday essentials (bundle A) ----
  'typo-bullet-list': [
    {
      id: 'items',
      label: '항목',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 1,
      max: 8,
      defaultCount: 3,
      defaultRaw: '무료 주차 2시간,반려동물 동반 가능,단체석 예약 가능',
      samplePool: [
        '무료 주차 2시간',
        '반려동물 동반 가능',
        '단체석 예약 가능',
        '매일 아침 직접 구워요',
        '포장 주문 10% 할인',
        '와이파이 · 콘센트 있음',
        '연중무휴 운영',
        '당일 예약 가능',
      ],
    },
  ],
  'data-tag-list': [
    {
      id: 'items',
      label: '꼬리표',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 1,
      max: 10,
      defaultCount: 4,
      defaultRaw: '#브런치,#디저트,#주차 가능,#반려동물 동반',
      samplePool: [
        '#브런치',
        '#디저트',
        '#주차 가능',
        '#반려동물 동반',
        '#단체석',
        '#포장 가능',
        '#조용한',
        '#신메뉴',
        '#예약 필수',
        '#루프탑',
      ],
    },
  ],
  'input-choice-chips': [
    {
      id: 'options',
      label: '보기',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'options',
      separator: ',',
      min: 2,
      max: 8,
      defaultCount: 4,
      defaultRaw: '조용한,활기찬,아늑한,모던한',
      samplePool: [
        '조용한',
        '활기찬',
        '아늑한',
        '모던한',
        '자연스러운',
        '고급스러운',
        '귀여운',
        '심플한',
      ],
    },
  ],
  'input-multi-select': [
    {
      id: 'selected',
      label: '고른 것',
      unit: '개',
      kind: 'number',
      propKey: 'selectedCount',
      min: 0,
      max: 5,
      defaultCount: 2,
    },
  ],
  'input-amount': [
    {
      id: 'options',
      label: '빠른 금액',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'options',
      separator: ',',
      min: 2,
      max: 5,
      defaultCount: 4,
      defaultRaw: '+1만,+5만,+10만,전액',
      samplePool: ['+1만', '+5만', '+10만', '전액', '+50만'],
    },
  ],
  'input-image-upload': [
    {
      id: 'photos',
      label: '올린 사진',
      unit: '장',
      kind: 'number',
      propKey: 'photoCount',
      min: 0,
      max: 5,
      defaultCount: 2,
    },
  ],

  // ---- Introduction-page sections (bundle B) ----
  'mkt-faq': [
    {
      id: 'items',
      label: '질문',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 2,
      max: 8,
      defaultCount: 4,
      defaultRaw:
        '예약 없이 가도 되나요?|네, 자리가 있으면 바로 이용할 수 있어요. 주말에는 예약을 권해요.;주차할 수 있나요?|가게 앞에 4대를 댈 수 있고, 2시간까지 무료예요.;단체로 이용할 수 있나요?|8명까지 앉는 큰 자리가 있어요. 하루 전까지 알려 주세요.;포장도 되나요?|모든 메뉴를 포장할 수 있고, 전화로 미리 주문하면 기다리지 않아요.',
      samplePool: [
        '예약 없이 가도 되나요?|네, 자리가 있으면 바로 이용할 수 있어요. 주말에는 예약을 권해요.',
        '주차할 수 있나요?|가게 앞에 4대를 댈 수 있고, 2시간까지 무료예요.',
        '단체로 이용할 수 있나요?|8명까지 앉는 큰 자리가 있어요. 하루 전까지 알려 주세요.',
        '포장도 되나요?|모든 메뉴를 포장할 수 있고, 전화로 미리 주문하면 기다리지 않아요.',
        '아이와 함께 가도 되나요?|아기 의자와 어린이 메뉴가 준비되어 있어요.',
        '쉬는 날이 있나요?|매주 월요일은 쉬고, 공휴일에는 문을 열어요.',
        '결제는 어떻게 하나요?|카드, 현금, 간편결제를 모두 받아요.',
        '환불할 수 있나요?|이용 하루 전까지는 전액 돌려 드려요.',
      ],
    },
  ],
  'mkt-how-it-works': [
    {
      id: 'items',
      label: '단계',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 2,
      max: 5,
      defaultCount: 3,
      defaultRaw:
        '예약하기|원하는 날짜와 시간을 골라요.;방문하기|예약한 시간에 맞춰 오세요.;즐기기|준비된 자리에서 편하게 즐겨요.',
      samplePool: [
        '예약하기|원하는 날짜와 시간을 골라요.',
        '방문하기|예약한 시간에 맞춰 오세요.',
        '즐기기|준비된 자리에서 편하게 즐겨요.',
        '후기 남기기|어땠는지 한 줄로 들려주세요.',
        '다시 찾기|단골 혜택으로 더 가볍게 오세요.',
      ],
    },
  ],
  'mkt-feature-zigzag': [
    {
      id: 'items',
      label: '줄',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 1,
      max: 3,
      defaultCount: 2,
      defaultRaw:
        '재료|매일 아침 들여오는 신선한 재료|가까운 농장에서 그날 수확한 재료만 골라 써요.;공간|오래 머물고 싶은 편안한 자리|넓은 좌석과 따뜻한 조명으로 꾸몄어요.',
      samplePool: [
        '재료|매일 아침 들여오는 신선한 재료|가까운 농장에서 그날 수확한 재료만 골라 써요.',
        '공간|오래 머물고 싶은 편안한 자리|넓은 좌석과 따뜻한 조명으로 꾸몄어요.',
        '사람|이름을 기억하는 다정한 응대|자주 찾는 메뉴를 먼저 알아봐 드려요.',
      ],
    },
  ],
  'mkt-feature-icons': [
    {
      id: 'items',
      label: '장점',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 2,
      max: 6,
      defaultCount: 4,
      defaultRaw:
        '빠른 준비|주문하고 5분 안에 나와요.;정직한 재료|원산지를 모두 알려 드려요.;편한 예약|전화 없이 바로 예약해요.;넓은 주차|가게 앞에 12대를 댈 수 있어요.',
      samplePool: [
        '빠른 준비|주문하고 5분 안에 나와요.',
        '정직한 재료|원산지를 모두 알려 드려요.',
        '편한 예약|전화 없이 바로 예약해요.',
        '넓은 주차|가게 앞에 12대를 댈 수 있어요.',
        '친절한 안내|처음 와도 헤매지 않아요.',
        '꾸준한 품질|언제 와도 같은 맛이에요.',
      ],
    },
  ],
  'mkt-event-agenda': [
    {
      id: 'items',
      label: '순서',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 2,
      max: 8,
      defaultCount: 4,
      defaultRaw:
        '14:00|문 열기와 인사|박서연;14:30|이야기 하나: 작게 시작하기|이민수;15:30|쉬는 시간|다과 준비;16:00|함께 만들어 보기|정유진',
      samplePool: [
        '14:00|문 열기와 인사|박서연',
        '14:30|이야기 하나: 작게 시작하기|이민수',
        '15:30|쉬는 시간|다과 준비',
        '16:00|함께 만들어 보기|정유진',
        '17:00|묻고 답하기|모두 함께',
        '17:30|마무리와 기념 촬영|박서연',
        '18:00|저녁 식사|자유 참석',
        '19:00|뒤풀이|자유 참석',
      ],
    },
  ],
  'mkt-case-study': [
    {
      id: 'items',
      label: '사례',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 2,
      max: 4,
      defaultCount: 3,
      defaultRaw:
        '브랜딩|동네 빵집의 새 얼굴 만들기|매출 32% 증가;웹사이트|예약이 쉬운 미용실 홈페이지|예약 2배;패키지|선물하기 좋은 차 상자|재구매 41%',
      samplePool: [
        '브랜딩|동네 빵집의 새 얼굴 만들기|매출 32% 증가',
        '웹사이트|예약이 쉬운 미용실 홈페이지|예약 2배',
        '패키지|선물하기 좋은 차 상자|재구매 41%',
        '사진|메뉴가 살아나는 음식 사진|주문 18% 증가',
      ],
    },
  ],
  'mkt-job-list': [
    {
      id: 'items',
      label: '공고',
      unit: '건',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 1,
      max: 6,
      defaultCount: 3,
      defaultRaw:
        '매장 매니저|운영팀|서울 성수 · 정규직;바리스타|매장팀|서울 성수 · 시간제;콘텐츠 마케터|브랜드팀|재택 가능 · 정규직',
      samplePool: [
        '매장 매니저|운영팀|서울 성수 · 정규직',
        '바리스타|매장팀|서울 성수 · 시간제',
        '콘텐츠 마케터|브랜드팀|재택 가능 · 정규직',
        '제과 담당|주방팀|서울 성수 · 정규직',
        '주말 직원|매장팀|서울 성수 · 주말',
        '디자이너|브랜드팀|재택 가능 · 계약직',
      ],
    },
  ],
  'mkt-contact-form': [
    {
      id: 'fields',
      label: '입력칸',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'fields',
      separator: ',',
      min: 2,
      max: 5,
      defaultCount: 3,
      defaultRaw: '이름,연락처,문의 내용',
      samplePool: ['이름', '연락처', '이메일', '방문 희망일', '문의 내용'],
    },
  ],
  'media-sns-grid': [
    {
      id: 'photos',
      label: '사진',
      unit: '장',
      kind: 'number',
      propKey: 'photoCount',
      min: 3,
      max: 8,
      defaultCount: 8,
    },
  ],

  // ---- Phone-app parts (bundle C) ----
  'mobile-grouped-list': [
    {
      id: 'items',
      label: '줄',
      unit: '줄',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 2,
      max: 7,
      defaultCount: 4,
      defaultRaw: '프로필 수정|;알림 설정|켜짐;결제 수단|카드 1개;언어|한국어',
      samplePool: [
        '프로필 수정|',
        '알림 설정|켜짐',
        '결제 수단|카드 1개',
        '언어|한국어',
        '개인정보 보호|',
        '고객센터|',
        '약관 및 정책|',
      ],
    },
  ],
  'mobile-chat-bubble': [
    {
      id: 'items',
      label: '말풍선',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 1,
      max: 6,
      defaultCount: 3,
      defaultRaw:
        '상대|안녕하세요! 토요일 2시 예약이 맞나요?;나|네, 두 명으로 맞아요.;상대|확인했어요. 창가 자리로 준비해 둘게요.',
      samplePool: [
        '상대|안녕하세요! 토요일 2시 예약이 맞나요?',
        '나|네, 두 명으로 맞아요.',
        '상대|확인했어요. 창가 자리로 준비해 둘게요.',
        '나|감사합니다!',
        '상대|도착하시면 이름을 말씀해 주세요.',
        '나|네, 그럴게요.',
      ],
    },
  ],
  'mobile-swipe-row': [
    {
      id: 'items',
      label: '줄',
      unit: '줄',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 1,
      max: 5,
      defaultCount: 3,
      defaultRaw:
        '주문하신 메뉴가 준비됐어요|10분 전;이번 주 새 메뉴 소식|어제;포인트가 곧 사라져요|3일 전',
      samplePool: [
        '주문하신 메뉴가 준비됐어요|10분 전',
        '이번 주 새 메뉴 소식|어제',
        '포인트가 곧 사라져요|3일 전',
        '예약이 확정됐어요|4일 전',
        '리뷰를 남겨 주세요|1주 전',
      ],
    },
  ],
  'mobile-icon-grid': [
    {
      id: 'items',
      label: '메뉴',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 3,
      max: 12,
      defaultCount: 8,
      defaultRaw: '예약,포장 주문,쿠폰,선물하기,매장 찾기,이벤트,후기,고객센터',
      samplePool: [
        '예약',
        '포장 주문',
        '쿠폰',
        '선물하기',
        '매장 찾기',
        '이벤트',
        '후기',
        '고객센터',
        '결제',
        '알림',
        '내 정보',
        '언어',
      ],
    },
  ],
  'mobile-search-suggest': [
    {
      id: 'options',
      label: '인기 검색어',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'options',
      separator: ',',
      min: 3,
      max: 10,
      defaultCount: 5,
      defaultRaw: '딸기 케이크,말차 라떼,휘낭시에,바닐라 라떼,베이글',
      samplePool: [
        '딸기 케이크',
        '말차 라떼',
        '휘낭시에',
        '바닐라 라떼',
        '베이글',
        '소금빵',
        '치즈 케이크',
        '콜드브루',
        '마들렌',
        '샌드위치',
      ],
    },
  ],
  'mobile-page-dots': [
    {
      id: 'pages',
      label: '쪽',
      unit: '쪽',
      kind: 'number',
      propKey: 'total',
      min: 2,
      max: 8,
      defaultCount: 5,
    },
  ],

  // ---- States and work patterns (bundle D) ----
  'data-filter-builder': [
    {
      id: 'items',
      label: '조건',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 1,
      max: 6,
      defaultCount: 3,
      defaultRaw: '상태|이(가)|진행 중;금액|보다 큼|50만 원;담당자|포함|박서연',
      samplePool: [
        '상태|이(가)|진행 중',
        '금액|보다 큼|50만 원',
        '담당자|포함|박서연',
        '등록일|이후|11월 1일',
        '지역|이(가)|서울',
        '등급|이(가)|VIP',
      ],
    },
  ],
  'data-activity-log': [
    {
      id: 'items',
      label: '기록',
      unit: '건',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 2,
      max: 8,
      defaultCount: 4,
      defaultRaw:
        '박서연|가격을 바꿨어요|아메리카노|10분 전;이민수|새로 추가했어요|딸기 케이크|1시간 전;김하늘|삭제했어요|겨울 한정 메뉴|어제;정유진|권한을 바꿨어요|이민수 → 편집자|2일 전',
      samplePool: [
        '박서연|가격을 바꿨어요|아메리카노|10분 전',
        '이민수|새로 추가했어요|딸기 케이크|1시간 전',
        '김하늘|삭제했어요|겨울 한정 메뉴|어제',
        '정유진|권한을 바꿨어요|이민수 → 편집자|2일 전',
        '박서연|내보냈어요|11월 매출 표|3일 전',
        '이민수|이름을 바꿨어요|성수점|4일 전',
        '김하늘|초대했어요|최은지|5일 전',
        '정유진|보관했어요|10월 공지|1주 전',
      ],
    },
  ],
  'data-version-history': [
    {
      id: 'items',
      label: '버전',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 2,
      max: 6,
      defaultCount: 4,
      defaultRaw:
        '지금 버전|김하늘|방금;가격표 문구 수정|박서연|오늘 14:20;새 사진 3장 추가|이민수|어제;처음 만듦|김하늘|11월 2일',
      samplePool: [
        '지금 버전|김하늘|방금',
        '가격표 문구 수정|박서연|오늘 14:20',
        '새 사진 3장 추가|이민수|어제',
        '처음 만듦|김하늘|11월 2일',
        '메뉴 순서 바꿈|정유진|11월 5일',
        '영업시간 수정|박서연|11월 8일',
      ],
    },
  ],
  'overlay-notification-popover': [
    {
      id: 'items',
      label: '알림',
      unit: '개',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ';',
      min: 1,
      max: 6,
      defaultCount: 4,
      defaultRaw:
        '박서연님이 댓글을 남겼어요|5분 전;3분기 보고서가 승인됐어요|1시간 전;결제 수단이 곧 만료돼요|어제;새 팀원 2명이 들어왔어요|3일 전',
      samplePool: [
        '박서연님이 댓글을 남겼어요|5분 전',
        '3분기 보고서가 승인됐어요|1시간 전',
        '결제 수단이 곧 만료돼요|어제',
        '새 팀원 2명이 들어왔어요|3일 전',
        '이번 달 사용량이 80%를 넘었어요|4일 전',
        '새 기능이 나왔어요|1주 전',
      ],
    },
  ],
  'input-error-summary': [
    {
      id: 'items',
      label: '오류',
      unit: '건',
      kind: 'delimited-list',
      propKey: 'items',
      separator: ',',
      min: 1,
      max: 5,
      defaultCount: 2,
      defaultRaw: '이메일 형식이 올바르지 않아요,비밀번호는 8자 이상이어야 해요',
      samplePool: [
        '이메일 형식이 올바르지 않아요',
        '비밀번호는 8자 이상이어야 해요',
        '전화번호를 입력해 주세요',
        '약관에 동의해 주세요',
        '생년월일을 다시 확인해 주세요',
      ],
    },
  ],
};

function splitDelimited(raw: string, preferredSep: string): { items: string[]; sep: string } {
  const sep =
    preferredSep === ';' ? (raw.includes(';') ? ';' : raw.includes(',') ? ',' : ';') : preferredSep;
  const items = raw
    .split(sep)
    .map((s) => s.trim())
    .filter(Boolean);
  return { items, sep };
}

function getEffectiveDefaultCount(node: SandboxNode, spec: CountControlSpec): number {
  if (node.componentType === 'input-otp' && spec.propKey === 'digits') {
    return node.variant === '4-digit' ? 4 : 6;
  }
  if (node.componentType === 'mkt-pricing' && spec.propKey === 'tierCount') {
    return node.variant === '2-tier' ? 2 : 3;
  }
  return spec.defaultCount;
}

export function getItemCountControls(node: SandboxNode): ResolvedCountControl[] {
  const specs = REGISTRY[node.componentType];
  if (!specs || specs.length === 0) return [];

  return specs.map((spec) => {
    if (spec.kind === 'number') {
      const rawVal = node.props[spec.propKey];
      const numeric =
        typeof rawVal === 'number' && !Number.isNaN(rawVal)
          ? rawVal
          : getEffectiveDefaultCount(node, spec);
      return {
        spec,
        count: Math.max(spec.min, Math.min(spec.max, Math.round(numeric))),
      };
    }

    const rawStr =
      typeof node.props[spec.propKey] === 'string' && (node.props[spec.propKey] as string).trim()
        ? (node.props[spec.propKey] as string)
        : (spec.defaultRaw ?? '');
    const { items } = splitDelimited(rawStr, spec.separator ?? ',');
    const count = items.length > 0 ? items.length : getEffectiveDefaultCount(node, spec);
    return {
      spec,
      count: Math.max(spec.min, Math.min(spec.max, count)),
    };
  });
}

/**
 * Returns the prop patch to apply to `node.props` when changing a count control to `nextCount`.
 */
export function buildItemCountPropPatch(
  node: SandboxNode,
  controlId: string,
  nextCount: number,
): Record<string, unknown> | null {
  const resolved = getItemCountControls(node).find((c) => c.spec.id === controlId);
  if (!resolved) return null;

  const { spec } = resolved;
  const clamped = Math.max(spec.min, Math.min(spec.max, Math.round(nextCount)));

  if (spec.kind === 'number') {
    return { [spec.propKey]: clamped };
  }

  const rawStr =
    typeof node.props[spec.propKey] === 'string' && (node.props[spec.propKey] as string).trim()
      ? (node.props[spec.propKey] as string)
      : (spec.defaultRaw ?? '');
  const { items, sep } = splitDelimited(rawStr, spec.separator ?? ',');
  const nextItems = [...items];
  const pool = spec.samplePool ?? [];

  while (nextItems.length > clamped) {
    nextItems.pop();
  }
  while (nextItems.length < clamped) {
    const idx = nextItems.length;
    const existingKeys = new Set(nextItems.map((s) => s.split('|')[0]?.trim()));
    const indexedPick = pool[idx];
    const candidate =
      (indexedPick && !existingKeys.has(indexedPick.split('|')[0]?.trim())
        ? indexedPick
        : undefined) ??
      pool.find((p) => !existingKeys.has(p.split('|')[0]?.trim())) ??
      pool[idx % Math.max(1, pool.length)] ??
      `${spec.label} ${idx + 1}`;
    nextItems.push(candidate);
  }

  return { [spec.propKey]: nextItems.join(sep) };
}

/**
 * Emits a concise structural count string for AI prompt compilation when count differs or is key.
 */
export function summarizeItemCounts(node: SandboxNode, lang: PromptLanguage): string | null {
  const controls = getItemCountControls(node);
  if (controls.length === 0) return null;

  const parts = controls.map(({ spec, count }) =>
    lang === 'ko' ? `${spec.label} ${count}${spec.unit ?? '개'}` : `${spec.id}=${count}`,
  );
  return parts.join(' · ');
}
