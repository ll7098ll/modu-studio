import { getChoseong } from 'es-hangul';
import { getIndustryContentPack, INDUSTRY_CONTENT_PACKS } from '@/engines/auto-apply/brandKit';
import {
  buildProjectFromBlueprint,
  type DeclarativeScreenSpec,
  type DeclarativeTemplateBlueprint,
  type ScreenLayoutShell,
} from '@/registry/templates/composeTemplate';
import { getThemePreset } from '@/registry/themes/presets';
import type { BrandKitConfig, StudioProject, SurfaceArchetype } from '@/types/studio';

export interface SynthesizedVariant {
  id: string;
  label: string;
  subtitle: string;
  badge: string;
  industryId: string;
  industryLabel: string;
  goalLabel: string;
  shellLabel: string;
  themeName: string;
  device: 'desktop' | 'tablet' | 'mobile';
  brandName: string;
  project: StudioProject;
}

export interface SynthesizeOptions {
  device?: 'auto' | 'desktop' | 'tablet' | 'mobile';
  brandKit?: Partial<BrandKitConfig>;
  seed?: number;
}

type ParsedGoal =
  | 'landing'
  | 'dashboard'
  | 'commerce'
  | 'booking'
  | 'portfolio'
  | 'app'
  | 'docs'
  | 'kiosk'
  | 'webapp-collab'
  | 'webapp-studio'
  | 'webapp-ai';

interface ParsedIntent {
  rawPrompt: string;
  userHeadline: string;
  industryId: string;
  device: 'desktop' | 'tablet' | 'mobile';
  goal: ParsedGoal;
  preferDark: boolean;
  preferWarm: boolean;
  brandName: string;
  hasExplicitBrand: boolean;
  multiScreen: boolean;
}

const GOAL_LABELS: Record<ParsedGoal, string> = {
  landing: '랜딩 · 소개 페이지',
  dashboard: '대시보드 · 어드민',
  commerce: '쇼핑몰 · 커머스',
  booking: '예약 · 로컬 포털',
  portfolio: '포트폴리오 · 이력서',
  app: '모바일 앱 (390px)',
  docs: '문서 · 위키 포털',
  kiosk: '태블릿 · 키오스크',
  'webapp-collab': '협업 · 생산성 웹앱',
  'webapp-studio': '에디터 · 빌더 툴 웹앱',
  'webapp-ai': 'AI 네이티브 웹앱',
};

const SHELL_LABELS: Record<ScreenLayoutShell, string> = {
  stack: '스택형 풀페이지',
  'sidebar-left': '좌측 사이드바 쉘',
  'icon-rail': '아이콘 레일 쉘',
  'facet-sidebar': '필터 2단 카탈로그',
  'docs-toc': '3단 문서 TOC 쉘',
  'split-screen': '좌우 분할 쉘',
  'tablet-pos': '태블릿 POS 2단',
  'mobile-app': '모바일 390px 앱',
  'app-3pane': '3단 앱 쉘',
  'studio-workbench': '스튜디오 워크벤치',
  'ai-canvas': 'AI 캔버스 쉘',
  'ide-workbench': 'IDE 분할 워크벤치',
  'player-app': '하단 플레이어 쉘',
};

/** Expanded everyday Korean & English synonyms mapped to our 28 Industry Content Packs. */
const EXTRA_INDUSTRY_SYNONYMS: Record<string, string[]> = {
  fintech: [
    '주식',
    '투자',
    '코인',
    '가계부',
    '구독비',
    '고정비',
    '송금',
    '은행',
    '자산',
    '환율',
    '예산',
    '더치페이',
    '정산',
    '트레이딩',
    '포트폴리오 관리',
  ],
  productivity: [
    '메모',
    '할일',
    '할 일',
    '투두',
    '다이어리',
    '독서',
    '습관',
    '루틴',
    '시간표',
    '타임블록',
    '집중',
    '포모도로',
    '북마크',
    '저널',
    '노션',
    '플래너',
    '세컨드브레인',
    '일정',
    '캘린더',
  ],
  'collab-chat': [
    '채팅',
    '메신저',
    '슬랙',
    '디스코드',
    '이메일',
    '메일',
    '인박스',
    '미팅',
    '회고',
    '트리아지',
    '스케줄러',
    '예약링크',
    '비동기',
    'loom',
    'cal',
    'gmail',
    'superhuman',
  ],
  'creative-tool': [
    '편집기',
    '에디터',
    '빌더',
    '화이트보드',
    '포스트잇',
    '설문',
    '폼빌더',
    '슬라이드',
    '발표자료',
    '피치덱',
    '뉴스레터',
    '디자인토큰',
    '영상편집',
    '숏폼',
    '릴스',
    '유튜브',
    '노코드',
    'miro',
    'figma',
    'tally',
    'capcut',
    'gamma',
  ],
  ai: [
    'ai',
    '인공지능',
    '에이전트',
    '챗봇',
    '프롬프트',
    '바이브코딩',
    '노트북',
    '회의록',
    '녹음',
    '전사',
    '요약',
    '번역',
    '코파일럿',
    'llm',
    'rag',
    'bolt',
    'v0',
    'lovable',
    'notebooklm',
    '클로바노트',
  ],
  devtools: [
    '개발자',
    'api',
    'sql',
    'db',
    '데이터베이스',
    '로그',
    'apm',
    '배포',
    '코드리뷰',
    'postman',
    'supabase',
    'sentry',
    'datadog',
    'devops',
    '클라우드',
    '인프라',
    '웹훅',
    '환경변수',
  ],
  commerce: [
    '쇼핑몰',
    '커머스',
    '스토어',
    '마켓',
    '중고',
    '상세페이지',
    '패션',
    '의류',
    '굿즈',
    '펀딩',
    '크라우드펀딩',
    '장바구니',
    '라이브커머스',
    '라방',
  ],
  cafe: [
    '카페',
    '커피',
    '로스터리',
    '원두',
    '베이커리',
    '빵집',
    '식당',
    '맛집',
    '레스토랑',
    '배달',
    '레시피',
    '요리',
    '브런치',
    '웨이팅',
    '줄서기',
    '디저트',
  ],
  clinic: [
    '병원',
    '치과',
    '피부과',
    '한의원',
    '진료',
    '비대면',
    '건강',
    '헬스케어',
    '검진',
    '복약',
    '환자',
  ],
  fitness: [
    '필라테스',
    '요가',
    '헬스',
    'pt',
    '운동',
    '러닝',
    '다이어트',
    '피트니스',
    '웰니스',
    '체형',
  ],
  edtech: [
    '강의',
    '교육',
    '클래스',
    '학원',
    '부트캠프',
    '영어',
    '회화',
    '단어장',
    '암기',
    '플래시카드',
    '퀴즈',
    '학습',
    '스터디',
    '코딩실습',
    '튜터',
    'lms',
  ],
  community: [
    '커뮤니티',
    '포럼',
    '게시판',
    '모임',
    '동호회',
    '소셜',
    'sns',
    '피드',
    '매거진',
    '블로그',
    '독서모임',
    '매칭',
    '데이팅',
  ],
  travel: ['여행', '숙소', '호텔', '펜션', '항공', '항공권', '스테이', '캠핑', '제주', '투어'],
  pet: ['반려동물', '반려견', '강아지', '고양이', '펫', '동물병원', '산책', '사료'],
  beauty: ['뷰티', '화장품', '코스메틱', '스킨케어', '네일', '헤어', '미용실', '살롱', '비건'],
  estate: ['부동산', '매물', '아파트', '원룸', '인테리어', '건축', '평면도', '공간'],
  legal: ['법률', '변호사', '세무', '세무사', '회계', '법무', '법무법인', '사건', '자문'],
  wedding: ['웨딩', '청첩장', '결혼', '예식장', '스드메', '드레스', 'rsvp', '축의금'],
  mobility: ['전기차', 'ev', '충전소', '배차', '물류', '배송', '택시', '차량', '모빌리티'],
  gaming: ['게임', '이스포츠', 'e스포츠', '토너먼트', '대진표', '스트리밍', '방송', '후원'],
  'media-ott': [
    '음악',
    '오디오',
    '팟캐스트',
    '오디오북',
    'ott',
    '플레이어',
    '로파이',
    'lofi',
    'spotify',
  ],
  outdoor: ['공연', '콘서트', '티켓', '전시', '좌석', '예매', '페스티벌', '뮤지컬'],
  hr: [
    'hr',
    '근태',
    '연차',
    '휴가',
    '전자결재',
    '인트라넷',
    '채용',
    'ats',
    '면접',
    '조직도',
    'okr',
  ],
  public: ['공공', '민원', '정부', '지자체', '대학교', '학사', '수강신청', '기부', 'ngo', '비영리'],
  smarthome: ['스마트홈', 'iot', '월패드', '온도', '전력', '가전제어'],
  portfolio: [
    '포트폴리오',
    '이력서',
    'cv',
    '에이전시',
    '프리랜서',
    '외주',
    '견적서',
    '명함',
    '링크인바이오',
    '미디어키트',
  ],
  event: ['컨퍼런스', '웨비나', '세미나', '사전예약', 'waitlist', '프로모션', '바이럴'],
  saas: [
    'saas',
    'b2b',
    'crm',
    '어드민',
    '대시보드',
    '매출분석',
    '구독관리',
    '인보이스',
    'seo',
    '단축링크',
  ],
};

