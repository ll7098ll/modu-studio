import { generatePaletteFromAccent } from '@/registry/themes/presets';
import type { ArtboardDocument, BrandKitConfig, SandboxNode, StudioProject } from '@/types/studio';

export interface IndustryContentPack {
  id: string;
  label: string;
  emoji: string;
  keywords: string[];
  brandSample: string;
  tagline: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
  ctaPrimary: string;
  ctaSecondary: string;
  navLinks: string;
  sidebarItems: string;
  bottomTabs: string;
  kpis: string;
  pageTitle: string;
  pageSubtitle: string;
  tableTitle: string;
  tableCols: string;
  featureHeading: string;
  pricingHeading: string;
  reviewHeading: string;
  faqItems: string;
  ctaTitle: string;
  authTitle: string;
  productName: string;
  productPrice: string;
  storeMeta: string;
  recommendedThemeId: string;
  recommendedAccent: string;
  defaultDark: boolean;
}

export const INDUSTRY_CONTENT_PACKS: IndustryContentPack[] = [
  {
    id: 'saas',
    label: 'B2B SaaS · 워크스페이스',
    emoji: '📊',
    keywords: ['saas', 'b2b', '대시보드', '업무', '협업', '팀', '분석', '클라우드', 'crm'],
    brandSample: 'PulseFlow',
    tagline: '팀의 매출과 워크플로우를 한눈에 관리하는 올인원 SaaS',
    eyebrow: 'ALL-IN-ONE WORKSPACE',
    headline: '팀의 핵심 지표와 업무를 하나의 화면에서 완성하세요',
    subcopy: '흩어진 리포트와 고객 데이터를 자동 집계해 의사결정 속도를 3배 높입니다.',
    ctaPrimary: '14일 무료 시작',
    ctaSecondary: '데모 보기',
    navLinks: '기능,고객사례,요금제,문서',
    sidebarItems: '개요,매출 분석,고객 관리,자동화,팀 권한,설정',
    bottomTabs: '홈,분석,고객,알림,설정',
    kpis: '월 매출(MRR)|₩84.2M|+14.2%;활성 팀|2,480|+9.1%;전환율|5.4%|+0.8%;유지율|98.2%|+0.4%',
    pageTitle: '매출 및 성장 대시보드',
    pageSubtitle: '실시간 구독 현황과 코호트 리텐션을 모니터링합니다.',
    tableTitle: '최근 구독 고객 현황',
    tableCols: '고객사,플랜,상태,월 결제액',
    featureHeading: '성장하는 팀이 선택하는 핵심 기능',
    pricingHeading: '팀 규모에 맞춘 투명한 요금제',
    reviewHeading: '이미 2,400개 팀이 업무 방식을 바꿨습니다',
    faqItems: '무료 체험 후 자동 결제되나요?,기존 슬랙·노션과 연동되나요?,팀원 수에 제한이 있나요?',
    ctaTitle: '오늘 바로 팀 워크스페이스를 만들어보세요',
    authTitle: '워크스페이스 로그인',
    productName: 'Pro 팀 라이선스',
    productPrice: '₩49,000 / 월',
    storeMeta: '★ 4.9 (1,420) · 실시간 클라우드 동기화',
    recommendedThemeId: 'clean-saas',
    recommendedAccent: '#2563eb',
    defaultDark: false,
  },
  {
    id: 'ai',
    label: 'AI 프로덕트 · 에이전트',
    emoji: '🤖',
    keywords: ['ai', '인공지능', '에이전트', '챗봇', 'gpt', '자동화', '프롬프트', '생성형'],
    brandSample: 'Aether AI',
    tagline: '반복 업무를 스스로 완수하는 멀티 에이전트 AI 스튜디오',
    eyebrow: 'NEXT-GEN AI AGENT',
    headline: '아이디어 한 줄이면 AI 에이전트가 실행까지 끝냅니다',
    subcopy: '문서 작성, 데이터 분석, 코드 생성까지 워크플로우를 클릭 한 번에 자동화하세요.',
    ctaPrimary: 'AI 무료 체험하기',
    ctaSecondary: '활용 예시 보기',
    navLinks: '에이전트,템플릿,API,요금제',
    sidebarItems: '새 대화,에이전트,지식 베이스,실행 로그,API 키,설정',
    bottomTabs: '챗,에이전트,템플릿,기록,MY',
    kpis: '일일 자동화|14,820건|+32%;평균 응답|1.2초|-0.4초;정확도|99.1%|+1.2%;절감 시간|420시간|+24%',
    pageTitle: 'AI 에이전트 워크스페이스',
    pageSubtitle: '실행 중인 추론 파이프라인과 도구 호출 결과를 실시간 확인합니다.',
    tableTitle: '최근 에이전트 실행 이력',
    tableCols: '작업명,모델,소요시간,결과',
    featureHeading: '단순 채팅을 넘어 실제 업무를 처리합니다',
    pricingHeading: '크레딧 낭비 없는 합리적 AI 플랜',
    reviewHeading: '실무자들이 검증한 AI 생산성 혁신',
    faqItems:
      '입력한 사내 데이터가 학습에 쓰이나요?,GPT·Claude·Gemini 모델을 선택할 수 있나요?,API 연동이 지원되나요?',
    ctaTitle: '지금 나만의 AI 에이전트를 배포해보세요',
    authTitle: 'AI 스튜디오 시작하기',
    productName: 'AI Pro 무제한 패스',
    productPrice: '₩29,000 / 월',
    storeMeta: '★ 4.95 (2,100) · 멀티 모델 지원',
    recommendedThemeId: 'linear-dark',
    recommendedAccent: '#3b82f6',
    defaultDark: true,
  },
  {
    id: 'commerce',
    label: '패션 · 라이프스타일 쇼핑몰',
    emoji: '🛍️',
    keywords: [
      '쇼핑몰',
      '커머스',
      '패션',
      '의류',
      '브랜드',
      '스토어',
      '상품',
      '장바구니',
      '상세페이지',
    ],
    brandSample: 'LOOM OBJECT',
    tagline: '일상의 감도를 높이는 미니멀 라이프스타일 셀렉트숍',
    eyebrow: '2026 FALL / WINTER COLLECTION',
    headline: '오래 두고 쓸수록 빛나는 감각적인 오브제',
    subcopy: '국내외 디자이너 브랜드의 신상 컬렉션과 무료 배송·교환 혜택을 만나보세요.',
    ctaPrimary: '신상 컬렉션 보기',
    ctaSecondary: '베스트셀러',
    navLinks: '신상품,베스트,리빙,룩북,매거진',
    sidebarItems: '전체 상품,아우터,홈 리빙,조명,세일,주문조회',
    bottomTabs: '홈,카테고리,검색,장바구니,마이',
    kpis: '오늘 주문|384건|+21%;일 매출|₩28.4M|+16%;장바구니 전환|6.8%|+1.1%;리뷰 평점|4.92|+0.05',
    pageTitle: '큐레이션 베스트 상품',
    pageSubtitle: '이번 주 가장 사랑받은 시그니처 아이템을 모았습니다.',
    tableTitle: '실시간 주문 및 배송 현황',
    tableCols: '주문번호,상품명,배송상태,결제금액',
    featureHeading: '왜 많은 고객이 다시 찾을까요',
    pricingHeading: '멤버십 등급별 스페셜 혜택',
    reviewHeading: '실제 구매 고객들의 포토 리뷰',
    faqItems:
      '오늘 주문하면 언제 배송되나요?,사이즈 무료 교환이 가능한가요?,선물 포장 서비스를 제공하나요?',
    ctaTitle: '첫 구매 시 15% 웰컴 쿠폰을 바로 드립니다',
    authTitle: '3초 간편 회원가입 · 로그인',
    productName: '아르크 미니멀 테이블 램프',
    productPrice: '₩128,000',
    storeMeta: '★ 4.9 (3,420) · 오늘 출발 무료배송',
    recommendedThemeId: 'warm-commerce',
    recommendedAccent: '#ea580c',
    defaultDark: false,
  },
  {
    id: 'cafe',
    label: '카페 · 베이커리 · 레스토랑',
    emoji: '☕',
    keywords: [
      '카페',
      '커피',
      '베이커리',
      '식당',
      '레스토랑',
      '맛집',
      '음식',
      '배달',
      '디저트',
      '성수',
    ],
    brandSample: '오스테리아 노아',
    tagline: '매일 아침 직접 로스팅한 스페셜티 원두와 수제 베이커리',
    eyebrow: 'SEONGSU ROASTERY & KITCHEN',
    headline: '갓 구운 사워도우와 싱글 오리진 커피의 여유',
    subcopy: '웨이팅 없이 모바일로 테이블 예약과 픽업 주문을 한 번에 완료하세요.',
    ctaPrimary: '테이블 예약하기',
    ctaSecondary: '시그니처 메뉴',
    navLinks: '메뉴,원두 구독,매장 예약,스토리',
    sidebarItems: '인기 메뉴,커피,베이커리,브런치,예약 내역,스탬프',
    bottomTabs: '홈,메뉴,예약,주문,스탬프',
    kpis: '오늘 예약|64팀|+18%;평균 대기|12분|-5분;재방문율|74%|+6%;매장 평점|4.94|+0.04',
    pageTitle: '시그니처 메뉴 & 테이블 예약',
    pageSubtitle: '제철 식재료로 매일 한정 수량 준비되는 메뉴를 만나보세요.',
    tableTitle: '오늘의 테이블 예약 현황',
    tableCols: '예약자,인원,시간,좌석',
    featureHeading: '우리 매장이 사랑받는 이유',
    pricingHeading: '월간 스페셜티 원두 구독 플랜',
    reviewHeading: '방문 고객님들의 생생한 후기',
    faqItems:
      '단체석(6인 이상) 예약이 가능한가요?,매장 앞 주차 지원이 되나요?,비건·디카페인 옵션이 있나요?',
    ctaTitle: '지금 예약하면 아메리카노 1잔 웰컴 쿠폰 증정',
    authTitle: '단골 멤버십 로그인',
    productName: '트러플 버섯 크림 브런치 세트',
    productPrice: '₩19,500',
    storeMeta: '★ 4.94 (1,820) · 성수역 도보 3분 · 주차 가능',
    recommendedThemeId: 'seongsu-cafe',
    recommendedAccent: '#8b4513',
    defaultDark: false,
  },
  {
    id: 'clinic',
    label: '병원 · 치과 · 헬스케어',
    emoji: '🩺',
    keywords: ['병원', '클리닉', '치과', '피부과', '의료', '진료', '건강', '헬스케어', '환자'],
    brandSample: '메디플로우 클리닉',
    tagline: '전문의 1:1 맞춤 진료와 비대면 건강 리포트 포털',
    eyebrow: 'DIGITAL HEALTHCARE PORTAL',
    headline: '기다림 없는 전문의 예약과 체계적인 건강 관리',
    subcopy: '건강검진 결과 조회부터 당일 진료 예약, 복약 알림까지 한곳에서 관리합니다.',
    ctaPrimary: '진료 예약하기',
    ctaSecondary: '의료진 소개',
    navLinks: '진료과목,의료진,건강리포트,오시는길',
    sidebarItems: '내 건강 요약,진료 예약,검진 결과,복약 관리,상담 내역,설정',
    bottomTabs: '홈,예약,검진,복약,마이',
    kpis: '오늘 진료|92명|+8%;평균 대기|7분|-4분;환자 만족도|4.96|+0.03;재진율|88%|+5%',
    pageTitle: '환자 맞춤 건강 대시보드',
    pageSubtitle: '최근 바이탈 기록과 예정된 전문의 진료 일정을 확인하세요.',
    tableTitle: '최근 진료 및 처방 기록',
    tableCols: '진료일,담당 전문의,진료 항목,상태',
    featureHeading: '안심할 수 있는 스마트 진료 경험',
    pricingHeading: '연간 프리미엄 건강검진 프로그램',
    reviewHeading: '내원 환자분들의 진솔한 진료 후기',
    faqItems:
      '초진도 당일 모바일 예약이 가능한가요?,실손보험 서류를 앱에서 발급받을 수 있나요?,야간·주말 진료 시간이 어떻게 되나요?',
    ctaTitle: '30초 만에 원하는 시간으로 진료를 예약하세요',
    authTitle: '환자 포털 본인인증 로그인',
    productName: '종합 정밀 건강검진 패키지',
    productPrice: '₩280,000',
    storeMeta: '★ 4.96 (960) · 서울대 출신 전문의 협진',
    recommendedThemeId: 'clinical-mint',
    recommendedAccent: '#0d9488',
    defaultDark: false,
  },
  {
    id: 'fitness',
    label: '필라테스 · PT · 웰니스',
    emoji: '🧘',
    keywords: ['필라테스', '헬스', '피트니스', '운동', '요가', 'pt', '웰니스', '다이어트', '습관'],
    brandSample: '리듬 필라테스',
    tagline: '체형 분석 기반 1:1 프라이빗 필라테스 & 웰니스 스튜디오',
    eyebrow: 'PRIVATE WELLNESS STUDIO',
    headline: '내 몸의 균형을 되찾는 매일 50분의 루틴',
    subcopy: '강사별 실시간 수업 잔여석 확인과 수강권 예약을 앱에서 간편하게 처리하세요.',
    ctaPrimary: '1회 체험 예약',
    ctaSecondary: '시간표 보기',
    navLinks: '프로그램,강사진,수강권,지점안내',
    sidebarItems: '내 루틴,수업 예약,인바디 기록,수강권,식단 로그,설정',
    bottomTabs: '홈,수업예약,기록,커뮤니티,MY',
    kpis: '이번 달 출석|14회|+3회;연속 스트릭|21일|최고 기록;소모 칼로리|8,420kcal|+12%;잔여 수강권|16회|유효 62일',
    pageTitle: '나의 웰니스 & 수업 스케줄',
    pageSubtitle: '이번 주 예약된 세션과 체성분 변화 추이를 확인하세요.',
    tableTitle: '이번 주 예약 가능한 클래스',
    tableCols: '시간,클래스명,담당 강사,잔여석',
    featureHeading: '초보자도 꾸준히 성공하는 맞춤 케어',
    pricingHeading: '합리적인 멤버십 & 1:1 레슨권',
    reviewHeading: '회원님들이 경험한 몸의 변화',
    faqItems:
      '필라테스 완전 입문자도 참여할 수 있나요?,수업 시작 몇 시간 전까지 취소 가능한가요?,운동복과 샤워실이 제공되나요?',
    ctaTitle: '지금 첫 체험 레슨을 50% 할인가로 만나보세요',
    authTitle: '회원 앱 로그인',
    productName: '1:1 프라이빗 체험 레슨 (50분)',
    productPrice: '₩35,000',
    storeMeta: '★ 4.95 (740) · 체형 분석 리포트 포함',
    recommendedThemeId: 'olive-wellness',
    recommendedAccent: '#4d7c0f',
    defaultDark: false,
  },
  {
    id: 'edtech',
    label: '온라인 강의 · 클래스 · 학원',
    emoji: '🎓',
    keywords: ['강의', '교육', '학원', '클래스', '학습', '스터디', 'lms', '퀴즈', '부트캠프'],
    brandSample: '클래스브릿지',
    tagline: '현업 탑티어 전문가와 함께 완주하는 실무 프로젝트 클래스',
    eyebrow: 'CAREER ACCELERATOR',
    headline: '듣고 끝나는 강의가 아닌, 결과물로 증명하는 학습',
    subcopy: '매일 20분 인터랙티브 실습과 현직자 피드백으로 4주 만에 포트폴리오를 완성하세요.',
    ctaPrimary: '무료 맛보기 강의',
    ctaSecondary: '커리큘럼 보기',
    navLinks: '전체 강의,로드맵,수강후기,기업교육',
    sidebarItems: '내 강의실,커리큘럼,과제 제출,퀴즈,질문게시판,수료증',
    bottomTabs: '홈,내강의,퀴즈,질문,마이',
    kpis: '전체 진도율|78%|+12%;연속 학습|14일|스트릭 유지;완료 과제|9 / 12|우수 평가;획득 XP|2,450|Lv.12',
    pageTitle: '나의 학습 대시보드',
    pageSubtitle: '오늘의 추천 레슨과 마감 임박 과제를 한눈에 확인하세요.',
    tableTitle: '주차별 커리큘럼 및 과제 현황',
    tableCols: '주차,강의 주제,학습 상태,과제 점수',
    featureHeading: '수강생 완주율 91%의 비결',
    pricingHeading: '목표에 맞는 수강 패스 선택',
    reviewHeading: '이직과 커리어 점프에 성공한 수강생 후기',
    faqItems:
      '비전공자도 따라갈 수 있는 난이도인가요?,수강 기간이 끝나도 다시 볼 수 있나요?,국비지원·법인카드 결제가 가능한가요?',
    ctaTitle: '지금 가입하면 1강 전체와 학습 로드맵 PDF 무료 제공',
    authTitle: '내 강의실 로그인',
    productName: '실무 UI/UX 디자인 완주반 (8주)',
    productPrice: '₩249,000',
    storeMeta: '★ 4.93 (2,840) · 평생 소장 + 1:1 피드백',
    recommendedThemeId: 'edtech-fresh',
    recommendedAccent: '#4f46e5',
    defaultDark: false,
  },
  {
    id: 'fintech',
    label: '핀테크 · 자산관리 · 송금',
    emoji: '💳',
    keywords: ['핀테크', '금융', '송금', '은행', '자산', '투자', '주식', '가계부', '결제', '토스'],
    brandSample: '클리어페이',
    tagline: '수수료 없는 간편 송금과 자동 자산 리포트 금융 앱',
    eyebrow: 'SMART PERSONAL FINANCE',
    headline: '복잡한 금융을 단 한 번의 터치로 쉽고 투명하게',
    subcopy: '흩어진 계좌·카드·투자 자산을 실시간 연결하고 불필요한 고정 지출을 찾아드립니다.',
    ctaPrimary: '내 자산 연결하기',
    ctaSecondary: '혜택 비교',
    navLinks: '송금,자산관리,카드혜택,보안센터',
    sidebarItems: '총 자산,송금,소비 분석,투자,카드,설정',
    bottomTabs: '홈,혜택,송금,주식,전체',
    kpis: '총 보유 자산|₩42.8M|+3.2%;이번 달 소비|₩1.48M|-12%;투자 수익률|+11.4%|+₩1.8M;신용점수|945점|상위 4%',
    pageTitle: '내 자산 한눈에 보기',
    pageSubtitle: '실시간 계좌 잔액과 이번 달 카드 소비 추이를 확인하세요.',
    tableTitle: '최근 입출금 및 카드 내역',
    tableCols: '일시,사용처,카테고리,금액',
    featureHeading: '안전하고 똑똑한 금융 습관의 시작',
    pricingHeading: '프라임 멤버십 우대 금리 & 캐시백',
    reviewHeading: '매달 180만 명이 자산을 관리하는 이유',
    faqItems:
      '모든 은행과 증권사 계좌를 연결할 수 있나요?,송금 수수료가 정말 무료인가요?,보안 인증은 어떻게 보호되나요?',
    ctaTitle: '1분 만에 내 숨은 카드 혜택과 이자를 찾아보세요',
    authTitle: '간편 비밀번호 · 생체 인증',
    productName: '클리어 블랙 체크카드 (3% 적립)',
    productPrice: '연회비 무료',
    storeMeta: '★ 4.91 (12,400) · 금융위 인가 보안',
    recommendedThemeId: 'fintech-crisp',
    recommendedAccent: '#3182f6',
    defaultDark: false,
  },
  {
    id: 'travel',
    label: '여행 · 숙소 · 액티비티 예약',
    emoji: '✈️',
    keywords: ['여행', '숙소', '호텔', '펜션', '항공', '예약', '투어', '제주', '휴가'],
    brandSample: '스테이웨이브',
    tagline: '엄선된 감성 스테이와 최저가 항공·현지 투어 큐레이션',
    eyebrow: 'CURATED STAY & TRAVEL',
    headline: '떠나고 싶은 순간, 완벽한 숙소와 일정을 한 번에',
    subcopy: '실제 투숙객이 검증한 전국 1,200개 감성 숙소와 맞춤 여행 일정을 즉시 예약하세요.',
    ctaPrimary: '숙소 찾아보기',
    ctaSecondary: '이번 주말 특가',
    navLinks: '감성숙소,항공권,로컬투어,여행매거진',
    sidebarItems: '추천 스테이,지도 탐색,항공권,내 일정,위시리스트,예약관리',
    bottomTabs: '홈,지도,일정,찜,마이',
    kpis: '등록 스테이|1,280+|엄선 큐레이션;오늘 특가|48곳|최대 35%;평균 평점|4.91|실투숙 검증;즉시 확정|96%|대기 없음',
    pageTitle: '제주 · 강원 추천 감성 스테이',
    pageSubtitle: '체크인 날짜만 고르면 즉시 예약 가능한 숙소를 보여드립니다.',
    tableTitle: '나의 예정된 여행 일정',
    tableCols: '날짜,숙소 / 항공,지역,예약 상태',
    featureHeading: '실패 없는 여행을 위한 3가지 약속',
    pricingHeading: '트래블 패스 멤버십 할인 혜택',
    reviewHeading: '직접 다녀온 여행자들의 포토 후기',
    faqItems:
      '체크인 며칠 전까지 무료 취소가 가능한가요?,조식·바베큐 옵션을 미리 추가할 수 있나요?,최저가 보상제가 적용되나요?',
    ctaTitle: '지금 앱에서 첫 예약 시 3만원 즉시 할인 쿠폰',
    authTitle: '여행자 간편 로그인',
    productName: '성산 오션뷰 프라이빗 풀빌라',
    productPrice: '₩240,000 / 박',
    storeMeta: '★ 4.94 (512) · 제주 서귀포 · 무료 취소',
    recommendedThemeId: 'sunset-coral',
    recommendedAccent: '#f97316',
    defaultDark: false,
  },
  {
    id: 'portfolio',
    label: '포트폴리오 · 에이전시 · 명함',
    emoji: '🎨',
    keywords: [
      '포트폴리오',
      '디자이너',
      '개발자',
      '에이전시',
      '프리랜서',
      '이력서',
      '링크',
      '프로필',
      '소개',
    ],
    brandSample: 'STUDIO MIN',
    tagline: '브랜드의 본질을 디지털 경험으로 설계하는 프로덕트 디자인 스튜디오',
    eyebrow: 'PRODUCT DESIGN & ENGINEERING',
    headline: '기억에 남는 브랜드 경험과 빠른 프로덕트를 만듭니다',
    subcopy: '스타트업 MVP부터 디자인 시스템 구축까지, 40+ 프로젝트의 검증된 결과물을 확인하세요.',
    ctaPrimary: '프로젝트 문의하기',
    ctaSecondary: '대표 작업 보기',
    navLinks: '작업물,소개,프로세스,문의하기',
    sidebarItems: '소개,주요 프로젝트,경력,아티클,링크,연락처',
    bottomTabs: '홈,작업물,소개,링크,문의',
    kpis: '완료 프로젝트|48건|누적;클라이언트 만족|98%|재의뢰 72%;평균 런칭|4주|초고속 MVP;수상 경력|6회|디자인 어워드',
    pageTitle: '선별된 대표 프로젝트',
    pageSubtitle: '문제 정의부터 최종 출시까지 직접 설계한 케이스 스터디입니다.',
    tableTitle: '경력 및 주요 협업 히스토리',
    tableCols: '기간,클라이언트,역할,성과',
    featureHeading: '함께 일하면 달라지는 3가지 강점',
    pricingHeading: '프로젝트 유형별 예상 견적 패키지',
    reviewHeading: '함께 협업한 대표님·팀장님의 추천사',
    faqItems:
      '최소 프로젝트 기간과 예산 범위가 어떻게 되나요?,디자인만 의뢰하거나 개발까지 함께 맡길 수 있나요?,원격 미팅으로 진행 가능한가요?',
    ctaTitle: '새로운 프로젝트를 준비 중이신가요? 편하게 커피챗 해요',
    authTitle: '클라이언트 전용 포털',
    productName: '스타트업 MVP 디자인 + 웹 구축',
    productPrice: '₩4,500,000~',
    storeMeta: '★ 5.0 (38) · 현재 12월 프로젝트 예약 가능',
    recommendedThemeId: 'editorial-paper',
    recommendedAccent: '#c2410c',
    defaultDark: false,
  },
  {
    id: 'estate',
    label: '부동산 · 인테리어 · 공간',
    emoji: '🏠',
    keywords: ['부동산', '인테리어', '집', '아파트', '원룸', '공간', '건축', '매물', '시공'],
    brandSample: '아틀리에 홈',
    tagline: '검증된 실매물 탐색과 3D 평면도 기반 맞춤 인테리어 견적',
    eyebrow: 'SMART SPACE & INTERIOR',
    headline: '허위 매물 걱정 없이, 내가 꿈꾸던 공간을 찾으세요',
    subcopy: '평형별 실거래가 분석부터 예상 대출 계산, 인테리어 시공 견적까지 한 번에 확인합니다.',
    ctaPrimary: '맞춤 매물 찾기',
    ctaSecondary: '무료 인테리어 상담',
    navLinks: '매물지도,인테리어,대출계산기,시공사례',
    sidebarItems: '추천 매물,지도 검색,평면도,대출 계산,관심 매물,상담 예약',
    bottomTabs: '홈,지도,시공,찜,상담',
    kpis: '검증 실매물|4,820건|매일 갱신;시공 완료|620세대|평균 4.9점;평균 상담|24시간내|전담 매니저;계약 만족도|97.4%|투명 견적',
    pageTitle: '성수 · 한남 추천 실매물',
    pageSubtitle: '등기부 확인이 완료된 안전한 매물과 리모델링 사례를 둘러보세요.',
    tableTitle: '최근 실거래 및 관심 매물 비교',
    tableCols: '단지명,전용면적,매매/전세가,특징',
    featureHeading: '복잡한 집 구하기와 시공을 투명하게',
    pricingHeading: '평형별 표준 인테리어 패키지',
    reviewHeading: '입주 고객님들의 비포 & 애프터 후기',
    faqItems:
      '실측과 1차 견적 상담은 무료인가요?,시공 후 하자 보수 기간은 얼마인가요?,전세자금·주담대 금리 비교도 지원하나요?',
    ctaTitle: '우리 집 평면도를 올리고 3분 만에 예상 견적을 받아보세요',
    authTitle: '내 공간 관리 로그인',
    productName: '성수 리버뷰 84㎡ 풀리모델링',
    productPrice: '평당 ₩240만~',
    storeMeta: '★ 4.92 (410) · 2년 무상 A/S 보증',
    recommendedThemeId: 'terracotta-craft',
    recommendedAccent: '#c85a32',
    defaultDark: false,
  },
  {
    id: 'event',
    label: '컨퍼런스 · 이벤트 · 채용',
    emoji: '🎟️',
    keywords: [
      '이벤트',
      '컨퍼런스',
      '세미나',
      '웨비나',
      '채용',
      '페스티벌',
      '행사',
      '프로모션',
      '사전예약',
    ],
    brandSample: 'DESIGN SUMMIT 2026',
    tagline: '프로덕트 메이커 3,000명이 모이는 연례 디자인·AI 컨퍼런스',
    eyebrow: 'NOV 28 · COEX SEOUL & ONLINE',
    headline: '차세대 AI 프로덕트의 미래를 가장 먼저 만나보세요',
    subcopy: '글로벌 리더 24명의 키노트 세션, 실무 워크숍, 네트워킹 파티까지 단 하루의 인사이트.',
    ctaPrimary: '얼리버드 티켓 신청',
    ctaSecondary: '세션 타임테이블',
    navLinks: '연사소개,프로그램,티켓안내,FAQ',
    sidebarItems: '개요,연사 라인업,트랙별 일정,네트워킹,티켓,오시는 길',
    bottomTabs: '홈,일정,연사,티켓,안내',
    kpis: '참가 신청|2,840명|잔여 160석;초청 연사|24명|글로벌 리더;트랙 세션|32개|다시보기 제공;얼리버드|D-5|30% 할인',
    pageTitle: '2026 공식 세션 타임테이블',
    pageSubtitle: '관심 있는 세션을 북마크하고 나만의 컨퍼런스 일정을 구성하세요.',
    tableTitle: '메인 트랙 프로그램 안내',
    tableCols: '시간,세션 제목,연사,트랙',
    featureHeading: '참가자만을 위한 스페셜 프로그램',
    pricingHeading: '티켓 유형 및 단체 할인 안내',
    reviewHeading: '작년 참가자 만족도 98%의 생생한 후기',
    faqItems:
      '오프라인 참석이 어려우면 온라인 다시보기가 제공되나요?,기업 세금계산서 발행이 가능한가요?,티켓 양도 및 환불 규정은 어떻게 되나요?',
    ctaTitle: '얼리버드 30% 할인 마감 전 지금 자리를 확보하세요',
    authTitle: '참가자 티켓 조회 · 등록',
    productName: 'All-Access 얼리버드 패스',
    productPrice: '₩89,000',
    storeMeta: '★ 4.97 (1,150) · 다시보기 VOD + 굿즈 포함',
    recommendedThemeId: 'sunset-creator',
    recommendedAccent: '#ff5436',
    defaultDark: false,
  },
  {
    id: 'community',
    label: '커뮤니티 · 매거진 · 블로그',
    emoji: '📰',
    keywords: [
      '커뮤니티',
      '블로그',
      '매거진',
      '뉴스레터',
      '포럼',
      '소셜',
      '피드',
      '게시판',
      '아티클',
    ],
    brandSample: '메이커스 로그',
    tagline: '매일 아침 5분, 프로덕트·디자인·테크 인사이트를 나누는 커뮤니티',
    eyebrow: 'DAILY MAKER COMMUNITY',
    headline: '혼자 고민하지 말고, 5만 메이커와 인사이트를 나누세요',
    subcopy: '실무 아티클, 주간 뉴스레터, 익명 Q&A와 커피챗 모임까지 한곳에서 이어집니다.',
    ctaPrimary: '무료 뉴스레터 구독',
    ctaSecondary: '인기 글 둘러보기',
    navLinks: '아티클,토론방,뉴스레터,모임',
    sidebarItems: '홈 피드,인기 아티클,질문/답변,북마크,뉴스레터,프로필',
    bottomTabs: '피드,탐색,글쓰기,알림,프로필',
    kpis: '구독자|54,200명|+1,240/주;오늘 새 글|182건|+24%;평균 완독률|81%|고품질 큐레이션;활성 모임|36개|온·오프라인',
    pageTitle: '오늘의 인기 인사이트 피드',
    pageSubtitle: '커뮤니티가 가장 많이 북마크한 실무 글과 토론을 확인하세요.',
    tableTitle: '이번 주 인기 아티클 랭킹',
    tableCols: '제목,작성자,카테고리,북마크',
    featureHeading: '매일 들어오고 싶어지는 커뮤니티 경험',
    pricingHeading: '멤버십으로 아카이브 전체 열람하기',
    reviewHeading: '구독자분들이 매주 화요일을 기다리는 이유',
    faqItems:
      '누구나 글을 작성하고 발행할 수 있나요?,뉴스레터는 일주일에 몇 번 발송되나요?,광고 없는 클린 피드를 지원하나요?',
    ctaTitle: '매주 화·목 아침, 엄선된 인사이트를 메일함으로 받아보세요',
    authTitle: '커뮤니티 로그인',
    productName: '메이커스 프로 멤버십 (연간)',
    productPrice: '₩59,000 / 년',
    storeMeta: '★ 4.92 (1,680) · 500+ 프리미엄 아티클 무제한',
    recommendedThemeId: 'notion-minimal',
    recommendedAccent: '#1f1f1f',
    defaultDark: false,
  },
  {
    id: 'beauty',
    label: '뷰티 · 코스메틱 · 살롱',
    emoji: '✨',
    keywords: ['뷰티', '화장품', '코스메틱', '미용실', '네일', '스킨케어', '살롱', '에스테틱'],
    brandSample: 'VELVET BLOOM',
    tagline: '민감성 피부도 안심하는 클린 비건 스킨케어 & 퍼스널 뷰티',
    eyebrow: 'CLEAN VEGAN SKINCARE',
    headline: '피부 본연의 맑은 광채를 깨우는 데일리 리추얼',
    subcopy: '피부 타입 1분 진단으로 나에게 딱 맞는 성분 조합과 살롱 케어를 추천받으세요.',
    ctaPrimary: '내 피부 1분 진단',
    ctaSecondary: '베스트 스킨케어',
    navLinks: '스킨케어,메이크업,피부진단,살롱예약',
    sidebarItems: '베스트,수분/진정,미백/탄력,선케어,리뷰,멤버십',
    bottomTabs: '홈,진단,스토어,예약,마이',
    kpis: '재구매율|84%|업계 최상위;누적 리뷰|18,400+|★ 4.93;비건 인증|100%|전 성분 EWG;무료 샘플|3종|첫 구매 증정',
    pageTitle: '퍼스널 스킨케어 베스트 컬렉션',
    pageSubtitle: '피부과 테스트를 완료한 저자극 시그니처 라인업을 만나보세요.',
    tableTitle: '피부 고민별 추천 루틴 비교',
    tableCols: '제품명,핵심 성분,추천 피부,가격',
    featureHeading: '성분부터 패키지까지 타협 없는 클린 뷰티',
    pricingHeading: '정기배송으로 매달 20% 알뜰하게',
    reviewHeading: '2주 사용 후 달라진 고객 리얼 리뷰',
    faqItems:
      '임산부나 극민감성 피부도 사용할 수 있나요?,피부에 맞지 않으면 14일 이내 반품 가능한가요?,오프라인 쇼룸에서 테스트해 볼 수 있나요?',
    ctaTitle: '지금 피부 진단하고 맞춤 트라이얼 키트를 무료로 받아보세요',
    authTitle: '뷰티 라운지 로그인',
    productName: '글로우 배리어 세라마이드 앰플 50ml',
    productPrice: '₩38,000',
    storeMeta: '★ 4.93 (4,210) · 비건 인증 · 14일 무료 체험',
    recommendedThemeId: 'pastel-beauty',
    recommendedAccent: '#db2777',
    defaultDark: false,
  },
  {
    id: 'devtools',
    label: '개발자 도구 · DevOps · API',
    emoji: '⚡',
    keywords: ['개발자', 'devops', 'api', '서버', '인프라', '배포', '코드', '터미널', '클라우드'],
    brandSample: 'EdgePulse Cloud',
    tagline: '전 세계 35개 리전에 3초 만에 배포하는 서버리스 개발 플랫폼',
    eyebrow: 'ZERO-CONFIG EDGE INFRA',
    headline: 'git push 한 번으로 글로벌 엣지에 즉시 배포하세요',
    subcopy: '실시간 로그, 자동 롤백, API 플레이그라운드까지 인프라 걱정 없이 코드에만 집중합니다.',
    ctaPrimary: '무료로 배포 시작',
    ctaSecondary: 'API 문서 보기',
    navLinks: '문서,인프라,상태페이지,요금제',
    sidebarItems: '개요,배포 파이프라인,로그,API 테스터,환경변수,팀 설정',
    bottomTabs: '개요,배포,로그,API,설정',
    kpis: '가동률(SLA)|99.99%|최근 90일;평균 배포|18초|-6초;전역 지연|24ms|서울 리전;에러율|0.01%|정상',
    pageTitle: '프로덕션 배포 & 인프라 콘솔',
    pageSubtitle: '실시간 CI/CD 파이프라인과 API 엔드포인트 상태를 모니터링합니다.',
    tableTitle: '최근 프로덕션 배포 내역',
    tableCols: '커밋 / 브랜치,환경,상태,배포 시간',
    featureHeading: '엔지니어링 팀을 위해 설계된 개발자 경험',
    pricingHeading: '사용한 만큼만 지불하는 개발자 친화 요금제',
    reviewHeading: '최고의 엔지니어링 팀이 신뢰하는 인프라',
    faqItems:
      '기존 GitHub Actions와 바로 연동되나요?,무료 티어에서도 커스텀 도메인을 연결할 수 있나요?,SOC2 및 ISO27001 보안 인증을 보유하고 있나요?',
    ctaTitle: '신용카드 없이 30초 만에 첫 프로젝트를 배포하세요',
    authTitle: 'GitHub으로 3초 로그인',
    productName: 'Team Pro 인프라 플랜',
    productPrice: '₩39,000 / 좌석',
    storeMeta: '★ 4.96 (1,920) · 99.99% SLA 보장',
    recommendedThemeId: 'terminal-ops',
    recommendedAccent: '#10b981',
    defaultDark: true,
  },
];

