import { formatHex, oklch, wcagContrast } from 'culori';
import type { DesignPalette, DesignSystemConfig } from '@/types/studio';

export interface ThemePreset {
  id: string;
  name: string;
  koName: string;
  mood: string;
  isDark: boolean;
  palette: DesignPalette;
  defaultDials: DesignSystemConfig['dials'];
  dos: string[];
  donts: string[];
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'clean-saas',
    name: 'Clean SaaS',
    koName: '클린 SaaS',
    mood: 'Crisp enterprise clarity with hairline borders, calm neutral surfaces, and cobalt primary actions.',
    isDark: false,
    palette: {
      background: '#f8fafc',
      surface: '#ffffff',
      surfaceMuted: '#f1f5f9',
      border: '#e2e8f0',
      textPrimary: '#0f172a',
      textSecondary: '#475569',
      accent: '#2563eb',
      accentForeground: '#ffffff',
      destructive: '#dc2626',
      success: '#16a34a',
      warning: '#d97706',
    },
    defaultDials: { density: 6, roundness: 5, elevation: 3, motion: 4 },
    dos: [
      '1px 구조 보더와 명확한 표면 계층(bg → surface → surfaceMuted)을 유지하세요.',
      'Primary Accent는 핵심 CTA와 활성 상태에만 절제해 사용하세요.',
    ],
    donts: [
      '불필요한 그라데이션이나 과도한 드롭 섀도우를 남발하지 마세요.',
      'Lorem Ipsum 대신 실제 도메인 데이터를 채우세요.',
    ],
  },
  {
    id: 'linear-dark',
    name: 'Linear Precision Dark',
    koName: '리니어 다크',
    mood: 'High-craft dark engineering interface with razor-thin translucent borders and cool electric blue focus.',
    isDark: true,
    palette: {
      background: '#0b0d12',
      surface: '#12151e',
      surfaceMuted: '#1a1f2b',
      border: '#262d3d',
      textPrimary: '#f1f5f9',
      textSecondary: '#94a3b8',
      accent: '#3b82f6',
      accentForeground: '#ffffff',
      destructive: '#ef4444',
      success: '#22c55e',
      warning: '#f59e0b',
    },
    defaultDials: { density: 7, roundness: 4, elevation: 4, motion: 5 },
    dos: [
      '어두운 배경 위 텍스트 대비율(WCAG 4.5:1 이상)을 엄격히 준수하세요.',
      '키보드 단축키 배지(Kbd)와 정밀한 1px 보더로 프로덕트 완성도를 높이세요.',
    ],
    donts: [
      '순수 검정(#000)과 순수 흰색(#fff)의 과도한 눈부심 대비를 피하세요.',
      '진부한 보라색 네온 글로우 효과를 사용하지 마세요.',
    ],
  },
  {
    id: 'fintech-crisp',
    name: 'Fintech Crisp',
    koName: '핀테크 크리스프 (토스/스트라이프)',
    mood: 'Trustworthy modern fintech clarity with generous padding, bold tabular numerals, and decisive sky-blue CTAs.',
    isDark: false,
    palette: {
      background: '#f2f4f6',
      surface: '#ffffff',
      surfaceMuted: '#f9fafb',
      border: '#e5e8eb',
      textPrimary: '#191f28',
      textSecondary: '#6b7684',
      accent: '#3182f6',
      accentForeground: '#ffffff',
      destructive: '#f04452',
      success: '#00b493',
      warning: '#ff9500',
    },
    defaultDials: { density: 4, roundness: 8, elevation: 2, motion: 6 },
    dos: [
      '금액·지표 숫자에는 tabular-nums와 굵은 타이포 위계를 적용하세요.',
      '카드 간 충분한 여백과 명확한 단일 Primary Action을 유지하세요.',
    ],
    donts: [
      '한 화면에 경쟁하는 Primary 버튼을 2개 이상 배치하지 마세요.',
      '색상만으로 증감을 표현하지 말고 화살표/부호를 병기하세요.',
    ],
  },
  {
    id: 'editorial-paper',
    name: 'Editorial Paper',
    koName: '에디토리얼 페이퍼',
    mood: 'Architectural minimalism inspired by contemporary print broadsheets with warm stone neutrals and vermilion accent.',
    isDark: false,
    palette: {
      background: '#f6f4ef',
      surface: '#ffffff',
      surfaceMuted: '#edeae2',
      border: '#d6d1c4',
      textPrimary: '#18181b',
      textSecondary: '#57534e',
      accent: '#c2410c',
      accentForeground: '#ffffff',
      destructive: '#b91c1c',
      success: '#15803d',
      warning: '#a16207',
    },
    defaultDials: { density: 3, roundness: 2, elevation: 1, motion: 3 },
    dos: [
      '넓은 여백과 강한 헤드라인 타이포그래피 대비로 시각 위계를 설계하세요.',
      '그림자 대신 정교한 구조선(1px border)으로 구획을 나누세요.',
    ],
    donts: ['과도하게 둥근 필(pill) 스타일 카드나 요란한 바운스 애니메이션을 쓰지 마세요.'],
  },
  {
    id: 'neo-brutalist',
    name: 'Neo-Brutalist Studio',
    koName: '네오 브루탈리스트',
    mood: 'Bold graphic contrast with crisp 2px ink borders, offset hard shadows, and energetic citrus highlight.',
    isDark: false,
    palette: {
      background: '#fffdf5',
      surface: '#ffffff',
      surfaceMuted: '#f4f1e6',
      border: '#111827',
      textPrimary: '#111827',
      textSecondary: '#374151',
      accent: '#facc15',
      accentForeground: '#111827',
      destructive: '#ef4444',
      success: '#16a34a',
      warning: '#ea580c',
    },
    defaultDials: { density: 5, roundness: 1, elevation: 9, motion: 5 },
    dos: ['선명한 2px 잉크 보더와 솔리드 오프셋 그림자(3px 3px 0 #111827)를 일관되게 적용하세요.'],
    donts: ['흐릿한 가우시안 블러 그림자나 파스텔 저대비 텍스트를 섞지 마세요.'],
  },
  {
    id: 'soft-bento',
    name: 'Soft Bento Apple',
    koName: '소프트 벤토',
    mood: 'Calm tactile hardware-inspired surfaces with subtle layered elevation and refined emerald accent.',
    isDark: false,
    palette: {
      background: '#f5f5f7',
      surface: '#ffffff',
      surfaceMuted: '#ebebef',
      border: '#e0e0e6',
      textPrimary: '#1d1d1f',
      textSecondary: '#6e6e73',
      accent: '#059669',
      accentForeground: '#ffffff',
      destructive: '#dc2626',
      success: '#059669',
      warning: '#d97706',
    },
    defaultDials: { density: 4, roundness: 9, elevation: 5, motion: 7 },
    dos: [
      '비대칭 Bento 그리드 비율과 매끄러운 코너 곡률(16~20px)을 유지하세요.',
      '스프링 물리 기반의 부드러운 마이크로 인터랙션을 적용하세요.',
    ],
    donts: ['너무 많은 텍스트를 한 벤토 타일에 밀어넣지 마세요.'],
  },
  {
    id: 'terminal-ops',
    name: 'DevOps Console',
    koName: '개발자 콘솔',
    mood: 'Ultra-dense technical observability aesthetic with slate charcoal layers and crisp cyan telemetry accents.',
    isDark: true,
    palette: {
      background: '#090c10',
      surface: '#0f141c',
      surfaceMuted: '#161d29',
      border: '#232e40',
      textPrimary: '#e6edf3',
      textSecondary: '#8b949e',
      accent: '#06b6d4',
      accentForeground: '#042f2e',
      destructive: '#f85149',
      success: '#3fb950',
      warning: '#d29922',
    },
    defaultDials: { density: 9, roundness: 2, elevation: 2, motion: 2 },
    dos: ['로그·지표·코드 영역에 모노스페이스 폰트와 높은 정보 밀도를 유지하세요.'],
    donts: ['작업 흐름을 방해하는 과도한 여백이나 장식적 일러스트를 넣지 마세요.'],
  },
  {
    id: 'warm-commerce',
    name: 'Warm Commerce',
    koName: '웜 커머스',
    mood: 'Inviting modern retail design balancing clean gallery product framing with forest green trust cues.',
    isDark: false,
    palette: {
      background: '#fafaf9',
      surface: '#ffffff',
      surfaceMuted: '#f5f5f4',
      border: '#e7e5e4',
      textPrimary: '#1c1917',
      textSecondary: '#57534e',
      accent: '#0f766e',
      accentForeground: '#ffffff',
      destructive: '#dc2626',
      success: '#15803d',
      warning: '#ca8a04',
    },
    defaultDials: { density: 5, roundness: 6, elevation: 3, motion: 5 },
    dos: ['상품 이미지 비율을 통일하고 가격·평점·장바구니 액션을 명확히 배치하세요.'],
    donts: ['할인 배지와 팝업으로 상품 본연의 시선을 가리지 마세요.'],
  },
  {
    id: 'clinical-mint',
    name: 'Clinical Mint (Healthcare)',
    koName: '클리니컬 민트 (의료/헬스)',
    mood: 'Calm, trustworthy healthcare clarity with airy aqua-white surfaces, clean teal primary cues, and accessible contrast.',
    isDark: false,
    palette: {
      background: '#f3f9f8',
      surface: '#ffffff',
      surfaceMuted: '#e8f4f2',
      border: '#cfe3df',
      textPrimary: '#0f2926',
      textSecondary: '#466661',
      accent: '#0d9488',
      accentForeground: '#ffffff',
      destructive: '#dc2626',
      success: '#059669',
      warning: '#d97706',
    },
    defaultDials: { density: 4, roundness: 7, elevation: 2, motion: 4 },
    dos: ['환자·바이탈 수치와 예약 시간 슬롯을 넓은 터치 영역과 높은 대비로 설계하세요.'],
    donts: ['경고 색상(빨강)을 일반 장식 요소에 섞어 긴급도를 희석하지 마세요.'],
  },
  {
    id: 'sunset-coral',
    name: 'Hospitality Coral (Travel/Food)',
    koName: '호스피탈리티 코랄 (여행/푸드)',
    mood: 'Warm consumer hospitality aesthetic inspired by modern booking and dining platforms with inviting coral action buttons.',
    isDark: false,
    palette: {
      background: '#fffaf7',
      surface: '#ffffff',
      surfaceMuted: '#f9f0ea',
      border: '#eadbd2',
      textPrimary: '#231815',
      textSecondary: '#6b5750',
      accent: '#e11d48',
      accentForeground: '#ffffff',
      destructive: '#b91c1c',
      success: '#15803d',
      warning: '#d97706',
    },
    defaultDials: { density: 5, roundness: 8, elevation: 4, motion: 6 },
    dos: ['숙소·메뉴 사진 썸네일을 중심으로 별점·가격·예약 버튼을 직관적으로 연결하세요.'],
    donts: ['과도한 정보 밀도로 탐색 피로도를 높이지 마세요.'],
  },
  {
    id: 'obsidian-gold',
    name: 'Obsidian Wealth (Trading/Luxury)',
    koName: '옵시디언 골드 (트레이딩/프리미엄)',
    mood: 'High-contrast dark trading and private wealth aesthetic pairing deep charcoal panels with refined amber-gold highlights.',
    isDark: true,
    palette: {
      background: '#0c0b0a',
      surface: '#161412',
      surfaceMuted: '#201d1a',
      border: '#322d27',
      textPrimary: '#f5f2ed',
      textSecondary: '#a69d91',
      accent: '#d97706',
      accentForeground: '#ffffff',
      destructive: '#ef4444',
      success: '#10b981',
      warning: '#f59e0b',
    },
    defaultDials: { density: 7, roundness: 3, elevation: 3, motion: 4 },
    dos: ['시세·호가·수익률 숫자에 tabular-nums를 적용하고 매수/매도 색상을 명확히 구분하세요.'],
    donts: ['과도한 채도의 네온 컬러를 섞어 신뢰감을 떨어뜨리지 마세요.'],
  },
  {
    id: 'edtech-fresh',
    name: 'EdTech Fresh (Learning)',
    koName: '에듀테크 프레시 (교육/학습)',
    mood: 'Friendly, motivating learning studio palette with crisp white study cards, cobalt focus states, and celebratory progress cues.',
    isDark: false,
    palette: {
      background: '#f5f7ff',
      surface: '#ffffff',
      surfaceMuted: '#eaefff',
      border: '#d6dff5',
      textPrimary: '#162040',
      textSecondary: '#516085',
      accent: '#4f46e5',
      accentForeground: '#ffffff',
      destructive: '#dc2626',
      success: '#16a34a',
      warning: '#eab308',
    },
    defaultDials: { density: 5, roundness: 8, elevation: 3, motion: 6 },
    dos: ['진도율·연속 스트릭·정답 피드백을 즉각적인 시각 보상으로 표현하세요.'],
    donts: ['퀴즈·학습 본문 영역에 집중을 방해하는 배너를 배치하지 마세요.'],
  },
];