const TABLET_HINTS = [
  '태블릿',
  '키오스크',
  '포스',
  'pos',
  'kiosk',
  'ipad',
  '아이패드',
  'tablet',
  '월패드',
];
const EXPLICIT_MOBILE_HINTS = [
  '모바일',
  '어플',
  '아이폰',
  'ios',
  '안드로이드',
  'mobile',
  '390',
  '청첩장',
];
const EXPLICIT_DESKTOP_HINTS = [
  '웹앱',
  'webapp',
  'web app',
  '데스크톱',
  '웹사이트',
  '웹',
  '포털',
  '랜딩',
  '페이지',
  '대시보드',
  '어드민',
  '인트라넷',
  '콘솔',
  '워크벤치',
];

const WEBAPP_COLLAB_HINTS = [
  '채팅',
  '메신저',
  '슬랙',
  '디스코드',
  '이메일',
  '메일',
  '인박스',
  '캘린더',
  '타임블록',
  '포모도로',
  '북마크',
  '저널',
  '노션',
  '트리아지',
  '스케줄러',
  '회고',
  '미팅예약',
  'slack',
  'discord',
  'notion',
  'calendar',
  'pomodoro',
  'readwise',
];
const WEBAPP_STUDIO_HINTS = [
  '화이트보드',
  '폼빌더',
  '설문',
  '영상편집',
  '숏폼',
  '슬라이드',
  '피치덱',
  '뉴스레터',
  '디자인토큰',
  'sql',
  'postman',
  'api클라이언트',
  '로그',
  '자동화',
  '에디터',
  '빌더',
  '편집기',
  'miro',
  'figma',
  'tally',
  'capcut',
  'supabase',
  'n8n',
];
const WEBAPP_AI_HINTS = [
  '바이브코딩',
  '노트북',
  '회의록',
  '녹음',
  '전사',
  '챗봇',
  '코파일럿',
  '번역',
  '요약',
  'bolt',
  'v0',
  'lovable',
  'notebooklm',
  '클로바노트',
];
const DASHBOARD_HINTS = [
  '대시보드',
  '어드민',
  '관리자',
  '통계',
  '분석',
  'crm',
  '칸반',
  '인트라넷',
  '근태',
  '결재',
  'admin',
  'dashboard',
];
const DOCS_HINTS = ['문서', '위키', '가이드', '핸드북', 'api 문서', 'docs', 'wiki'];
const COMMERCE_HINTS = [
  '쇼핑몰',
  '스토어',
  '상세페이지',
  '판매',
  '커머스',
  '결제',
  '장바구니',
  '마켓',
  '중고',
  '펀딩',
  'shop',
  'store',
];
const BOOKING_HINTS = [
  '예약',
  '병원',
  '동물병원',
  '필라테스',
  '카페',
  '숙소',
  '살롱',
  '미용실',
  '클래스',
  '상담',
  '변호사',
  '웨이팅',
  'booking',
];
const PORTFOLIO_HINTS = [
  '포트폴리오',
  '이력서',
  '에이전시',
  '명함',
  '링크',
  '외주',
  'portfolio',
  'cv',
];
const DARK_HINTS = [
  '다크',
  '어둡',
  '블랙',
  '테크',
  '고급',
  '럭셔리',
  '이스포츠',
  'e스포츠',
  '게임',
  'dark',
  'black',
];
const WARM_HINTS = [
  '따뜻',
  '감성',
  '베이지',
  '카페',
  '에디토리얼',
  '내추럴',
  '웨딩',
  'warm',
  'minimal',
];
const MULTI_HINTS = ['플로우', '멀티', '여러', '전체', '풀', '로그인', '결제까지', 'flow'];

const PURE_CHOSEONG_TOKEN = /^[ㄱ-ㅎ]{2,}$/;