export function getIndustryContentPack(industryId: string): IndustryContentPack {
  return INDUSTRY_CONTENT_PACKS.find((p) => p.id === industryId) ?? INDUSTRY_CONTENT_PACKS[0];
}

export function createDefaultBrandKit(industryId = 'saas'): BrandKitConfig {
  const pack = getIndustryContentPack(industryId);
  return {
    brandName: pack.brandSample,
    tagline: pack.tagline,
    industryId: pack.id,
    accentColor: pack.recommendedAccent,
    darkMode: pack.defaultDark,
    tone: 'professional',
    logoEmoji: pack.emoji,
  };
}

function canUpdateProp(node: SandboxNode, key: string, overwriteManual: boolean): boolean {
  if (overwriteManual) return true;
  return !(node.userEditedProps ?? []).includes(key);
}

function setPropIfAllowed(
  node: SandboxNode,
  key: string,
  value: unknown,
  overwriteManual: boolean,
): boolean {
  if (!canUpdateProp(node, key, overwriteManual)) return false;
  if (node.props[key] === value) return false;
  node.props[key] = value;
  return true;
}

/**
 * Intelligently binds Brand Kit + Industry Content Pack copy onto every matching block
 * in an Artboard without overwriting props the user manually edited (unless forced).
 */
export function applyBrandKitToArtboard(
  artboard: ArtboardDocument,
  brandKit: BrandKitConfig,
  options?: { overwriteManual?: boolean },
): number {
  const overwriteManual = options?.overwriteManual ?? false;
  const pack = getIndustryContentPack(brandKit.industryId);
  const brand = brandKit.brandName.trim() || pack.brandSample;
  const tagline = brandKit.tagline.trim() || pack.tagline;
  let updatedCount = 0;

  for (const node of Object.values(artboard.nodes)) {
    const t = node.componentType;
    let touched = false;

    if (t === 'nav-top-bar' || t === 'frame-app-shell') {
      touched = setPropIfAllowed(node, 'brand', brand, overwriteManual) || touched;
      if (t === 'nav-top-bar') {
        touched = setPropIfAllowed(node, 'links', pack.navLinks, overwriteManual) || touched;
        touched = setPropIfAllowed(node, 'cta', pack.ctaPrimary, overwriteManual) || touched;
      } else {
        touched = setPropIfAllowed(node, 'pageTitle', pack.pageTitle, overwriteManual) || touched;
      }
    } else if (t === 'nav-mobile-header') {
      touched = setPropIfAllowed(node, 'title', brand, overwriteManual) || touched;
    } else if (t === 'nav-sidebar') {
      touched = setPropIfAllowed(node, 'workspace', brand, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'items', pack.sidebarItems, overwriteManual) || touched;
    } else if (t === 'nav-bottom-tabs') {
      touched = setPropIfAllowed(node, 'tabs', pack.bottomTabs, overwriteManual) || touched;
    } else if (t === 'nav-page-header') {
      touched =
        setPropIfAllowed(
          node,
          'breadcrumb',
          `${brand} / ${pack.label.split('·')[0].trim()}`,
          overwriteManual,
        ) || touched;
      touched = setPropIfAllowed(node, 'title', pack.pageTitle, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'subtitle', pack.pageSubtitle, overwriteManual) || touched;
    } else if (t === 'mkt-hero-split' || t === 'mkt-hero-centered') {
      touched = setPropIfAllowed(node, 'eyebrow', pack.eyebrow, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'headline', pack.headline, overwriteManual) || touched;
      touched =
        setPropIfAllowed(node, 'subcopy', tagline || pack.subcopy, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'ctaPrimary', pack.ctaPrimary, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'cta', pack.ctaPrimary, overwriteManual) || touched;
      touched =
        setPropIfAllowed(node, 'ctaSecondary', pack.ctaSecondary, overwriteManual) || touched;
    } else if (t === 'mkt-feature-bento' || t === 'mkt-bento-editorial') {
      touched = setPropIfAllowed(node, 'heading', pack.featureHeading, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'title', pack.featureHeading, overwriteManual) || touched;
    } else if (t === 'mkt-pricing' || t === 'mkt-comparison') {
      touched = setPropIfAllowed(node, 'heading', pack.pricingHeading, overwriteManual) || touched;
    } else if (t === 'mkt-testimonials') {
      touched = setPropIfAllowed(node, 'heading', pack.reviewHeading, overwriteManual) || touched;
    } else if (t === 'mkt-cta-banner') {
      touched = setPropIfAllowed(node, 'title', pack.ctaTitle, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'cta', pack.ctaPrimary, overwriteManual) || touched;
    } else if (t === 'mkt-footer') {
      touched = setPropIfAllowed(node, 'brand', brand, overwriteManual) || touched;
      touched =
        setPropIfAllowed(
          node,
          'copyright',
          `© 2026 ${brand}. All rights reserved.`,
          overwriteManual,
        ) || touched;
    } else if (t === 'mkt-auth-card') {
      touched =
        setPropIfAllowed(node, 'title', `${brand} · ${pack.authTitle}`, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'cta', pack.ctaPrimary, overwriteManual) || touched;
    } else if (t === 'mkt-logo-cloud') {
      touched =
        setPropIfAllowed(node, 'caption', `${brand}와 함께하는 주요 파트너사`, overwriteManual) ||
        touched;
    } else if (t === 'chart-kpi-row') {
      touched = setPropIfAllowed(node, 'metrics', pack.kpis, overwriteManual) || touched;
    } else if (t === 'data-table') {
      touched = setPropIfAllowed(node, 'title', pack.tableTitle, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'columns', pack.tableCols, overwriteManual) || touched;
    } else if (t === 'data-accordion') {
      touched = setPropIfAllowed(node, 'items', pack.faqItems, overwriteManual) || touched;
    } else if (t === 'typo-brand-logo') {
      touched = setPropIfAllowed(node, 'text', brand, overwriteManual) || touched;
    } else if (t === 'typo-h1') {
      touched = setPropIfAllowed(node, 'text', pack.headline, overwriteManual) || touched;
    } else if (t === 'typo-eyebrow') {
      touched = setPropIfAllowed(node, 'text', pack.eyebrow, overwriteManual) || touched;
    } else if (t === 'typo-paragraph') {
      touched = setPropIfAllowed(node, 'text', tagline, overwriteManual) || touched;
    } else if (t === 'commerce-product-card') {
      touched = setPropIfAllowed(node, 'name', pack.productName, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'price', pack.productPrice, overwriteManual) || touched;
    } else if (t === 'commerce-product-grid') {
      touched = setPropIfAllowed(node, 'title', `${brand} 인기 추천`, overwriteManual) || touched;
    } else if (t === 'food-store-header') {
      touched = setPropIfAllowed(node, 'storeName', brand, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'meta', pack.storeMeta, overwriteManual) || touched;
    } else if (t === 'food-menu-card') {
      touched = setPropIfAllowed(node, 'name', pack.productName, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'price', pack.productPrice, overwriteManual) || touched;
    } else if (t === 'btn-primary') {
      touched = setPropIfAllowed(node, 'label', pack.ctaPrimary, overwriteManual) || touched;
    } else if (t === 'btn-secondary') {
      touched = setPropIfAllowed(node, 'label', pack.ctaSecondary, overwriteManual) || touched;
    }

    if (touched) updatedCount += 1;
  }

  return updatedCount;
}

/**
 * Applies Brand Kit + Industry Pack across the entire StudioProject (all screens + palette + metadata).
 */
export function applyBrandKitToProject(
  project: StudioProject,
  brandKit: BrandKitConfig,
  options?: { applyPalette?: boolean; overwriteManual?: boolean; updateMeta?: boolean },
): number {
  const applyPalette = options?.applyPalette ?? true;
  const updateMeta = options?.updateMeta ?? true;
  let totalUpdated = 0;

  project.brandKit = { ...brandKit };

  if (updateMeta) {
    if (brandKit.brandName.trim()) project.name = brandKit.brandName.trim();
    if (brandKit.tagline.trim()) project.description = brandKit.tagline.trim();
  }

  if (applyPalette && brandKit.accentColor) {
    project.designSystem.presetId = 'brand-kit';
    project.designSystem.palette = generatePaletteFromAccent(
      brandKit.accentColor,
      brandKit.darkMode,
    );
  }

  for (const ab of Object.values(project.artboards)) {
    totalUpdated += applyBrandKitToArtboard(ab, brandKit, {
      overwriteManual: options?.overwriteManual ?? false,
    });
  }

  return totalUpdated;
}
