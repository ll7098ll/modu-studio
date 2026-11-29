import { memo } from 'react';
import type { CatalogCategory } from '@/types/studio';
import { renderEssentialGlyph } from './EssentialGlyphs';
import { renderLandingGlyph } from './LandingGlyphs';
import { renderMobileGlyph } from './MobileGlyphs';
import { renderWorkGlyph } from './WorkGlyphs';

interface MiniComponentGlyphProps {
  category: CatalogCategory;
  type: string;
}

/**
 * Crisp per-component architectural SVG icon library (60+ distinct glyphs).
 * Designed for instant 0.2s visual recognition in the Left Palette — like Figma,
 * Framer, Webflow, and shadcn/ui component pickers — zero blurry downscaled DOM text.
 */
export const MiniComponentGlyph = memo(function MiniComponentGlyph({
  category,
  type,
}: MiniComponentGlyphProps) {
  const fg = 'var(--studio-text)';
  const sub = 'var(--studio-text-secondary)';
  const muted = 'var(--studio-text-muted)';
  const line = 'var(--studio-border-strong)';
  const surf = 'var(--studio-surface)';
  const acc = 'var(--studio-accent)';
  const warn = 'var(--studio-warn)';
  const ok = 'var(--studio-socket)';

  const svgCls = 'h-9 w-14 shrink-0';

  const palette = { fg, sub, muted, line, surf, acc, svgCls };
  const bundled =
    renderEssentialGlyph(type, palette) ??
    renderLandingGlyph(type, palette) ??
    renderMobileGlyph(type, palette) ??
    renderWorkGlyph(type, palette);
  if (bundled) return bundled;

  // --- Specific Per-Component Icons (All 67 shadcn/ui Primitives + Major Blocks) ---
  switch (type) {
    // 1. BUTTONS & ACTIONS
    case 'btn-primary':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="10" y="11" width="44" height="18" rx="5" fill={acc} />
          <rect x="21" y="18.5" width="22" height="3" rx="1.5" fill="#fff" />
        </svg>
      );
    case 'btn-secondary':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="10" y="11" width="44" height="18" rx="5" stroke={fg} strokeWidth="1.5" />
          <rect x="21" y="18.5" width="22" height="3" rx="1.5" fill={sub} />
        </svg>
      );
    case 'ui-icon-button':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="20"
            y="8"
            width="24"
            height="24"
            rx="6"
            stroke={fg}
            strokeWidth="1.5"
            fill={surf}
          />
          <path d="M32 14.5V25.5M26.5 20H37.5" stroke={acc} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'btn-group':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="6" y="12" width="52" height="16" rx="4" stroke={sub} strokeWidth="1.3" />
          <rect x="7" y="13" width="16.5" height="14" rx="3" fill={acc} fillOpacity="0.28" />
          <path d="M23.5 12V28M40.5 12V28" stroke={sub} strokeWidth="1.2" />
          <rect x="11" y="18.5" width="9" height="2.8" rx="1.2" fill={acc} />
          <rect x="27.5" y="18.5" width="9" height="2.8" rx="1.2" fill={muted} />
          <rect x="44.5" y="18.5" width="9" height="2.8" rx="1.2" fill={muted} />
        </svg>
      );
    case 'btn-split':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="8" y="11" width="48" height="18" rx="5" fill={acc} />
          <rect x="14" y="18.5" width="22" height="3" rx="1.5" fill="#fff" />
          <path d="M42 11V29" stroke="#fff" strokeOpacity="0.35" strokeWidth="1.3" />
          <path
            d="M46.5 18.5L49 21.5L51.5 18.5"
            stroke="#fff"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'ui-toggle':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="17"
            y="9"
            width="30"
            height="22"
            rx="5"
            fill={acc}
            fillOpacity="0.2"
            stroke={acc}
            strokeWidth="1.5"
          />
          <path
            d="M27 14H34C36 14 37 15.2 37 16.8C37 18.1 36.2 19 35 19.4C36.5 19.8 37.5 21 37.5 22.6C37.5 24.5 36.2 26 34 26H27V14Z"
            stroke={acc}
            strokeWidth="1.7"
          />
        </svg>
      );
    case 'ui-toggle-group':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="8" y="11" width="48" height="18" rx="4" stroke={sub} strokeWidth="1.3" />
          <rect x="10" y="13" width="14" height="14" rx="2.5" fill={acc} fillOpacity="0.25" />
          <text
            x="14.5"
            y="23.5"
            fill={acc}
            fontSize="10"
            fontWeight="800"
            fontFamily="Pretendard, sans-serif"
          >
            B
          </text>
          <text
            x="30.5"
            y="23.5"
            fill={sub}
            fontSize="10"
            fontStyle="italic"
            fontWeight="700"
            fontFamily="serif"
          >
            I
          </text>
          <text
            x="45"
            y="23.5"
            fill={sub}
            fontSize="10"
            fontWeight="700"
            textDecoration="underline"
            fontFamily="Pretendard, sans-serif"
          >
            U
          </text>
        </svg>
      );

    // 2. FORMS & INPUTS
    case 'input-text':
    case 'input-password':
    case 'input-phone':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="7"
            y="11"
            width="50"
            height="18"
            rx="4"
            stroke={sub}
            strokeWidth="1.4"
            fill={surf}
          />
          <path d="M14 15.5V24.5" stroke={acc} strokeWidth="1.8" strokeLinecap="round" />
          <rect x="18" y="18.5" width="22" height="3" rx="1.2" fill={muted} />
        </svg>
      );
    case 'ui-input-group':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="6"
            y="11"
            width="52"
            height="18"
            rx="4"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <path d="M22 11V29" stroke={line} strokeWidth="1.3" />
          <rect x="7" y="12" width="14.5" height="16" rx="3" fill={line} fillOpacity="0.45" />
          <rect x="10" y="18.5" width="9" height="2.8" rx="1" fill={sub} />
          <rect x="26" y="18.5" width="24" height="2.8" rx="1" fill={muted} />
        </svg>
      );
    case 'input-search':
    case 'inputs-mobile-search':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="6"
            y="11"
            width="52"
            height="18"
            rx="9"
            stroke={sub}
            strokeWidth="1.4"
            fill={surf}
          />
          <circle cx="16.5" cy="19.5" r="3.6" stroke={acc} strokeWidth="1.5" />
          <path d="M19.3 22.3L21.5 24.5" stroke={acc} strokeWidth="1.5" strokeLinecap="round" />
          <rect x="25" y="18.5" width="22" height="2.8" rx="1.2" fill={muted} />
        </svg>
      );
    case 'input-textarea':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="8"
            y="6"
            width="48"
            height="28"
            rx="4"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <rect x="13" y="11.5" width="32" height="2.5" rx="1" fill={sub} />
          <rect x="13" y="17" width="38" height="2.5" rx="1" fill={muted} />
          <rect x="13" y="22.5" width="24" height="2.5" rx="1" fill={muted} />
          <path
            d="M51 28L53 26M48 31L53 26"
            stroke={muted}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'ui-form-field':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="8" y="6" width="20" height="3" rx="1.2" fill={fg} />
          <rect
            x="8"
            y="12"
            width="48"
            height="15"
            rx="3.5"
            stroke={acc}
            strokeWidth="1.4"
            fill={surf}
          />
          <rect x="13" y="18.2" width="22" height="2.6" rx="1" fill={muted} />
          <rect x="8" y="31" width="32" height="2.4" rx="1" fill={muted} />
        </svg>
      );
    case 'ui-label':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="10" y="17" width="34" height="5" rx="2" fill={fg} />
          <circle cx="50" cy="17" r="2.6" fill="#f24822" />
        </svg>
      );
    case 'input-select':
    case 'input-autocomplete':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="7"
            y="11"
            width="50"
            height="18"
            rx="4"
            stroke={sub}
            strokeWidth="1.4"
            fill={surf}
          />
          <rect x="13" y="18.5" width="24" height="3" rx="1.2" fill={sub} />
          <path
            d="M46 18L49.5 21.8L53 18"
            stroke={acc}
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'ui-checkbox':
    case 'input-checkbox-group':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="10" y="12" width="16" height="16" rx="3.5" fill={acc} />
          <path
            d="M14 20.2L17 23.2L22.5 16.8"
            stroke="#fff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="31" y="15.5" width="23" height="3" rx="1.2" fill={fg} />
          <rect x="31" y="21.5" width="17" height="2.5" rx="1" fill={muted} />
        </svg>
      );
    case 'ui-radio-group':
    case 'input-radio-cards':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <circle cx="16" cy="13" r="5.5" stroke={acc} strokeWidth="1.6" />
          <circle cx="16" cy="13" r="2.6" fill={acc} />
          <rect x="26" y="11.5" width="26" height="3" rx="1.2" fill={fg} />
          <circle cx="16" cy="27" r="5.5" stroke={muted} strokeWidth="1.5" />
          <rect x="26" y="25.5" width="20" height="3" rx="1.2" fill={muted} />
        </svg>
      );
    case 'input-switch':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="14" y="11" width="36" height="18" rx="9" fill={acc} />
          <circle cx="41" cy="20" r="6.5" fill="#fff" />
        </svg>
      );
    case 'input-slider':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="8" y="18" width="48" height="4" rx="2" fill={line} />
          <rect x="8" y="18" width="28" height="4" rx="2" fill={acc} />
          <circle cx="36" cy="20" r="6" fill={surf} stroke={acc} strokeWidth="2.2" />
        </svg>
      );
    case 'input-otp':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          {[7, 20, 33, 46].map((x, i) => (
            <g key={x}>
              <rect
                x={x}
                y="11"
                width="11"
                height="18"
                rx="3"
                stroke={i === 1 ? acc : sub}
                strokeWidth={i === 1 ? '1.6' : '1.2'}
                fill={surf}
              />
              {i < 2 && <circle cx={x + 5.5} cy="20" r="2" fill={fg} />}
            </g>
          ))}
        </svg>
      );
    case 'input-date-picker':
    case 'data-calendar':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="11"
            y="7"
            width="42"
            height="27"
            rx="4"
            stroke={sub}
            strokeWidth="1.4"
            fill={surf}
          />
          <path d="M11 15H53" stroke={line} strokeWidth="1.2" />
          <path d="M21 5V10M43 5V10" stroke={fg} strokeWidth="1.6" strokeLinecap="round" />
          {[17, 25, 33, 41].map((x) => (
            <rect
              key={x}
              x={x}
              y="19"
              width="4.5"
              height="3.5"
              rx="1"
              fill={x === 33 ? acc : muted}
            />
          ))}
          {[17, 25, 33, 41].map((x) => (
            <rect key={`b-${x}`} x={x} y="25.5" width="4.5" height="3.5" rx="1" fill={muted} />
          ))}
        </svg>
      );

    // 3. TYPOGRAPHY & ICONS
    case 'ui-icon':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="17"
            y="5"
            width="30"
            height="30"
            rx="8"
            fill={acc}
            fillOpacity="0.16"
            stroke={acc}
            strokeWidth="1.4"
          />
          <path
            d="M32 12L34.3 17.7L40 20L34.3 22.3L32 28L29.7 22.3L24 20L29.7 17.7L32 12Z"
            fill={acc}
          />
        </svg>
      );
    case 'typo-h1':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <text
            x="15"
            y="27"
            fill={fg}
            fontSize="20"
            fontWeight="800"
            fontFamily="Pretendard, sans-serif"
          >
            H1
          </text>
          <rect x="44" y="23" width="6" height="4" rx="1" fill={acc} />
        </svg>
      );
    case 'typo-h2':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <text
            x="18"
            y="26"
            fill={fg}
            fontSize="17"
            fontWeight="700"
            fontFamily="Pretendard, sans-serif"
          >
            H2
          </text>
        </svg>
      );
    case 'typo-h3':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <text
            x="20"
            y="25"
            fill={sub}
            fontSize="15"
            fontWeight="700"
            fontFamily="Pretendard, sans-serif"
          >
            H3
          </text>
        </svg>
      );
    case 'typo-paragraph':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="10" y="10" width="44" height="3" rx="1.2" fill={fg} />
          <rect x="10" y="16.5" width="40" height="2.8" rx="1.2" fill={sub} />
          <rect x="10" y="23" width="44" height="2.8" rx="1.2" fill={muted} />
          <rect x="10" y="29" width="28" height="2.8" rx="1.2" fill={muted} />
        </svg>
      );
    case 'typo-link':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <path d="M26 24L38 16" stroke={acc} strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M29 14H23C19.7 14 17 16.7 17 20C17 23.3 19.7 26 23 26H29"
            stroke={acc}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M35 14H41C44.3 14 47 16.7 47 20C47 23.3 44.3 26 41 26H35"
            stroke={acc}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'typo-kbd':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="14"
            y="10"
            width="36"
            height="20"
            rx="4.5"
            stroke={sub}
            strokeWidth="1.5"
            fill={surf}
          />
          <path d="M16 28.5H48" stroke={line} strokeWidth="2" strokeLinecap="round" />
          <text
            x="22"
            y="23.5"
            fill={fg}
            fontSize="10"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            ⌘K
          </text>
        </svg>
      );
    case 'typo-blockquote':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="11" y="9" width="3.5" height="22" rx="1.7" fill={acc} />
          <rect x="19" y="12" width="33" height="3" rx="1.2" fill={sub} />
          <rect x="19" y="18.5" width="29" height="3" rx="1.2" fill={muted} />
          <rect x="19" y="25" width="18" height="2.5" rx="1" fill={muted} />
        </svg>
      );

    // 4. LAYOUT & SURFACES
    case 'frame-card':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="9"
            y="5"
            width="46"
            height="30"
            rx="5"
            stroke={sub}
            strokeWidth="1.4"
            fill={surf}
          />
          <rect x="14" y="10" width="20" height="3.2" rx="1.2" fill={fg} />
          <rect x="14" y="16" width="34" height="2.4" rx="1" fill={muted} />
          <path d="M9 24H55" stroke={line} strokeWidth="1" />
          <rect x="37" y="27" width="13" height="5" rx="2" fill={acc} />
        </svg>
      );
    case 'ui-box':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="11"
            y="7"
            width="42"
            height="26"
            rx="4"
            stroke={acc}
            strokeWidth="1.5"
            strokeDasharray="3.5 2.5"
            fill={acc}
            fillOpacity="0.08"
          />
          <rect x="9" y="5" width="4" height="4" fill={surf} stroke={acc} strokeWidth="1.2" />
          <rect x="51" y="5" width="4" height="4" fill={surf} stroke={acc} strokeWidth="1.2" />
          <rect x="9" y="31" width="4" height="4" fill={surf} stroke={acc} strokeWidth="1.2" />
          <rect x="51" y="31" width="4" height="4" fill={surf} stroke={acc} strokeWidth="1.2" />
        </svg>
      );
    case 'frame-divider':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <path d="M8 20H56" stroke={sub} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="32" cy="20" r="2.5" fill={acc} />
        </svg>
      );
    case 'frame-split-pane':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="7"
            y="6"
            width="50"
            height="28"
            rx="4"
            stroke={sub}
            strokeWidth="1.4"
            fill={surf}
          />
          <path d="M32 6V34" stroke={acc} strokeWidth="1.6" />
          <rect x="29.5" y="16" width="5" height="8" rx="1.5" fill={acc} />
        </svg>
      );
    case 'ui-scroll-area':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="10"
            y="5"
            width="44"
            height="30"
            rx="4"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <rect x="15" y="10" width="26" height="2.6" rx="1" fill={sub} />
          <rect x="15" y="16" width="22" height="2.6" rx="1" fill={muted} />
          <rect x="15" y="22" width="26" height="2.6" rx="1" fill={muted} />
          <rect x="15" y="28" width="18" height="2.6" rx="1" fill={muted} />
          <rect x="48" y="9" width="2.8" height="12" rx="1.4" fill={acc} />
        </svg>
      );
    case 'ui-aspect-ratio':
    case 'media-image':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="8"
            y="6"
            width="48"
            height="28"
            rx="4"
            stroke={sub}
            strokeWidth="1.4"
            fill={surf}
          />
          <circle cx="20" cy="14.5" r="3" fill={acc} />
          <path
            d="M10 31L23 20L32 27L42 17L54 31"
            stroke={sub}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // 5. NAVIGATION & MENUS
    case 'nav-tabs':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <path d="M7 25H57" stroke={line} strokeWidth="1.3" />
          <rect x="9" y="15" width="13" height="3.5" rx="1.2" fill={acc} />
          <path d="M8 25H23" stroke={acc} strokeWidth="2.4" strokeLinecap="round" />
          <rect x="27" y="15" width="12" height="3.5" rx="1.2" fill={muted} />
          <rect x="44" y="15" width="11" height="3.5" rx="1.2" fill={muted} />
        </svg>
      );
    case 'nav-breadcrumb':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="7" y="18" width="11" height="3.5" rx="1.2" fill={muted} />
          <path
            d="M21.5 17.5L24 20L21.5 22.5"
            stroke={muted}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <rect x="27" y="18" width="11" height="3.5" rx="1.2" fill={muted} />
          <path
            d="M41.5 17.5L44 20L41.5 22.5"
            stroke={muted}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <rect x="47" y="18" width="11" height="3.5" rx="1.2" fill={acc} />
        </svg>
      );
    case 'nav-pagination':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <path d="M12 17L9 20L12 23" stroke={muted} strokeWidth="1.4" strokeLinecap="round" />
          <rect x="17" y="13" width="10" height="14" rx="3" stroke={line} strokeWidth="1.2" />
          <rect x="29" y="13" width="10" height="14" rx="3" fill={acc} />
          <rect x="41" y="13" width="10" height="14" rx="3" stroke={line} strokeWidth="1.2" />
          <path d="M54 17L57 20L54 23" stroke={muted} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'ui-menubar':
    case 'ui-navigation-menu':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="6"
            y="12"
            width="52"
            height="16"
            rx="4"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <rect x="9" y="15" width="13" height="10" rx="2.5" fill={acc} fillOpacity="0.22" />
          <rect x="11.5" y="18.8" width="8" height="2.4" rx="1" fill={acc} />
          <rect x="26" y="18.8" width="11" height="2.4" rx="1" fill={sub} />
          <rect x="42" y="18.8" width="11" height="2.4" rx="1" fill={muted} />
        </svg>
      );
    case 'nav-segmented':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="7" y="12" width="50" height="16" rx="5" fill={line} fillOpacity="0.55" />
          <rect x="9" y="14" width="16" height="12" rx="3.5" fill={surf} />
          <rect x="13" y="18.8" width="8" height="2.4" rx="1" fill={acc} />
          <rect x="29" y="18.8" width="8" height="2.4" rx="1" fill={muted} />
          <rect x="44" y="18.8" width="8" height="2.4" rx="1" fill={muted} />
        </svg>
      );

    // 6. DATA, DISPLAY & FEEDBACK
    case 'ui-avatar':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <circle
            cx="32"
            cy="20"
            r="13"
            fill={acc}
            fillOpacity="0.2"
            stroke={acc}
            strokeWidth="1.5"
          />
          <circle cx="32" cy="16.5" r="4.2" fill={acc} />
          <path
            d="M23.5 29C25 24.8 28.2 23 32 23C35.8 23 39 24.8 40.5 29"
            stroke={acc}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="42" cy="29" r="3.2" fill={ok} stroke={surf} strokeWidth="1.5" />
        </svg>
      );
    case 'data-badge':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="13"
            y="12"
            width="38"
            height="16"
            rx="8"
            fill={acc}
            fillOpacity="0.2"
            stroke={acc}
            strokeWidth="1.4"
          />
          <circle cx="22" cy="20" r="2.5" fill={acc} />
          <rect x="28" y="18.5" width="16" height="3" rx="1.5" fill={fg} />
        </svg>
      );
    case 'ui-table':
    case 'data-table':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="7"
            y="6"
            width="50"
            height="28"
            rx="4"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <path d="M7 14H57M7 21H57M7 28H57M25 6V34M43 6V34" stroke={line} strokeWidth="1.1" />
          <rect x="10" y="9" width="11" height="2.4" rx="1" fill={acc} />
          <rect x="28" y="9" width="11" height="2.4" rx="1" fill={sub} />
          <rect x="46" y="9" width="8" height="2.4" rx="1" fill={sub} />
        </svg>
      );
    case 'data-accordion':
    case 'ui-collapsible':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="8"
            y="6"
            width="48"
            height="13"
            rx="3"
            stroke={acc}
            strokeWidth="1.3"
            fill={surf}
          />
          <rect x="13" y="10.5" width="22" height="2.6" rx="1" fill={fg} />
          <path d="M47 11L50 14L53 11" stroke={acc} strokeWidth="1.4" strokeLinecap="round" />
          <rect x="8" y="22" width="48" height="6" rx="2.5" stroke={line} strokeWidth="1.2" />
          <rect x="8" y="30" width="48" height="5" rx="2.5" stroke={line} strokeWidth="1.2" />
        </svg>
      );
    case 'media-carousel':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="15"
            y="7"
            width="34"
            height="21"
            rx="4"
            stroke={acc}
            strokeWidth="1.4"
            fill={surf}
          />
          <path
            d="M10 15L7 18L10 21M54 15L57 18L54 21"
            stroke={sub}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="27" cy="33" r="1.8" fill={muted} />
          <circle cx="32" cy="33" r="2.2" fill={acc} />
          <circle cx="37" cy="33" r="1.8" fill={muted} />
        </svg>
      );
    case 'ui-progress':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="8" y="16" width="48" height="8" rx="4" fill={line} />
          <rect x="8" y="16" width="33" height="8" rx="4" fill={acc} />
        </svg>
      );
    case 'overlay-skeleton':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <circle cx="16" cy="15" r="6" fill={line} />
          <rect x="26" y="11" width="28" height="4" rx="2" fill={line} />
          <rect x="26" y="18" width="20" height="3.5" rx="1.7" fill={line} fillOpacity="0.65" />
          <rect x="10" y="27" width="44" height="5" rx="2.5" fill={line} fillOpacity="0.55" />
        </svg>
      );
    case 'ui-spinner':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <circle cx="32" cy="20" r="10" stroke={line} strokeWidth="3" />
          <path d="M32 10A10 10 0 0 1 42 20" stroke={acc} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    // 7. OVERLAYS, DIALOGS & MENUS
    case 'overlay-modal':
    case 'overlay-confirm-dialog':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="6" y="4" width="52" height="32" rx="4" fill={line} fillOpacity="0.3" />
          <rect
            x="14"
            y="8"
            width="36"
            height="24"
            rx="4"
            fill={surf}
            stroke={acc}
            strokeWidth="1.5"
          />
          <rect x="19" y="13" width="16" height="3" rx="1" fill={fg} />
          <rect x="19" y="18.5" width="24" height="2.2" rx="1" fill={muted} />
          <rect
            x="35"
            y="24"
            width="11"
            height="4.5"
            rx="1.5"
            fill={type === 'overlay-confirm-dialog' ? '#f24822' : acc}
          />
        </svg>
      );
    case 'overlay-drawer':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="6"
            y="5"
            width="52"
            height="30"
            rx="4"
            stroke={line}
            strokeWidth="1.2"
            strokeDasharray="2.5 2"
          />
          <rect
            x="34"
            y="5"
            width="24"
            height="30"
            rx="4"
            fill={surf}
            stroke={acc}
            strokeWidth="1.5"
          />
          <rect x="39" y="11" width="14" height="2.8" rx="1" fill={fg} />
          <rect x="39" y="17" width="12" height="2.2" rx="1" fill={muted} />
          <rect x="39" y="22" width="14" height="2.2" rx="1" fill={muted} />
        </svg>
      );
    case 'overlay-bottom-sheet':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="10"
            y="4"
            width="44"
            height="32"
            rx="4"
            stroke={line}
            strokeWidth="1.2"
            strokeDasharray="2.5 2"
          />
          <rect
            x="10"
            y="16"
            width="44"
            height="20"
            rx="4"
            fill={surf}
            stroke={acc}
            strokeWidth="1.5"
          />
          <rect x="26" y="19.5" width="12" height="2.2" rx="1.1" fill={muted} />
          <rect x="16" y="25" width="24" height="2.5" rx="1" fill={sub} />
          <rect x="16" y="30" width="32" height="2.2" rx="1" fill={muted} />
        </svg>
      );
    case 'overlay-popover':
    case 'ui-hover-card':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="13"
            y="6"
            width="38"
            height="21"
            rx="4"
            fill={surf}
            stroke={acc}
            strokeWidth="1.4"
          />
          <path
            d="M28 27L32 32L36 27"
            fill={surf}
            stroke={acc}
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <rect x="18" y="11.5" width="18" height="2.8" rx="1" fill={fg} />
          <rect x="18" y="17" width="26" height="2.2" rx="1" fill={muted} />
        </svg>
      );
    case 'overlay-dropdown':
    case 'ui-context-menu':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="16"
            y="5"
            width="32"
            height="30"
            rx="4"
            fill={surf}
            stroke={sub}
            strokeWidth="1.4"
          />
          <rect x="19" y="8" width="26" height="6" rx="2" fill={acc} fillOpacity="0.22" />
          <rect x="22" y="10" width="14" height="2.2" rx="1" fill={acc} />
          <rect x="22" y="18" width="18" height="2.2" rx="1" fill={sub} />
          <path d="M18 23.5H46" stroke={line} strokeWidth="1" />
          <rect x="22" y="27" width="14" height="2.2" rx="1" fill="#f24822" />
        </svg>
      );
    case 'overlay-tooltip':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="14" y="10" width="36" height="15" rx="4" fill={fg} />
          <path d="M29 25L32 29.5L35 25" fill={fg} />
          <rect x="21" y="16" width="22" height="3" rx="1.2" fill={surf} />
        </svg>
      );
    case 'overlay-command-palette':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="9"
            y="5"
            width="46"
            height="30"
            rx="5"
            fill={surf}
            stroke={acc}
            strokeWidth="1.4"
          />
          <path d="M9 15H55" stroke={line} strokeWidth="1.1" />
          <text
            x="14"
            y="12.5"
            fill={acc}
            fontSize="7.5"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            ⌘K
          </text>
          <rect x="14" y="19" width="28" height="2.5" rx="1" fill={fg} />
          <rect x="14" y="25" width="22" height="2.5" rx="1" fill={muted} />
        </svg>
      );
    case 'overlay-alert-banner':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="7"
            y="9"
            width="50"
            height="22"
            rx="4"
            fill={warn}
            fillOpacity="0.14"
            stroke={warn}
            strokeWidth="1.4"
          />
          <circle cx="16" cy="20" r="4.5" stroke={warn} strokeWidth="1.5" />
          <path
            d="M16 17.5V20.5M16 22.4V22.6"
            stroke={warn}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <rect x="25" y="15.5" width="24" height="3" rx="1.2" fill={fg} />
          <rect x="25" y="21.5" width="18" height="2.5" rx="1" fill={muted} />
        </svg>
      );
    case 'overlay-toast':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="8"
            y="12"
            width="48"
            height="16"
            rx="5"
            fill={surf}
            stroke={sub}
            strokeWidth="1.4"
          />
          <circle cx="17" cy="20" r="4" fill={ok} />
          <path
            d="M15 20L16.5 21.5L19.5 18.5"
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <rect x="25" y="18.5" width="24" height="3" rx="1.2" fill={fg} />
        </svg>
      );
    case 'overlay-empty-state':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="9"
            y="5"
            width="46"
            height="30"
            rx="4"
            stroke={muted}
            strokeWidth="1.3"
            strokeDasharray="3 2.5"
          />
          <circle cx="32" cy="15" r="4.5" stroke={sub} strokeWidth="1.4" />
          <rect x="21" y="23" width="22" height="2.6" rx="1" fill={sub} />
          <rect x="25" y="28" width="14" height="3.5" rx="1.5" fill={acc} />
        </svg>
      );
    // 8. EXPANDED MARKETING, CHARTS, WORKPLACE, COMMERCE, AI & SPECIAL DOMAIN GLYPHS (+95)
    case 'mkt-marquee-strip':
    case 'chart-live-ticker':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="4"
            y="13"
            width="56"
            height="14"
            rx="4"
            stroke={sub}
            strokeWidth="1.2"
            fill={surf}
          />
          <rect x="8" y="18" width="12" height="4" rx="1.5" fill={acc} />
          <rect x="24" y="18" width="14" height="4" rx="1.5" fill={sub} />
          <rect x="42" y="18" width="14" height="4" rx="1.5" fill={muted} />
        </svg>
      );
    case 'mkt-pricing-calculator':
    case 'estate-mortgage-calc':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="7"
            y="5"
            width="50"
            height="30"
            rx="4"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <path d="M13 15 H51" stroke={line} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M13 15 H36" stroke={acc} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="36" cy="15" r="3" fill={acc} />
          <rect x="13" y="23" width="18" height="6" rx="2" fill={fg} />
          <rect x="38" y="23" width="13" height="6" rx="2" fill={acc} />
        </svg>
      );
    case 'mkt-team-grid':
    case 'mkt-press-badges':
    case 'mkt-trust-guarantees':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          {[8, 25, 42].map((x) => (
            <g key={x}>
              <rect
                x={x}
                y="7"
                width="14"
                height="26"
                rx="3"
                stroke={sub}
                strokeWidth="1.2"
                fill={surf}
              />
              <circle cx={x + 7} cy="15" r="3.5" fill={acc} fillOpacity="0.8" />
              <rect x={x + 2.5} y="22" width="9" height="2.4" rx="1" fill={sub} />
              <rect x={x + 3.5} y="26.5" width="7" height="2" rx="1" fill={muted} />
            </g>
          ))}
        </svg>
      );
    case 'mkt-app-download-banner':
    case 'mkt-referral-card':
    case 'mkt-announcement-modal':
    case 'mkt-newsletter-hero':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="6"
            y="7"
            width="52"
            height="26"
            rx="4"
            stroke={acc}
            strokeWidth="1.3"
            fill={surf}
          />
          <rect x="11" y="12" width="24" height="3.5" rx="1.2" fill={fg} />
          <rect x="11" y="18" width="18" height="2.5" rx="1" fill={muted} />
          <rect x="11" y="24" width="14" height="5" rx="2" fill={acc} />
          <rect
            x="42"
            y="12"
            width="11"
            height="16"
            rx="2"
            stroke={sub}
            strokeWidth="1.2"
            fill={line}
            fillOpacity="0.35"
          />
        </svg>
      );
    case 'mkt-brand-timeline':
    case 'legal-case-progress':
    case 'saas-approval-flow':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <path d="M12 16 H52" stroke={line} strokeWidth="1.8" />
          <circle cx="14" cy="16" r="4" fill={ok} />
          <circle cx="32" cy="16" r="4" fill={acc} />
          <circle cx="50" cy="16" r="4" stroke={sub} strokeWidth="1.4" fill={surf} />
          <rect x="9" y="24" width="10" height="3" rx="1" fill={muted} />
          <rect x="27" y="24" width="10" height="3" rx="1" fill={fg} />
          <rect x="45" y="24" width="10" height="3" rx="1" fill={muted} />
        </svg>
      );
    case 'chart-cohort-matrix':
    case 'chart-sla-calendar':
    case 'chart-heatmap':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3, 4].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={8 + c * 10}
                y={7 + r * 9}
                width="8"
                height="7"
                rx="1.5"
                fill={acc}
                fillOpacity={Math.max(0.18, 1 - (c * 0.16 + r * 0.12))}
              />
            )),
          )}
        </svg>
      );
    case 'chart-waterfall':
    case 'chart-stacked-bar':
    case 'chart-comparison-bar':
    case 'trade-orderbook':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="8" y="10" width="9" height="22" rx="1.5" fill={acc} />
          <rect x="21" y="10" width="9" height="10" rx="1.5" fill={warn} />
          <rect x="34" y="20" width="9" height="8" rx="1.5" fill={muted} />
          <rect x="47" y="14" width="9" height="18" rx="1.5" fill={ok} />
        </svg>
      );
    case 'chart-treemap':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="7" y="6" width="26" height="28" rx="2.5" fill={acc} fillOpacity="0.85" />
          <rect x="36" y="6" width="21" height="14" rx="2.5" fill={ok} fillOpacity="0.7" />
          <rect x="36" y="23" width="10" height="11" rx="2" fill={warn} fillOpacity="0.75" />
          <rect x="48" y="23" width="9" height="11" rx="2" fill={line} />
        </svg>
      );
    case 'chart-goal-bullets':
    case 'chart-geo-stats':
    case 'chart-metric-compare':
    case 'saas-usage-quota':
    case 'ai-token-cost-meter':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="8" y="9" width="48" height="5" rx="2.5" fill={line} />
          <rect x="8" y="9" width="36" height="5" rx="2.5" fill={acc} />
          <rect x="8" y="18" width="48" height="5" rx="2.5" fill={line} />
          <rect x="8" y="18" width="26" height="5" rx="2.5" fill={ok} />
          <rect x="8" y="27" width="48" height="5" rx="2.5" fill={line} />
          <rect x="8" y="27" width="42" height="5" rx="2.5" fill={warn} />
        </svg>
      );
    case 'chart-radar':
    case 'chart-scatter':
    case 'fintech-budget-ring':
    case 'chart-progress-rings':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <polygon
            points="32,6 47,16 42,33 22,33 17,16"
            stroke={line}
            strokeWidth="1.2"
            fill="none"
          />
          <polygon
            points="32,10 42,17 38,29 25,27 22,18"
            fill={acc}
            fillOpacity="0.28"
            stroke={acc}
            strokeWidth="1.5"
          />
        </svg>
      );
    case 'input-social-auth-stack':
    case 'input-consent-checklist':
    case 'input-address-finder':
    case 'input-wizard-form':
    case 'input-2fa-setup':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="10"
            y="5"
            width="44"
            height="30"
            rx="4"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <rect x="15" y="10" width="34" height="5" rx="2" fill={acc} />
          <rect x="15" y="18" width="34" height="5" rx="2" fill={line} />
          <rect x="15" y="26" width="34" height="5" rx="2" stroke={sub} strokeWidth="1" />
        </svg>
      );
    case 'overlay-success-receipt':
    case 'saas-invoice-preview':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="15"
            y="4"
            width="34"
            height="32"
            rx="4"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <circle
            cx="32"
            cy="13"
            r="4.5"
            fill={ok}
            fillOpacity="0.22"
            stroke={ok}
            strokeWidth="1.5"
          />
          <path
            d="M29.5 13L31.2 14.8L34.8 11.2"
            stroke={ok}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect x="21" y="22" width="22" height="2.4" rx="1" fill={sub} />
          <rect x="24" y="27" width="16" height="2.4" rx="1" fill={muted} />
        </svg>
      );
    case 'saas-leave-request':
    case 'saas-okr-tracker':
    case 'saas-meeting-notes':
    case 'saas-changelog-feed':
    case 'saas-live-activity':
    case 'saas-support-ticket':
    case 'saas-doc-callout-wiki':
    case 'public-service-status':
    case 'mobile-habit-grid':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="7"
            y="5"
            width="50"
            height="30"
            rx="4"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <circle cx="14" cy="13" r="2.6" fill={ok} />
          <rect x="20" y="11.5" width="30" height="3" rx="1" fill={fg} />
          <circle cx="14" cy="21" r="2.6" fill={acc} />
          <rect x="20" y="19.5" width="24" height="3" rx="1" fill={sub} />
          <circle cx="14" cy="29" r="2.6" fill={line} />
          <rect x="20" y="27.5" width="28" height="3" rx="1" fill={muted} />
        </svg>
      );
    case 'saas-file-manager':
    case 'saas-integration-grid':
    case 'iot-device-grid':
    case 'ai-media-gen-grid':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          {[0, 1].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={8 + c * 17}
                y={7 + r * 14}
                width="14"
                height="11"
                rx="2.5"
                stroke={c === 0 && r === 0 ? acc : sub}
                strokeWidth="1.2"
                fill={surf}
              />
            )),
          )}
        </svg>
      );
    case 'commerce-variant-picker':
    case 'commerce-free-shipping-bar':
    case 'commerce-loyalty-card':
    case 'commerce-spec-compare':
    case 'commerce-waiting-ticket':
    case 'commerce-store-hours-map':
    case 'commerce-wishlist-bar':
    case 'commerce-kiosk-order-tray':
    case 'fintech-savings-goal':
    case 'fintech-split-bill':
    case 'pet-care-booking':
    case 'legal-lawyer-card':
    case 'ngo-donation-campaign':
    case 'health-doctor-card':
    case 'travel-hotel-card':
    case 'travel-flight-card':
    case 'food-menu-card':
    case 'estate-property-card':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="7"
            y="5"
            width="50"
            height="30"
            rx="4"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <rect x="11" y="9" width="16" height="16" rx="3" fill={line} fillOpacity="0.65" />
          <rect x="31" y="10" width="21" height="3.2" rx="1.2" fill={fg} />
          <rect x="31" y="16" width="14" height="2.6" rx="1" fill={muted} />
          <rect x="31" y="23" width="21" height="7" rx="2.5" fill={acc} />
        </svg>
      );
    case 'commerce-live-stream':
    case 'gaming-stream-overlay':
    case 'wedding-invitation-hero':
    case 'wedding-rsvp-account':
    case 'mobile-onboarding-card':
    case 'pet-profile-card':
    case 'mobility-ev-charger':
    case 'iot-thermostat-dial':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="18"
            y="4"
            width="28"
            height="32"
            rx="5"
            stroke={sub}
            strokeWidth="1.4"
            fill={surf}
          />
          <rect
            x="22"
            y="8"
            width="20"
            height="13"
            rx="2.5"
            fill={acc}
            fillOpacity="0.24"
            stroke={acc}
            strokeWidth="1.2"
          />
          <rect x="22" y="24" width="16" height="2.6" rx="1" fill={fg} />
          <rect x="22" y="29" width="20" height="4" rx="1.5" fill={acc} />
        </svg>
      );
    case 'ai-workflow-canvas':
    case 'dev-schema-erd':
    case 'gaming-tournament-bracket':
    case 'logistics-fleet-monitor':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="5"
            y="13"
            width="14"
            height="14"
            rx="3"
            stroke={sub}
            strokeWidth="1.2"
            fill={surf}
          />
          <rect
            x="25"
            y="7"
            width="14"
            height="11"
            rx="3"
            stroke={acc}
            strokeWidth="1.4"
            fill={surf}
          />
          <rect
            x="25"
            y="22"
            width="14"
            height="11"
            rx="3"
            stroke={sub}
            strokeWidth="1.2"
            fill={surf}
          />
          <rect
            x="45"
            y="13"
            width="14"
            height="14"
            rx="3"
            stroke={ok}
            strokeWidth="1.3"
            fill={surf}
          />
          <path d="M19 20 H25 M39 12 L45 18 M39 27 L45 22" stroke={acc} strokeWidth="1.2" />
        </svg>
      );
    case 'ai-hitl-approval':
    case 'ai-rag-sources':
    case 'ai-prompt-diff':
    case 'ai-realtime-call':
    case 'ai-model-compare':
    case 'dev-env-vars-panel':
    case 'dev-api-playground':
    case 'dev-code-diff':
    case 'dev-deployment-list':
    case 'edu-quiz-card':
    case 'edu-flashcard':
    case 'crm-deal-card':
    case 'hr-candidate-card':
    case 'hr-attendance-widget':
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="6"
            y="6"
            width="52"
            height="28"
            rx="4"
            stroke={acc}
            strokeWidth="1.3"
            fill={surf}
          />
          <circle cx="15" cy="14" r="3" fill={acc} />
          <rect x="21" y="12.5" width="22" height="3" rx="1" fill={fg} />
          <rect x="12" y="21" width="18" height="8" rx="2" fill={line} fillOpacity="0.6" />
          <rect x="34" y="21" width="18" height="8" rx="2" fill={acc} fillOpacity="0.85" />
        </svg>
      );
    default:
      break;
  }

  // --- Category-Level Rich Architectural Glyphs for Remaining Section/Domain Blocks ---
  if (category === 'typography') {
    return (
      <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
        <text
          x="10"
          y="26"
          fill={acc}
          fontSize="16"
          fontWeight="800"
          fontFamily="Pretendard, sans-serif"
        >
          Aa
        </text>
        <rect x="34" y="14" width="20" height="2.8" rx="1" fill={sub} />
        <rect x="34" y="21" width="15" height="2.6" rx="1" fill={muted} />
      </svg>
    );
  }

  if (category === 'charts') {
    if (
      type.includes('donut') ||
      type.includes('pie') ||
      type.includes('gauge') ||
      type.includes('ring')
    ) {
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <circle cx="32" cy="20" r="12" stroke={line} strokeWidth="4.5" />
          <path
            d="M32 8 A12 12 0 0 1 43.2 24"
            stroke={acc}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </svg>
      );
    }
    if (type.includes('bar') || type.includes('uptime')) {
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect x="10" y="22" width="8" height="12" rx="2" fill={line} />
          <rect x="22" y="14" width="8" height="20" rx="2" fill={sub} />
          <rect x="34" y="8" width="8" height="26" rx="2" fill={acc} />
          <rect x="46" y="17" width="8" height="17" rx="2" fill={line} />
        </svg>
      );
    }
    if (type.includes('kpi')) {
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="8"
            y="6"
            width="48"
            height="28"
            rx="4"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <rect x="13" y="11" width="14" height="2.5" rx="1" fill={muted} />
          <rect x="13" y="17" width="22" height="5" rx="1.5" fill={fg} />
          <path d="M39 27L44 22L48 24L52 17" stroke={ok} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
        <path
          d="M7 30 L19 22 L30 25 L43 12 L57 9"
          stroke={acc}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M7 33 H57" stroke={line} strokeWidth="1.2" />
        <circle cx="43" cy="12" r="2.6" fill={acc} />
      </svg>
    );
  }

  if (category === 'navigation') {
    if (type.includes('sidebar') || type.includes('rail')) {
      return (
        <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
          <rect
            x="6"
            y="5"
            width="18"
            height="30"
            rx="3"
            stroke={sub}
            strokeWidth="1.3"
            fill={surf}
          />
          <rect x="10" y="10" width="10" height="3" rx="1" fill={acc} />
          <rect x="10" y="16" width="10" height="2.5" rx="1" fill={muted} />
          <rect x="10" y="22" width="8" height="2.5" rx="1" fill={muted} />
          <rect
            x="28"
            y="5"
            width="30"
            height="30"
            rx="3"
            stroke={line}
            strokeWidth="1.1"
            strokeDasharray="2.5 2"
          />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
        <rect
          x="5"
          y="12"
          width="54"
          height="16"
          rx="4"
          stroke={sub}
          strokeWidth="1.3"
          fill={surf}
        />
        <rect x="9" y="17" width="10" height="5" rx="1.5" fill={acc} />
        <rect x="23" y="18.5" width="8" height="2.8" rx="1" fill={muted} />
        <rect x="34" y="18.5" width="8" height="2.8" rx="1" fill={muted} />
        <rect x="46" y="16.5" width="9" height="6.5" rx="2" fill={line} />
      </svg>
    );
  }

  if (category === 'inputs') {
    return (
      <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
        <rect
          x="8"
          y="11"
          width="48"
          height="18"
          rx="4"
          stroke={sub}
          strokeWidth="1.3"
          fill={surf}
        />
        <rect x="14" y="18.5" width="22" height="3" rx="1" fill={muted} />
        <rect x="47" y="16" width="4" height="8" rx="1" fill={acc} />
      </svg>
    );
  }

  if (category === 'data') {
    return (
      <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
        <rect
          x="7"
          y="6"
          width="50"
          height="28"
          rx="3.5"
          stroke={sub}
          strokeWidth="1.3"
          fill={surf}
        />
        <path d="M7 14 H57 M7 21 H57 M7 28 H57" stroke={line} strokeWidth="1.1" />
        <rect x="11" y="9" width="14" height="2.5" rx="1" fill={acc} />
        <rect x="30" y="9" width="12" height="2.5" rx="1" fill={muted} />
      </svg>
    );
  }

  if (category === 'ai') {
    return (
      <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
        <rect x="6" y="6" width="34" height="11" rx="4" fill={line} fillOpacity="0.65" />
        <rect
          x="22"
          y="20"
          width="36"
          height="13"
          rx="4"
          stroke={acc}
          strokeWidth="1.4"
          fill={surf}
        />
        <circle cx="13" cy="11.5" r="2.2" fill={acc} />
        <rect x="27" y="25" width="22" height="2.8" rx="1" fill={sub} />
      </svg>
    );
  }

  if (category === 'overlays') {
    return (
      <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
        <rect
          x="6"
          y="5"
          width="52"
          height="30"
          rx="3.5"
          stroke={line}
          strokeWidth="1.1"
          strokeDasharray="2.5 2"
        />
        <rect
          x="15"
          y="9"
          width="34"
          height="22"
          rx="4"
          fill={surf}
          stroke={acc}
          strokeWidth="1.4"
        />
        <rect x="20" y="14" width="15" height="2.8" rx="1" fill={fg} />
        <rect x="20" y="20" width="23" height="2.3" rx="1" fill={muted} />
      </svg>
    );
  }

  if (category === 'ux') {
    return (
      <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
        <circle
          cx="19"
          cy="20"
          r="7"
          fill={warn}
          fillOpacity="0.22"
          stroke={warn}
          strokeWidth="1.5"
        />
        <path d="M26 20 H50" stroke={warn} strokeWidth="1.5" strokeDasharray="3 2" />
        <circle cx="51" cy="20" r="2.6" fill={warn} />
      </svg>
    );
  }

  if (category === 'frames') {
    return (
      <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
        <rect
          x="7"
          y="5"
          width="50"
          height="30"
          rx="4"
          stroke={sub}
          strokeWidth="1.3"
          fill={surf}
        />
        <rect x="11" y="10" width="19" height="20" rx="2" fill={line} fillOpacity="0.65" />
        <rect x="34" y="10" width="19" height="8" rx="2" fill={acc} fillOpacity="0.35" />
        <rect x="34" y="21" width="19" height="9" rx="2" fill={line} fillOpacity="0.65" />
      </svg>
    );
  }

  // Marketing, SaaS, Commerce, Media modular schematic
  return (
    <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
      <rect x="7" y="5" width="50" height="30" rx="4" stroke={sub} strokeWidth="1.3" fill={surf} />
      <rect x="12" y="10" width="24" height="4" rx="1.5" fill={acc} fillOpacity="0.85" />
      <rect x="12" y="18" width="38" height="2.8" rx="1" fill={muted} />
      <rect x="12" y="24" width="28" height="2.8" rx="1" fill={muted} />
    </svg>
  );
});
