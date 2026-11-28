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
  device: 'desktop' | 'mobile';
  project: StudioProject;
}

interface ParsedIntent {
  industryId: string;
  device: 'desktop' | 'mobile';
  goal: 'landing' | 'dashboard' | 'commerce' | 'booking' | 'portfolio' | 'app';
  preferDark: boolean;
  preferWarm: boolean;
  brandName: string;
  multiScreen: boolean;
}

const MOBILE_HINTS = [
  '모바일',
  '앱',
  '어플',
  '아이폰',
  'ios',
  '안드로이드',
  'app',
  'mobile',
  '390',
];
const DASHBOARD_HINTS = [
  '대시보드',
  '어드민',
  '관리자',
  '통계',
  '분석',
  'crm',
  '칸반',
  'admin',
  'dashboard',
];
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
  '필라테스',
  '카페',
  '숙소',
  '살롱',
  '미용실',
  '클래스',
  'booking',
];
const PORTFOLIO_HINTS = ['포트폴리오', '이력서', '에이전시', '명함', '링크', '소개', 'portfolio'];
const DARK_HINTS = ['다크', '어둡', '블랙', '모던', '테크', '고급', '럭셔리', 'dark', 'black'];
const WARM_HINTS = ['따뜻', '감성', '베이지', '카페', '에디토리얼', '내추럴', 'warm', 'minimal'];
const MULTI_HINTS = ['플로우', '멀티', '여러', '전체', '풀', '로그인', '결제까지', 'flow'];

