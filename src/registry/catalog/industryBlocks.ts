import type { CatalogItem, SandboxNode } from '@/types/studio';

const txt = (node: SandboxNode, key: string, fallback: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fallback;

/**
 * 36 Multi-Industry UI/UX Components covering:
 * Healthcare, Travel & Mobility, Food & Local, DevOps & Developer Tools,
 * EdTech, Real Estate, Trading & Crypto, CRM & HR, Media/Music, Smart Home IoT,
 * plus alternative Marketing Hero & Editorial Grid patterns for instant swapping.
 */
export const INDUSTRY_CATALOG_ITEMS: CatalogItem[] = [
  // ================= HEALTHCARE & WELLNESS (4) =================
  {
    type: 'health-vitals-card',
    name: 'Health Vitals Monitor',
    koName: '생체 지표 모니터 (헬스케어)',
    category: 'charts',
    description: '심박수·혈압·수면·걸음수 4종 생체 바이탈 지표를 표시하는 헬스케어 카드',
    tags: [
      'health',
      'healthcare',
      'vitals',
      'medical',
      'heart',
      '헬스케어',
      '의료',
      '건강',
      '심박수',
      'ㅎㅅㅋㅇ',
    ],
    defaultSize: { width: 520, height: 148 },
    minSize: { width: 280, height: 112 },
    variants: [
      { id: 'grid', label: '4열 바이탈' },
      { id: 'alert', label: '주의 알림 강조' },
    ],
    defaultVariant: 'grid',
    defaultProps: { title: '오늘의 바이탈 요약' },
    primaryTextProp: 'title',
    inspectorFields: [{ key: 'title', label: '카드 제목', type: 'text' }],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsStateLayers: true,
    },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `헬스케어 생체 지표 모니터 (${txt(n, 'title', '바이탈')})`
        : `Healthcare Vitals Monitor (${txt(n, 'title', 'Vitals')})`,
  },
  {
    type: 'health-doctor-card',
    name: 'Doctor Booking Card',
    koName: '전문의 진료 예약 카드',
    category: 'commerce',
    description: '의료진 프로필·진료과·별점·가능 시간 슬롯과 즉시 예약 버튼 카드',
    tags: ['health', 'doctor', 'clinic', 'booking', 'appointment', '의사', '병원', '예약', '의료'],
    defaultSize: { width: 340, height: 186 },
    minSize: { width: 250, height: 150 },
    variants: [
      { id: 'telehealth', label: '비대면 진료 가능' },
      { id: 'in-person', label: '방문 진료' },
    ],
    defaultVariant: 'telehealth',
    defaultProps: {
      doctorName: '이서연 전문의',
      specialty: '내과 · 서울메디컬클리닉',
      slots: '10:30,14:00,16:30',
    },
    primaryTextProp: 'doctorName',
    inspectorFields: [
      { key: 'doctorName', label: '의료진 성함', type: 'text' },
      { key: 'specialty', label: '진료과 / 병원', type: 'text' },
      { key: 'slots', label: '예약 가능 시간 (쉼표)', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsOverlays: true,
      acceptsAttachments: true,
    },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `의료진 예약 카드 (${txt(n, 'doctorName', '전문의')})`
        : `Doctor Booking Card (${txt(n, 'doctorName', 'Doctor')})`,
  },
  {
    type: 'health-medication-tracker',
    name: 'Medication Schedule',
    koName: '복약 스케줄 트래커',
    category: 'saas',
    description: '아침·점심·저녁 복약 체크와 알림 상태를 관리하는 헬스케어 타임라인',
    tags: ['health', 'medication', 'pill', 'schedule', 'tracker', '복약', '약', '헬스케어'],
    defaultSize: { width: 360, height: 220 },
    minSize: { width: 240, height: 160 },
    variants: [{ id: 'daily', label: '일간 스케줄' }],
    defaultVariant: 'daily',
    defaultProps: { title: '오늘의 복약 체크' },
    primaryTextProp: 'title',
    inspectorFields: [{ key: 'title', label: '제목', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsStateLayers: true },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? '복약 스케줄 체크리스트 위젯' : 'Daily Medication Schedule Tracker',
  },
  {
    type: 'health-symptom-checker',
    name: 'Symptom Triage Widget',
    koName: '증상 체크 · 진료과 안내',
    category: 'ai',
    description: '증상 칩을 선택하면 권장 진료과와 응급도를 안내하는 헬스 트리아지 UI',
    tags: ['health', 'symptom', 'triage', 'ai', 'medical', '증상', '자가진단', '병원'],
    defaultSize: { width: 380, height: 220 },
    minSize: { width: 260, height: 170 },
    variants: [{ id: 'interactive', label: '증상 선택형' }],
    defaultVariant: 'interactive',
    defaultProps: { title: '어디가 불편하신가요?', symptoms: '발열,기침,두통,근육통,소화불량' },
    primaryTextProp: 'title',
    inspectorFields: [
      { key: 'title', label: '안내 질문', type: 'text' },
      { key: 'symptoms', label: '증상 칩 (쉼표)', type: 'text' },
    ],
    composability: { providesTags: ['AI_CONTROL', 'DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? '헬스케어 증상 자가진단 위젯' : 'Healthcare Symptom Triage Widget',
  },

  // ================= TRAVEL & MOBILITY (4) =================
  {
    type: 'travel-flight-card',
    name: 'Flight Ticket Card',
    koName: '항공권 티켓 카드 (여행)',
    category: 'commerce',
    description: '출발/도착 공항 코드·비행시간·직항 여부·운임을 보여주는 항공권 카드',
    tags: ['travel', 'flight', 'airline', 'ticket', 'booking', '항공권', '여행', '비행기', 'ㅇㅎ'],
    defaultSize: { width: 460, height: 144 },
    minSize: { width: 300, height: 120 },
    variants: [
      { id: 'direct', label: '직항 특가' },
      { id: 'roundtrip', label: '왕복 요약' },
    ],
    defaultVariant: 'direct',
    defaultProps: {
      from: 'ICN',
      to: 'NRT',
      depart: '09:20',
      arrive: '11:45',
      airline: '대한항공 KE703',
      price: '₩342,000',
    },
    primaryTextProp: 'airline',
    inspectorFields: [
      { key: 'airline', label: '항공사 / 편명', type: 'text' },
      { key: 'from', label: '출발 공항', type: 'text' },
      { key: 'to', label: '도착 공항', type: 'text' },
      { key: 'price', label: '항공권 가격', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
    },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `항공권 카드 (${txt(n, 'from', 'ICN')}→${txt(n, 'to', 'NRT')}, ${txt(n, 'price', '₩342,000')})`
        : `Flight Ticket Card (${txt(n, 'from', 'ICN')}->${txt(n, 'to', 'NRT')})`,
  },
  {
    type: 'travel-hotel-card',
    name: 'Stay & Hotel Card',
    koName: '숙소 · 호텔 리스팅 카드',
    category: 'commerce',
    description: '에어비앤비/호텔형 썸네일·위치·슈퍼호스트 배지·별점·1박 요금 카드',
    tags: ['travel', 'hotel', 'stay', 'airbnb', 'booking', '숙소', '호텔', '예약', '여행'],
    defaultSize: { width: 290, height: 280 },
    minSize: { width: 220, height: 220 },
    variants: [
      { id: 'vertical', label: '세로 카드형' },
      { id: 'badge', label: '슈퍼호스트 강조' },
    ],
    defaultVariant: 'badge',
    defaultProps: {
      title: '성산 오션뷰 프라이빗 스테이',
      location: '제주 서귀포시 · 해변 도보 3분',
      rating: '4.94 (182)',
      price: '₩185,000 / 박',
    },
    primaryTextProp: 'title',
    inspectorFields: [
      { key: 'title', label: '숙소명', type: 'text' },
      { key: 'location', label: '위치 설명', type: 'text' },
      { key: 'price', label: '1박 요금', type: 'text' },
    ],
    composability: {
      providesTags: ['DATA_WIDGET', 'ANY_CONTENT'],
      acceptsAttachments: true,
      acceptsOverlays: true,
    },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `숙소/호텔 리스팅 카드 (${txt(n, 'title', '숙소')})`
        : `Stay/Hotel Listing Card (${txt(n, 'title', 'Stay')})`,
  },
  {
    type: 'travel-itinerary-timeline',
    name: 'Trip Itinerary Timeline',
    koName: '여행 일정 타임라인',
    category: 'data',
    description: 'Day별 시간·방문 장소·이동 수단·메모를 정리하는 여행 플래너 타임라인',
    tags: ['travel', 'itinerary', 'trip', 'planner', 'timeline', '여행일정', '플래너', '타임라인'],
    defaultSize: { width: 380, height: 250 },
    minSize: { width: 260, height: 180 },
    variants: [{ id: 'day1', label: 'Day 1 일정' }],
    defaultVariant: 'day1',
    defaultProps: { title: 'Day 1 · 도쿄 시부야 & 아오야마' },
    primaryTextProp: 'title',
    inspectorFields: [{ key: 'title', label: '일정 제목', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsStateLayers: true },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `여행 일정 타임라인 (${txt(n, 'title', 'Day 1')})`
        : `Trip Itinerary Timeline (${txt(n, 'title', 'Day 1')})`,
  },
  {
    type: 'mobility-ride-tracker',
    name: 'Ride-Hailing Tracker',
    koName: '실시간 배차 · 택시 호출 패널',
    category: 'media',
    description: '도착 예정 분(ETA)·차량번호·차종·기사 평점·안심공유 버튼을 담은 모빌리티 시트',
    tags: ['mobility', 'taxi', 'uber', 'ride', 'tracker', '택시', '배차', '모빌리티', '호출'],
    defaultSize: { width: 360, height: 196 },
    minSize: { width: 270, height: 164 },
    variants: [
      { id: 'arriving', label: '차량 이동 중' },
      { id: 'select', label: '차종 선택' },
    ],
    defaultVariant: 'arriving',
    defaultProps: {
      eta: '3분 후 도착 예정',
      plate: '서울 34바 8291',
      driver: '박민수 기사님 · ★ 4.97',
    },
    primaryTextProp: 'eta',
    inspectorFields: [
      { key: 'eta', label: '도착 안내 문구', type: 'text' },
      { key: 'plate', label: '차량 번호', type: 'text' },
      { key: 'driver', label: '기사 정보', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'OVERLAY_PANEL', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `실시간 배차 트래커 (${txt(n, 'eta', '3분 후 도착')})`
        : `Ride-Hailing Tracker (${txt(n, 'eta', '3 min')})`,
  },

  // ================= FOOD & LOCAL DELIVERY (4) =================
  {
    type: 'food-menu-card',
    name: 'Restaurant Menu Item',
    koName: '음식 메뉴 주문 카드 (배달)',
    category: 'commerce',
    description: '대표 메뉴명·설명·가격·인기 배지·수량 담기 버튼이 있는 배달/키오스크 카드',
    tags: [
      'food',
      'delivery',
      'menu',
      'restaurant',
      'kiosk',
      '음식',
      '배달',
      '메뉴',
      '주문',
      'ㅂㄷ',
    ],
    defaultSize: { width: 360, height: 126 },
    minSize: { width: 250, height: 104 },
    variants: [
      { id: 'popular', label: '인기 메뉴' },
      { id: 'spicy', label: '매운맛 표시' },
    ],
    defaultVariant: 'popular',
    defaultProps: {
      name: '트러플 버섯 크림 파스타',
      desc: '생면 딸리아뗄레에 흑트러플 오일과 그라나파다노 치즈',
      price: '₩18,900',
    },
    primaryTextProp: 'name',
    inspectorFields: [
      { key: 'name', label: '메뉴명', type: 'text' },
      { key: 'desc', label: '메뉴 설명', type: 'text' },
      { key: 'price', label: '가격', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `음식 메뉴 주문 카드 (${txt(n, 'name', '메뉴')}, ${txt(n, 'price', '₩18,900')})`
        : `Restaurant Menu Item (${txt(n, 'name', 'Item')})`,
  },
  {
    type: 'food-store-header',
    name: 'Storefront Header',
    koName: '매장 상단 정보 헤더 (배달)',
    category: 'commerce',
    description: '매장명·별점·배달 예상시간·최소주문금액·할인 쿠폰 배너를 담은 스토어 헤더',
    tags: ['food', 'store', 'restaurant', 'delivery', 'header', '매장', '식당', '배달'],
    defaultSize: { width: 420, height: 152 },
    minSize: { width: 280, height: 130 },
    variants: [{ id: 'default', label: '표준 매장 헤더' }],
    defaultVariant: 'default',
    defaultProps: {
      storeName: '오스테리아 성수',
      meta: '★ 4.9 (1,240) · 배달 22~32분 · 최소주문 ₩15,000',
    },
    primaryTextProp: 'storeName',
    inspectorFields: [
      { key: 'storeName', label: '매장명', type: 'text' },
      { key: 'meta', label: '별점/배달 요약', type: 'text' },
    ],
    composability: { providesTags: ['NAV_ITEM', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `매장 상단 헤더 (${txt(n, 'storeName', '매장')})`
        : `Storefront Header (${txt(n, 'storeName', 'Store')})`,
  },
  {
    type: 'food-nutrition-panel',
    name: 'Nutrition Macro Panel',
    koName: '칼로리 · 영양성분 요약',
    category: 'charts',
    description: '일일 섭취 칼로리 목표와 탄수화물·단백질·지방 비율 바를 보여주는 식단 위젯',
    tags: ['food', 'nutrition', 'diet', 'calories', 'health', '칼로리', '식단', '영양', '다이어트'],
    defaultSize: { width: 340, height: 168 },
    minSize: { width: 240, height: 140 },
    variants: [{ id: 'macros', label: '탄단지 요약' }],
    defaultVariant: 'macros',
    defaultProps: { title: '오늘 섭취 칼로리', kcal: '1,420 / 2,000 kcal' },
    primaryTextProp: 'title',
    inspectorFields: [
      { key: 'title', label: '제목', type: 'text' },
      { key: 'kcal', label: '칼로리 수치', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? '식단/영양성분 칼로리 요약 카드' : 'Nutrition & Calorie Macro Panel',
  },
  {
    type: 'food-table-reservation',
    name: 'Dining Reservation Card',
    koName: '레스토랑 테이블 예약 위젯',
    category: 'commerce',
    description: '방문 인원·날짜·시간대를 고르고 예약 확정하는 캐치테이블형 위젯',
    tags: ['food', 'reservation', 'table', 'booking', 'dining', '식당예약', '테이블', '예약'],
    defaultSize: { width: 340, height: 204 },
    minSize: { width: 260, height: 170 },
    variants: [{ id: 'default', label: '예약 폼' }],
    defaultVariant: 'default',
    defaultProps: { title: '테이블 예약하기', cta: '예약 확정 (무료)' },
    primaryTextProp: 'title',
    inspectorFields: [
      { key: 'title', label: '제목', type: 'text' },
      { key: 'cta', label: '예약 버튼 문구', type: 'text' },
    ],
    composability: { providesTags: ['FORM_FIELD', 'DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? '레스토랑 테이블 예약 위젯' : 'Dining Table Reservation Widget',
  },

  // ================= DEVELOPER TOOLS & DEVOPS (4) =================
  {
    type: 'dev-deployment-list',
    name: 'Deployments Pipeline',
    koName: '배포 파이프라인 목록 (DevOps)',
    category: 'saas',
    description: 'Vercel/GitHub 스타일 프로덕션·프리뷰 배포 상태, 커밋 해시, 빌드 시간 목록',
    tags: [
      'dev',
      'devops',
      'deploy',
      'vercel',
      'ci',
      'cd',
      'github',
      '배포',
      '개발자',
      '파이프라인',
    ],
    defaultSize: { width: 540, height: 224 },
    minSize: { width: 320, height: 160 },
    variants: [{ id: 'default', label: '프로덕션/프리뷰' }],
    defaultVariant: 'default',
    defaultProps: { title: '최근 배포 (Deployments)' },
    primaryTextProp: 'title',
    inspectorFields: [{ key: 'title', label: '섹션 제목', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsStateLayers: true },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? 'DevOps 배포 파이프라인 목록' : 'DevOps Deployments Pipeline List',
  },
  {
    type: 'dev-code-diff',
    name: 'Code Diff Viewer',
    koName: '코드 변경점 (Diff 뷰어)',
    category: 'data',
    description: '추가(+ 초록) / 삭제(- 빨강) 라인 번호와 파일명을 비교하는 개발자 Diff 뷰어',
    tags: ['dev', 'code', 'diff', 'git', 'pr', 'review', '코드', '디프', '개발자'],
    defaultSize: { width: 520, height: 210 },
    minSize: { width: 300, height: 150 },
    variants: [{ id: 'unified', label: '통합 Diff' }],
    defaultVariant: 'unified',
    defaultProps: { filePath: 'src/engines/prompt/compiler.ts' },
    primaryTextProp: 'filePath',
    inspectorFields: [{ key: 'filePath', label: '파일 경로', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `코드 Diff 뷰어 (${txt(n, 'filePath', 'file.ts')})`
        : `Code Diff Viewer (${txt(n, 'filePath', 'file.ts')})`,
  },
  {
    type: 'dev-api-playground',
    name: 'API Request Playground',
    koName: 'API 요청 테스터 (Playground)',
    category: 'saas',
    description: 'HTTP 메서드·URL·Send 버튼과 JSON 응답 상태코드를 보여주는 개발자 API 패널',
    tags: ['dev', 'api', 'rest', 'postman', 'playground', 'json', '개발자', '테스트'],
    defaultSize: { width: 520, height: 228 },
    minSize: { width: 320, height: 170 },
    variants: [
      { id: 'post', label: 'POST 200 OK' },
      { id: 'get', label: 'GET 200 OK' },
    ],
    defaultVariant: 'post',
    defaultProps: { endpoint: '/api/v2/blueprints/compile' },
    primaryTextProp: 'endpoint',
    inspectorFields: [{ key: 'endpoint', label: '엔드포인트 URL', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `API Playground (${txt(n, 'endpoint', '/api/v2')})`
        : `API Playground (${txt(n, 'endpoint', '/api/v2')})`,
  },
  {
    type: 'dev-service-health',
    name: 'Service Health Matrix',
    koName: '인프라 가동률 상태 보드',
    category: 'charts',
    description: 'API·DB·Auth·CDN 서비스별 실시간 정상/지연 상태와 응답속도(ms)를 표시',
    tags: ['dev', 'status', 'health', 'uptime', 'monitor', 'ops', '상태', '모니터링', '인프라'],
    defaultSize: { width: 420, height: 210 },
    minSize: { width: 280, height: 150 },
    variants: [{ id: 'operational', label: '전체 정상' }],
    defaultVariant: 'operational',
    defaultProps: { title: '시스템 인프라 상태 (99.98%)' },
    primaryTextProp: 'title',
    inspectorFields: [{ key: 'title', label: '헤더 제목', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsStateLayers: true },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? '인프라 서비스 상태 모니터 보드' : 'Infrastructure Service Health Board',
  },

  // ================= EDTECH & LEARNING (4) =================
  {
    type: 'edu-quiz-card',
    name: 'Interactive Quiz Card',
    koName: '인터랙티브 퀴즈 카드 (교육)',
    category: 'saas',
    description: '문제 번호·진행 바·4지선다 보기와 정답 확인 버튼이 있는 LMS 학습 퀴즈 카드',
    tags: ['edu', 'edtech', 'quiz', 'lms', 'test', 'study', '교육', '퀴즈', '학습', 'ㄱㅇ'],
    defaultSize: { width: 420, height: 264 },
    minSize: { width: 280, height: 210 },
    variants: [{ id: 'multiple', label: '객관식 4지선다' }],
    defaultVariant: 'multiple',
    defaultProps: {
      question: 'WCAG 2.1 AA 기준 일반 본문 텍스트의 최소 명도 대비율은?',
      options: '3.0 : 1,4.5 : 1,7.0 : 1,2.0 : 1',
    },
    primaryTextProp: 'question',
    inspectorFields: [
      { key: 'question', label: '퀴즈 질문', type: 'text' },
      { key: 'options', label: '보기 (쉼표 구분)', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? '에듀테크 인터랙티브 퀴즈 카드' : 'EdTech Interactive Quiz Card',
  },
  {
    type: 'edu-flashcard',
    name: 'Study Flashcard',
    koName: '암기 플래시카드 (학습)',
    category: 'saas',
    description: '앞면 용어·뒷면 해설 뒤집기와 난이도(다시/보통/쉬움) 버튼을 담은 학습 카드',
    tags: ['edu', 'flashcard', 'study', 'anki', 'memory', '플래시카드', '암기', '교육'],
    defaultSize: { width: 360, height: 214 },
    minSize: { width: 250, height: 170 },
    variants: [
      { id: 'front', label: '앞면 (질문)' },
      { id: 'back', label: '뒷면 (해설)' },
    ],
    defaultVariant: 'front',
    defaultProps: {
      term: 'Progressive Disclosure',
      answer: '초보자에게 핵심 기능만 먼저 노출하고 고급 옵션을 단계적으로 여는 UX 원칙',
    },
    primaryTextProp: 'term',
    inspectorFields: [
      { key: 'term', label: '앞면 개념', type: 'text' },
      { key: 'answer', label: '뒷면 해설', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `학습 플래시카드 (${txt(n, 'term', '개념')})`
        : `Study Flashcard (${txt(n, 'term', 'Term')})`,
  },
  {
    type: 'edu-progress-banner',
    name: 'Learning Streak Banner',
    koName: '학습 스트릭 · XP 배너',
    category: 'charts',
    description: '연속 학습 일수(Streak)·요일별 완료 체크·레벨 XP 바를 보여주는 동기부여 배너',
    tags: ['edu', 'streak', 'duolingo', 'xp', 'gamification', '학습', '스트릭', '교육'],
    defaultSize: { width: 460, height: 132 },
    minSize: { width: 290, height: 112 },
    variants: [{ id: 'streak', label: '주간 스트릭' }],
    defaultVariant: 'streak',
    defaultProps: { streak: '14일 연속 학습 중!', xp: '2,450 XP · Lv.12' },
    primaryTextProp: 'streak',
    inspectorFields: [
      { key: 'streak', label: '스트릭 문구', type: 'text' },
      { key: 'xp', label: 'XP / 레벨', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `학습 스트릭 배너 (${txt(n, 'streak', '14일 연속')})`
        : `Learning Streak Banner (${txt(n, 'streak', '14-day streak')})`,
  },
  {
    type: 'edu-assignment-list',
    name: 'Assignment Tracker',
    koName: '과제 · 수업 마감 목록',
    category: 'data',
    description: '과제명·마감 D-day·제출 완료/미제출 배지를 한눈에 보는 LMS 과제 리스트',
    tags: ['edu', 'assignment', 'homework', 'lms', 'deadline', '과제', '수업', '교육'],
    defaultSize: { width: 380, height: 210 },
    minSize: { width: 260, height: 160 },
    variants: [{ id: 'default', label: '마감일순' }],
    defaultVariant: 'default',
    defaultProps: { title: '이번 주 제출 과제' },
    primaryTextProp: 'title',
    inspectorFields: [{ key: 'title', label: '목록 제목', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsStateLayers: true },
    rendererFamily: 'industry',
    semanticSummary: (_, l) => (l === 'ko' ? 'LMS 과제 마감 목록' : 'LMS Assignment Tracker List'),
  },

  // ================= REAL ESTATE & PROPTECH (3) =================
  {
    type: 'estate-property-card',
    name: 'Property Listing Card',
    koName: '부동산 매물 카드 (프롭테크)',
    category: 'commerce',
    description: '매매/전세 가격·전용면적(㎡)·방/욕실 수·역세권 태그를 보여주는 매물 카드',
    tags: [
      'realestate',
      'property',
      'apartment',
      'house',
      'proptech',
      '부동산',
      '매물',
      '아파트',
      'ㅂㄷㅅ',
    ],
    defaultSize: { width: 310, height: 276 },
    minSize: { width: 230, height: 220 },
    variants: [
      { id: 'sale', label: '매매' },
      { id: 'rent', label: '전세/월세' },
    ],
    defaultVariant: 'sale',
    defaultProps: {
      price: '매매 14억 5,000',
      title: '성수 트리마제 리버뷰 84㎡',
      specs: '방 3 · 욕실 2 · 18층 · 서울숲역 4분',
    },
    primaryTextProp: 'price',
    inspectorFields: [
      { key: 'price', label: '매매/전세가', type: 'text' },
      { key: 'title', label: '단지/매물명', type: 'text' },
      { key: 'specs', label: '면적·층수 스펙', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `부동산 매물 카드 (${txt(n, 'title', '매물')}, ${txt(n, 'price', '14억')})`
        : `Real Estate Property Card (${txt(n, 'title', 'Property')})`,
  },
  {
    type: 'estate-mortgage-calc',
    name: 'Mortgage Calculator',
    koName: '대출 · 월 상환액 계산기',
    category: 'commerce',
    description:
      '대출 원금·금리·기간 설정에 따른 예상 월 상환액을 계산해 보여주는 금융/부동산 카드',
    tags: ['realestate', 'mortgage', 'loan', 'calculator', 'fintech', '대출', '계산기', '부동산'],
    defaultSize: { width: 360, height: 212 },
    minSize: { width: 260, height: 170 },
    variants: [{ id: 'default', label: '원리금 균등' }],
    defaultVariant: 'default',
    defaultProps: {
      title: '예상 월 상환액 계산',
      monthly: '₩2,140,000 / 월',
      rate: '연 3.85% · 30년',
    },
    primaryTextProp: 'monthly',
    inspectorFields: [
      { key: 'title', label: '제목', type: 'text' },
      { key: 'monthly', label: '월 상환액', type: 'text' },
      { key: 'rate', label: '금리/기간 조건', type: 'text' },
    ],
    composability: { providesTags: ['FORM_FIELD', 'DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? '부동산 대출 월 상환액 계산기' : 'Mortgage Payment Calculator',
  },
  {
    type: 'estate-floorplan-preview',
    name: 'Floorplan Spec Card',
    koName: '평면도 · 공간 스펙 카드',
    category: 'media',
    description: '도면 도식과 거실·안방·주방 치수 스펙을 함께 보여주는 건축/인테리어 카드',
    tags: ['realestate', 'floorplan', 'architecture', 'interior', '평면도', '인테리어', '공간'],
    defaultSize: { width: 380, height: 224 },
    minSize: { width: 260, height: 170 },
    variants: [{ id: '84a', label: '84A 타입' }],
    defaultVariant: '84a',
    defaultProps: { title: '84A 확장형 평면도 (34평)', area: '전용 84.9㎡ · 공급 112.4㎡' },
    primaryTextProp: 'title',
    inspectorFields: [
      { key: 'title', label: '타입명', type: 'text' },
      { key: 'area', label: '면적 정보', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `평면도 스펙 카드 (${txt(n, 'title', '84A')})`
        : `Floorplan Spec Card (${txt(n, 'title', '84A')})`,
  },

  // ================= TRADING & CRYPTO (3) =================
  {
    type: 'trade-orderbook',
    name: 'Market Orderbook',
    koName: '실시간 호가창 (트레이딩)',
    category: 'charts',
    description: '매도(적색)·매수(청록) 호가 깊이 막대와 현재 체결가를 표시하는 트레이딩 호가창',
    tags: [
      'trading',
      'crypto',
      'stock',
      'orderbook',
      'finance',
      '호가창',
      '주식',
      '코인',
      '트레이딩',
    ],
    defaultSize: { width: 290, height: 280 },
    minSize: { width: 220, height: 200 },
    variants: [{ id: 'depth', label: '깊이 바 표시' }],
    defaultVariant: 'depth',
    defaultProps: { symbol: 'BTC / KRW', price: '134,820,000' },
    primaryTextProp: 'symbol',
    inspectorFields: [
      { key: 'symbol', label: '종목/페어', type: 'text' },
      { key: 'price', label: '현재가', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `실시간 호가창 (${txt(n, 'symbol', 'BTC/KRW')})`
        : `Market Orderbook (${txt(n, 'symbol', 'BTC/KRW')})`,
  },
  {
    type: 'trade-swap-widget',
    name: 'Asset Swap & Exchange',
    koName: '환전 · 자산 스왑 위젯',
    category: 'commerce',
    description: '보내는 자산과 받는 자산 금액·환율·수수료를 즉시 확인하는 환전/스왑 카드',
    tags: ['trading', 'swap', 'exchange', 'currency', 'fintech', '환전', '스왑', '금융'],
    defaultSize: { width: 340, height: 248 },
    minSize: { width: 260, height: 200 },
    variants: [{ id: 'fx', label: '외화 환전 / 스왑' }],
    defaultVariant: 'fx',
    defaultProps: { fromAmt: '1,000 USD', toAmt: '1,342,500 KRW', cta: '우대 환율로 즉시 환전' },
    primaryTextProp: 'cta',
    inspectorFields: [
      { key: 'fromAmt', label: '보내는 금액', type: 'text' },
      { key: 'toAmt', label: '받는 금액', type: 'text' },
      { key: 'cta', label: '실행 버튼', type: 'text' },
    ],
    composability: { providesTags: ['FORM_FIELD', 'DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? '자산 환전/스왑 위젯' : 'Asset Swap & FX Exchange Widget',
  },
  {
    type: 'trade-portfolio-alloc',
    name: 'Portfolio Allocation',
    koName: '포트폴리오 자산 비중 바',
    category: 'charts',
    description: '미국주식·국내주식·채권·현금 등 자산군별 비중 스택 바와 수익률을 표시',
    tags: ['trading', 'portfolio', 'wealth', 'allocation', 'asset', '포트폴리오', '자산', '투자'],
    defaultSize: { width: 420, height: 176 },
    minSize: { width: 280, height: 144 },
    variants: [{ id: 'stacked', label: '비중 스택 바' }],
    defaultVariant: 'stacked',
    defaultProps: { title: '총 투자 자산 비중', total: '₩148,500,000 (+12.4%)' },
    primaryTextProp: 'title',
    inspectorFields: [
      { key: 'title', label: '제목', type: 'text' },
      { key: 'total', label: '총 평가금액', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? '투자 포트폴리오 자산 비중 차트' : 'Portfolio Asset Allocation Bar',
  },

  // ================= CRM & HR OPERATIONS (4) =================
  {
    type: 'crm-deal-card',
    name: 'CRM Deal Pipeline Card',
    koName: '영업 딜 카드 (CRM)',
    category: 'saas',
    description: '고객사명·예상 계약액·성사 확률 바·다음 팔로업 일정을 담은 B2B CRM 카드',
    tags: ['crm', 'sales', 'deal', 'pipeline', 'b2b', '영업', '딜', '고객사'],
    defaultSize: { width: 300, height: 152 },
    minSize: { width: 220, height: 128 },
    variants: [
      { id: 'hot', label: '성사 유력 (80%+)' },
      { id: 'proposal', label: '제안 단계' },
    ],
    defaultVariant: 'hot',
    defaultProps: {
      company: '넥스트클라우드 엔터프라이즈',
      amount: '₩68,000,000 / 년',
      stage: '계약 검토 · 85%',
    },
    primaryTextProp: 'company',
    inspectorFields: [
      { key: 'company', label: '고객사명', type: 'text' },
      { key: 'amount', label: '계약 금액', type: 'text' },
      { key: 'stage', label: '단계 / 확률', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `CRM 영업 딜 카드 (${txt(n, 'company', '고객사')})`
        : `CRM Deal Card (${txt(n, 'company', 'Company')})`,
  },
  {
    type: 'crm-customer-360',
    name: 'Customer 360 Summary',
    koName: '고객 360° 프로필 패널',
    category: 'data',
    description: '고객 등급·LTV·건강도 스코어·최근 티켓 이력을 한 화면에 요약한 CS/CRM 패널',
    tags: ['crm', 'customer', 'profile', 'ltv', 'support', '고객', '프로필', 'CS'],
    defaultSize: { width: 340, height: 224 },
    minSize: { width: 250, height: 180 },
    variants: [{ id: 'enterprise', label: 'Enterprise 고객' }],
    defaultVariant: 'enterprise',
    defaultProps: { customer: '주식회사 아틀라스랩', ltv: '₩142M', health: '92 / 100 (건강)' },
    primaryTextProp: 'customer',
    inspectorFields: [
      { key: 'customer', label: '고객사명', type: 'text' },
      { key: 'ltv', label: '누적 LTV', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `고객 360 프로필 패널 (${txt(n, 'customer', '고객')})`
        : `Customer 360 Panel (${txt(n, 'customer', 'Customer')})`,
  },
  {
    type: 'hr-candidate-card',
    name: 'ATS Candidate Card',
    koName: '채용 지원자 카드 (HR/ATS)',
    category: 'saas',
    description: '지원 직무·경력 연차·기술 스택 태그·면접 평가 점수가 포함된 채용 카드',
    tags: ['hr', 'ats', 'recruiting', 'candidate', 'hiring', '채용', '지원자', '인사'],
    defaultSize: { width: 340, height: 162 },
    minSize: { width: 250, height: 136 },
    variants: [{ id: 'interview', label: '2차 면접 진행' }],
    defaultVariant: 'interview',
    defaultProps: {
      name: '정현우',
      role: 'Senior Frontend Engineer · 7년차',
      skills: 'React,TypeScript,Design System',
    },
    primaryTextProp: 'name',
    inspectorFields: [
      { key: 'name', label: '지원자명', type: 'text' },
      { key: 'role', label: '지원 직무/경력', type: 'text' },
      { key: 'skills', label: '스킬 태그 (쉼표)', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `채용 지원자 카드 (${txt(n, 'name', '지원자')})`
        : `ATS Candidate Card (${txt(n, 'name', 'Candidate')})`,
  },
  {
    type: 'hr-attendance-widget',
    name: 'Work Clock-In Widget',
    koName: '출퇴근 · 근무시간 위젯 (HR)',
    category: 'saas',
    description: '실시간 근무 타이머·출근/퇴근 토글 버튼·주 52시간 진도 바를 갖춘 근태 위젯',
    tags: ['hr', 'attendance', 'clockin', 'timer', 'work', '근태', '출퇴근', '인사'],
    defaultSize: { width: 310, height: 176 },
    minSize: { width: 240, height: 148 },
    variants: [{ id: 'working', label: '근무 중' }],
    defaultVariant: 'working',
    defaultProps: { elapsed: '06:42:18', weekly: '주간 누적 34.5 / 40시간' },
    primaryTextProp: 'elapsed',
    inspectorFields: [
      { key: 'elapsed', label: '오늘 근무 시간', type: 'text' },
      { key: 'weekly', label: '주간 요약', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (_, l) => (l === 'ko' ? 'HR 출퇴근/근무시간 위젯' : 'HR Work Clock-In Widget'),
  },

  // ================= MEDIA, SMART HOME IOT & MARKETING ALTERNATIVES (6) =================
  {
    type: 'media-music-player',
    name: 'Music / Podcast Player',
    koName: '뮤직 · 팟캐스트 플레이어',
    category: 'media',
    description: '앨범 아트워크·트랙명·재생 스크러버·이전/재생/다음 버튼을 담은 미디어 플레이어',
    tags: [
      'media',
      'music',
      'spotify',
      'podcast',
      'audio',
      'player',
      '음악',
      '플레이어',
      '팟캐스트',
    ],
    defaultSize: { width: 340, height: 164 },
    minSize: { width: 260, height: 132 },
    variants: [{ id: 'compact', label: '컴팩트 플레이어' }],
    defaultVariant: 'compact',
    defaultProps: { title: 'Midnight Lo-Fi Sessions', artist: 'Design Radio · Ep. 42' },
    primaryTextProp: 'title',
    inspectorFields: [
      { key: 'title', label: '트랙/에피소드명', type: 'text' },
      { key: 'artist', label: '아티스트/채널', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `뮤직/팟캐스트 플레이어 (${txt(n, 'title', '트랙')})`
        : `Music/Podcast Player (${txt(n, 'title', 'Track')})`,
  },
  {
    type: 'media-episode-list',
    name: 'Playlist / Episode List',
    koName: '플레이리스트 · 에피소드 목록',
    category: 'media',
    description: '트랙 번호·제목·재생중 표시·재생시간이 정리된 음악/강의/팟캐스트 목록',
    tags: ['media', 'playlist', 'tracks', 'episodes', 'music', '플레이리스트', '목록', '트랙'],
    defaultSize: { width: 380, height: 220 },
    minSize: { width: 260, height: 160 },
    variants: [{ id: 'default', label: '재생목록' }],
    defaultVariant: 'default',
    defaultProps: { title: '추천 플레이리스트' },
    primaryTextProp: 'title',
    inspectorFields: [{ key: 'title', label: '목록 제목', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? '플레이리스트/에피소드 목록' : 'Playlist & Episode List',
  },
  {
    type: 'iot-thermostat-dial',
    name: 'Smart Thermostat Dial',
    koName: '스마트홈 온도 조절기 (IoT)',
    category: 'media',
    description: '현재 온도·목표 온도 원형 다이얼과 냉방/난방/자동 모드 선택 칩',
    tags: ['iot', 'smart-home', 'thermostat', 'temperature', 'dial', '스마트홈', '온도', 'IoT'],
    defaultSize: { width: 260, height: 240 },
    minSize: { width: 200, height: 196 },
    variants: [
      { id: 'cool', label: '냉방 모드' },
      { id: 'heat', label: '난방 모드' },
    ],
    defaultVariant: 'cool',
    defaultProps: { room: '거실 에어컨', targetTemp: '23°C' },
    primaryTextProp: 'room',
    inspectorFields: [
      { key: 'room', label: '공간명', type: 'text' },
      { key: 'targetTemp', label: '목표 온도', type: 'text' },
    ],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `스마트홈 온도 조절기 (${txt(n, 'room', '거실')} ${txt(n, 'targetTemp', '23°C')})`
        : `Smart Thermostat Dial (${txt(n, 'targetTemp', '23°C')})`,
  },
  {
    type: 'iot-device-grid',
    name: 'Smart Home Device Tiles',
    koName: '스마트 기기 제어 타일 (IoT)',
    category: 'media',
    description: '거실 조명·공기청정기·도어락·블라인드를 원클릭 토글하는 2×2 IoT 타일',
    tags: ['iot', 'smart-home', 'devices', 'homekit', 'control', '스마트홈', '기기제어', 'IoT'],
    defaultSize: { width: 340, height: 192 },
    minSize: { width: 240, height: 156 },
    variants: [{ id: 'grid', label: '2×2 제어 타일' }],
    defaultVariant: 'grid',
    defaultProps: { title: '홈 기기 제어' },
    primaryTextProp: 'title',
    inspectorFields: [{ key: 'title', label: '섹션 제목', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (_, l) =>
      l === 'ko' ? '스마트홈 2×2 기기 제어 타일' : 'Smart Home 2x2 Device Control Tiles',
  },
  {
    type: 'mkt-hero-centered',
    name: 'Centered SaaS Hero',
    koName: '중앙 집중형 히어로 (랜딩)',
    category: 'marketing',
    description: '상단 배지·중앙 대형 헤드라인·설명·듀얼 CTA 버튼으로 구성된 정석 SaaS 히어로',
    tags: ['marketing', 'hero', 'landing', 'centered', 'cta', '히어로', '랜딩', '메인'],
    defaultSize: { width: 960, height: 340 },
    minSize: { width: 420, height: 240 },
    variants: [
      { id: 'clean', label: '클린 중앙형' },
      { id: 'with-preview', label: '하단 제품 프레임' },
    ],
    defaultVariant: 'clean',
    defaultProps: {
      eyebrow: 'NEW · v2.5 AI Design-to-Code Engine',
      headline: '모듈처럼 조립하고, 프롬프트 한 번으로 완성하세요',
      subtitle:
        '260종 이상의 실제 UI 컴포넌트를 자유롭게 배치하고 완벽한 디자인 명세서와 캡처를 추출합니다.',
      primaryCta: '무료로 시작하기',
      secondaryCta: '라이브 데모 보기',
    },
    primaryTextProp: 'headline',
    inspectorFields: [
      { key: 'eyebrow', label: '상단 배지', type: 'text' },
      { key: 'headline', label: '메인 헤드라인', type: 'text' },
      { key: 'subtitle', label: '서브 설명', type: 'textarea' },
      { key: 'primaryCta', label: '주요 CTA', type: 'text' },
    ],
    composability: { providesTags: ['ANY_CONTENT'], acceptsAttachments: true },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `중앙 집중형 히어로 섹션 ("${txt(n, 'headline', '헤드라인')}")`
        : `Centered SaaS Hero Section ("${txt(n, 'headline', 'Headline')}")`,
  },
  {
    type: 'mkt-bento-editorial',
    name: 'Editorial Article Grid',
    koName: '에디토리얼 · 블로그 카드 그리드',
    category: 'marketing',
    description: '매거진/블로그용 3열 썸네일·카테고리 태그·제목·읽기 시간 아티클 그리드',
    tags: ['marketing', 'blog', 'editorial', 'articles', 'magazine', '블로그', '아티클', '매거진'],
    defaultSize: { width: 880, height: 270 },
    minSize: { width: 420, height: 200 },
    variants: [{ id: '3col', label: '3열 매거진' }],
    defaultVariant: '3col',
    defaultProps: { title: '최신 프로덕트 인사이트' },
    primaryTextProp: 'title',
    inspectorFields: [{ key: 'title', label: '섹션 제목', type: 'text' }],
    composability: { providesTags: ['DATA_WIDGET', 'ANY_CONTENT'] },
    rendererFamily: 'industry',
    semanticSummary: (n, l) =>
      l === 'ko'
        ? `에디토리얼 블로그 3열 그리드 (${txt(n, 'title', '인사이트')})`
        : `Editorial 3-Column Article Grid`,
  },
];
