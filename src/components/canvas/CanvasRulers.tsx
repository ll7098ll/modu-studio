import { useEffect, useRef } from 'react';
import type { Bounds } from '@/types/studio';

interface CanvasRulersProps {
  width: number;
  height: number;
  camera: { x: number; y: number; zoom: number };
  artboardOriginOffsetY?: number;
  selectionBounds: Bounds | null;
  artboardSize: { width: number; height: number };
  studioTheme: 'dark' | 'light';
  cursorClientRef: React.MutableRefObject<{ x: number; y: number } | null>;
}

const RULER_SIZE = 20;

function pickStep(zoom: number): { major: number; minor: number } {
  if (zoom >= 1.6) return { major: 50, minor: 10 };
  if (zoom >= 0.75) return { major: 100, minor: 20 };
  if (zoom >= 0.4) return { major: 200, minor: 50 };
  return { major: 500, minor: 100 };
}

/**
 * Figma / Adobe XD precision DPR-scaled pixel rulers (Horizontal + Vertical)
 * with highlighted selection span band and live cursor guide tick.
 */
export function CanvasRulers({
  width,
  height,
  camera,
  artboardOriginOffsetY = 26,
  selectionBounds,
  artboardSize,
  studioTheme,
}: CanvasRulersProps) {
  const topCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const leftCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const dpr = window.devicePixelRatio || 1;
    const isDark = studioTheme === 'dark';
    const bg = isDark ? '#1e2024' : '#f4f4f3';
    const border = isDark ? '#34363d' : '#dedede';
    const tick = isDark ? '#545763' : '#b8b8b6';
    const labelColor = isDark ? '#8b8e9a' : '#71717a';
    const selBand = isDark ? 'rgba(255, 84, 54, 0.16)' : 'rgba(238, 75, 46, 0.13)';
    const selEdge = isDark ? '#ff5436' : '#ee4b2e';

    const { major, minor } = pickStep(camera.zoom);

    // Horizontal top ruler
    const topEl = topCanvasRef.current;
    if (topEl && width > RULER_SIZE) {
      const rw = Math.max(1, Math.floor(width - RULER_SIZE));
      topEl.width = rw * dpr;
      topEl.height = RULER_SIZE * dpr;
      const ctx = topEl.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, rw, RULER_SIZE);

        // Origin of artboard in ruler-local coordinates
        const originX = camera.x - RULER_SIZE;

        // Highlight active selection or artboard bounds
        const band = selectionBounds ?? {
          x: 0,
          y: 0,
          width: artboardSize.width,
          height: artboardSize.height,
        };
        const bx1 = originX + band.x * camera.zoom;
        const bx2 = originX + (band.x + band.width) * camera.zoom;
        ctx.fillStyle = selBand;
        ctx.fillRect(bx1, 0, Math.max(1, bx2 - bx1), RULER_SIZE);
        ctx.fillStyle = selEdge;
        ctx.fillRect(Math.round(bx1), RULER_SIZE - 2, Math.max(1, Math.round(bx2 - bx1)), 2);

        const startWorld = Math.floor(-originX / camera.zoom / minor) * minor;
        const endWorld = Math.ceil((rw - originX) / camera.zoom / minor) * minor;

        ctx.strokeStyle = tick;
        ctx.fillStyle = labelColor;
        ctx.font = '500 9px "JetBrains Mono", monospace';
        ctx.textBaseline = 'top';

        ctx.beginPath();
        for (let w = startWorld; w <= endWorld; w += minor) {
          const sx = Math.round(originX + w * camera.zoom) + 0.5;
          if (sx < -40 || sx > rw + 40) continue;
          const isMajor = w % major === 0;
          ctx.moveTo(sx, isMajor ? 5 : 13);
          ctx.lineTo(sx, RULER_SIZE);
          if (isMajor) {
            ctx.fillText(String(w), sx + 3, 2);
          }
        }
        ctx.stroke();

        // Bottom hairline
        ctx.fillStyle = border;
        ctx.fillRect(0, RULER_SIZE - 1, rw, 1);
      }
    }

    // Vertical left ruler
    const leftEl = leftCanvasRef.current;
    if (leftEl && height > RULER_SIZE) {
      const rh = Math.max(1, Math.floor(height - RULER_SIZE));
      leftEl.width = RULER_SIZE * dpr;
      leftEl.height = rh * dpr;
      const ctx = leftEl.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, RULER_SIZE, rh);

        // Account for Artboard title bar sitting above the artboard frame
        const originY = camera.y + artboardOriginOffsetY * camera.zoom - RULER_SIZE;

        const band = selectionBounds ?? {
          x: 0,
          y: 0,
          width: artboardSize.width,
          height: artboardSize.height,
        };
        const by1 = originY + band.y * camera.zoom;
        const by2 = originY + (band.y + band.height) * camera.zoom;
        ctx.fillStyle = selBand;
        ctx.fillRect(0, by1, RULER_SIZE, Math.max(1, by2 - by1));
        ctx.fillStyle = selEdge;
        ctx.fillRect(RULER_SIZE - 2, Math.round(by1), 2, Math.max(1, Math.round(by2 - by1)));

        const startWorld = Math.floor(-originY / camera.zoom / minor) * minor;
        const endWorld = Math.ceil((rh - originY) / camera.zoom / minor) * minor;

        ctx.strokeStyle = tick;
        ctx.fillStyle = labelColor;
        ctx.font = '500 9px "JetBrains Mono", monospace';
        ctx.textBaseline = 'top';

        ctx.beginPath();
        for (let w = startWorld; w <= endWorld; w += minor) {
          const sy = Math.round(originY + w * camera.zoom) + 0.5;
          if (sy < -40 || sy > rh + 40) continue;
          const isMajor = w % major === 0;
          ctx.moveTo(isMajor ? 5 : 13, sy);
          ctx.lineTo(RULER_SIZE, sy);
          if (isMajor) {
            ctx.save();
            ctx.translate(2, sy + 3);
            ctx.rotate(-Math.PI / 2);
            ctx.textAlign = 'right';
            ctx.fillText(String(w), 0, 0);
            ctx.restore();
          }
        }
        ctx.stroke();

        // Right hairline
        ctx.fillStyle = border;
        ctx.fillRect(RULER_SIZE - 1, 0, 1, rh);
      }
    }
  }, [
    width,
    height,
    camera.x,
    camera.y,
    camera.zoom,
    artboardOriginOffsetY,
    selectionBounds,
    artboardSize.width,
    artboardSize.height,
    studioTheme,
  ]);

  return (
    <div
      data-export-exclude="true"
      className="pointer-events-none absolute inset-0 z-20 select-none"
    >
      {/* Top-Left Corner Box */}
      <div
        style={{ width: RULER_SIZE, height: RULER_SIZE }}
        className="absolute top-0 left-0 flex items-center justify-center border-r border-b border-[var(--studio-border)] bg-[var(--studio-ruler-bg)] font-mono text-[8px] text-[var(--studio-ruler-text)]"
      >
        px
      </div>
      {/* Horizontal Ruler */}
      <canvas
        ref={topCanvasRef}
        style={{ left: RULER_SIZE, width: Math.max(0, width - RULER_SIZE), height: RULER_SIZE }}
        className="absolute top-0 block"
      />
      {/* Vertical Ruler */}
      <canvas
        ref={leftCanvasRef}
        style={{ top: RULER_SIZE, width: RULER_SIZE, height: Math.max(0, height - RULER_SIZE) }}
        className="absolute left-0 block"
      />
    </div>
  );
}
