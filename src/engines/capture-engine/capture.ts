import { snapdom } from '@zumer/snapdom';
import { domToPng } from 'modern-screenshot';
import type { ArtboardDocument, CaptureSliceManifest, StudioProject } from '@/types/studio';

export interface CaptureResultBundle {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  slices: Array<{
    manifest: CaptureSliceManifest;
    blob: Blob;
    dataUrl: string;
  }>;
}

/**
 * Computes section-aware vertical slice boundaries so NO root component is cut in half
 * when artboard height exceeds VLM optimal threshold (default 1800px).
 */
export function computeSmartSliceBoundaries(
  artboard: ArtboardDocument,
  maxSliceHeight = 1600,
): CaptureSliceManifest[] {
  const totalH = artboard.height;
  const roots = artboard.rootNodeIds
    .map((id) => artboard.nodes[id])
    .filter((n) => Boolean(n && n.visible));

  if (totalH <= maxSliceHeight + 200) {
    return [
      {
        index: 1,
        filename: '01-blueprint-som.png',
        yStart: 0,
        yEnd: totalH,
        markIds: roots.map((r) => r.markId),
      },
    ];
  }

  const slices: CaptureSliceManifest[] = [];
  let cursorY = 0;
  let idx = 1;

  while (cursorY < totalH - 40 && idx <= 12) {
    let targetEnd = Math.min(totalH, cursorY + maxSliceHeight);

    if (targetEnd < totalH) {
      // Find nodes straddling targetEnd and pull boundary up to the safest gap above them
      const straddling = roots.filter(
        (n) =>
          n.bounds.y > cursorY + 240 &&
          n.bounds.y < targetEnd &&
          n.bounds.y + n.bounds.height > targetEnd,
      );
      if (straddling.length > 0) {
        const earliestTop = Math.min(...straddling.map((n) => n.bounds.y));
        if (earliestTop > cursorY + 320) {
          targetEnd = Math.max(cursorY + 320, earliestTop - 12);
        }
      }
    }

    const enclosed = roots.filter(
      (n) => n.bounds.y + n.bounds.height > cursorY + 8 && n.bounds.y < targetEnd - 8,
    );

    slices.push({
      index: idx,
      filename: `slice-${String(idx).padStart(2, '0')}.png`,
      yStart: Math.round(cursorY),
      yEnd: Math.round(targetEnd),
      markIds: enclosed.map((n) => n.markId),
    });

    cursorY = targetEnd;
    idx += 1;
  }

  return slices;
}

async function dataUrlToBlob(dataUrl: string): Promise<Blob> {
  const res = await fetch(dataUrl);
  return res.blob();
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

async function captureElementToPngDataUrl(element: HTMLElement, scale: number): Promise<string> {
  if (typeof document !== 'undefined' && 'fonts' in document) {
    await document.fonts.ready;
  }

  try {
    const result = await snapdom(element, {
      scale,
      embedFonts: true,
    });
    const pngImg = await result.toPng();
    if (pngImg?.src && pngImg.src.startsWith('data:image')) {
      return pngImg.src;
    }
  } catch {
    // Fallback to modern-screenshot if SnapDOM encounters an edge-case browser issue
  }

  return domToPng(element, {
    scale,
    filter: (node) => {
      if (node instanceof HTMLElement && node.dataset.exportExclude === 'true') {
        return false;
      }
      return true;
    },
  });
}

export async function warmupCaptureEngine(element: HTMLElement | null): Promise<void> {
  if (!element) return;
  try {
    await snapdom(element, { scale: 1, embedFonts: true });
  } catch {
    // Silent warmup
  }
}

/**
 * Captures the target Artboard DOM node into PNG + optional Smart VLM Slices.
 */
export async function captureArtboardPng(
  element: HTMLElement,
  artboard: ArtboardDocument,
  options: {
    scale: 1 | 2;
    enableSmartSlicing: boolean;
  },
): Promise<CaptureResultBundle> {
  const dataUrl = await captureElementToPngDataUrl(element, options.scale);
  const blob = await dataUrlToBlob(dataUrl);
  const img = await loadImage(dataUrl);

  const slices: CaptureResultBundle['slices'] = [];
  if (options.enableSmartSlicing && artboard.height > 1800) {
    const manifests = computeSmartSliceBoundaries(artboard, 1600);
    const scaleY = img.naturalHeight / Math.max(1, artboard.height);

    for (const m of manifests) {
      const sy = Math.round(m.yStart * scaleY);
      const sh = Math.max(1, Math.round((m.yEnd - m.yStart) * scaleY));
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = sh;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, sy, img.naturalWidth, sh, 0, 0, img.naturalWidth, sh);
        const sliceUrl = canvas.toDataURL('image/png');
        const sliceBlob = await dataUrlToBlob(sliceUrl);
        slices.push({ manifest: m, blob: sliceBlob, dataUrl: sliceUrl });
      }
    }
  }

  return {
    blob,
    dataUrl,
    width: img.naturalWidth,
    height: img.naturalHeight,
    slices,
  };
}

