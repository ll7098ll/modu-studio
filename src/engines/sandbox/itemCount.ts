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