export function getThemePreset(presetId: string): ThemePreset {
  return THEME_PRESETS.find((p) => p.id === presetId) ?? THEME_PRESETS[0];
}

export function createDefaultDesignSystem(presetId = 'clean-saas'): DesignSystemConfig {
  const preset = getThemePreset(presetId);
  return {
    fidelity: 'hifi',
    presetId: preset.id,
    palette: { ...preset.palette },
    typography: {
      headingFont: 'Pretendard',
      bodyFont: 'Pretendard',
      monoFont: 'JetBrains Mono',
      scale: 'balanced',
    },
    dials: { ...preset.defaultDials },
    customDos: [...preset.dos],
    customDonts: [...preset.donts],
  };
}

/**
 * Generates a harmonious light or dark semantic palette from a single brand accent hex using OKLCH.
 */
export function generatePaletteFromAccent(accentHex: string, darkMode: boolean): DesignPalette {
  const parsed = oklch(accentHex);
  const hue = parsed?.h ?? 255;
  const safeAccent = formatHex(parsed ?? { mode: 'oklch', l: 0.56, c: 0.2, h: hue }) ?? '#2563eb';
  const contrastWhite = wcagContrast(safeAccent, '#ffffff');
  const accentForeground = contrastWhite >= 4.2 ? '#ffffff' : '#0f172a';

  if (darkMode) {
    return {
      background: formatHex({ mode: 'oklch', l: 0.14, c: 0.014, h: hue }) ?? '#0c0f16',
      surface: formatHex({ mode: 'oklch', l: 0.19, c: 0.016, h: hue }) ?? '#141824',
      surfaceMuted: formatHex({ mode: 'oklch', l: 0.24, c: 0.018, h: hue }) ?? '#1d2333',
      border: formatHex({ mode: 'oklch', l: 0.31, c: 0.02, h: hue }) ?? '#2c3448',
      textPrimary: '#f1f5f9',
      textSecondary: '#94a3b8',
      accent: safeAccent,
      accentForeground,
      destructive: '#ef4444',
      success: '#22c55e',
      warning: '#f59e0b',
    };
  }

  return {
    background: formatHex({ mode: 'oklch', l: 0.98, c: 0.006, h: hue }) ?? '#f8fafc',
    surface: '#ffffff',
    surfaceMuted: formatHex({ mode: 'oklch', l: 0.955, c: 0.01, h: hue }) ?? '#f1f5f9',
    border: formatHex({ mode: 'oklch', l: 0.9, c: 0.014, h: hue }) ?? '#e2e8f0',
    textPrimary: formatHex({ mode: 'oklch', l: 0.19, c: 0.02, h: hue }) ?? '#0f172a',
    textSecondary: formatHex({ mode: 'oklch', l: 0.48, c: 0.022, h: hue }) ?? '#475569',
    accent: safeAccent,
    accentForeground,
    destructive: '#dc2626',
    success: '#16a34a',
    warning: '#d97706',
  };
}

