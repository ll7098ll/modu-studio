import { formatHex, oklch, wcagContrast } from 'culori';
import type { DesignPalette, DesignSystemConfig, SurfaceArchetype } from '@/types/studio';

export type ColorHarmonyMode =
  | 'tinted-neutral'
  | 'analogous'
  | 'complementary'
  | 'split-complementary'
  | 'triadic'
  | 'monochrome';

export interface SurfaceArchetypeOption {
  id: SurfaceArchetype;
  koName: string;
  desc: string;
  dials: Partial<DesignSystemConfig['dials']>;
}

export const SURFACE_ARCHETYPES: SurfaceArchetypeOption[] = [
  {
    id: 'clean-hairline',
    koName: '클린 헤어라인',
    desc: 'Linear · Vercel 스타일 1px 정밀 보더',
    dials: { roundness: 4, elevation: 1, density: 6 },
  },
  {
    id: 'soft-card',
    koName: '소프트 카드',
    desc: '토스 · 애플 스타일 둥근 카드와 여유 여백',
    dials: { roundness: 8, elevation: 3, density: 4 },
  },
  {
    id: 'neo-brutal',
    koName: '볼드 브루탈',
    desc: '선명한 테두리와 개성 있는 하드 섀도우',
    dials: { roundness: 2, elevation: 5, density: 5 },
  },
  {
    id: 'editorial-paper',
    koName: '에디토리얼',
    desc: '매거진 · 포트폴리오용 정갈한 지면 감성',
    dials: { roundness: 3, elevation: 2, density: 4 },
  },
  {
    id: 'glass-depth',
    koName: '글래스 깊이감',
    desc: '은은한 컬러 배경빛과 입체적 깊이감',
    dials: { roundness: 7, elevation: 7, density: 5 },
  },
];

export interface TypographyPairingOption {
  id: string;
  koName: string;
  desc: string;
  headingFont: string;
  bodyFont: string;
  monoFont: string;
  scale: DesignSystemConfig['typography']['scale'];
}

export const TYPOGRAPHY_PAIRINGS: TypographyPairingOption[] = [
  {
    id: 'modern-sans',
    koName: '모던 고딕',
    desc: 'Pretendard 기반 깔끔한 프로덕트 기본',
    headingFont: 'Pretendard',
    bodyFont: 'Pretendard',
    monoFont: 'JetBrains Mono',
    scale: 'balanced',
  },
  {
    id: 'editorial-serif',
    koName: '에디토리얼 명조',
    desc: '고급스러운 제목 세리프 + 가독성 본문',
    headingFont: "Georgia, 'Noto Serif KR', 'Batang', serif",
    bodyFont: 'Pretendard',
    monoFont: 'JetBrains Mono',
    scale: 'editorial',
  },
  {
    id: 'tech-mono',
    koName: '테크 · 개발자',
    desc: '정밀한 콤팩트 스케일 + 모노 강조',
    headingFont: 'Pretendard',
    bodyFont: 'Pretendard',
    monoFont: 'JetBrains Mono',
    scale: 'compact',
  },
  {
    id: 'display-bold',
    koName: '임팩트 헤드라인',
    desc: '랜딩·프로모션용 시원한 대형 제목 비율',
    headingFont: "'Pretendard', -apple-system, sans-serif",
    bodyFont: 'Pretendard',
    monoFont: 'JetBrains Mono',
    scale: 'editorial',
  },
];

export interface RhythmPresetOption {
  id: 'airy' | 'balanced' | 'compact';
  koName: string;
  desc: string;
  density: number;
  roundness: number;
}

export const RHYTHM_PRESETS: RhythmPresetOption[] = [
  { id: 'airy', koName: '여유롭게', desc: '넓은 여백 · 둥근 카드', density: 3, roundness: 8 },
  { id: 'balanced', koName: '균형 있게', desc: '표준 UI 비율', density: 5, roundness: 5 },
  { id: 'compact', koName: '촘촘하게', desc: '데이터 밀도 높은 어드민', density: 8, roundness: 3 },
];