/** Turns raw user prompt into a crisp UI headline (without awkward command suffixes). */
function deriveUserHeadline(raw: string, fallback: string): string {
  const cleaned = raw
    .replace(/['"「『][^'"」』]{2,20}['"」』]/g, '')
    .replace(/(만들어\s*줘|만들어줘|제작해\s*줘|디자인해\s*줘|추천해\s*줘|보여\s*줘|해줘)\s*$/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (cleaned.length < 4) return fallback;
  return cleaned.length > 38 ? `${cleaned.slice(0, 38).trim()}…` : cleaned;
}

function parseKoreanPrompt(
  prompt: string,
  explicitDevice: 'auto' | 'desktop' | 'tablet' | 'mobile' = 'auto',
  brandKit?: Partial<BrandKitConfig>,
): ParsedIntent {
  const raw = prompt.trim();
  const lower = raw.toLowerCase();
  const compact = lower.replace(/\s+/g, '');
  const tokens = raw.split(/\s+/).filter(Boolean);
  const choseongTokens = tokens.filter((t) => PURE_CHOSEONG_TOKEN.test(t));

  // Match industry via exact weighted keywords + synonyms, and chosung ONLY when user typed chosung!
  let bestIndustry = brandKit?.industryId ?? 'saas';
  let bestScore = 0;

  for (const pack of INDUSTRY_CONTENT_PACKS) {
    let score = 0;
    const allKeywords = [...pack.keywords, ...(EXTRA_INDUSTRY_SYNONYMS[pack.id] ?? [])];
    const seenKw = new Set<string>();

    for (const kw of allKeywords) {
      const kLower = kw.toLowerCase();
      if (seenKw.has(kLower)) continue;
      seenKw.add(kLower);

      const kCompact = kLower.replace(/\s+/g, '');
      const weight = kCompact.length >= 4 ? 5 : kCompact.length >= 3 ? 4 : 3;

      if (lower.includes(kLower) || (kCompact.length >= 3 && compact.includes(kCompact))) {
        score += weight;
      }

      // Only match chosung if the user explicitly typed chosung letters (e.g. "ㅋㅍ", "ㅂㅇㅂㅋㄷ")
      if (choseongTokens.length > 0) {
        const kwCho = getChoseong(kw).replace(/\s+/g, '');
        if (
          kwCho.length >= 2 &&
          choseongTokens.some((ct) => kwCho.includes(ct) || ct.includes(kwCho))
        ) {
          score += 4;
        }
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestIndustry = pack.id;
    }
  }

  // Clear, non-conflicting device resolution
  const isTabletHint = TABLET_HINTS.some((h) => lower.includes(h));
  const hasExplicitMobile = EXPLICIT_MOBILE_HINTS.some((h) => lower.includes(h));
  const hasExplicitDesktop = EXPLICIT_DESKTOP_HINTS.some((h) => lower.includes(h));
  const hasStandaloneApp =
    /(?:^|[\s·,])앱(?=$|[\s·,]|으로|을|이|은|의|에)/.test(lower) ||
    /(?:모바일|아이폰|안드로이드)\s*앱/.test(lower) ||
    (!lower.includes('웹앱') && lower.endsWith('앱')) ||
    (/\bapp\b/.test(lower) && !lower.includes('web app'));

  const device: 'desktop' | 'tablet' | 'mobile' =
    explicitDevice !== 'auto'
      ? explicitDevice
      : isTabletHint
        ? 'tablet'
        : hasExplicitMobile
          ? 'mobile'
          : hasExplicitDesktop
            ? 'desktop'
            : hasStandaloneApp
              ? 'mobile'
              : 'desktop';

  let goal: ParsedGoal = device === 'tablet' ? 'kiosk' : device === 'mobile' ? 'app' : 'landing';

  if (device === 'tablet' || isTabletHint) {
    goal = 'kiosk';
  } else if (device === 'desktop') {
    const wantsLanding =
      lower.includes('랜딩') ||
      lower.includes('소개') ||
      lower.includes('홍보') ||
      lower.includes('사전예약');

    if (WEBAPP_AI_HINTS.some((h) => lower.includes(h)) && !wantsLanding) {
      goal = 'webapp-ai';
    } else if (
      (WEBAPP_STUDIO_HINTS.some((h) => lower.includes(h)) || bestIndustry === 'creative-tool') &&
      !wantsLanding
    ) {
      goal = 'webapp-studio';
    } else if (
      (WEBAPP_COLLAB_HINTS.some((h) => lower.includes(h)) ||
        bestIndustry === 'productivity' ||
        bestIndustry === 'collab-chat') &&
      !wantsLanding
    ) {
      goal = 'webapp-collab';
    } else if (DOCS_HINTS.some((h) => lower.includes(h))) {
      goal = 'docs';
    } else if (DASHBOARD_HINTS.some((h) => lower.includes(h)) || bestIndustry === 'hr') {
      goal = 'dashboard';
    } else if (COMMERCE_HINTS.some((h) => lower.includes(h))) {
      goal = 'commerce';
    } else if (PORTFOLIO_HINTS.some((h) => lower.includes(h))) {
      goal = 'portfolio';
    } else if (BOOKING_HINTS.some((h) => lower.includes(h))) {
      goal = 'booking';
    } else if (lower.includes('웹앱') || lower.includes('webapp') || lower.includes('web app')) {
      goal =
        bestIndustry === 'ai'
          ? 'webapp-ai'
          : bestIndustry === 'devtools'
            ? 'webapp-studio'
            : 'webapp-collab';
    }
  } else {
    // Mobile: refine goal so commerce/booking/portfolio stay accurate for secondary screens
    if (COMMERCE_HINTS.some((h) => lower.includes(h))) goal = 'commerce';
    else if (PORTFOLIO_HINTS.some((h) => lower.includes(h))) goal = 'portfolio';
    else if (BOOKING_HINTS.some((h) => lower.includes(h))) goal = 'booking';
    else goal = 'app';
  }

  const preferDark = DARK_HINTS.some((h) => lower.includes(h)) || bestIndustry === 'gaming';
  const preferWarm = WARM_HINTS.some((h) => lower.includes(h)) || bestIndustry === 'wedding';
  const multiScreen = MULTI_HINTS.some((h) => lower.includes(h)) || device === 'mobile';

  // Extract quoted brand name; only respect explicit brandKit.brandName if user typed one
  const quoteMatch = raw.match(/['"「『]([^'"」』]{2,20})['"」』]/);
  const pack = getIndustryContentPack(bestIndustry);
  const explicitBrand = brandKit?.brandName?.trim() || quoteMatch?.[1]?.trim() || '';
  const brandName = explicitBrand || pack.brandSample;

  return {
    rawPrompt: raw,
    userHeadline: deriveUserHeadline(raw, pack.headline),
    industryId: bestIndustry,
    device,
    goal,
    preferDark,
    preferWarm,
    brandName,
    hasExplicitBrand: explicitBrand.length > 0,
    multiScreen,
  };
}

function buildMobileVariations(industryId: string, goal: ParsedGoal): string[][] {
  if (industryId === 'fintech') {
    return [
      ['sec-nav-top', 'sec-hero-fintech', 'sec-mob-fintech-budget', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-hero-fintech', 'sec-mob-fintech-tx', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-kpi-4row', 'sec-app-subscription-cashflow', 'sec-mob-bottom-tabs'],
      ['sec-mob-onboarding-swipe', 'sec-hero-fintech', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'cafe') {
    return [
      ['sec-nav-top', 'sec-store-header', 'sec-food-menu-reserve', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-store-header', 'sec-local-waiting-hours', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-commerce-loyalty-stamp', 'sec-food-menu-reserve', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-mob-delivery-track', 'sec-store-header', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'clinic') {
    return [
      ['sec-nav-top', 'sec-health-booking', 'sec-local-waiting-hours', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-feature-video-call-demo', 'sec-health-booking', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-kpi-4row', 'sec-health-booking', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-time-slot-booking', 'sec-faq-accordion', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'fitness' || industryId === 'outdoor') {
    return [
      ['sec-nav-top', 'sec-mob-habit-wellness', 'sec-time-slot-booking', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-hero-edu-streak', 'sec-time-slot-booking', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-mob-habit-wellness', 'sec-pricing-paywall', 'sec-mob-bottom-tabs'],
      ['sec-mob-onboarding-swipe', 'sec-mob-habit-wellness', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'edtech') {
    return [
      ['sec-nav-top', 'sec-hero-edu-streak', 'sec-mob-quiz-flash', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-course-curriculum', 'sec-mob-quiz-flash', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-mob-ai-voice-gen', 'sec-hero-edu-streak', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-hero-edu-streak', 'sec-chart-heatmap-leader', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'travel') {
    return [
      ['sec-nav-top', 'sec-travel-flight-itinerary', 'sec-travel-stay-map', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-tabs-filter-bar', 'sec-travel-stay-map', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-feature-carousel', 'sec-travel-flight-itinerary', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-travel-stay-map', 'sec-reviews-comments', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'ai') {
    return [
      ['sec-nav-top', 'sec-mob-ai-voice-gen', 'sec-ai-workspace-split', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-vibe-chat-stream', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-notebook-qa', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-meeting-transcript', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'productivity') {
    return [
      ['sec-nav-top', 'sec-app-pomodoro-hub', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-calendar-week', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-second-brain', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-bookmark-reader', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'collab-chat') {
    return [
      ['sec-nav-top', 'sec-app-slack-chat', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-mail-reader-stage', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-cal-booking', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-loom-video-review', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'creative-tool') {
    return [
      ['sec-nav-top', 'sec-app-form-builder', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-ai-writing-stage', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-music-catalog', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-resume-builder', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'pet') {
    return [
      ['sec-nav-top', 'sec-pet-care-hub', 'sec-time-slot-booking', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-pet-care-hub', 'sec-mob-stories-feed', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-pet-care-hub', 'sec-local-waiting-hours', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-mob-habit-wellness', 'sec-pet-care-hub', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'wedding') {
    return [
      ['sec-hero-wedding-cover', 'sec-wedding-rsvp-map', 'sec-media-gallery-showcase'],
      ['sec-hero-wedding-cover', 'sec-feature-carousel', 'sec-wedding-rsvp-map'],
      ['sec-hero-wedding-cover', 'sec-feature-brand-timeline', 'sec-wedding-rsvp-map'],
      ['sec-hero-wedding-cover', 'sec-wedding-rsvp-map', 'sec-footer-qr-link'],
    ];
  }
  if (industryId === 'legal') {
    return [
      ['sec-nav-top', 'sec-legal-consult-hub', 'sec-faq-accordion', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-time-slot-booking', 'sec-legal-consult-hub', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-legal-consult-hub', 'sec-contact-form', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-hero-split', 'sec-legal-consult-hub', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'mobility') {
    return [
      ['sec-nav-top', 'sec-mob-ev-mobility', 'sec-logistics-fleet-map', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-mob-delivery-track', 'sec-mob-ev-mobility', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-mob-ev-mobility', 'sec-pricing-paywall', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-kpi-4row', 'sec-mob-ev-mobility', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'gaming') {
    return [
      ['sec-nav-top', 'sec-gaming-bracket-stream', 'sec-mob-bottom-tabs'],
      [
        'sec-nav-top',
        'sec-gaming-bracket-stream',
        'sec-chart-heatmap-leader',
        'sec-mob-bottom-tabs',
      ],
      ['sec-nav-top', 'sec-hero-countdown', 'sec-gaming-bracket-stream', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-mob-stories-feed', 'sec-gaming-bracket-stream', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'smarthome') {
    return [
      ['sec-nav-top', 'sec-smarthome-control', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-kpi-4row', 'sec-smarthome-control', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-smarthome-control', 'sec-mob-music-iot', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-mob-habit-wellness', 'sec-smarthome-control', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'public') {
    return [
      ['sec-nav-top', 'sec-public-portal-cards', 'sec-faq-accordion', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-ngo-donation-grid', 'sec-public-portal-cards', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-public-portal-cards', 'sec-contact-form', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-kpi-4row', 'sec-public-portal-cards', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'hr') {
    return [
      ['sec-nav-top', 'sec-hr-attendance-leave', 'sec-work-okr-meetings', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-kpi-4row', 'sec-hr-attendance-leave', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-work-okr-meetings', 'sec-hr-org-candidates', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-hr-attendance-leave', 'sec-cloud-files-activity', 'sec-mob-bottom-tabs'],
    ];
  }
  if (industryId === 'media-ott') {
    return [
      ['sec-nav-top', 'sec-mob-music-iot', 'sec-pricing-paywall', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-app-music-catalog', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-media-gallery-showcase', 'sec-pricing-paywall', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-feature-carousel', 'sec-mob-music-iot', 'sec-mob-bottom-tabs'],
    ];
  }
  if (goal === 'commerce' || industryId === 'commerce' || industryId === 'beauty') {
    return [
      ['sec-nav-top', 'sec-tabs-filter-bar', 'sec-commerce-pdp-variants', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-feature-carousel', 'sec-commerce-detail-buy', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-hero-live-commerce', 'sec-commerce-pdp-variants', 'sec-mob-bottom-tabs'],
      ['sec-nav-top', 'sec-commerce-loyalty-stamp', 'sec-commerce-grid', 'sec-mob-bottom-tabs'],
    ];
  }
  if (goal === 'portfolio') {
    return [
      ['sec-hero-editorial-profile', 'sec-feature-3cards', 'sec-footer-qr-link'],
      ['sec-hero-editorial-profile', 'sec-media-gallery-showcase', 'sec-contact-form'],
      ['sec-hero-editorial-profile', 'sec-feature-brand-timeline', 'sec-footer-qr-link'],
      ['sec-nav-top', 'sec-app-resume-builder', 'sec-footer-qr-link'],
    ];
  }
  return [
    ['sec-nav-top', 'sec-mob-stories-feed', 'sec-reviews-comments', 'sec-mob-bottom-tabs'],
    ['sec-nav-top', 'sec-hero-split', 'sec-feature-bento', 'sec-mob-bottom-tabs'],
    ['sec-nav-top', 'sec-mob-habit-wellness', 'sec-cta-banner', 'sec-mob-bottom-tabs'],
    ['sec-mob-onboarding-swipe', 'sec-feature-3cards', 'sec-mob-bottom-tabs'],
  ];
}

function buildSectionRecipesForVariant(
  intent: ParsedIntent,
  variantIndex: number,
  seed: number,
): DeclarativeScreenSpec[] {
  const { device, goal, industryId, multiScreen } = intent;
  const idx = (variantIndex + seed) % 4;

  // 1) Tablet / Kiosk / POS (1024px)
  if (device === 'tablet' || goal === 'kiosk') {
    const configs: DeclarativeScreenSpec[] = [
      {
        name: '태블릿 2단 POS 주문',
        route: '/kiosk',
        preset: 'tablet',
        width: 1024,
        layoutShell: industryId === 'smarthome' ? 'stack' : 'tablet-pos',
        shellConfig:
          industryId === 'smarthome'
            ? undefined
            : { rightRailComponent: 'commerce-kiosk-order-tray', rightRailWidth: 320 },
        sectionIds:
          industryId === 'smarthome'
            ? ['sec-nav-top', 'sec-smarthome-control', 'sec-feature-stats']
            : industryId === 'clinic'
              ? ['sec-nav-top', 'sec-health-booking', 'sec-local-waiting-hours']
              : ['sec-nav-top', 'sec-tabs-filter-bar', 'sec-kiosk-menu-tray'],
      },
      {
        name: '키오스크 스탬프 · 주문',
        route: '/kiosk',
        preset: 'tablet',
        width: 1024,
        layoutShell: 'stack',
        sectionIds:
          industryId === 'clinic'
            ? ['sec-nav-top', 'sec-local-waiting-hours', 'sec-health-booking']
            : ['sec-nav-top', 'sec-kiosk-menu-tray', 'sec-commerce-loyalty-stamp'],
      },
      {
        name: '태블릿 사이드바 워크스페이스',
        route: '/kiosk',
        preset: 'tablet',
        width: 1024,
        layoutShell: 'sidebar-left',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '전체 메뉴,인기 추천,스탬프·쿠폰,대기 현황,결제',
        },
        sectionIds: ['sec-nav-top', 'sec-kpi-4row', 'sec-commerce-grid'],
      },
      {
        name: '태블릿 2단 장바구니 POS',
        route: '/kiosk',
        preset: 'tablet',
        width: 1024,
        layoutShell: 'tablet-pos',
        shellConfig: { rightRailComponent: 'commerce-cart-summary', rightRailWidth: 320 },
        sectionIds: ['sec-nav-top', 'sec-tabs-filter-bar', 'sec-food-menu-reserve'],
      },
    ];
    const screens: DeclarativeScreenSpec[] = [configs[idx]];
    if (multiScreen) {
      screens.push({
        name: '결제 완료 영수증',
        route: '/receipt',
        preset: 'tablet',
        width: 1024,
        sectionIds: ['sec-nav-top', 'sec-sys-onboarding-receipt'],
      });
    }
    return screens;
  }

  // 2) Mobile App (390px) — 4 distinct structural layouts per industry!
  if (device === 'mobile') {
    const mobilePool = buildMobileVariations(industryId, goal);
    const coreMobile = mobilePool[idx % mobilePool.length];
    const screens: DeclarativeScreenSpec[] = [
      { name: '메인 홈', route: '/home', preset: 'mobile', sectionIds: coreMobile },
    ];
    if (multiScreen && industryId !== 'wedding') {
      screens.push(
        {
          name: goal === 'commerce' || goal === 'booking' ? '예약 · 결제' : '상세 · 탐색',
          route: goal === 'commerce' ? '/checkout' : '/detail',
          preset: 'mobile',
          sectionIds:
            goal === 'commerce'
              ? ['sec-nav-top', 'sec-commerce-checkout', 'sec-mob-bottom-tabs']
              : [
                  'sec-nav-top',
                  'sec-reviews-comments',
                  'sec-pricing-paywall',
                  'sec-mob-bottom-tabs',
                ],
        },
        {
          name: '로그인 · 시작',
          route: '/login',
          preset: 'mobile',
          sectionIds: ['sec-nav-top', 'sec-auth-social-consent'],
        },
      );
    }
    return screens;
  }

  // 3) Modern Interactive Web Apps (AI Canvas / Studio Workbench / 3-Pane Collab!)
  if (goal === 'webapp-ai') {
    const configs: DeclarativeScreenSpec[] = [
      {
        name: '바이브코딩 AI 빌더',
        route: '/builder',
        preset: 'desktop',
        layoutShell: 'ai-canvas',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '새 프로젝트,채팅 기록,컴포넌트,환경변수,배포',
          rightRailComponent: 'webapp-vibe-preview',
          rightRailWidth: 528,
        },
        sectionIds: ['sec-nav-top', 'sec-app-vibe-chat-stream'],
      },
      {
        name: 'AI 소스 리서치 노트북',
        route: '/notebook',
        preset: 'desktop',
        layoutShell: 'ai-canvas',
        shellConfig: {
          sidebarComponent: 'webapp-source-notebook',
          sidebarWidth: 248,
          rightRailComponent: 'webapp-ai-doc-canvas',
          rightRailWidth: 488,
        },
        sectionIds: ['sec-nav-top', 'sec-app-notebook-qa'],
      },
      {
        name: 'AI 회의록 전사 노트',
        route: '/meetings',
        preset: 'desktop',
        layoutShell: 'app-3pane',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '전체 녹음,주간 미팅,고객 인터뷰,액션 아이템,설정',
          middlePaneComponent: 'webapp-mail-list',
          middlePaneWidth: 304,
        },
        sectionIds: ['sec-nav-top', 'sec-app-meeting-transcript'],
      },
      {
        name: 'AI 챗봇 · 에이전트 빌더',
        route: '/agents',
        preset: 'desktop',
        layoutShell: 'studio-workbench',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '시뮬레이터,지식 소스,프롬프트,핸드오프,통계',
          rightRailComponent: 'webapp-prompt-presets',
          rightRailWidth: 264,
        },
        sectionIds: ['sec-nav-top', 'sec-app-chatbot-builder'],
      },
    ];
    const screens: DeclarativeScreenSpec[] = [configs[idx]];
    if (multiScreen) {
      screens.push({
        name: '배포 · 환경 설정',
        route: '/deploy',
        preset: 'desktop',
        layoutShell: 'sidebar-left',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '배포 이력,환경변수,도메인,토큰 비용',
        },
        sectionIds: ['sec-nav-top', 'sec-dev-deploy-health', 'sec-ai-rag-cost'],
      });
    }
    return screens;
  }

  if (goal === 'webapp-studio') {
    const configs: DeclarativeScreenSpec[] = [
      {
        name: '화이트보드 · 협업 캔버스',
        route: '/board',
        preset: 'desktop',
        layoutShell: 'studio-workbench',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '프레임,포스트잇,도형,템플릿,코멘트,공유',
          rightRailComponent: 'webapp-inspector-panel',
          rightRailWidth: 264,
        },
        sectionIds: ['sec-nav-top', 'sec-app-whiteboard-stage'],
      },
      {
        name: '노코드 폼 · 빌더 스튜디오',
        route: '/editor',
        preset: 'desktop',
        layoutShell: 'studio-workbench',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '블록 추가,조건 분기,디자인 테마,응답 리포트,공유',
          rightRailComponent: 'webapp-inspector-panel',
          rightRailWidth: 264,
        },
        sectionIds: ['sec-nav-top', 'sec-app-form-builder'],
      },
      {
        name: '멀티트랙 영상 · 슬라이드 편집기',
        route: '/studio',
        preset: 'desktop',
        layoutShell: 'studio-workbench',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '미디어,AI 자막,오디오,효과,내보내기',
          rightRailComponent: 'webapp-inspector-panel',
          rightRailWidth: 264,
          bottomDockComponent: 'webapp-video-timeline',
          bottomDockHeight: 168,
        },
        sectionIds: ['sec-nav-top', 'sec-app-ai-video-stage'],
      },
      {
        name: 'SQL · API 개발 워크벤치',
        route: '/workbench',
        preset: 'desktop',
        layoutShell: 'ide-workbench',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarComponent: 'data-tree-view',
          rightRailComponent: 'dev-env-vars-panel',
          rightRailWidth: 304,
        },
        sectionIds: ['sec-nav-top', 'sec-app-sql-table'],
      },
    ];
    const screens: DeclarativeScreenSpec[] = [configs[idx]];
    if (multiScreen) {
      screens.push({
        name: '내 프로젝트 목록',
        route: '/projects',
        preset: 'desktop',
        layoutShell: 'sidebar-left',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '최근 파일,공유 프로젝트,템플릿,내보내기',
        },
        sectionIds: ['sec-nav-top', 'sec-kpi-4row', 'sec-data-table'],
      });
    }
    return screens;
  }

  if (goal === 'webapp-collab') {
    const configs: DeclarativeScreenSpec[] = [
      {
        name: '팀 채널 채팅 · 스레드',
        route: '/channels',
        preset: 'desktop',
        layoutShell: 'app-3pane',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '인박스,# general,# product-launch,DM,파일함',
          rightRailComponent: 'webapp-thread-inspector',
          rightRailWidth: 272,
        },
        sectionIds: ['sec-nav-top', 'sec-app-slack-chat'],
      },
      {
        name: '주간 타임블록 캘린더',
        route: '/calendar',
        preset: 'desktop',
        layoutShell: 'app-3pane',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '오늘 집중,주간 타임블록,할 일,미팅 링크,설정',
          rightRailComponent: 'webapp-thread-inspector',
          rightRailWidth: 272,
        },
        sectionIds: ['sec-nav-top', 'sec-app-calendar-week'],
      },
      {
        name: '노션형 멀티뷰 DB',
        route: '/database',
        preset: 'desktop',
        layoutShell: 'sidebar-left',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '프로젝트 DB,문서 위키,캘린더,북마크,설정',
        },
        sectionIds: ['sec-nav-top', 'sec-app-notion-db-views'],
      },
      {
        name: '포모도로 집중 · 사운드 앱',
        route: '/focus',
        preset: 'desktop',
        layoutShell: 'player-app',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '집중 타이머,오늘 루틴,사운드 믹서,주간 리포트',
          bottomDockComponent: 'media-audio-player',
          bottomDockHeight: 112,
        },
        sectionIds: ['sec-nav-top', 'sec-app-pomodoro-hub'],
      },
    ];
    const screens: DeclarativeScreenSpec[] = [configs[idx]];
    if (multiScreen) {
      screens.push({
        name: '워크스페이스 설정',
        route: '/settings',
        preset: 'desktop',
        layoutShell: 'sidebar-left',
        shellConfig: {
          sidebarWorkspace: intent.brandName,
          sidebarItems: '일반 설정,팀 멤버,알림,결제 플랜',
        },
        sectionIds: ['sec-nav-top', 'sec-settings-billing'],
      });
    }
    return screens;
  }

  // 4) Desktop Docs / Wiki (3-Column TOC Shell!)
  if (goal === 'docs') {
    const isToc = idx % 2 === 0;
    return [
      {
        name: '문서 · 가이드 위키',
        route: '/docs',
        preset: 'desktop',
        layoutShell: isToc ? 'docs-toc' : 'sidebar-left',
        shellConfig: {
          sidebarWorkspace: `${intent.brandName} Docs`,
          sidebarComponent: 'data-tree-view',
          rightRailComponent: isToc ? 'nav-toc' : undefined,
        },
        sectionIds: [
          'sec-nav-top',
          'sec-docs-editor-wiki',
          idx === 1
            ? 'sec-dev-schema-env'
            : idx === 2
              ? 'sec-dev-api-terminal'
              : 'sec-changelog-updates',
          'sec-faq-accordion',
        ],
      },
    ];
  }

  // 5) Desktop Variants (4 genuinely distinct structural compositions + Multi-Shell Layouts!)
  const heroPool = [
    'sec-hero-split',
    'sec-hero-centered',
    'sec-hero-marquee-launch',
    'sec-hero-video',
  ];

  const midPool = (() => {
    if (goal === 'dashboard') {
      if (industryId === 'hr') {
        return [
          ['sec-page-header-actions', 'sec-hr-attendance-leave', 'sec-work-okr-meetings'],
          ['sec-page-header-actions', 'sec-hr-org-candidates', 'sec-data-table'],
          [
            'sec-page-header-actions',
            'sec-kpi-4row',
            'sec-hr-attendance-leave',
            'sec-cloud-files-activity',
          ],
          ['sec-page-header-actions', 'sec-work-okr-meetings', 'sec-billing-invoice-quota'],
        ];
      }
      if (industryId === 'fintech') {
        return [
          ['sec-page-header-actions', 'sec-kpi-4row', 'sec-app-subscription-cashflow'],
          ['sec-page-header-actions', 'sec-trade-orderbook-desk', 'sec-trade-portfolio'],
          ['sec-page-header-actions', 'sec-chart-cohort-waterfall', 'sec-billing-invoice-quota'],
          ['sec-page-header-actions', 'sec-kpi-4row', 'sec-chart-area-donut', 'sec-data-table'],
        ];
      }
      return [
        ['sec-page-header-actions', 'sec-kpi-4row', 'sec-chart-area-donut', 'sec-data-table'],
        [
          'sec-page-header-actions',
          'sec-kpi-4row',
          'sec-chart-cohort-waterfall',
          'sec-saas-kanban',
        ],
        [
          'sec-page-header-actions',
          'sec-crm-sales-cards',
          'sec-chart-radar-scatter',
          'sec-data-table',
        ],
        [
          'sec-page-header-actions',
          'sec-kpi-4row',
          'sec-chart-sla-uptime',
          'sec-billing-invoice-quota',
        ],
      ];
    }
    if (goal === 'commerce') {
      return [
        [
          'sec-hero-split',
          'sec-commerce-grid',
          'sec-commerce-loyalty-stamp',
          'sec-footer-cta-combo',
        ],
        [
          'sec-feature-carousel',
          'sec-commerce-pdp-variants',
          'sec-commerce-spec-compare',
          'sec-footer-standard',
        ],
        [
          'sec-hero-live-commerce',
          'sec-commerce-grid',
          'sec-reviews-comments',
          'sec-faq-accordion',
        ],
        [
          'sec-hero-countdown',
          'sec-commerce-grid',
          'sec-pricing-coupon-combo',
          'sec-footer-cta-combo',
        ],
      ];
    }
    if (goal === 'booking') {
      const domainSec =
        industryId === 'cafe'
          ? 'sec-food-menu-reserve'
          : industryId === 'clinic'
            ? 'sec-health-booking'
            : industryId === 'pet'
              ? 'sec-pet-care-hub'
              : industryId === 'legal'
                ? 'sec-legal-consult-hub'
                : industryId === 'wedding'
                  ? 'sec-wedding-rsvp-map'
                  : industryId === 'travel'
                    ? 'sec-travel-stay-map'
                    : industryId === 'estate'
                      ? 'sec-estate-showcase'
                      : 'sec-time-slot-booking';
      return [
        ['sec-hero-split', domainSec, 'sec-local-waiting-hours', 'sec-footer-standard'],
        ['sec-store-header', domainSec, 'sec-pricing-3tier', 'sec-faq-accordion'],
        ['sec-feature-carousel', domainSec, 'sec-testimonials', 'sec-footer-cta-combo'],
        ['sec-hero-centered', domainSec, 'sec-feature-steps', 'sec-contact-form'],
      ];
    }
    if (goal === 'portfolio') {
      return [
        [
          'sec-hero-editorial-profile',
          'sec-feature-3cards',
          'sec-testimonials',
          'sec-contact-form',
        ],
        [
          'sec-hero-centered',
          'sec-media-gallery-showcase',
          'sec-feature-stats',
          'sec-footer-cta-combo',
        ],
        [
          'sec-hero-editorial-profile',
          'sec-feature-brand-timeline',
          'sec-pricing-3tier',
          'sec-contact-form',
        ],
        [
          'sec-hero-split',
          'sec-feature-team-grid',
          'sec-feature-press-trust',
          'sec-footer-qr-link',
        ],
      ];
    }
    if (industryId === 'pet') {
      return [
        ['sec-hero-split', 'sec-pet-care-hub', 'sec-pricing-3tier', 'sec-footer-cta-combo'],
        [
          'sec-hero-app-download',
          'sec-pet-care-hub',
          'sec-reviews-comments',
          'sec-footer-standard',
        ],
        ['sec-hero-centered', 'sec-pet-care-hub', 'sec-faq-accordion', 'sec-footer-standard'],
        [
          'sec-hero-marquee-launch',
          'sec-pet-care-hub',
          'sec-commerce-loyalty-stamp',
          'sec-footer-cta-combo',
        ],
      ];
    }
    if (industryId === 'legal') {
      return [
        [
          'sec-hero-split',
          'sec-legal-consult-hub',
          'sec-feature-press-trust',
          'sec-footer-standard',
        ],
        ['sec-hero-centered', 'sec-legal-consult-hub', 'sec-feature-team-grid', 'sec-contact-form'],
        ['sec-hero-split', 'sec-legal-consult-hub', 'sec-faq-accordion', 'sec-footer-cta-combo'],
        ['sec-hero-centered', 'sec-feature-stats', 'sec-legal-consult-hub', 'sec-footer-standard'],
      ];
    }
    if (industryId === 'wedding') {
      return [
        ['sec-hero-wedding-cover', 'sec-wedding-rsvp-map', 'sec-media-gallery-showcase'],
        ['sec-hero-wedding-cover', 'sec-feature-brand-timeline', 'sec-wedding-rsvp-map'],
        ['sec-hero-editorial-profile', 'sec-wedding-rsvp-map', 'sec-footer-qr-link'],
        ['sec-hero-wedding-cover', 'sec-wedding-rsvp-map', 'sec-contact-form'],
      ];
    }
    if (industryId === 'gaming') {
      return [
        [
          'sec-hero-marquee-launch',
          'sec-gaming-bracket-stream',
          'sec-feature-stats',
          'sec-footer-cta-combo',
        ],
        ['sec-hero-video', 'sec-gaming-bracket-stream', 'sec-pricing-3tier', 'sec-footer-standard'],
        [
          'sec-hero-split',
          'sec-gaming-bracket-stream',
          'sec-reviews-comments',
          'sec-footer-standard',
        ],
        ['sec-hero-countdown', 'sec-gaming-bracket-stream', 'sec-footer-cta-combo'],
      ];
    }
    if (industryId === 'public') {
      return [
        [
          'sec-hero-centered',
          'sec-public-portal-cards',
          'sec-faq-accordion',
          'sec-footer-standard',
        ],
        [
          'sec-hero-split',
          'sec-public-portal-cards',
          'sec-ngo-donation-grid',
          'sec-footer-standard',
        ],
        [
          'sec-page-header-actions',
          'sec-public-portal-cards',
          'sec-data-table',
          'sec-footer-standard',
        ],
        ['sec-hero-centered', 'sec-public-portal-cards', 'sec-contact-form', 'sec-footer-standard'],
      ];
    }
    if (industryId === 'mobility') {
      return [
        [
          'sec-hero-split',
          'sec-mob-ev-mobility',
          'sec-logistics-fleet-map',
          'sec-footer-cta-combo',
        ],
        [
          'sec-hero-app-download',
          'sec-mob-ev-mobility',
          'sec-feature-stats',
          'sec-footer-standard',
        ],
        [
          'sec-hero-centered',
          'sec-logistics-fleet-map',
          'sec-pricing-calc-combo',
          'sec-footer-standard',
        ],
        [
          'sec-hero-marquee-launch',
          'sec-mob-ev-mobility',
          'sec-faq-accordion',
          'sec-footer-cta-combo',
        ],
      ];
    }
    if (industryId === 'edtech') {
      return [
        ['sec-hero-split', 'sec-course-curriculum', 'sec-pricing-3tier', 'sec-footer-cta-combo'],
        [
          'sec-hero-centered',
          'sec-hero-edu-streak',
          'sec-course-curriculum',
          'sec-footer-standard',
        ],
        ['sec-hero-marquee-launch', 'sec-feature-stats', 'sec-testimonials', 'sec-faq-accordion'],
        [
          'sec-hero-video',
          'sec-course-curriculum',
          'sec-pricing-calc-combo',
          'sec-footer-standard',
        ],
      ];
    }
    if (industryId === 'community') {
      return [
        [
          'sec-newsletter-box',
          'sec-community-feed',
          'sec-feature-editorial',
          'sec-footer-standard',
        ],
        [
          'sec-hero-centered',
          'sec-community-feed',
          'sec-chart-heatmap-leader',
          'sec-footer-cta-combo',
        ],
        ['sec-hero-split', 'sec-feature-3cards', 'sec-community-feed', 'sec-footer-standard'],
        [
          'sec-hero-marquee-launch',
          'sec-community-feed',
          'sec-pricing-3tier',
          'sec-footer-standard',
        ],
      ];
    }
    return [
      [
        heroPool[0],
        'sec-logo-cloud',
        'sec-feature-bento',
        'sec-pricing-3tier',
        'sec-footer-cta-combo',
      ],
      [
        heroPool[1],
        'sec-feature-integrations',
        'sec-pricing-calc-combo',
        'sec-testimonials',
        'sec-footer-standard',
      ],
      [
        heroPool[2],
        'sec-feature-editorial',
        'sec-pricing-comparison',
        'sec-faq-accordion',
        'sec-footer-standard',
      ],
      [
        industryId === 'ai' ? 'sec-ai-workflow-hitl' : heroPool[3],
        'sec-feature-bento',
        'sec-feature-press-trust',
        'sec-footer-cta-combo',
      ],
    ];
  })();

  const navSec =
    idx === 1
      ? 'sec-nav-announce-top'
      : goal === 'dashboard'
        ? 'sec-nav-workspace-bar'
        : 'sec-nav-top';
  const mainSections = [navSec, ...midPool[idx % midPool.length]];

  const desktopShell: ScreenLayoutShell =
    goal === 'dashboard'
      ? idx === 0
        ? 'sidebar-left'
        : idx === 1
          ? 'icon-rail'
          : idx === 2
            ? 'sidebar-left'
            : 'stack'
      : goal === 'commerce' && idx === 0
        ? 'facet-sidebar'
        : 'stack';

  const screens: DeclarativeScreenSpec[] = [
    {
      name: goal === 'dashboard' ? '메인 대시보드' : '메인 홈',
      route: '/',
      preset: 'desktop',
      layoutShell: desktopShell,
      shellConfig:
        desktopShell === 'sidebar-left'
          ? {
              sidebarWorkspace: intent.brandName,
              sidebarItems:
                industryId === 'hr'
                  ? '홈 대시보드,근태·휴가,전자결재,조직도,채용,설정'
                  : '대시보드,분석 리포트,고객 관리,자동화,청구·설정',
            }
          : desktopShell === 'facet-sidebar'
            ? { sidebarComponent: 'commerce-facet-sidebar', sidebarWidth: 248 }
            : undefined,
      sectionIds: mainSections,
    },
  ];

  if (multiScreen) {
    screens.push({
      name: '로그인 · 시작',
      route: '/login',
      preset: 'desktop',
      sectionIds: ['sec-nav-top', 'sec-auth-social-consent'],
    });
  }

  return screens;
}

/**
 * Stamps the user's real topic headline onto the entry artboard's primary visual hero/header
 * so every synthesized variant unmistakably reflects what the user actually wrote!
 */
function applyUserPromptHeadline(project: StudioProject, intent: ParsedIntent): void {
  if (intent.rawPrompt.length < 4) return;
  const entry = project.artboards[project.activeArtboardId];
  if (!entry) return;

  let stampedHeadline = false;
  for (const node of Object.values(entry.nodes)) {
    const t = node.componentType;
    if (
      !stampedHeadline &&
      (t === 'mkt-hero-split' || t === 'mkt-hero-centered' || t === 'mkt-hero-video')
    ) {
      node.props.headline = intent.userHeadline;
      stampedHeadline = true;
    } else if (!stampedHeadline && t === 'nav-page-header') {
      node.props.title = intent.userHeadline;
      stampedHeadline = true;
    } else if (t === 'webapp-vibe-preview') {
      node.props.appTitle = intent.userHeadline;
    } else if (
      t === 'webapp-whiteboard-canvas' ||
      t === 'webapp-form-canvas' ||
      t === 'webapp-notion-db'
    ) {
      node.props.title = intent.userHeadline;
    } else if (t === 'webapp-slide-stage') {
      node.props.slideTitle = intent.userHeadline;
    } else if (t === 'webapp-calendar-timegrid') {
      node.props.title = intent.userHeadline;
    } else if (t === 'webapp-pomodoro-timer') {
      node.props.task = intent.userHeadline;
    }
  }
}

/**
 * 1-Line Korean/English prompt -> 4 genuinely distinct, complete, immediately editable design variants in < 15ms.
 * Supports deterministic seed rotation ("다시 조합") across layouts, shells, surfaces, and 36 WCAG AA themes.
 */
export function synthesizeFourVariants(
  prompt: string,
  options?: SynthesizeOptions,
): SynthesizedVariant[] {
  const seed = Math.max(0, Math.floor(options?.seed ?? 0));
  const intent = parseKoreanPrompt(prompt, options?.device ?? 'auto', options?.brandKit);
  const pack = getIndustryContentPack(intent.industryId);

  // Curated theme pools per axis so `seed` ("다시 조합") rotates into fresh WCAG AA palettes!
  const primaryPool = [
    intent.preferDark ? 'raycast-obsidian' : pack.recommendedThemeId,
    'clean-saas',
    'cobalt-pro',
    'nordic-ice',
  ];
  const softPool = [
    intent.industryId === 'pet'
      ? 'pet-butter'
      : intent.industryId === 'wedding'
        ? 'wedding-ivory'
        : intent.industryId === 'creative-tool'
          ? 'figma-neutral'
          : intent.industryId === 'productivity'
            ? 'paper-studio'
            : intent.industryId === 'fitness' || intent.industryId === 'cafe' || intent.preferWarm
              ? 'matcha-calm'
              : intent.industryId === 'public'
                ? 'civic-kr'
                : 'fintech-crisp',
    'soft-bento',
    'edtech-fresh',
    'olive-wellness',
  ];
  const editorialPool = [
    intent.industryId === 'beauty'
      ? 'pastel-beauty'
      : intent.industryId === 'legal'
        ? 'legal-navy'
        : intent.industryId === 'productivity' || intent.industryId === 'collab-chat'
          ? 'paper-studio'
          : intent.industryId === 'saas' || intent.industryId === 'devtools'
            ? 'swiss-grid'
            : 'editorial-paper',
    'terracotta-craft',
    'notion-minimal',
    'seongsu-cafe',
  ];
  const darkPool = [
    intent.industryId === 'gaming'
      ? 'cyber-arena'
      : intent.industryId === 'mobility' || intent.industryId === 'smarthome'
        ? 'ev-electric'
        : intent.industryId === 'devtools'
          ? 'supabase-emerald'
          : intent.industryId === 'collab-chat' ||
              intent.industryId === 'creative-tool' ||
              intent.industryId === 'ai'
            ? 'raycast-obsidian'
            : 'midnight-slate',
    'linear-dark',
    'forest-night',
    'obsidian-gold',
  ];

  const surfaceCycle: SurfaceArchetype[] = [
    'clean-hairline',
    'soft-card',
    'editorial-paper',
    'glass-depth',
  ];

  const variantSpecs: Array<{
    key: string;
    label: string;
    subtitle: string;
    badge: string;
    themeId: string;
    surface: SurfaceArchetype;
  }> = [
    {
      key: 'A',
      label: 'A안 · 업종 정석 밸런스',
      subtitle: '가장 검증된 구조와 업종 맞춤 팔레트 조합',
      badge: '추천 정석',
      themeId: primaryPool[seed % primaryPool.length],
      surface: surfaceCycle[seed % surfaceCycle.length],
    },
    {
      key: 'B',
      label: 'B안 · 소프트 카드 트렌드',
      subtitle: '둥근 카드와 여유로운 여백으로 친근한 현대 UI',
      badge: '소프트 · 모던',
      themeId: softPool[seed % softPool.length],
      surface: surfaceCycle[(seed + 1) % surfaceCycle.length],
    },
    {
      key: 'C',
      label: 'C안 · 에디토리얼 감성',
      subtitle: '정돈된 지면과 직관적인 정보 위계 구성',
      badge: '감성 · 정돈',
      themeId: editorialPool[seed % editorialPool.length],
      surface: surfaceCycle[(seed + 2) % surfaceCycle.length],
    },
    {
      key: 'D',
      label: 'D안 · 다크 프로 임팩트',
      subtitle: '선명한 대비와 몰입감 있는 프리미엄 다크 무드',
      badge: '다크 · 프로',
      themeId: darkPool[seed % darkPool.length],
      surface: surfaceCycle[(seed + 3) % surfaceCycle.length],
    },
  ];

  return variantSpecs.map((spec, idx) => {
    const screens = buildSectionRecipesForVariant(intent, idx, seed);
    const entryShell: ScreenLayoutShell =
      screens[0]?.layoutShell ?? (intent.device === 'mobile' ? 'mobile-app' : 'stack');

    const bp: DeclarativeTemplateBlueprint = {
      id: `synth-${intent.industryId}-${spec.key.toLowerCase()}-s${seed}`,
      name: `${intent.brandName} (${spec.key})`,
      koName: `${intent.brandName} — ${spec.label}`,
      description: intent.rawPrompt || pack.tagline,
      badge: spec.badge,
      category:
        intent.device === 'tablet'
          ? 'tablet-kiosk'
          : intent.device === 'mobile'
            ? 'mobile'
            : intent.goal === 'webapp-collab'
              ? 'webapp-productivity'
              : intent.goal === 'webapp-studio'
                ? 'webapp-studio'
                : intent.goal === 'webapp-ai'
                  ? 'ai-dev'
                  : 'landing',
      industryId: intent.industryId,
      themePresetId: spec.themeId,
      surfaceArchetype: spec.surface,
      brandName: intent.brandName,
      screens,
    };

    const project = buildProjectFromBlueprint(bp, {
      ...options?.brandKit,
      brandName: intent.brandName,
      tagline: intent.rawPrompt.length > 6 ? intent.rawPrompt : pack.tagline,
      industryId: intent.industryId,
    });

    // Stamp user's actual prompt topic into the entry artboard's primary headline/title
    applyUserPromptHeadline(project, intent);
    if (!intent.hasExplicitBrand && intent.userHeadline.length >= 4) {
      project.name = `${intent.brandName} · ${intent.userHeadline.slice(0, 18)}`;
    }

    const theme = getThemePreset(spec.themeId);

    return {
      id: bp.id,
      label: spec.label,
      subtitle: spec.subtitle,
      badge: spec.badge,
      industryId: intent.industryId,
      industryLabel: `${pack.emoji} ${pack.label}`,
      goalLabel: GOAL_LABELS[intent.goal],
      shellLabel: SHELL_LABELS[entryShell],
      themeName: theme.koName,
      device: intent.device,
      brandName: intent.brandName,
      project,
    };
  });
}
