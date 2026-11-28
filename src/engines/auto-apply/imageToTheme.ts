import { formatHex, oklch } from 'culori';
import { generateHarmonyPalette } from '@/engines/auto-apply/styleRemix';
import type { DesignPalette } from '@/types/studio';

export interface ExtractedThemeVariant {
  id: string;
  label: string;
  description: string;
  isDark: boolean;
  palette: DesignPalette;
}

export interface ExtractedThemeResult {
  swatches: string[];
  dominantAccent: string;
  secondaryAccent: string;
  sourceIsDark: boolean;
  variants: ExtractedThemeVariant[];
}

interface ColorBucket {
  rSum: number;
  gSum: number;
  bSum: number;
  count: number;
  chromaSum: number;
  lSum: number;
}

/**
 * Pure client-side pixel quantization + OKLCH palette extraction.
 * Extracts dominant accent, secondary accent, and light/dark mood from RGBA pixel data,
 * then builds 4 WCAG AA-compliant UI theme variants in < 15ms.
 */
export function extractPaletteVariantsFromPixels(
  rgba: Uint8ClampedArray,
  width: number,
  height: number,
): ExtractedThemeResult {
  const buckets = new Map<string, ColorBucket>();
  const totalPixels = Math.max(1, width * height);
  const stride = Math.max(1, Math.floor(totalPixels / 3200));

  let totalLightness = 0;
  let sampledCount = 0;

  for (let p = 0; p < totalPixels; p += stride) {
    const idx = p * 4;
    const a = rgba[idx + 3] ?? 255;
    if (a < 128) continue;

    const r = rgba[idx] ?? 0;
    const g = rgba[idx + 1] ?? 0;
    const b = rgba[idx + 2] ?? 0;

    // Quantize into 16x16x16 RGB cube
    const key = `${r >> 4}-${g >> 4}-${b >> 4}`;
    const c = oklch({ mode: 'rgb', r: r / 255, g: g / 255, b: b / 255 });
    const l = c?.l ?? 0.5;
    const chroma = c?.c ?? 0;

    totalLightness += l;
    sampledCount += 1;

    const existing = buckets.get(key);
    if (existing) {
      existing.rSum += r;
      existing.gSum += g;
      existing.bSum += b;
      existing.count += 1;
      existing.chromaSum += chroma;
      existing.lSum += l;
    } else {
      buckets.set(key, { rSum: r, gSum: g, bSum: b, count: 1, chromaSum: chroma, lSum: l });
    }
  }

  const avgLightness = sampledCount > 0 ? totalLightness / sampledCount : 0.7;
  const sourceIsDark = avgLightness < 0.44;

  const candidates = [...buckets.values()].map((b) => {
    const r = Math.round(b.rSum / b.count);
    const g = Math.round(b.gSum / b.count);
    const bl = Math.round(b.bSum / b.count);
    const hex = formatHex({ mode: 'rgb', r: r / 255, g: g / 255, b: bl / 255 }) ?? '#2563eb';
    const avgC = b.chromaSum / b.count;
    const avgL = b.lSum / b.count;
    // Prefer vivid mid-lightness colors for brand accent
    const lightnessBonus = 1 - Math.abs(avgL - 0.54);
    const score = (avgC + 0.015) ** 1.8 * Math.sqrt(b.count) * Math.max(0.25, lightnessBonus);
    return { hex, avgC, avgL, count: b.count, score };
  });

  candidates.sort((a, b) => b.score - a.score);

  const distinctSwatches: string[] = [];
  for (const cand of candidates) {
    if (distinctSwatches.length >= 5) break;
    const candOklch = oklch(cand.hex);
    const tooClose = distinctSwatches.some((prev) => {
      const p = oklch(prev);
      if (!p || !candOklch) return false;
      const dh = Math.min(
        Math.abs((p.h ?? 0) - (candOklch.h ?? 0)),
        360 - Math.abs((p.h ?? 0) - (candOklch.h ?? 0)),
      );
      const dl = Math.abs(p.l - candOklch.l);
      return dh < 26 && dl < 0.18;
    });
    if (!tooClose) distinctSwatches.push(cand.hex);
  }

  const dominantAccent = distinctSwatches[0] ?? '#2563eb';
  const secondaryAccent = distinctSwatches[1] ?? dominantAccent;

  const variants: ExtractedThemeVariant[] = [
    {
      id: 'extracted-matched',
      label: sourceIsDark ? '원본 다크 무드' : '원본 라이트 무드',
      description: '이미지의 밝기와 대표 색상을 그대로 반영',
      isDark: sourceIsDark,
      palette: generateHarmonyPalette(dominantAccent, 'tinted-neutral', sourceIsDark, 0),
    },
    {
      id: 'extracted-light-clean',
      label: '밝은 클린',
      description: '추출 포인트 컬러 + 깨끗한 화이트 표면',
      isDark: false,
      palette: generateHarmonyPalette(dominantAccent, 'tinted-neutral', false, 0),
    },
    {
      id: 'extracted-dark-pro',
      label: '다크 프로',
      description: '추출 포인트 컬러 + 깊이 있는 다크 캔버스',
      isDark: true,
      palette: generateHarmonyPalette(dominantAccent, 'tinted-neutral', true, 0),
    },
    {
      id: 'extracted-secondary-pop',
      label: '보조색 리믹스',
      description: '이미지 속 보조 색감과 유사색 조화 적용',
      isDark: sourceIsDark,
      palette: generateHarmonyPalette(secondaryAccent, 'analogous', sourceIsDark, 1),
    },
  ];

  return {
    swatches: distinctSwatches.length > 0 ? distinctSwatches : [dominantAccent],
    dominantAccent,
    secondaryAccent,
    sourceIsDark,
    variants,
  };
}

/**
 * Loads an image File/Blob into an offscreen HTML5 canvas (max 120px) and extracts 4 UI themes.
 */
export async function extractThemeVariantsFromFile(
  file: Blob | File,
): Promise<ExtractedThemeResult> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.crossOrigin = 'anonymous';
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('이미지를 읽을 수 없습니다.'));
      el.src = url;
    });

    const maxDim = 120;
    const scale = Math.min(1, maxDim / Math.max(1, img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('브라우저 캔버스 컨텍스트를 초기화할 수 없습니다.');
    }
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h);
    return extractPaletteVariantsFromPixels(data.data, w, h);
  } finally {
    URL.revokeObjectURL(url);
  }
}
