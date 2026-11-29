import { getChoseong } from 'es-hangul';
import { getIndustryContentPack, INDUSTRY_CONTENT_PACKS } from '@/engines/auto-apply/brandKit';
import {
  buildProjectFromBlueprint,
  type DeclarativeScreenSpec,
  type DeclarativeTemplateBlueprint,
} from '@/registry/templates/composeTemplate';
import { getThemePreset } from '@/registry/themes/presets';
import type { BrandKitConfig, StudioProject, SurfaceArchetype } from '@/types/studio';

export interface SynthesizedVariant {
  id: string;
  label: string;
  subtitle: string;
  badge: string;
  industryLabel: string;
  themeName: string;
  device: 'desktop' | 'tablet' | 'mobile';
  project: StudioProject;
}

interface ParsedIntent {
  industryId: string;
  device: 'desktop' | 'tablet' | 'mobile';
  goal:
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
  preferDark: boolean;
  preferWarm: boolean;
  brandName: string;
  multiScreen: boolean;
}

const MOBILE_HINTS = ['모바일', '어플', '아이폰', 'ios', '안드로이드', 'mobile', '390', '청첩장'];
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
  'slack',
  'discord',
  'notion',
  'calendar',
  'pomodoro',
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
  'miro',
  'figma',
  'tally',
  'capcut',
  'supabase',
];
const WEBAPP_AI_HINTS = [
  '바이브코딩',
  '노트북',
  '회의록',
  '녹음',
  '챗봇',
  '코파일럿',
  'bolt',
  'v0',
  'lovable',
  'notebooklm',
];
const TABLET_HINTS = ['태블릿', '키오스크', '포스', 'pos', 'kiosk', 'ipad', '아이패드', 'tablet'];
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
const DOCS_HINTS = ['문서', '위키', '노션', '가이드', '핸드북', 'api', 'docs', 'wiki'];
const COMMERCE_HINTS = [
  '쇼핑몰',
  '스토어',
  '상세페이지',
  '판매',
  '커머스',
  '결제',
  '장바구니',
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
  'booking',
];
const PORTFOLIO_HINTS = ['포트폴리오', '이력서', '에이전시', '명함', '링크', '소개', 'portfolio'];
const DARK_HINTS = [
  '다크',
  '어둡',
  '블랙',
  '모던',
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

function parseKoreanPrompt(
  prompt: string,
  explicitDevice: 'auto' | 'desktop' | 'tablet' | 'mobile' = 'auto',
  brandKit?: Partial<BrandKitConfig>,
): ParsedIntent {
  const raw = prompt.trim();
  const lower = raw.toLowerCase();
  const choseong = getChoseong(raw).replace(/\s+/g, '');

  // Match industry via keywords or choseong across all 25 Industry Content Packs
  let bestIndustry = brandKit?.industryId ?? 'saas';
  let bestScore = 0;

  for (const pack of INDUSTRY_CONTENT_PACKS) {
    let score = 0;
    for (const kw of pack.keywords) {
      if (lower.includes(kw.toLowerCase())) score += 3;
      const kwCho = getChoseong(kw).replace(/\s+/g, '');
      if (kwCho.length >= 2 && choseong.includes(kwCho)) score += 1;
    }
    if (score > bestScore) {
      bestScore = score;
      bestIndustry = pack.id;
    }
  }

  const isTabletHint = TABLET_HINTS.some((h) => lower.includes(h));
  const isWebAppHint =
    lower.includes('웹앱') ||
    lower.includes('webapp') ||
    lower.includes('web app') ||
    WEBAPP_COLLAB_HINTS.some((h) => lower.includes(h)) ||
    WEBAPP_STUDIO_HINTS.some((h) => lower.includes(h)) ||
    WEBAPP_AI_HINTS.some((h) => lower.includes(h));
  const isMobileHint =
    !isWebAppHint &&
    (MOBILE_HINTS.some((h) => lower.includes(h)) ||
      (lower.includes('앱') && !lower.includes('웹앱')) ||
      (/\bapp\b/.test(lower) && !lower.includes('web app')));
  const device: 'desktop' | 'tablet' | 'mobile' =
    explicitDevice !== 'auto'
      ? explicitDevice
      : isTabletHint
        ? 'tablet'
        : isMobileHint
          ? 'mobile'
          : 'desktop';

  let goal: ParsedIntent['goal'] =
    device === 'tablet' ? 'kiosk' : device === 'mobile' ? 'app' : 'landing';
  if (isTabletHint) goal = 'kiosk';
  else if (device === 'desktop' && WEBAPP_AI_HINTS.some((h) => lower.includes(h)))
    goal = 'webapp-ai';
  else if (
    device === 'desktop' &&
    (WEBAPP_STUDIO_HINTS.some((h) => lower.includes(h)) || bestIndustry === 'creative-tool')
  )
    goal = 'webapp-studio';
  else if (
    device === 'desktop' &&
    (WEBAPP_COLLAB_HINTS.some((h) => lower.includes(h)) ||
      bestIndustry === 'productivity' ||
      bestIndustry === 'collab-chat')
  )
    goal = 'webapp-collab';
  else if (DOCS_HINTS.some((h) => lower.includes(h))) goal = 'docs';
  else if (DASHBOARD_HINTS.some((h) => lower.includes(h)) || bestIndustry === 'hr')
    goal = 'dashboard';
  else if (COMMERCE_HINTS.some((h) => lower.includes(h))) goal = 'commerce';
  else if (PORTFOLIO_HINTS.some((h) => lower.includes(h))) goal = 'portfolio';
  else if (BOOKING_HINTS.some((h) => lower.includes(h))) goal = 'booking';

  const preferDark = DARK_HINTS.some((h) => lower.includes(h)) || bestIndustry === 'gaming';
  const preferWarm = WARM_HINTS.some((h) => lower.includes(h)) || bestIndustry === 'wedding';
  const multiScreen = MULTI_HINTS.some((h) => lower.includes(h)) || device === 'mobile';

  // Try extracting quoted or leading brand name
  const quoteMatch = raw.match(/['"「『]([^'"」』]{2,20})['"」』]/);
  const pack = getIndustryContentPack(bestIndustry);
  const brandName = brandKit?.brandName?.trim() || quoteMatch?.[1]?.trim() || pack.brandSample;

  return {
    industryId: bestIndustry,
    device,
    goal,
    preferDark,
    preferWarm,
    brandName,
    multiScreen,
  };
}

function buildSectionRecipesForVariant(
  intent: ParsedIntent,
  variantIndex: number,
): DeclarativeScreenSpec[] {
  const { device, goal, industryId, multiScreen } = intent;

  // 1) Tablet / Kiosk / POS (1024px)
  if (device === 'tablet' || goal === 'kiosk') {
    const isPos = variantIndex % 2 === 0;
    const coreTablet = (() => {
      if (industryId === 'smarthome') {
        return ['sec-nav-top', 'sec-smarthome-control', 'sec-feature-stats'];
      }
      if (industryId === 'clinic') {
        return ['sec-nav-top', 'sec-local-waiting-hours', 'sec-health-booking'];
      }
      return isPos
        ? ['sec-nav-top', 'sec-kiosk-menu-tray', 'sec-local-waiting-hours']
        : ['sec-nav-top', 'sec-kiosk-menu-tray', 'sec-commerce-loyalty-stamp'];
    })();

    const screens: DeclarativeScreenSpec[] = [
      {
        name: '태블릿 주문 · 제어',
        route: '/kiosk',
        preset: 'tablet',
        width: 1024,
        layoutShell: isPos && industryId !== 'smarthome' ? 'tablet-pos' : 'stack',
        shellConfig: isPos
          ? { rightRailComponent: 'commerce-kiosk-order-tray', rightRailWidth: 320 }
          : undefined,
        sectionIds: coreTablet,
      },
    ];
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

  // 2) Mobile App (390px) — full 25-industry coverage
  if (device === 'mobile') {
    const coreMobile = (() => {
      if (industryId === 'fintech')
        return ['sec-nav-top', 'sec-hero-fintech', 'sec-mob-fintech-budget', 'sec-mob-bottom-tabs'];
      if (industryId === 'cafe')
        return ['sec-nav-top', 'sec-store-header', 'sec-food-menu-reserve', 'sec-mob-bottom-tabs'];
      if (industryId === 'clinic')
        return [
          'sec-nav-top',
          'sec-health-booking',
          'sec-local-waiting-hours',
          'sec-mob-bottom-tabs',
        ];
      if (industryId === 'fitness' || industryId === 'outdoor')
        return [
          'sec-nav-top',
          'sec-mob-habit-wellness',
          'sec-time-slot-booking',
          'sec-mob-bottom-tabs',
        ];
      if (industryId === 'edtech')
        return ['sec-nav-top', 'sec-hero-edu-streak', 'sec-mob-quiz-flash', 'sec-mob-bottom-tabs'];
      if (industryId === 'travel')
        return [
          'sec-nav-top',
          'sec-travel-flight-itinerary',
          'sec-travel-stay-map',
          'sec-mob-bottom-tabs',
        ];
      if (industryId === 'ai')
        return [
          'sec-nav-top',
          'sec-mob-ai-voice-gen',
          'sec-ai-workspace-split',
          'sec-mob-bottom-tabs',
        ];
      if (industryId === 'pet')
        return ['sec-nav-top', 'sec-pet-care-hub', 'sec-time-slot-booking', 'sec-mob-bottom-tabs'];
      if (industryId === 'wedding')
        return ['sec-hero-wedding-cover', 'sec-wedding-rsvp-map', 'sec-media-gallery-showcase'];
      if (industryId === 'legal')
        return ['sec-nav-top', 'sec-legal-consult-hub', 'sec-faq-accordion', 'sec-mob-bottom-tabs'];
      if (industryId === 'mobility')
        return [
          'sec-nav-top',
          'sec-mob-ev-mobility',
          'sec-logistics-fleet-map',
          'sec-mob-bottom-tabs',
        ];
      if (industryId === 'gaming')
        return ['sec-nav-top', 'sec-gaming-bracket-stream', 'sec-mob-bottom-tabs'];
      if (industryId === 'smarthome')
        return ['sec-nav-top', 'sec-smarthome-control', 'sec-mob-bottom-tabs'];
      if (industryId === 'public')
        return [
          'sec-nav-top',
          'sec-public-portal-cards',
          'sec-faq-accordion',
          'sec-mob-bottom-tabs',
        ];
      if (industryId === 'hr')
        return [
          'sec-nav-top',
          'sec-hr-attendance-leave',
          'sec-work-okr-meetings',
          'sec-mob-bottom-tabs',
        ];
      if (industryId === 'media-ott')
        return [
          'sec-nav-top',
          'sec-media-gallery-showcase',
          'sec-pricing-paywall',
          'sec-mob-bottom-tabs',
        ];
      if (goal === 'commerce' || industryId === 'commerce' || industryId === 'beauty') {
        return [
          'sec-nav-top',
          'sec-tabs-filter-bar',
          'sec-commerce-pdp-variants',
          'sec-mob-bottom-tabs',
        ];
      }
      if (goal === 'portfolio')
        return ['sec-hero-editorial-profile', 'sec-feature-3cards', 'sec-footer-qr-link'];
      return variantIndex % 2 === 0
        ? ['sec-nav-top', 'sec-hero-split', 'sec-feature-bento', 'sec-mob-bottom-tabs']
        : ['sec-nav-top', 'sec-mob-stories-feed', 'sec-cta-banner', 'sec-mob-bottom-tabs'];
    })();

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
    return [configs[variantIndex % configs.length]];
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
    return [configs[variantIndex % configs.length]];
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
    return [configs[variantIndex % configs.length]];
  }

  // 4) Desktop Docs / Wiki (3-Column TOC Shell!)
  if (goal === 'docs') {
    return [
      {
        name: '문서 · 가이드 위키',
        route: '/docs',
        preset: 'desktop',
        layoutShell: variantIndex % 2 === 0 ? 'docs-toc' : 'sidebar-left',
        shellConfig: {
          sidebarWorkspace: `${intent.brandName} Docs`,
          sidebarComponent: 'data-tree-view',
          rightRailComponent: variantIndex % 2 === 0 ? 'nav-toc' : undefined,
        },
        sectionIds: [
          'sec-nav-top',
          'sec-docs-editor-wiki',
          variantIndex === 1 ? 'sec-dev-schema-env' : 'sec-changelog-updates',
          'sec-faq-accordion',
        ],
      },
    ];
  }

  // 4) Desktop Variants (4 genuinely distinct structural compositions + Multi-Shell Layouts!)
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
    // Domain-specific landing heroes & showcases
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
    // General SaaS / AI / Startup Landing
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
    variantIndex === 1
      ? 'sec-nav-announce-top'
      : goal === 'dashboard'
        ? 'sec-nav-workspace-bar'
        : 'sec-nav-top';
  const mainSections = [navSec, ...midPool[variantIndex % midPool.length]];

  // Use multi-column shells on appropriate desktop variants!
  const desktopShell =
    goal === 'dashboard'
      ? variantIndex === 0
        ? 'sidebar-left'
        : variantIndex === 1
          ? 'icon-rail'
          : 'stack'
      : goal === 'commerce' && variantIndex === 0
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
 * 1-Line Korean/English prompt -> 4 genuinely distinct, complete, immediately editable design variants in < 15ms.
 * 100% local-first, zero API keys or backend required.
 */
export function synthesizeFourVariants(
  prompt: string,
  options?: {
    device?: 'auto' | 'desktop' | 'tablet' | 'mobile';
    brandKit?: Partial<BrandKitConfig>;
  },
): SynthesizedVariant[] {
  const intent = parseKoreanPrompt(prompt, options?.device ?? 'auto', options?.brandKit);
  const pack = getIndustryContentPack(intent.industryId);

  // Pick industry-aware secondary & dark themes from our 36 curated presets
  const softTheme =
    intent.industryId === 'pet'
      ? 'pet-butter'
      : intent.industryId === 'wedding'
        ? 'wedding-ivory'
        : intent.industryId === 'creative-tool'
          ? 'figma-neutral'
          : intent.industryId === 'productivity'
            ? 'paper-studio'
            : intent.industryId === 'wellness' || intent.industryId === 'cafe' || intent.preferWarm
              ? 'matcha-calm'
              : intent.industryId === 'public'
                ? 'civic-kr'
                : 'fintech-crisp';

  const editorialTheme =
    intent.industryId === 'beauty'
      ? 'pastel-beauty'
      : intent.industryId === 'legal'
        ? 'legal-navy'
        : intent.industryId === 'productivity' || intent.industryId === 'collab-chat'
          ? 'paper-studio'
          : intent.industryId === 'saas' || intent.industryId === 'devtools'
            ? 'swiss-grid'
            : 'editorial-paper';

  const darkTheme =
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
            : 'midnight-slate';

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
      themeId: intent.preferDark ? darkTheme : pack.recommendedThemeId,
      surface: 'clean-hairline',
    },
    {
      key: 'B',
      label: 'B안 · 소프트 카드 트렌드',
      subtitle: '둥근 카드와 여유로운 여백으로 친근한 현대 UI',
      badge: '소프트 · 모던',
      themeId: softTheme,
      surface: 'soft-card',
    },
    {
      key: 'C',
      label: 'C안 · 에디토리얼 감성',
      subtitle: '매거진 감성의 정돈된 지면과 스토리텔링 구성',
      badge: '감성 · 스토리',
      themeId: editorialTheme,
      surface: 'editorial-paper',
    },
    {
      key: 'D',
      label: 'D안 · 다크 프로 임팩트',
      subtitle: '강렬한 대비와 깊이감 있는 프리미엄 다크 무드',
      badge: '다크 · 임팩트',
      themeId: darkTheme,
      surface: 'glass-depth',
    },
  ];

  return variantSpecs.map((spec, idx) => {
    const bp: DeclarativeTemplateBlueprint = {
      id: `synth-${intent.industryId}-${spec.key.toLowerCase()}`,
      name: `${intent.brandName} (${spec.key})`,
      koName: `${intent.brandName} — ${spec.label}`,
      description: prompt.trim() || pack.tagline,
      badge: spec.badge,
      category:
        intent.device === 'tablet'
          ? 'tablet-kiosk'
          : intent.device === 'mobile'
            ? 'mobile'
            : 'landing',
      industryId: intent.industryId,
      themePresetId: spec.themeId,
      surfaceArchetype: spec.surface,
      brandName: intent.brandName,
      screens: buildSectionRecipesForVariant(intent, idx),
    };

    const project = buildProjectFromBlueprint(bp, {
      ...options?.brandKit,
      brandName: intent.brandName,
      tagline: prompt.trim().length > 8 ? prompt.trim() : pack.tagline,
      industryId: intent.industryId,
    });

    const theme = getThemePreset(spec.themeId);

    return {
      id: bp.id,
      label: spec.label,
      subtitle: spec.subtitle,
      badge: spec.badge,
      industryLabel: pack.label,
      themeName: theme.koName,
      device: intent.device,
      project,
    };
  });
}