/**
 * Composites a single-image Blueprint Spec Sheet PNG:
 * Left = Captured SoM Artboard, Right = Legend Panel (Block Index, Color Swatches, Design Dials).
 */
export async function buildCompositeSpecSheetPng(
  somDataUrl: string,
  project: StudioProject,
): Promise<{ blob: Blob; dataUrl: string }> {
  const ab = project.artboards[project.activeArtboardId];
  const img = await loadImage(somDataUrl);
  const sidebarW = 360;
  const pad = 28;
  const canvasW = img.naturalWidth + sidebarW + pad * 3;
  const canvasH = Math.max(img.naturalHeight + pad * 2, 760);

  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d')!;

  // Modu neutral graphite studio backdrop
  ctx.fillStyle = '#1a1b1e';
  ctx.fillRect(0, 0, canvasW, canvasH);

  // Draw captured artboard on left
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(pad - 1, pad - 1, img.naturalWidth + 2, img.naturalHeight + 2);
  ctx.drawImage(img, pad, pad);

  // Right Legend Panel
  const rx = img.naturalWidth + pad * 2;
  ctx.fillStyle = '#242529';
  ctx.fillRect(rx, pad, sidebarW, canvasH - pad * 2);
  ctx.strokeStyle = '#34363d';
  ctx.lineWidth = 1;
  ctx.strokeRect(rx, pad, sidebarW, canvasH - pad * 2);

  let cy = pad + 28;
  ctx.fillStyle = '#ff5436';
  ctx.font = '600 10px JetBrains Mono, monospace';
  ctx.fillText('MODU · VISUAL SPEC SHEET', rx + 20, cy);
  cy += 22;

  ctx.fillStyle = '#f5f5f5';
  ctx.font = '700 18px Pretendard, sans-serif';
  ctx.fillText(project.name.slice(0, 26), rx + 20, cy);
  cy += 22;

  ctx.fillStyle = '#b3b3b3';
  ctx.font = '400 11px JetBrains Mono, monospace';
  ctx.fillText(
    `${ab.name} (${ab.width}x${ab.height}) · ${project.designSystem.fidelity.toUpperCase()}`,
    rx + 20,
    cy,
  );
  cy += 28;

  // Color swatches
  ctx.fillStyle = '#8c8c8c';
  ctx.font = '600 10px Pretendard, sans-serif';
  ctx.fillText('COLOR TOKENS', rx + 20, cy);
  cy += 14;

  const swatches = [
    ['BG', project.designSystem.palette.background],
    ['SRF', project.designSystem.palette.surface],
    ['ACC', project.designSystem.palette.accent],
    ['TXT', project.designSystem.palette.textPrimary],
    ['BRD', project.designSystem.palette.border],
  ];
  swatches.forEach(([label, hex], idx) => {
    const sx = rx + 20 + idx * 64;
    ctx.fillStyle = hex;
    ctx.fillRect(sx, cy, 52, 22);
    ctx.strokeStyle = '#525252';
    ctx.strokeRect(sx, cy, 52, 22);
    ctx.fillStyle = '#b3b3b3';
    ctx.font = '400 10px JetBrains Mono, monospace';
    ctx.fillText(label, sx, cy + 35);
  });
  cy += 54;

  // Design Dials
  const d = project.designSystem.dials;
  ctx.fillStyle = '#8c8c8c';
  ctx.font = '600 10px Pretendard, sans-serif';
  ctx.fillText(
    `DIALS  D:${d.density} · R:${d.roundness} · E:${d.elevation} · M:${d.motion}`,
    rx + 20,
    cy,
  );
  cy += 28;

  // Component Index Legend
  ctx.fillStyle = '#8c8c8c';
  ctx.fillText('SET-OF-MARK LAYER INDEX', rx + 20, cy);
  cy += 20;

  const sortedNodes = Object.values(ab.nodes)
    .filter((n) => n.visible)
    .sort((a, b) => a.markId.localeCompare(b.markId))
    .slice(0, 26);

  for (const node of sortedNodes) {
    if (cy > canvasH - pad - 24) break;
    ctx.fillStyle = '#ff5436';
    ctx.fillRect(rx + 20, cy - 12, 62, 17);
    ctx.fillStyle = '#ffffff';
    ctx.font = '600 10px JetBrains Mono, monospace';
    ctx.fillText(node.markId.slice(0, 8), rx + 25, cy);

    ctx.fillStyle = '#f5f5f5';
    ctx.font = '500 12px Pretendard, sans-serif';
    ctx.fillText(node.name.slice(0, 22), rx + 90, cy);
    cy += 23;
  }

  const dataUrl = canvas.toDataURL('image/png');
  const blob = await dataUrlToBlob(dataUrl);
  return { blob, dataUrl };
}