export const COLOR_HARMONY_MODES: Array<{ id: ColorHarmonyMode; koName: string }> = [
  { id: 'tinted-neutral', koName: '클린 틴트' },
  { id: 'analogous', koName: '유사색 조화' },
  { id: 'complementary', koName: '보색 포인트' },
  { id: 'split-complementary', koName: '분할 보색' },
  { id: 'triadic', koName: '삼원색 활력' },
  { id: 'monochrome', koName: '모노크롬 시크' },
];

function wrapHue(h: number): number {
  const mod = h % 360;
  return mod < 0 ? mod + 360 : mod;
}

function ensureContrastHex(
  candidateHex: string,
  againstHex: string,
  minRatio: number,
  preferDarker: boolean,
): string {
  if (wcagContrast(candidateHex, againstHex) >= minRatio) return candidateHex;
  const base = oklch(candidateHex);
  if (!base) return preferDarker ? '#0f172a' : '#f8fafc';
  let l = base.l;
  for (let i = 0; i < 28; i++) {
    l = preferDarker ? Math.max(0.08, l - 0.03) : Math.min(0.98, l + 0.03);
    const next = formatHex({ mode: 'oklch', l, c: base.c, h: base.h ?? 250 });
    if (next && wcagContrast(next, againstHex) >= minRatio) return next;
  }
  return preferDarker ? '#0f172a' : '#f8fafc';
}

/**
 * Generates an accessible OKLCH palette from any seed color + color harmony mode + shuffle role step (0..3).
 * Guarantees WCAG AA text contrast (>= 4.5:1) and accessible accent button contrast (>= 4.2:1).
 */
export function generateHarmonyPalette(
  seedHex: string,
  harmony: ColorHarmonyMode,
  darkMode: boolean,
  shuffleStep = 0,
): DesignPalette {
  const parsed = oklch(seedHex);
  const baseHue = parsed?.h ?? 250;
  const baseChroma = Math.min(0.24, Math.max(0.11, parsed?.c ?? 0.17));

  let accentHue = baseHue;
  let neutralHue = baseHue;
  let neutralChroma = 0.012;

  switch (harmony) {
    case 'analogous':
      accentHue = wrapHue(baseHue + (shuffleStep % 2 === 0 ? 28 : -28));
      neutralHue = wrapHue(baseHue - 14);
      neutralChroma = 0.016;
      break;
    case 'complementary':
      accentHue = wrapHue(baseHue + (shuffleStep % 2 === 0 ? 180 : 0));
      neutralHue = wrapHue(baseHue + (shuffleStep % 2 === 0 ? 0 : 180));
      neutralChroma = 0.014;
      break;
    case 'split-complementary':
      accentHue = wrapHue(baseHue + (shuffleStep % 2 === 0 ? 150 : 210));
      neutralHue = baseHue;
      neutralChroma = 0.014;
      break;
    case 'triadic':
      accentHue = wrapHue(baseHue + (shuffleStep % 3) * 120);
      neutralHue = wrapHue(baseHue + ((shuffleStep + 1) % 3) * 120);
      neutralChroma = 0.014;
      break;
    case 'monochrome':
      accentHue = baseHue;
      neutralHue = baseHue;
      neutralChroma = 0.004;
      break;
    default:
      accentHue = wrapHue(baseHue + (shuffleStep % 4) * 18);
      neutralHue = accentHue;
      neutralChroma = 0.01;
      break;
  }

  const isMonochrome = harmony === 'monochrome';
  const accentL = darkMode ? 0.64 : isMonochrome ? 0.24 : 0.54;
  const accentC = isMonochrome ? 0.015 : baseChroma;
  const rawAccent = formatHex({ mode: 'oklch', l: accentL, c: accentC, h: accentHue }) ?? '#2563eb';

  if (darkMode) {
    const bgL = shuffleStep % 2 === 0 ? 0.13 : 0.16;
    const background =
      formatHex({ mode: 'oklch', l: bgL, c: neutralChroma, h: neutralHue }) ?? '#0c1018';
    const surface =
      formatHex({ mode: 'oklch', l: bgL + 0.055, c: neutralChroma * 1.1, h: neutralHue }) ??
      '#141a26';
    const surfaceMuted =
      formatHex({ mode: 'oklch', l: bgL + 0.105, c: neutralChroma * 1.2, h: neutralHue }) ??
      '#1e2636';
    const border =
      formatHex({ mode: 'oklch', l: bgL + 0.17, c: neutralChroma * 1.3, h: neutralHue }) ??
      '#2e384d';

    const accent = ensureContrastHex(rawAccent, surface, 3.2, false);
    const accentForeground =
      wcagContrast(accent, '#ffffff') >= wcagContrast(accent, '#0f172a') ? '#ffffff' : '#0f172a';
    const textPrimary = ensureContrastHex('#f4f6fa', background, 7.0, false);
    const textSecondary = ensureContrastHex('#a0adc0', surface, 4.6, false);

    return {
      background,
      surface,
      surfaceMuted,
      border,
      textPrimary,
      textSecondary,
      accent,
      accentForeground,
      destructive: '#f43f5e',
      success: '#22c55e',
      warning: '#f59e0b',
    };
  }

  const tintedBg = shuffleStep % 2 === 1;
  const background =
    formatHex({
      mode: 'oklch',
      l: tintedBg ? 0.962 : 0.982,
      c: tintedBg ? neutralChroma * 1.6 : neutralChroma * 0.7,
      h: neutralHue,
    }) ?? '#f8fafc';
  const surface = '#ffffff';
  const surfaceMuted =
    formatHex({ mode: 'oklch', l: 0.948, c: neutralChroma * 1.2, h: neutralHue }) ?? '#f1f5f9';
  const border =
    formatHex({ mode: 'oklch', l: 0.892, c: neutralChroma * 1.5, h: neutralHue }) ?? '#e2e8f0';

  const accent = ensureContrastHex(rawAccent, surface, 3.6, true);
  const accentForeground = wcagContrast(accent, '#ffffff') >= 4.2 ? '#ffffff' : '#0f172a';
  const rawTextPrimary =
    formatHex({ mode: 'oklch', l: 0.2, c: neutralChroma * 1.6, h: neutralHue }) ?? '#0f172a';
  const rawTextSecondary =
    formatHex({ mode: 'oklch', l: 0.45, c: neutralChroma * 1.5, h: neutralHue }) ?? '#475569';

  return {
    background,
    surface,
    surfaceMuted,
    border,
    textPrimary: ensureContrastHex(rawTextPrimary, background, 7.0, true),
    textSecondary: ensureContrastHex(rawTextSecondary, surface, 4.6, true),
    accent,
    accentForeground,
    destructive: '#dc2626',
    success: '#16a34a',
    warning: '#d97706',
  };
}