function parseKoreanPrompt(
  prompt: string,
  explicitDevice: 'auto' | 'desktop' | 'mobile' = 'auto',
  brandKit?: Partial<BrandKitConfig>,
): ParsedIntent {
  const raw = prompt.trim();
  const lower = raw.toLowerCase();
  const choseong = getChoseong(raw).replace(/\s+/g, '');

  // Match industry via keywords or choseong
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

  const device: 'desktop' | 'mobile' =
    explicitDevice !== 'auto'
      ? explicitDevice
      : MOBILE_HINTS.some((h) => lower.includes(h))
        ? 'mobile'
        : 'desktop';

  let goal: ParsedIntent['goal'] = device === 'mobile' ? 'app' : 'landing';
  if (DASHBOARD_HINTS.some((h) => lower.includes(h))) goal = 'dashboard';
  else if (COMMERCE_HINTS.some((h) => lower.includes(h))) goal = 'commerce';
  else if (PORTFOLIO_HINTS.some((h) => lower.includes(h))) goal = 'portfolio';
  else if (BOOKING_HINTS.some((h) => lower.includes(h))) goal = 'booking';

  const preferDark = DARK_HINTS.some((h) => lower.includes(h));
  const preferWarm = WARM_HINTS.some((h) => lower.includes(h));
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

  if (device === 'mobile') {
    const coreMobile = (() => {
      if (industryId === 'fintech')
        return ['sec-nav-top', 'sec-hero-fintech', 'sec-mob-fintech-tx', 'sec-mob-bottom-tabs'];
      if (industryId === 'cafe')
        return ['sec-nav-top', 'sec-store-header', 'sec-food-menu-reserve', 'sec-mob-bottom-tabs'];
      if (industryId === 'clinic')
        return ['sec-nav-top', 'sec-health-booking', 'sec-faq-accordion', 'sec-mob-bottom-tabs'];
      if (industryId === 'fitness')
        return [
          'sec-nav-top',
          'sec-hero-edu-streak',
          'sec-time-slot-booking',
          'sec-mob-bottom-tabs',
        ];
      if (industryId === 'edtech')
        return ['sec-nav-top', 'sec-hero-edu-streak', 'sec-mob-quiz-flash', 'sec-mob-bottom-tabs'];
      if (industryId === 'travel')
        return ['sec-nav-top', 'sec-tabs-filter-bar', 'sec-travel-stay-map', 'sec-mob-bottom-tabs'];
      if (industryId === 'ai')
        return ['sec-nav-top', 'sec-ai-workspace-split', 'sec-mob-bottom-tabs'];
      if (goal === 'commerce' || industryId === 'commerce' || industryId === 'beauty') {
        return [
          'sec-nav-top',
          'sec-tabs-filter-bar',
          'sec-commerce-detail-buy',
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
    if (multiScreen) {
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
          sectionIds: ['sec-nav-top', 'sec-auth-center'],
        },
      );
    }
    return screens;
  }

  // Desktop variants (4 distinct structural compositions!)
  const heroPool = ['sec-hero-split', 'sec-hero-centered', 'sec-hero-video', 'sec-hero-countdown'];
  const midPool = (() => {
    if (goal === 'dashboard') {
      return [
        ['sec-page-header-actions', 'sec-kpi-4row', 'sec-chart-area-donut', 'sec-data-table'],
        ['sec-page-header-actions', 'sec-kpi-4row', 'sec-chart-bar-funnel', 'sec-saas-kanban'],
        [
          'sec-page-header-actions',
          'sec-crm-sales-cards',
          'sec-chart-line-gauge',
          'sec-data-table',
        ],
        [
          'sec-page-header-actions',
          'sec-kpi-4row',
          'sec-chart-heatmap-leader',
          'sec-settings-billing',
        ],
      ];
    }
    if (goal === 'commerce') {
      return [
        ['sec-hero-split', 'sec-commerce-grid', 'sec-reviews-comments', 'sec-footer-cta-combo'],
        [
          'sec-feature-carousel',
          'sec-commerce-detail-buy',
          'sec-pricing-coupon-combo',
          'sec-footer-standard',
        ],
        ['sec-hero-centered', 'sec-feature-before-after', 'sec-commerce-grid', 'sec-faq-accordion'],
        ['sec-hero-countdown', 'sec-feature-stats', 'sec-commerce-grid', 'sec-footer-cta-combo'],
      ];
    }
    if (goal === 'booking') {
      const domainSec =
        industryId === 'cafe'
          ? 'sec-food-menu-reserve'
          : industryId === 'clinic'
            ? 'sec-health-booking'
            : industryId === 'travel'
              ? 'sec-travel-stay-map'
              : industryId === 'estate'
                ? 'sec-estate-showcase'
                : 'sec-time-slot-booking';
      return [
        ['sec-hero-split', domainSec, 'sec-reviews-comments', 'sec-footer-standard'],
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
        ['sec-hero-centered', 'sec-feature-editorial', 'sec-feature-stats', 'sec-footer-cta-combo'],
        [
          'sec-hero-editorial-profile',
          'sec-feature-before-after',
          'sec-pricing-3tier',
          'sec-contact-form',
        ],
        ['sec-hero-split', 'sec-feature-carousel', 'sec-feature-3cards', 'sec-footer-qr-link'],
      ];
    }
    // Landing / AI / SaaS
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
        'sec-feature-stats',
        'sec-feature-steps',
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
        industryId === 'ai' ? 'sec-ai-prompt-hub' : heroPool[3],
        'sec-feature-bento',
        'sec-pricing-3tier',
        'sec-footer-cta-combo',
      ],
    ];
  })();

  const navSec = variantIndex === 1 ? 'sec-nav-announce-top' : 'sec-nav-top';
  const mainSections = [navSec, ...midPool[variantIndex % midPool.length]];
  const screens: DeclarativeScreenSpec[] = [
    {
      name: goal === 'dashboard' ? '메인 대시보드' : '메인 홈',
      route: '/',
      preset: 'desktop',
      sectionIds: mainSections,
    },
  ];

  if (multiScreen) {
    screens.push({
      name: '로그인 · 시작',
      route: '/login',
      preset: 'desktop',
      sectionIds: ['sec-nav-top', 'sec-auth-center'],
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
  options?: { device?: 'auto' | 'desktop' | 'mobile'; brandKit?: Partial<BrandKitConfig> },
): SynthesizedVariant[] {
  const intent = parseKoreanPrompt(prompt, options?.device ?? 'auto', options?.brandKit);
  const pack = getIndustryContentPack(intent.industryId);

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
      themeId: intent.preferDark ? 'linear-dark' : pack.recommendedThemeId,
      surface: 'clean-hairline',
    },
    {
      key: 'B',
      label: 'B안 · 소프트 카드 트렌드',
      subtitle: '둥근 카드와 여유로운 여백으로 친근한 현대 UI',
      badge: '소프트 · 모던',
      themeId: intent.preferWarm ? 'seongsu-cafe' : 'fintech-crisp',
      surface: 'soft-card',
    },
    {
      key: 'C',
      label: 'C안 · 에디토리얼 감성',
      subtitle: '매거진 감성의 따뜻한 지면과 스토리텔링 구성',
      badge: '감성 · 스토리',
      themeId: intent.industryId === 'beauty' ? 'pastel-beauty' : 'editorial-paper',
      surface: 'editorial-paper',
    },
    {
      key: 'D',
      label: 'D안 · 다크 프로 임팩트',
      subtitle: '강렬한 대비와 깊이감 있는 프리미엄 다크 무드',
      badge: '다크 · 임팩트',
      themeId: intent.industryId === 'devtools' ? 'forest-night' : 'midnight-slate',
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
      category: intent.device === 'mobile' ? 'mobile' : 'landing',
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