/**
 * Computes CSS custom properties for an Artboard scope from DesignSystemConfig.
 */
export function buildDesignTokenCssVars(ds: DesignSystemConfig): Record<string, string> {
  const r = ds.dials.roundness;
  const radiusSm = `${Math.round(r * 0.8)}px`;
  const radiusMd = `${Math.round(r * 1.6)}px`;
  const radiusLg = `${Math.round(r * 2.4)}px`;

  // Higher density -> smaller padding/gap
  const densityFactor = (11 - ds.dials.density) / 5; // 1.8 down to 0.2
  const padUnit = `${Math.max(6, Math.round(10 * densityFactor))}px`;
  const gapUnit = `${Math.max(4, Math.round(8 * densityFactor))}px`;

  const elev = ds.dials.elevation;
  let shadowSm = 'none';
  let shadowMd = 'none';
  if (ds.presetId === 'neo-brutalist' && ds.fidelity === 'hifi') {
    shadowSm = `2px 2px 0px ${ds.palette.border}`;
    shadowMd = `4px 4px 0px ${ds.palette.border}`;
  } else if (elev > 0 && ds.fidelity !== 'lofi') {
    const a1 = (0.02 + elev * 0.01).toFixed(3);
    const a2 = (0.03 + elev * 0.012).toFixed(3);
    const blur = Math.round(elev * 3.2);
    const y = Math.round(elev * 1.1);
    shadowSm = `0 1px ${Math.max(2, Math.round(elev * 0.8))}px rgba(15, 23, 42, ${a1})`;
    shadowMd = `0 ${y}px ${blur}px -4px rgba(15, 23, 42, ${a2}), 0 2px 6px -2px rgba(15, 23, 42, ${a1})`;
  }

  return {
    '--bs-bg': ds.palette.background,
    '--bs-surface': ds.palette.surface,
    '--bs-surface-muted': ds.palette.surfaceMuted,
    '--bs-border': ds.palette.border,
    '--bs-text': ds.palette.textPrimary,
    '--bs-text-muted': ds.palette.textSecondary,
    '--bs-accent': ds.palette.accent,
    '--bs-accent-fg': ds.palette.accentForeground,
    '--bs-destructive': ds.palette.destructive,
    '--bs-success': ds.palette.success,
    '--bs-warning': ds.palette.warning,
    '--bs-radius-sm': radiusSm,
    '--bs-radius-md': radiusMd,
    '--bs-radius-lg': radiusLg,
    '--bs-shadow-sm': shadowSm,
    '--bs-shadow-md': shadowMd,
    '--bs-pad-unit': padUnit,
    '--bs-gap-unit': gapUnit,
    '--bs-font-heading': `'${ds.typography.headingFont}', 'Pretendard', sans-serif`,
    '--bs-font-body': `'${ds.typography.bodyFont}', 'Pretendard', sans-serif`,
    '--bs-font-mono': `'${ds.typography.monoFont}', 'JetBrains Mono', monospace`,
  };
}