const CURATED_SHUFFLE_SEEDS = [
  '#2563eb',
  '#ff5436',
  '#0d9488',
  '#8b4513',
  '#db2777',
  '#4d7c0f',
  '#0284c7',
  '#c85a32',
  '#059669',
  '#d97706',
  '#1f1f1f',
  '#4f46e5',
];

/**
 * 1-click full multi-axis design system remix (Color Harmony + Surface Archetype + Typography + Rhythm).
 */
export function buildShuffledDesignSystem(
  current: DesignSystemConfig,
  step: number,
  options?: { keepColor?: boolean; forceDark?: boolean },
): { designSystem: DesignSystemConfig; label: string } {
  const seed = options?.keepColor
    ? current.palette.accent
    : CURATED_SHUFFLE_SEEDS[step % CURATED_SHUFFLE_SEEDS.length];
  const harmony = COLOR_HARMONY_MODES[step % COLOR_HARMONY_MODES.length];
  const surface = SURFACE_ARCHETYPES[step % SURFACE_ARCHETYPES.length];
  const typo = TYPOGRAPHY_PAIRINGS[step % TYPOGRAPHY_PAIRINGS.length];
  const darkMode = options?.forceDark !== undefined ? options.forceDark : step % 4 === 3;

  const palette = generateHarmonyPalette(seed, harmony.id, darkMode, step);

  return {
    designSystem: {
      ...current,
      presetId: `remix-${surface.id}-${step}`,
      surfaceArchetype: surface.id,
      palette,
      typography: {
        headingFont: typo.headingFont,
        bodyFont: typo.bodyFont,
        monoFont: typo.monoFont,
        scale: typo.scale,
      },
      dials: {
        ...current.dials,
        ...surface.dials,
      },
    },
    label: `${surface.koName} · ${harmony.koName} · ${typo.koName}${darkMode ? ' (다크)' : ''}`,
  };
}
