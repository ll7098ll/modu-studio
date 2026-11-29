import { getDomainSamples } from '@/engines/auto-apply/domainSamples';
import { getCatalogItem } from '@/registry/catalog';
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
    productName: '오버핏 울 블렌드 코트',
    productPrice: '₩189,000',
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
    brandSample: '소월 로스터리',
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
  // ---- Expansion Industry Content Packs (+10 -> Total 25) ----
  {
    id: 'pet',
    label: '반려동물 · 동물병원 · 펫케어',
    emoji: '🐾',
    keywords: [
      '반려동물',
      '강아지',
      '고양이',
      '펫',
      '동물병원',
      '펫호텔',
      '미용',
      '사료',
      'pet',
      'vet',
    ],
    brandSample: '포우케어 펫스튜디오',
    tagline: '우리 아이 건강 수첩부터 프리미엄 미용·호텔 예약까지 한 번에',
    eyebrow: 'PREMIUM PET CARE & VET',
    headline: '반려동물의 건강한 하루를 가장 다정하게 챙기세요',
    subcopy: '예방접종 알림, 24시간 CCTV 펫호텔, 전문 그루머 예약과 맞춤 사료 구독을 제공합니다.',
    ctaPrimary: '펫 케어 예약하기',
    ctaSecondary: '맞춤 사료 진단',
    navLinks: '동물병원,펫미용·호텔,맞춤사료,건강수첩',
    sidebarItems: '우리 아이,접종 수첩,미용·호텔 예약,동물병원,사료 구독,설정',
    bottomTabs: '홈,건강수첩,예약,스토어,MY',
    kpis: '오늘 예약|48건|+16%;고객 평점|4.97|+0.03;정기구독|3,420마리|+22%;재방문율|89%|+4%',
    pageTitle: '반려동물 건강 · 케어 홈',
    pageSubtitle: '예방접종 일정과 가까운 제휴 병원·미용실을 확인하세요.',
    tableTitle: '최근 펫 케어 및 진료 기록',
    tableCols: '날짜,반려동물,항목,담당 센터',
    featureHeading: '보호자님이 안심하고 맡기는 3가지 이유',
    pricingHeading: '체급별 맞춤 사료 · 케어 멤버십',
    reviewHeading: '12,000명 보호자님의 생생한 이용 후기',
    faqItems:
      '노견·특수견도 미용 예약이 가능한가요?,24시간 CCTV 실시간 확인이 되나요?,도어투도어 픽업 가능 지역은 어디인가요?',
    ctaTitle: '첫 예약 시 탄산스파 무료 업그레이드 혜택을 드립니다',
    authTitle: '보호자 간편 로그인',
    productName: '가위컷 + 탄산스파 케어 패키지',
    productPrice: '₩65,000',
    storeMeta: '★ 4.97 (1,280) · 24시간 CCTV · 도어투도어 픽업',
    recommendedThemeId: 'pet-butter',
    recommendedAccent: '#c25410',
    defaultDark: false,
  },
  {
    id: 'legal',
    label: '법률 · 세무 · 회계 · 컨설팅',
    emoji: '⚖️',
    keywords: [
      '법률',
      '변호사',
      '세무',
      '회계',
      '법무법인',
      '특허',
      '노무',
      '컨설팅',
      'legal',
      'tax',
    ],
    brandSample: '법무법인 바른길',
    tagline: '기업법무 · 세무조정 · 스타트업 투자를 전담하는 파트너 로펌',
    eyebrow: 'CORPORATE LEGAL & TAX ADVISORY',
    headline: '복잡한 법률과 세무 리스크, 검증된 전문가와 명쾌하게',
    subcopy:
      '전담 변호사·세무사 15분 즉시 상담부터 사건 진행 현황 실시간 조회까지 투명하게 지원합니다.',
    ctaPrimary: '1:1 전문 상담 예약',
    ctaSecondary: '해결 사례 보기',
    navLinks: '업무분야,전문가,해결사례,수임료안내',
    sidebarItems: '진행 사건,상담 예약,서류 제출,세무 리포트,청구서,설정',
    bottomTabs: '홈,상담,사건조회,서류,MY',
    kpis: '누적 해결|2,480건|승소율 94%;전담 전문가|38명|변호사·세무사;평균 응답|2시간내|당일 배정;자문 기업|420사|유지율 96%',
    pageTitle: '의뢰인 전용 사건 · 자문 포털',
    pageSubtitle: '현재 진행 중인 법률·세무 안건과 제출 서류를 확인하세요.',
    tableTitle: '진행 중인 자문 및 신고 목록',
    tableCols: '사건번호,안건명,담당 전문가,진행 상태',
    featureHeading: '기업과 개인이 신뢰하는 체계적 법률 시스템',
    pricingHeading: '투명한 월간 법률·세무 고문 플랜',
    reviewHeading: '실제 의뢰인들의 감사 후기',
    faqItems:
      '초기 전화상담도 비밀이 철저히 보장되나요?,스타트업 투자계약서 검토 기간은 얼마나 걸리나요?,월간 고문 계약 시 세무 기장도 포함되나요?',
    ctaTitle: '지금 고민 중인 법률·세무 이슈를 전문가와 15분 만에 진단하세요',
    authTitle: '의뢰인 보안 로그인',
    productName: '스타트업 법률 · 세무 올인원 고문',
    productPrice: '₩550,000 / 월',
    storeMeta: '★ 4.96 (640) · 대한변협 인증 전문 변호사',
    recommendedThemeId: 'legal-navy',
    recommendedAccent: '#1e3a5f',
    defaultDark: false,
  },
  {
    id: 'wedding',
    label: '웨딩 · 청첩장 · 파티',
    emoji: '💐',
    keywords: ['웨딩', '결혼', '청첩장', '스드메', '예식장', '파티', '초대장', 'wedding', 'rsvp'],
    brandSample: '아뜰리에 드 블랑',
    tagline: '가장 아름다운 순간을 기록하는 모바일 청첩장 & 웨딩 큐레이션',
    eyebrow: 'BESPOKE WEDDING & INVITATION',
    headline: '두 사람의 빛나는 시작을 가장 우아하게 전하세요',
    subcopy: '감성 모바일 청첩장, 참석 여부(RSVP) 집계, 예식장 길안내와 웨딩홀 투어 예약을 하나로.',
    ctaPrimary: '청첩장 · 투어 예약',
    ctaSecondary: '웨딩 화보 보기',
    navLinks: '웨딩홀,스드메,모바일청첩장,예약문의',
    sidebarItems: '예식 개요,초대 갤러리,참석 RSVP,예산 체크,타임라인,설정',
    bottomTabs: '초대장,갤러리,RSVP,오시는길,방명록',
    kpis: '참석 회신|184명|식사 162명;축하 메시지|96건|실시간 등록;예식 D-Day|D-21|12월 19일;예산 달성|88%|계획 내 진행',
    pageTitle: '웨딩 · 예식 준비 대시보드',
    pageSubtitle: '하객 참석 회신과 예식 당일 체크리스트를 한눈에 확인하세요.',
    tableTitle: '하객 참석(RSVP) 및 좌석 배정표',
    tableCols: '성함,구분,참석 인원,식사 여부',
    featureHeading: '잊지 못할 하루를 완성하는 디테일',
    pricingHeading: '스튜디오 · 드레스 · 메이크업 패키지',
    reviewHeading: '먼저 예식을 올린 신랑·신부님의 후기',
    faqItems:
      '모바일 청첩장 수정은 예식 전까지 무제한인가요?,주차 안내와 셔틀버스 시간표도 넣을 수 있나요?,축의금 계좌번호는 선택적으로 숨길 수 있나요?',
    ctaTitle: '프라이빗 웨딩홀 투어 예약 시 시식 2인 초대권을 드립니다',
    authTitle: '신랑 · 신부 관리 페이지',
    productName: '시그니처 채플 웨딩 풀 패키지',
    productPrice: '₩3,800,000~',
    storeMeta: '★ 4.98 (520) · 강남 청담 단독홀 · 200대 주차',
    recommendedThemeId: 'wedding-ivory',
    recommendedAccent: '#7f5c36',
    defaultDark: false,
  },
  {
    id: 'mobility',
    label: '모빌리티 · EV 충전 · 물류',
    emoji: '⚡',
    keywords: [
      '전기차',
      'ev',
      '충전',
      '모빌리티',
      '차량',
      '물류',
      '배차',
      '화물',
      '택시',
      'mobility',
      'logistics',
    ],
    brandSample: '볼트드라이브',
    tagline: '초급속 EV 충전 네트워크와 실시간 물류·배차 관제 플랫폼',
    eyebrow: 'SMART EV & FLEET MOBILITY',
    headline: '기다림 없는 초급속 충전과 지능형 차량 관제',
    subcopy:
      '전국 12,000기 충전기 실시간 가용 현황, 원터치 예약 결제, 물류 배차 추적을 통합 제공합니다.',
    ctaPrimary: '충전소 찾기',
    ctaSecondary: '관제 데모 보기',
    navLinks: '충전지도,구독패스,물류관제,제휴안내',
    sidebarItems: '실시간 관제,충전소 현황,운행 차량,배차 스케줄,정산 리포트,설정',
    bottomTabs: '지도,충전,운행기록,패스,MY',
    kpis: '가용 충전기|3,420기|초급속 640;운행 차량|128대|정시율 97.4%;평균 충전|18분|350kW 기준;절감 비용|24%|경로 최적화',
    pageTitle: 'EV · 물류 차량 실시간 관제',
    pageSubtitle: '운행 중인 차량의 배터리·적재율·도착 예정 시각(ETA)을 모니터링합니다.',
    tableTitle: '실시간 운행 및 충전 세션 목록',
    tableCols: '차량번호,구간 / 충전소,배터리 / 적재,상태',
    featureHeading: '이동과 물류의 효율을 극대화하는 기술',
    pricingHeading: 'EV 무제한 충전 패스 & 법인 플랜',
    reviewHeading: '드라이버와 물류 센터장이 선택한 이유',
    faqItems:
      '국내 모든 전기차 제조사 충전 커넥터를 지원하나요?,충전기 사전 예약 후 몇 분간 점유가 보장되나요?,법인 카드 통합 세금계산서 발행이 가능한가요?',
    ctaTitle: '첫 충전 시 20kWh 무료 크레딧을 즉시 지급합니다',
    authTitle: '드라이버 · 관제사 로그인',
    productName: '볼트 패스 월정액 (초급속 30% 할인)',
    productPrice: '₩19,900 / 월',
    storeMeta: '★ 4.92 (4,800) · 전국 350kW 초급속 지원',
    recommendedThemeId: 'ev-electric',
    recommendedAccent: '#38bdf8',
    defaultDark: true,
  },
  {
    id: 'gaming',
    label: '게임 · e스포츠 · 스트리밍',
    emoji: '🎮',
    keywords: [
      '게임',
      '이스포츠',
      'esports',
      '토너먼트',
      '스트리밍',
      '방송',
      '길드',
      '클랜',
      'gaming',
    ],
    brandSample: '넥서스 아레나',
    tagline: '글로벌 e스포츠 토너먼트 대진표와 크리에이터 라이브 스트리밍 허브',
    eyebrow: 'ESPORTS & LIVE ARENA',
    headline: '전 세계 플레이어와 실시간으로 겨루는 아레나',
    subcopy: '실시간 토너먼트 브래킷, 초저지연 라이브 중계, 팬 후원 채팅과 시즌 랭킹을 한 곳에서.',
    ctaPrimary: '토너먼트 참가 신청',
    ctaSecondary: 'LIVE 중계 보기',
    navLinks: '토너먼트,LIVE방송,랭킹보드,팀·클랜',
    sidebarItems: '아레나 홈,진행 중 대회,LIVE 채널,시즌 랭킹,내 전적,설정',
    bottomTabs: '홈,LIVE,대회,랭킹,프로필',
    kpis: '동시 시청|48.2K|+34%;참가 팀|256팀|예선 마감;총 상금|₩1.0억|시즌 파이널;매치 승률|68.4%|다이아 I',
    pageTitle: '2026 챔피언스 컵 토너먼트 허브',
    pageSubtitle: '실시간 플레이오프 대진표와 주요 매치 하이라이트를 확인하세요.',
    tableTitle: '시즌 플레이어 · 클랜 리더보드',
    tableCols: '순위,팀 / 플레이어,승률,시즌 포인트',
    featureHeading: '프로급 대회 운영과 압도적 시청 경험',
    pricingHeading: '아레나 배틀패스 & 팀 후원 멤버십',
    reviewHeading: '프로 게이머와 크리에이터의 리얼 피드백',
    faqItems:
      '아마추어 5인 팀도 오픈 예선에 참가할 수 있나요?,방송 지연 시간(Latency)은 어느 정도인가요?,후원 정산은 매월 언제 지급되나요?',
    ctaTitle: '지금 팀을 등록하고 시즌 한정 배틀패스 보상을 받으세요',
    authTitle: '게이머 계정 연동 로그인',
    productName: '시즌 6 아레나 프로 패스',
    productPrice: '₩14,900',
    storeMeta: '★ 4.94 (9,200) · 0.5초 초저지연 스트리밍',
    recommendedThemeId: 'cyber-arena',
    recommendedAccent: '#10f0a0',
    defaultDark: true,
  },
  {
    id: 'smarthome',
    label: '스마트홈 · IoT · 에너지',
    emoji: '🏡',
    keywords: ['스마트홈', 'iot', '가전', '온도', '조명', '에너지', '월패드', '센서', 'smarthome'],
    brandSample: '홈센스 IoT',
    tagline: '우리 집 조명·냉난방·보안·전력 소비를 제어하는 스마트홈 허브',
    eyebrow: 'INTELLIGENT HOME CONTROL',
    headline: '터치 한 번으로 완성되는 쾌적하고 안전한 우리 집',
    subcopy:
      '거실 온도 조절, 외출 모드 자동화, 실시간 전력 절감 리포트를 월패드와 모바일에서 제어합니다.',
    ctaPrimary: '기기 연결하기',
    ctaSecondary: '자동화 루틴',
    navLinks: '거실·방,에너지,보안카메라,자동화',
    sidebarItems: '홈 개요,조명·온도,보안·도어락,전력 리포트,루틴 설정,기기 추가',
    bottomTabs: '홈,기기,루틴,에너지,설정',
    kpis: '실내 온도|22.5°C|쾌적;활성 기기|14 / 18대|정상 연결;이번 달 전력|214kWh|-14% 절감;공기질|좋음 18|PM2.5',
    pageTitle: '스마트홈 통합 월패드 대시보드',
    pageSubtitle: '방별 환경 센서와 연결된 IoT 기기를 즉시 제어하세요.',
    tableTitle: '연결된 스마트 기기 및 전력 소비 현황',
    tableCols: '기기명,위치,상태,소비 전력',
    featureHeading: '알아서 맞춰주는 생활 밀착 스마트 자동화',
    pricingHeading: '홈 보안 클라우드 & 에너지 케어 플랜',
    reviewHeading: '스마트홈 입주 가족들의 생생한 사용기',
    faqItems:
      'Matter 표준과 Apple Home·Google Home 모두 호환되나요?,인터넷이 끊겨도 로컬 허브로 제어할 수 있나요?,외출 시 자동으로 조명과 에어컨을 끌 수 있나요?',
    ctaTitle: '스마트 허브 하나로 우리 집 전기요금을 평균 15% 절감하세요',
    authTitle: '우리 집 허브 로그인',
    productName: '홈센스 프로 월패드 스타터 키트',
    productPrice: '₩189,000',
    storeMeta: '★ 4.93 (2,140) · Matter 1.3 공식 인증',
    recommendedThemeId: 'ev-electric',
    recommendedAccent: '#38bdf8',
    defaultDark: true,
  },
  {
    id: 'public',
    label: '공공 · 대학교 · 비영리/기부',
    emoji: '🏛️',
    keywords: [
      '공공',
      '정부',
      '민원',
      '대학',
      '학교',
      '학사',
      '기부',
      '후원',
      '비영리',
      'ngo',
      'public',
    ],
    brandSample: '함께나눔 포털',
    tagline: '투명한 온라인 민원·학사 신청과 사회적 가치 기부 캠페인 포털',
    eyebrow: 'PUBLIC SERVICE & SOCIAL IMPACT',
    headline: '누구나 쉽고 투명하게 이용하는 디지털 공공 서비스',
    subcopy:
      '증명서 즉시 발급, 민원 진행 현황 조회, 투명한 기부금 집행 내역을 WCAG 접근성 기준으로 제공합니다.',
    ctaPrimary: '온라인 신청하기',
    ctaSecondary: '진행 현황 조회',
    navLinks: '민원신청,증명서발급,캠페인,정보공개',
    sidebarItems: '포털 홈,나의 신청내역,증명서 발급,공지사항,캠페인 참여,고객센터',
    bottomTabs: '홈,신청,발급,알림,전체',
    kpis: '온라인 처리|96.4%|평균 3분;발급 증명서|142,800건|무방문;참여 시민|48,200명|+19%;집행 투명도|100%|실시간 공개',
    pageTitle: '온라인 민원 · 학사 통합 서비스',
    pageSubtitle: '신청하신 민원 처리 상태와 발급 가능한 전자 증명서를 확인하세요.',
    tableTitle: '최근 신청 및 처리 완료 목록',
    tableCols: '접수번호,신청 항목,담당 부서,처리 상태',
    featureHeading: '방문 없이 3분 만에 끝나는 편리한 공공 포털',
    pricingHeading: '정기 후원 · 사회적 가치 참여 프로그램',
    reviewHeading: '시민과 후원자분들이 전한 따뜻한 변화',
    faqItems:
      '공동인증서 없이 간편인증(카카오·PASS)으로 발급되나요?,기부금 영수증은 연말정산에 자동 반영되나요?,고령자·시각장애인 접근성 모드를 지원하나요?',
    ctaTitle: '기다림 없는 온라인 민원 발급을 지금 바로 이용하세요',
    authTitle: '간편 본인인증 로그인',
    productName: '도심 숲 조성 정기 후원',
    productPrice: '₩20,000 / 월',
    storeMeta: '★ 4.95 · 웹 접근성(WA) 인증 · 기부금 100% 공개',
    recommendedThemeId: 'civic-kr',
    recommendedAccent: '#0052a4',
    defaultDark: false,
  },
  {
    id: 'hr',
    label: 'HR · 채용 · 사내 인트라넷',
    emoji: '🧑‍💼',
    keywords: [
      'hr',
      '인사',
      '근태',
      '출퇴근',
      '연차',
      '휴가',
      '전자결재',
      '인트라넷',
      '조직도',
      'okr',
    ],
    brandSample: '워크하모니 HR',
    tagline: '출퇴근·연차 신청·전자결재·OKR·채용을 통합한 차세대 피플 OS',
    eyebrow: 'MODERN PEOPLE & HR WORKSPACE',
    headline: '근태부터 전자결재·OKR까지 팀의 하루가 가벼워집니다',
    subcopy:
      '클릭 한 번의 출퇴근·휴가 신청, 3단계 전자결재 라인, 투명한 분기 OKR과 채용 파이프라인을 제공합니다.',
    ctaPrimary: 'HR 데모 체험',
    ctaSecondary: '도입 문의',
    navLinks: '근태·휴가,전자결재,OKR성과,채용ATS',
    sidebarItems: '내 홈,출퇴근·휴가,전자결재함,OKR 목표,조직도,채용 파이프라인',
    bottomTabs: '홈,근태,결재,OKR,조직도',
    kpis: '오늘 출근|142 / 148명|재택 24명;결재 대기|6건|평균 4시간;Q4 OKR|76%|정상 진행;진행 채용|14포지션|면접 28건',
    pageTitle: '사내 HR · 전자결재 인트라넷',
    pageSubtitle: '오늘의 근태 현황, 결재 대기 문서, 팀 OKR 진행률을 확인하세요.',
    tableTitle: '최근 결재 및 인사 변동 내역',
    tableCols: '문서번호,품의 제목,기안자,결재 상태',
    featureHeading: '인사팀과 구성원 모두가 만족하는 HR 경험',
    pricingHeading: '임직원 수에 맞춘 합리적인 HR 구독 플랜',
    reviewHeading: '1,200개 성장 기업의 피플팀이 선택한 이유',
    faqItems:
      '주 52시간 유연근무제와 시차출퇴근도 자동 집계되나요?,기존 슬랙·구글 캘린더에 휴가 일정이 자동 공유되나요?,급여 명세서 및 연말정산 연동도 지원하나요?',
    ctaTitle: '엑셀 근태·종이 결재에서 벗어나 10분 만에 HR을 자동화하세요',
    authTitle: '임직원 SSO 로그인',
    productName: 'HR Core + 전자결재 통합 플랜',
    productPrice: '₩6,000 / 인·월',
    storeMeta: '★ 4.94 (1,120) · ISMS-P 개인정보 보안 인증',
    recommendedThemeId: 'clean-saas',
    recommendedAccent: '#2563eb',
    defaultDark: false,
  },
  {
    id: 'media-ott',
    label: 'OTT · 음악 · 팟캐스트 · 웹툰',
    emoji: '🎬',
    keywords: [
      'ott',
      '영화',
      '음악',
      '팟캐스트',
      '오디오북',
      '스트리밍',
      '웹툰',
      '콘텐츠',
      'podcast',
      'music',
    ],
    brandSample: '웨이브캐스트',
    tagline: '취향에 꼭 맞는 오리지널 시리즈·팟캐스트·오디오북 스트리밍',
    eyebrow: 'UNLIMITED AUDIO & VIDEO',
    headline: '출퇴근 20분을 영감으로 채우는 큐레이션 콘텐츠',
    subcopy: '무손실 오디오, 에피소드 오프라인 저장, AI 챕터 요약으로 언제 어디서나 몰입하세요.',
    ctaPrimary: '1개월 무료 감상',
    ctaSecondary: '인기 차트',
    navLinks: '오리지널,팟캐스트,오디오북,멤버십',
    sidebarItems: '홈 피드,인기 차트,내 보관함,오프라인 저장,구독 채널,설정',
    bottomTabs: '홈,탐색,보관함,차트,MY',
    kpis: '이번 주 청취|6.4시간|+22%;구독 채널|24개|새 에피소드 5;보유 콘텐츠|48,000+|매일 업데이트;멤버십|프리미엄|무손실 음질',
    pageTitle: '오늘의 추천 시리즈 & 에피소드',
    pageSubtitle: '방금 올라온 신규 에피소드와 에디터 추천 플레이리스트를 감상하세요.',
    tableTitle: '실시간 인기 에피소드 TOP 차트',
    tableCols: '순위,에피소드 제목,크리에이터,재생 시간',
    featureHeading: '콘텐츠 몰입감을 극대화하는 프리미엄 기능',
    pricingHeading: '광고 없는 프리미엄 & 패밀리 구독 패스',
    reviewHeading: '매일 40만 리스너가 사랑하는 이유',
    faqItems:
      '오프라인 다운로드 후 비행기에서도 재생되나요?,최대 몇 대의 기기에서 동시 스트리밍이 가능한가요?,구독 해지는 위약금 없이 바로 가능한가요?',
    ctaTitle: '지금 시작하면 첫 30일 전 콘텐츠 무제한 무료',
    authTitle: '웨이브캐스트 로그인',
    productName: '프리미엄 패밀리 (최대 4인)',
    productPrice: '₩13,900 / 월',
    storeMeta: '★ 4.92 (14,600) · Dolby Atmos · 무손실 오디오',
    recommendedThemeId: 'midnight-slate',
    recommendedAccent: '#06b6d4',
    defaultDark: true,
  },
  {
    id: 'outdoor',
    label: '공연 · 티켓 · 레저 · 스포츠',
    emoji: '🎫',
    keywords: [
      '공연',
      '티켓',
      '콘서트',
      '영화',
      '전시',
      '좌석',
      '예매',
      '스포츠',
      '아웃도어',
      'ticket',
    ],
    brandSample: '티켓펄스',
    tagline: '콘서트·뮤지컬·전시회 실시간 좌석 선택과 모바일 QR 티켓',
    eyebrow: 'LIVE TICKETS & EXPERIENCES',
    headline: '기다리던 그 공연, 원하는 좌석으로 가장 빠르게',
    subcopy: '실시간 잔여석 좌석 맵, 3초 간편결제, 위변조 방지 QR 전자티켓까지 한 번에 예매하세요.',
    ctaPrimary: '지금 좌석 예매',
    ctaSecondary: '이번 주 인기 공연',
    navLinks: '콘서트,뮤지컬,전시·팝업,스포츠',
    sidebarItems: '인기 랭킹,오픈 예정,좌석 예매,내 QR 티켓,찜한 공연,고객센터',
    bottomTabs: '홈,랭킹,예매,내티켓,MY',
    kpis: '예매 오픈|36개|이번 주;잔여 VIP석|14석|매진 임박;모바일 발권|99.2%|QR 즉시입장;관람 평점|4.95|실관람 후기',
    pageTitle: '실시간 공연 · 전시 예매 랭킹',
    pageSubtitle: '지금 가장 뜨거운 콘서트와 전시회의 잔여 좌석을 바로 확인하세요.',
    tableTitle: '다가오는 티켓 오픈 일정표',
    tableCols: '오픈 일시,공연 / 전시명,장소,예매 유형',
    featureHeading: '티켓팅 성공률을 높이는 쾌적한 예매 경험',
    pricingHeading: '티켓펄스 선예매 멤버십 혜택',
    reviewHeading: '실관람객들이 남긴 생생한 공연 후기',
    faqItems:
      '모바일 QR 티켓을 지인에게 선물(양도)할 수 있나요?,공연 며칠 전까지 수수료 없이 취소 가능한가요?,선예매 멤버십은 일반 오픈 몇 시간 전에 열리나요?',
    ctaTitle: '인기 공연 선예매 알림을 설정하고 놓치지 마세요',
    authTitle: '예매자 간편 로그인',
    productName: 'VIP R석 1층 중앙 구역 티켓',
    productPrice: '₩154,000',
    storeMeta: '★ 4.95 (6,800) · 모바일 QR 즉시 발권',
    recommendedThemeId: 'noir-editorial',
    recommendedAccent: '#eab308',
    defaultDark: true,
  },
  {
    id: 'productivity',
    label: '생산성 · 노트 · 일정 · PKM',
    emoji: '🗂️',
    keywords: [
      '생산성',
      '노션',
      '노트',
      '일정',
      '캘린더',
      '투두',
      '포모도로',
      '북마크',
      '저널',
      '세컨드브레인',
      '플래너',
      'notion',
      'calendar',
      'todo',
      'pkm',
    ],
    brandSample: 'ChronoDesk',
    tagline: '노트·데이터베이스·타임블록 캘린더를 하나로 통합한 올인원 생산성 웹앱',
    eyebrow: 'ALL-IN-ONE PERSONAL WORKSPACE',
    headline: '흩어진 메모와 일정을 하나의 흐름으로 집중 관리하세요',
    subcopy:
      '멀티뷰 데이터베이스, 주간 타임블록, 포모도로 집중 타이머를 한 워크스페이스에서 제공합니다.',
    ctaPrimary: '워크스페이스 열기',
    ctaSecondary: '템플릿 둘러보기',
    navLinks: '오늘의 집중,캘린더,데이터베이스,북마크,회고',
    sidebarItems: '오늘의 집중,주간 타임블록,프로젝트 DB,읽기 목록,데일리 저널,설정',
    bottomTabs: '오늘,캘린더,DB,북마크,설정',
    kpis: '딥워크 시간|4.5시간|+1.2h;완료 태스크|12 / 14|86%;연속 집중|18일|최고 기록;저장 노트|342건|+24',
    pageTitle: '오늘의 집중 워크스페이스',
    pageSubtitle: '타임블록 일정과 우선순위 태스크를 한 화면에서 정리합니다.',
    tableTitle: '진행 중인 프로젝트 & 노트 DB',
    tableCols: '항목명,상태,카테고리,마감일',
    featureHeading: '생각의 속도를 따라가는 브라우저 생산성 경험',
    pricingHeading: '개인부터 팀까지 합리적인 생산성 플랜',
    reviewHeading: '매일 아침 가장 먼저 여는 워크스페이스',
    faqItems:
      '오프라인에서도 작성한 노트가 저장되나요?,Google·Apple 캘린더와 양방향 동기화되나요?,노션·옵시디언 마크다운을 가져올 수 있나요?',
    ctaTitle: '지금 바로 나만의 세컨드 브레인을 시작하세요',
    authTitle: '워크스페이스 간편 로그인',
    productName: 'Personal Pro 연간 패스',
    productPrice: '₩9,900 / 월',
    storeMeta: '★ 4.96 (4,200) · 오프라인 우선 0ms 동기화',
    recommendedThemeId: 'paper-studio',
    recommendedAccent: '#5b3df5',
    defaultDark: false,
  },
  {
    id: 'creative-tool',
    label: '크리에이티브 · 에디터 · 노코드 빌더',
    emoji: '🎨',
    keywords: [
      '에디터',
      '빌더',
      '화이트보드',
      '슬라이드',
      '영상편집',
      '폼빌더',
      '설문',
      '노코드',
      '디자인툴',
      '토큰',
      'miro',
      'figma',
      'tally',
      'capcut',
      'gamma',
    ],
    brandSample: 'CanvasKit',
    tagline: '브라우저에서 설치 없이 바로 제작하는 협업 에디터 · 노코드 빌더 스튜디오',
    eyebrow: 'BROWSER CREATIVE STUDIO',
    headline: '설치 없이 브라우저에서 즉시 만드는 차세대 크리에이티브 툴',
    subcopy:
      '화이트보드, 노코드 폼, 숏폼 영상 타임라인, 슬라이드 덱까지 팀과 실시간으로 공동 편집하세요.',
    ctaPrimary: '새 프로젝트 만들기',
    ctaSecondary: '라이브 데모',
    navLinks: '캔버스,에셋,템플릿,내보내기,공유',
    sidebarItems: '캔버스 보드,레이어·블록,컴포넌트,디자인 토큰,버전 기록,내보내기',
    bottomTabs: '보드,블록,스타일,프리뷰,공유',
    kpis: '활성 캔버스|28개|+6;동시 편집자|14명|실시간;내보내기|4K/SVG|0.8초;저장 버전|142개|자동저장',
    pageTitle: '크리에이티브 스튜디오 워크벤치',
    pageSubtitle: '좌측 툴바·중앙 캔버스·우측 속성 인스펙터로 정밀하게 제작합니다.',
    tableTitle: '최근 작업한 프로젝트 파일',
    tableCols: '프로젝트명,유형,공동편집자,수정시각',
    featureHeading: '디자이너와 메이커를 위한 웹 네이티브 제작 속도',
    pricingHeading: '크리에이터와 팀 규모별 스튜디오 플랜',
    reviewHeading: '수천 개 디자인·마케팅 팀이 선택한 브라우저 툴',
    faqItems:
      '실시간 멀티플레이어 공동 편집을 지원하나요?,Figma·PDF·MP4·React 코드로 내보낼 수 있나요?,무료 플랜에서도 워터마크 없이 공유 가능한가요?',
    ctaTitle: '브라우저에서 3초 만에 첫 스튜디오 프로젝트를 열어보세요',
    authTitle: '스튜디오 계정 로그인',
    productName: 'Creator Studio Pro',
    productPrice: '₩19,000 / 월',
    storeMeta: '★ 4.95 (3,180) · 60fps 캔버스 + 실시간 협업',
    recommendedThemeId: 'figma-neutral',
    recommendedAccent: '#0b63e5',
    defaultDark: false,
  },
  {
    id: 'collab-chat',
    label: '팀 협업 · 메신저 · 메일 · 스케줄러',
    emoji: '💬',
    keywords: [
      '협업',
      '채팅',
      '메신저',
      '슬랙',
      '디스코드',
      '이메일',
      '메일',
      '인박스',
      '트리아지',
      '스케줄러',
      '미팅예약',
      '회고',
      'slack',
      'discord',
      'gmail',
      'linear',
      'loom',
      'cal',
    ],
    brandSample: 'RelayHQ',
    tagline: '실시간 채널 채팅, AI 스마트 메일, 이슈 트리아지를 하나로 묶은 팀 협업 웹앱',
    eyebrow: 'ASYNC & REALTIME TEAM HUB',
    headline: '불필요한 회의는 줄이고, 팀의 의사결정 속도는 높이세요',
    subcopy:
      '채널 스레드, AI 1줄 요약 인박스, 원클릭 미팅 예약 링크로 하이브리드 팀의 소통을 통합합니다.',
    ctaPrimary: '팀 채널 열기',
    ctaSecondary: '워크플로우 보기',
    navLinks: '인박스,채널,이슈,캘린더,검색 ⌘K',
    sidebarItems:
      '통합 인박스,# product-launch,# design-qa,다이렉트 메시지,이슈 트리아지,예약 링크',
    bottomTabs: '인박스,채널,이슈,일정,MY',
    kpis: '평균 응답|8분|-42%;미확인 인박스|4건|AI 요약됨;오늘 미팅|3건|링크 자동생성;완료 이슈|38건|+19%',
    pageTitle: '팀 커뮤니케이션 & 통합 인박스',
    pageSubtitle: '채널 메시지·이메일·이슈 알림을 우선순위별로 빠르게 처리합니다.',
    tableTitle: '최근 팀 액션 및 결정사항',
    tableCols: '채널/스레드,결정 내용,담당자,상태',
    featureHeading: '빠른 팀이 일하는 현대적 커뮤니케이션 패턴',
    pricingHeading: '활성 멤버 기준으로 투명하게 과금됩니다',
    reviewHeading: '리모트·스타트업 팀의 표준 협업 워크스페이스',
    faqItems:
      '기존 Slack·Gmail 히스토리를 그대로 연동할 수 있나요?,AI 요약 데이터는 팀 외부로 유출되지 않나요?,외부 클라이언트 게스트 초대가 무료인가요?',
    ctaTitle: '우리 팀만의 쾌적한 협업 허브를 지금 열어보세요',
    authTitle: '팀 워크스페이스 로그인',
    productName: 'Team Collaboration Pro',
    productPrice: '₩12,000 / 멤버·월',
    storeMeta: '★ 4.94 (2,950) · ⌘K 단축키 중심 초고속 UX',
    recommendedThemeId: 'raycast-obsidian',
    recommendedAccent: '#c93824',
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

let genericPool: Map<string, Set<string>> | null = null;

/** Every value the brand kit itself could have written for a prop, across all industries. */
function getGenericPool(): Map<string, Set<string>> {
  if (genericPool) return genericPool;
  const pool = new Map<string, Set<string>>();
  const add = (key: string, value: string | undefined) => {
    if (!value) return;
    if (!pool.has(key)) pool.set(key, new Set());
    pool.get(key)?.add(value);
  };
  for (const p of INDUSTRY_CONTENT_PACKS) {
    const s = getDomainSamples(p.id);
    add('btn-primary.label', p.ctaPrimary);
    add('btn-secondary.label', p.ctaSecondary);
    add('typo-h1.text', p.headline);
    add('typo-eyebrow.text', p.eyebrow);
    add('typo-paragraph.text', p.tagline);
    add('nav-tabs.tabs', s.tabs);
    add('nav-filter-bar.filters', s.filters);
    add('inputs-mobile-search.recent', s.searchChips);
    add('commerce-facet-sidebar.categories', s.facets);
    add('commerce-product-grid.products', s.products);
    add('mkt-bento-editorial.posts', s.posts);
    for (const c of s.cards.split(';')) {
      const [tag, title, meta] = c.split('|');
      add('data-media-card.tag', tag);
      add('data-media-card.title', title);
      add('data-media-card.meta', meta);
    }
  }
  genericPool = pool;
  return pool;
}

/**
 * True when a prop still holds placeholder content (catalog default or something the brand kit
 * wrote earlier), so it is safe to replace. Copy a section recipe wrote on purpose — a contact
 * form's "문의 내용 보내기" button, a checkout's "결제하기" — is kept.
 */
function isGenericValue(node: SandboxNode, key: string): boolean {
  const current = node.props[key];
  if (current === undefined || current === null || current === '') return true;
  const def = getCatalogItem(node.componentType)?.defaultProps?.[key];
  if (def !== undefined && current === def) return true;
  return getGenericPool().get(`${node.componentType}.${key}`)?.has(String(current)) ?? false;
}

function setGenericProp(
  node: SandboxNode,
  key: string,
  value: unknown,
  overwriteManual: boolean,
): boolean {
  if ((node.userEditedProps ?? []).includes(key) && !overwriteManual) return false;
  if (!isGenericValue(node, key)) return false;
  return setPropIfAllowed(node, key, value, overwriteManual);
}

function inferHeroVisualKind(industryId: string): string {
  switch (industryId) {
    case 'commerce':
    case 'beauty':
      return 'storefront';
    case 'cafe':
    case 'fitness':
    case 'travel':
    case 'pet':
    case 'wedding':
    case 'estate':
    case 'legal':
      return 'booking';
    case 'clinic':
      return 'health';
    case 'ai':
    case 'devtools':
      return 'ai';
    case 'portfolio':
    case 'community':
    case 'media-ott':
      return 'editorial';
    case 'fintech':
      return 'mobile-app';
    default:
      return 'dashboard';
  }
}

function kpisToBannerStats(kpis: string): string {
  const sep = kpis.includes(';') ? ';' : ',';
  return kpis
    .split(sep)
    .map((entry) => {
      const [label, value] = entry.split('|');
      return value && label ? `${value.trim()}|${label.trim()}` : '';
    })
    .filter(Boolean)
    .slice(0, 4)
    .join(',');
}

function getDomainBentoCards(industryId: string): string {
  switch (industryId) {
    case 'cafe':
      return '당일 로스팅 싱글오리진|주문 48시간 이내 갓 볶은 스페셜티 원두를 가장 향긋한 상태로 배송합니다.;비대면 스마트 오더|매장 도착 전 앱으로 미리 주문하고 줄 서지 않고 바로 픽업할 수 있습니다.;원두 정기구독 혜택|취향에 맞는 로스팅 프로파일을 매월 원하는 주기로 자유롭게 변경하세요.;프라이빗 테이스팅 클래스|바리스타와 함께하는 핸드드립·에스프레소 원데이 클래스를 운영합니다.';
    case 'beauty':
    case 'commerce':
      return '피부 저자극 임상 완료|민감성 피부도 매일 안심하고 사용할 수 있도록 100% 비건 성분만 담았습니다.;당일 출고 빠른 배송|오후 4시 이전 주문 시 오늘 바로 발송되어 다음 날 받아보실 수 있습니다.;무료 교환 · 14일 체험|직접 써보고 만족하지 않으면 14일 이내 조건 없이 무료 반품을 지원합니다.;멤버십 전용 시크릿 특가|재구매 고객에게 신제품 선공개와 최대 20% 상시 적립 혜택을 드립니다.';
    case 'clinic':
      return '전문의 1:1 비대면 진료|대기실에 오래 머물지 않고 모바일 영상 진료로 빠르게 상담받으세요.;원클릭 처방전 약국 전송|진료 직후 가까운 단골 약국으로 처방전을 안전하게 자동 전달합니다.;건강검진 · 바이탈 리포트|혈압·수면·복약 기록을 그래프로 모아 주치의와 함께 관리할 수 있습니다.;야간 · 주말 예약 지원|평일 바쁜 직장인을 위해 평일 야간과 토요일 진료 예약을 운영합니다.';
    case 'fitness':
      return '1:1 체형 분석 맞춤 프로그램|인바디와 자세 평가 결과를 바탕으로 나에게 꼭 맞는 수업 강도를 설계합니다.;실시간 잔여석 모바일 예약|원하는 강사와 시간대의 빈 자리를 3초 만에 예약하고 변경할 수 있습니다.;소수정예 프리미엄 기구|최대 4인 소그룹으로 모든 동작을 세심하게 교정해 드립니다.;출석 · 운동 리포트 제공|매월 누적 출석률과 체성분 변화 그래프를 앱에서 한눈에 확인하세요.';
    case 'edtech':
      return '현업 시니어 1:1 코드·과제 리뷰|영상만 보고 끝나지 않도록 매주 실무 멘토의 정밀 피드백을 제공합니다.;실전 포트폴리오 3종 완성|채용 현장에서 바로 검증되는 실제 서비스 프로젝트를 직접 설계하고 배포합니다.;커리어 코칭 · 이력서 첨삭|수료 후에도 모의 면접과 파트너 기업 채용 연계를 끝까지 지원합니다.;평생 소장 커리큘럼 업데이트|최신 트렌드와 도구가 바뀔 때마다 추가 비용 없이 신규 강의를 업데이트합니다.';
    case 'pet':
      return '24시 전문 수의사 안심 케어|예방접종부터 응급 진료까지 분야별 수의사가 365일 세심하게 돌봅니다.;반려동물 디지털 건강수첩|접종 이력·체중 변화·복약 알림을 스마트폰 하나로 꼼꼼하게 관리하세요.;스트레스 없는 호텔 · 미용|개별 냉난방 룸과 실시간 CCTV로 떨어져 있어도 안심할 수 있습니다.;맞춤 영양 식단 정기배송|견종·연령·알러지 정보에 맞춘 신선한 맞춤 사료를 집 앞으로 보내드립니다.';
    case 'legal':
      return '분야별 전담 변호사 직접 상담|기업 자문·분쟁·세무까지 실무 경력 10년 이상 파트너 변호사가 직접 맡습니다.;투명한 수임료 · 진행 현황|사건 단계별 진행 상황과 서류를 온라인 클라이언트 포털에서 실시간 확인하세요.;24시간 긴급 리스크 대응|계약 검토와 긴급 가처분 등 시간이 중요한 사안에 즉각 대응 팀을 투입합니다.;누적 3,800건 이상 해결 노하우|판례 데이터와 풍부한 승소 경험을 바탕으로 가장 현실적인 전략을 제시합니다.';
    case 'travel':
      return '엄선된 프라이빗 스테이 큐레이션|건축미와 청결도를 직접 검증한 감성 숙소만 엄선해 소개합니다.;지도 기반 주변 맛집 · 스팟 탐색|숙소 위치와 해변·카페·명소 동선을 한눈에 비교하며 일정을 짜보세요.;최저가 보장 · 무료 취소|여행 일정이 바뀌어도 체크인 3일 전까지 수수료 없이 간편하게 취소됩니다.;항공 · 렌터카 통합 일정 관리|예약한 숙소·항공권·투어 바우처를 하나의 타임라인으로 자동 정리해 드립니다.';
    case 'fintech':
      return '수수료 0원 즉시 송금|은행 구분 없이 24시간 365일 단 1초 만에 수수료 없이 송금하세요.;흩어진 계좌 · 카드 한눈에 모아보기|모든 금융 자산을 안전하게 연동해 월간 소비와 순자산 흐름을 자동 분석합니다.;매일 이자 쌓이는 파킹통장|하루만 맡겨도 연 3.4% 금리가 매일 정산되어 눈으로 바로 확인됩니다.;1/N 더치페이 · 자동 정산|모임 영수증을 나누고 미입금 멤버에게 부담 없이 정산 알림을 보내세요.';
    default:
      return '실시간 팀 워크스페이스 동기화|여러 부서의 지표와 프로젝트를 하나의 보드에서 실시간으로 공유합니다.;반복 업무 노코드 자동화|승인·알림·리포트 발송을 조건 규칙으로 연결해 수작업을 70% 줄여줍니다.;경영진용 원클릭 인사이트|매출·전환·이탈 추이를 별도 SQL 없이 즉시 시각화해 의사결정을 앞당깁니다.;엔터프라이즈 보안 · 권한 제어|SSO 로그인과 세밀한 역할 권한으로 사내 데이터를 안전하게 보호합니다.';
  }
}

function getDomainPricingTiers(industryId: string): string {
  switch (industryId) {
    case 'cafe':
      return '싱글 오리진 구독|₩19,800|월 200g 갓 볶은 원두 배송,분쇄도 맞춤 선택,무료 배송 포함;시그니처 듀오 구독|₩34,000|월 400g 원두 2종 큐레이션,매장 아메리카노 2잔 쿠폰,원데이 클래스 20% 할인;오피스 로스터리|₩89,000|월 1.5kg 대용량 정기배송,그라인더·머신 무상 점검,세금계산서 자동 발행';
    case 'fitness':
      return '그룹 12회권|₩240,000|4:1 소그룹 기구 필라테스,모바일 자유 시간 예약,인바디 체성분 월 1회 측정;프리미엄 24회권|₩420,000|그룹 24회 + 1:1 개인레슨 2회,우선 예약 및 무료 연기 2회,전용 라커·운동복 무료;1:1 프라이빗 10회|₩680,000|전담 마스터 강사 1:1 코칭,맞춤 재활·체형 교정 리포트,식단 피드백 상시 지원';
    case 'edtech':
      return '베이직 VOD|₩99,000|전체 강의 영상 평생 소장,실습 템플릿 및 자료 제공,커뮤니티 Q&A 이용;실전 부트캠프|₩390,000|8주 커리큘럼 + 주간 멘토링,현업 시니어 1:1 과제 리뷰,포트폴리오 완성·수료증 발급;팀 · 기업 교육|₩890,000|임직원 10인 통합 라이선스,맞춤형 실무 워크숍 2회,학습 진도 관리자 리포트';
    case 'pet':
      return '베이직 케어|₩29,000|맞춤 영양 사료 월 정기배송,예방접종·구충 알림 수첩,기본 건강 상담 1회;프리미엄 펫케어|₩59,000|맞춤 사료 + 간식 큐레이션,위생 미용 월 1회 포함,24시 수의사 채팅 우선 상담;토탈 VIP 패밀리|₩119,000|정기 건강검진 연 2회 포함,펫 호텔 월 1박 무료 이용,픽업 · 드롭오프 서비스';
    default:
      return 'Starter|₩0|핵심 기능 무료 이용,월 1,000건 작업 처리,이메일 기술 지원;Pro|₩29,000|무제한 프로젝트 및 팀 협업,실시간 분석 대시보드 제공,외부 도구 연동 · 자동화;Business|₩79,000|고급 권한 관리 · SSO 보안,SLA 99.9% 가동률 보장,전담 매니저 온보딩 지원';
  }
}

function getDomainTestimonials(industryId: string): string {
  switch (industryId) {
    case 'cafe':
      return '"매주 로스팅 직후 도착하는 원두 향이 정말 다릅니다. 집에서도 성수동 카페 퀄리티 그대로 즐기고 있어요."|김지연 · 정기구독 11개월차;"출근길에 앱으로 미리 주문하고 10초 만에 픽업할 수 있어서 매일 아침이 훨씬 여유로워졌어요."|박민호 · 성수 직장인;"디카페인 원두도 산미와 바디감이 살아있어서 저녁에도 부담 없이 마시고 있습니다."|이수빈 · 디자이너';
    case 'clinic':
      return '"아이가 밤에 열이 나서 당황했는데 비대면 진료로 5분 만에 전문의 상담과 처방까지 바로 받았어요."|최은지 · 보호자;"검진 결과와 복약 이력이 한눈에 정리되어 있어서 다음 진료 때 설명하기가 너무 편했습니다."|정태우 · 직장인;"예약 시간 맞춰 방문하니 대기 없이 바로 진료볼 수 있어 만족도가 정말 높습니다."|한소라 · 고객';
    case 'edtech':
      return '"이론만 듣다 끝나지 않고 현업 시니어에게 직접 코드 리뷰를 받으며 완성한 프로젝트로 이직에 성공했습니다."|윤재현 · 프론트엔드 개발자;"비전공자라 막막했는데 주차별 로드맵과 밀착 피드백 덕분에 8주 만에 완주할 수 있었어요."|서하늘 · 프로덕트 디자이너;"실무에서 바로 써먹는 패턴 위주라 팀원들과 함께 기업 교육으로 재수강했습니다."|강도현 · 팀 리드';
    case 'beauty':
    case 'commerce':
      return '"민감성 피부인데 성분표가 투명하고 자극이 전혀 없어서 벌써 세 통째 재구매하고 있어요."|오세린 · VIP 고객;"오후에 주문했는데 다음 날 아침에 꼼꼼한 친환경 포장으로 도착해서 선물용으로도 완벽했습니다."|김다은 · 구매 고객;"상세페이지 스펙 비교가 깔끔해서 고민 없이 딱 맞는 옵션을 고를 수 있었어요."|박준영 · 구매 고객';
    default:
      return '"도입 첫 달 만에 흩어져 있던 업무 데이터가 하나로 정리되어 주간 보고 시간이 절반 이하로 줄었습니다."|이민수 · 운영 총괄;"별도 교육 없이 팀원 전원이 첫날부터 자연스럽게 적응할 만큼 직관적인 화면 구성입니다."|정유진 · 프로덕트 매니저;"실시간 지표와 자동 알림 덕분에 고객 이슈 대응 속도가 3배 이상 빨라졌습니다."|한도윤 · 그로스 리드';
  }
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
  const visualKind = inferHeroVisualKind(pack.id);
  const bannerStats = kpisToBannerStats(pack.kpis);
  const bentoCards = getDomainBentoCards(pack.id);
  const pricingTiers = getDomainPricingTiers(pack.id);
  const domainQuotes = getDomainTestimonials(pack.id);
  const samples = getDomainSamples(pack.id);
  const sampleCards = samples.cards.split(';').map((c) => c.split('|'));
  let updatedCount = 0;
  let productCardSeen = 0;
  let menuCardSeen = 0;
  let mediaCardSeen = 0;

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
    } else if (t === 'nav-announcement-strip') {
      touched =
        setPropIfAllowed(node, 'text', `${brand} — ${pack.ctaTitle}`, overwriteManual) || touched;
    } else if (t === 'mkt-hero-split' || t === 'mkt-hero-centered') {
      touched = setPropIfAllowed(node, 'eyebrow', pack.eyebrow, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'headline', pack.headline, overwriteManual) || touched;
      touched =
        setPropIfAllowed(node, 'subcopy', tagline || pack.subcopy, overwriteManual) || touched;
      touched =
        setPropIfAllowed(node, 'subtitle', tagline || pack.subcopy, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'ctaPrimary', pack.ctaPrimary, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'primaryCta', pack.ctaPrimary, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'cta', pack.ctaPrimary, overwriteManual) || touched;
      touched =
        setPropIfAllowed(node, 'ctaSecondary', pack.ctaSecondary, overwriteManual) || touched;
      touched =
        setPropIfAllowed(node, 'secondaryCta', pack.ctaSecondary, overwriteManual) || touched;
      if (t === 'mkt-hero-split') {
        touched = setPropIfAllowed(node, 'visualKind', visualKind, overwriteManual) || touched;
      }
    } else if (t === 'mkt-feature-bento') {
      touched = setPropIfAllowed(node, 'heading', pack.featureHeading, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'title', pack.featureHeading, overwriteManual) || touched;
      if (t === 'mkt-feature-bento') {
        touched = setPropIfAllowed(node, 'cards', bentoCards, overwriteManual) || touched;
      }
    } else if (t === 'mkt-pricing' || t === 'mkt-comparison') {
      touched = setPropIfAllowed(node, 'heading', pack.pricingHeading, overwriteManual) || touched;
      if (t === 'mkt-pricing') {
        touched = setPropIfAllowed(node, 'tiers', pricingTiers, overwriteManual) || touched;
      }
    } else if (t === 'mkt-testimonials') {
      touched = setPropIfAllowed(node, 'heading', pack.reviewHeading, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'quotes', domainQuotes, overwriteManual) || touched;
    } else if (t === 'mkt-hero-video') {
      touched = setPropIfAllowed(node, 'headline', pack.headline, overwriteManual) || touched;
      touched =
        setPropIfAllowed(node, 'subcopy', tagline || pack.subcopy, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'primaryCta', pack.ctaPrimary, overwriteManual) || touched;
      touched =
        setPropIfAllowed(node, 'secondaryCta', pack.ctaSecondary, overwriteManual) || touched;
    } else if (t === 'mkt-faq') {
      // Packs carry questions only, so each answer starts as an honest placeholder.
      const faq = pack.faqItems
        .split(',')
        .map((q) => q.trim())
        .filter(Boolean)
        .map((q) => `${q}|여기에 답을 적어 주세요.`)
        .join(';');
      touched =
        setPropIfAllowed(node, 'heading', `${brand} 자주 묻는 질문`, overwriteManual) || touched;
      if (faq) touched = setPropIfAllowed(node, 'items', faq, overwriteManual) || touched;
    } else if (t === 'mkt-quote-single') {
      const [quote, who] = (domainQuotes.split(';')[0] ?? '').split('|');
      const [author, role] = (who ?? '').split('·').map((part) => part.trim());
      if (quote && author) {
        touched =
          setPropIfAllowed(node, 'quote', quote.replace(/^"|"$/g, ''), overwriteManual) || touched;
        touched = setPropIfAllowed(node, 'author', author, overwriteManual) || touched;
        if (role) touched = setPropIfAllowed(node, 'role', role, overwriteManual) || touched;
      }
    } else if (t === 'mkt-contact-form') {
      touched = setPropIfAllowed(node, 'heading', `${brand} 문의하기`, overwriteManual) || touched;
    } else if (t === 'mobile-splash') {
      touched = setPropIfAllowed(node, 'brand', brand, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'tagline', tagline, overwriteManual) || touched;
    } else if (t === 'mobile-home-widget' || t === 'mobile-push-notification') {
      touched = setPropIfAllowed(node, 'appName', brand, overwriteManual) || touched;
    } else if (t === 'mobile-chat-bubble') {
      touched = setPropIfAllowed(node, 'name', brand, overwriteManual) || touched;
    } else if (t === 'media-sns-grid') {
      touched = setPropIfAllowed(node, 'caption', tagline, overwriteManual) || touched;
    } else if (t === 'mkt-stats-banner') {
      if (bannerStats) {
        touched = setPropIfAllowed(node, 'stats', bannerStats, overwriteManual) || touched;
      }
    } else if (t === 'media-carousel') {
      touched = setPropIfAllowed(node, 'title', pack.headline, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'subtitle', tagline, overwriteManual) || touched;
    } else if (t === 'fintech-credit-card') {
      touched =
        setPropIfAllowed(
          node,
          'cardBrand',
          `${brand.slice(0, 10).toUpperCase()} BLACK`,
          overwriteManual,
        ) || touched;
    } else if (t === 'mkt-cta-banner') {
      touched = setPropIfAllowed(node, 'title', pack.ctaTitle, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'cta', pack.ctaPrimary, overwriteManual) || touched;
    } else if (t === 'mkt-footer') {
      touched = setPropIfAllowed(node, 'brand', brand, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'tagline', tagline, overwriteManual) || touched;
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
      touched = setPropIfAllowed(node, 'rows', samples.tableRows, overwriteManual) || touched;
    } else if (t === 'nav-tabs') {
      touched = setGenericProp(node, 'tabs', samples.tabs, overwriteManual) || touched;
    } else if (t === 'nav-filter-bar') {
      touched = setGenericProp(node, 'filters', samples.filters, overwriteManual) || touched;
    } else if (t === 'inputs-mobile-search') {
      touched = setGenericProp(node, 'recent', samples.searchChips, overwriteManual) || touched;
    } else if (t === 'commerce-facet-sidebar') {
      touched = setGenericProp(node, 'categories', samples.facets, overwriteManual) || touched;
    } else if (t === 'mkt-bento-editorial') {
      touched = setGenericProp(node, 'posts', samples.posts, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'title', pack.featureHeading, overwriteManual) || touched;
    } else if (t === 'data-media-card') {
      const card = sampleCards[mediaCardSeen % sampleCards.length];
      if (card) {
        touched = setGenericProp(node, 'tag', card[0], overwriteManual) || touched;
        touched = setGenericProp(node, 'title', card[1], overwriteManual) || touched;
        touched = setGenericProp(node, 'meta', card[2], overwriteManual) || touched;
      }
      mediaCardSeen += 1;
    } else if (t === 'data-accordion') {
      touched = setPropIfAllowed(node, 'items', pack.faqItems, overwriteManual) || touched;
    } else if (t === 'typo-brand-logo') {
      touched = setPropIfAllowed(node, 'text', brand, overwriteManual) || touched;
    } else if (t === 'typo-h1') {
      touched = setGenericProp(node, 'text', pack.headline, overwriteManual) || touched;
    } else if (t === 'typo-eyebrow') {
      touched = setGenericProp(node, 'text', pack.eyebrow, overwriteManual) || touched;
    } else if (t === 'typo-paragraph') {
      touched = setGenericProp(node, 'text', tagline, overwriteManual) || touched;
    } else if (t === 'commerce-product-card') {
      if (productCardSeen === 0) {
        touched = setPropIfAllowed(node, 'name', pack.productName, overwriteManual) || touched;
        touched = setPropIfAllowed(node, 'price', pack.productPrice, overwriteManual) || touched;
      }
      productCardSeen += 1;
    } else if (t === 'commerce-product-grid') {
      touched = setPropIfAllowed(node, 'title', `${brand} 인기 추천`, overwriteManual) || touched;
      touched = setGenericProp(node, 'products', samples.products, overwriteManual) || touched;
    } else if (t === 'food-store-header') {
      touched = setPropIfAllowed(node, 'storeName', brand, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'meta', pack.storeMeta, overwriteManual) || touched;
    } else if (t === 'food-menu-card') {
      if (menuCardSeen === 0) {
        touched = setPropIfAllowed(node, 'name', pack.productName, overwriteManual) || touched;
        touched = setPropIfAllowed(node, 'price', pack.productPrice, overwriteManual) || touched;
      }
      menuCardSeen += 1;
    } else if (t === 'btn-primary') {
      touched = setGenericProp(node, 'label', pack.ctaPrimary, overwriteManual) || touched;
    } else if (t === 'btn-secondary') {
      touched = setGenericProp(node, 'label', pack.ctaSecondary, overwriteManual) || touched;
    } else if (t === 'mkt-pricing-calculator') {
      touched =
        setPropIfAllowed(node, 'title', `${brand} 예상 요금 계산기`, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'cta', pack.ctaPrimary, overwriteManual) || touched;
    } else if (t === 'mkt-team-grid') {
      touched = setPropIfAllowed(node, 'heading', `${brand} 전문가 팀`, overwriteManual) || touched;
    } else if (t === 'mkt-press-badges') {
      touched =
        setPropIfAllowed(node, 'heading', `${brand} 언론 보도 · 인증`, overwriteManual) || touched;
    } else if (t === 'mkt-app-download-banner') {
      touched =
        setPropIfAllowed(node, 'title', `${brand} 앱에서 더 빠르게 만나보세요`, overwriteManual) ||
        touched;
      touched = setPropIfAllowed(node, 'subtitle', tagline, overwriteManual) || touched;
    } else if (t === 'mkt-referral-card') {
      touched =
        setPropIfAllowed(node, 'title', `${brand} 친구 초대 리워드`, overwriteManual) || touched;
    } else if (t === 'mkt-brand-timeline') {
      touched =
        setPropIfAllowed(node, 'heading', `${brand} 성장 발자취`, overwriteManual) || touched;
    } else if (t === 'mkt-newsletter-hero') {
      touched =
        setPropIfAllowed(node, 'title', `${brand} 주간 인사이트 뉴스레터`, overwriteManual) ||
        touched;
    } else if (t === 'mkt-announcement-modal') {
      touched = setPropIfAllowed(node, 'title', pack.ctaTitle, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'cta', pack.ctaPrimary, overwriteManual) || touched;
    } else if (t === 'commerce-variant-picker') {
      touched = setPropIfAllowed(node, 'productName', pack.productName, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'price', pack.productPrice, overwriteManual) || touched;
    } else if (t === 'commerce-waiting-ticket') {
      touched = setPropIfAllowed(node, 'storeName', brand, overwriteManual) || touched;
    } else if (t === 'commerce-loyalty-card') {
      touched =
        setPropIfAllowed(node, 'title', `${brand} 멤버십 · 적립`, overwriteManual) || touched;
    } else if (t === 'commerce-live-stream') {
      touched =
        setPropIfAllowed(node, 'title', `[LIVE] ${brand} 단독 쇼케이스`, overwriteManual) ||
        touched;
      touched =
        setPropIfAllowed(
          node,
          'product',
          `${pack.productName} · ${pack.productPrice}`,
          overwriteManual,
        ) || touched;
    } else if (t === 'saas-invoice-preview') {
      touched = setPropIfAllowed(node, 'company', brand, overwriteManual) || touched;
    } else if (t === 'saas-approval-flow') {
      touched =
        setPropIfAllowed(node, 'title', `${brand} 업무 결재 요청`, overwriteManual) || touched;
    } else if (t === 'saas-doc-callout-wiki') {
      touched =
        setPropIfAllowed(node, 'title', `${brand} 시작 가이드 & 문서`, overwriteManual) || touched;
    } else if (t === 'input-wizard-form') {
      touched = setPropIfAllowed(node, 'title', `${brand} 시작하기`, overwriteManual) || touched;
    } else if (t === 'overlay-success-receipt') {
      touched = setPropIfAllowed(node, 'amount', pack.productPrice, overwriteManual) || touched;
    } else if (t === 'mobile-onboarding-card') {
      touched = setPropIfAllowed(node, 'title', pack.headline, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'subtitle', tagline, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'cta', pack.ctaPrimary, overwriteManual) || touched;
    } else if (t === 'pet-care-booking') {
      touched = setPropIfAllowed(node, 'title', pack.productName, overwriteManual) || touched;
      touched = setPropIfAllowed(node, 'price', pack.productPrice, overwriteManual) || touched;
    } else if (t === 'ngo-donation-campaign') {
      touched =
        setPropIfAllowed(node, 'title', `${brand} 임팩트 캠페인`, overwriteManual) || touched;
    } else if (t === 'gaming-stream-overlay') {
      touched = setPropIfAllowed(node, 'channel', brand, overwriteManual) || touched;
    } else if (t === 'webapp-channel-chat') {
      touched =
        setPropIfAllowed(node, 'topic', `${brand} — ${tagline}`, overwriteManual) || touched;
    } else if (t === 'webapp-vibe-preview') {
      touched =
        setPropIfAllowed(node, 'appTitle', `${brand} 라이브 앱 프리뷰`, overwriteManual) || touched;
    } else if (t === 'webapp-booking-slots') {
      touched =
        setPropIfAllowed(node, 'title', `${brand} · 30분 온라인 미팅 예약`, overwriteManual) ||
        touched;
    } else if (t === 'webapp-chatbot-simulator') {
      touched =
        setPropIfAllowed(node, 'botName', `${brand} AI 어시스턴트`, overwriteManual) || touched;
    } else if (t === 'webapp-notion-db') {
      touched =
        setPropIfAllowed(node, 'title', `${brand} 워크스페이스 데이터베이스`, overwriteManual) ||
        touched;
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
