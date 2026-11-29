import type { ReactNode } from 'react';

export interface GlyphPalette {
  fg: string;
  sub: string;
  muted: string;
  line: string;
  surf: string;
  acc: string;
  svgCls: string;
}

const DANGER = 'var(--studio-danger)';

/**
 * Dedicated mini icons for the everyday essentials (bundle A).
 * Returns null for any other type so MiniComponentGlyph falls through to its own library.
 */
export function renderEssentialGlyph(type: string, p: GlyphPalette): ReactNode | null {
  const { fg, sub, muted, line, surf, acc, svgCls } = p;
  const svg = (children: ReactNode) => (
    <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
      {children}
    </svg>
  );

  switch (type) {
    case 'typo-bullet-list':
      return svg(
        [11, 20, 29].map((y, i) => (
          <g key={y}>
            <circle cx="13" cy={y} r="2" fill={acc} />
            <rect x="20" y={y - 1.4} width={[30, 24, 27][i]} height="2.8" rx="1.4" fill={sub} />
          </g>
        )),
      );
    case 'typo-caption':
      return svg(
        <>
          <circle cx="14" cy="20" r="5" stroke={acc} strokeWidth="1.4" />
          <path d="M14 19.2V22.6" stroke={acc} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="14" cy="17" r="0.9" fill={acc} />
          <rect x="24" y="16" width="30" height="2.4" rx="1.2" fill={muted} />
          <rect x="24" y="21.6" width="20" height="2.4" rx="1.2" fill={muted} />
        </>,
      );
    case 'typo-price':
      return svg(
        <>
          <rect x="7" y="15" width="11" height="10" rx="2" fill={DANGER} fillOpacity="0.9" />
          <rect x="22" y="15" width="22" height="10" rx="2" fill={fg} />
          <rect x="48" y="18.6" width="10" height="2.8" rx="1.4" fill={muted} />
          <path d="M47 20H59" stroke={sub} strokeWidth="1.1" />
        </>,
      );
    case 'typo-highlight':
      return svg(
        <>
          <rect x="24" y="15" width="24" height="11" rx="1.5" fill={acc} fillOpacity="0.32" />
          <rect x="8" y="17" width="13" height="5" rx="2" fill={fg} />
          <rect x="26" y="17" width="20" height="5" rx="2" fill={fg} />
          <rect x="51" y="17" width="6" height="5" rx="2" fill={fg} />
        </>,
      );
    case 'btn-text':
      return svg(
        <>
          <rect x="12" y="18.5" width="26" height="3" rx="1.5" fill={acc} />
          <path
            d="M43 20H52M48.5 16.5L52 20L48.5 23.5"
            stroke={acc}
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>,
      );
    case 'btn-danger':
      return svg(
        <>
          <rect x="10" y="11" width="44" height="18" rx="5" fill={DANGER} />
          <path
            d="M17.5 17H24.5M19.5 17V15.8H22.5V17M18.6 17.2L19.1 24H22.9L23.4 17.2"
            stroke="#fff"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="28" y="18.5" width="19" height="3" rx="1.5" fill="#fff" />
        </>,
      );
    case 'btn-like':
      return svg(
        <>
          <rect x="12" y="10" width="40" height="20" rx="10" stroke={sub} strokeWidth="1.4" />
          <path
            d="M24 25.2C19.5 22 18.5 20.2 18.5 18.4C18.5 16.7 19.8 15.5 21.3 15.5C22.4 15.5 23.4 16.1 24 17C24.6 16.1 25.6 15.5 26.7 15.5C28.2 15.5 29.5 16.7 29.5 18.4C29.5 20.2 28.5 22 24 25.2Z"
            fill={DANGER}
          />
          <rect x="34" y="18.5" width="12" height="3" rx="1.5" fill={fg} />
        </>,
      );
    case 'btn-share':
      return svg(
        <>
          <path d="M25 20L39 12.5M25 20L39 27.5" stroke={sub} strokeWidth="1.5" />
          <circle cx="24" cy="20" r="4.2" fill={acc} />
          <circle cx="40" cy="12" r="4.2" fill={surf} stroke={fg} strokeWidth="1.5" />
          <circle cx="40" cy="28" r="4.2" fill={surf} stroke={fg} strokeWidth="1.5" />
        </>,
      );
    case 'btn-sticky-cta':
      return svg(
        <>
          <path
            d="M10 5V31C10 32.7 11.3 34 13 34H51C52.7 34 54 32.7 54 31V5"
            stroke={line}
            strokeWidth="1.3"
            strokeDasharray="2.5 2.5"
          />
          <rect x="10" y="20" width="44" height="14" rx="3" fill={surf} stroke={sub} />
          <rect x="15" y="24" width="9" height="2" rx="1" fill={muted} />
          <rect x="15" y="28" width="13" height="2.6" rx="1.3" fill={fg} />
          <rect x="34" y="23.5" width="16" height="7" rx="2.5" fill={acc} />
        </>,
      );
    case 'input-choice-chips':
      return svg(
        <>
          <rect x="5" y="14" width="17" height="12" rx="6" fill={acc} />
          <rect x="9.5" y="18.8" width="8" height="2.4" rx="1.2" fill="#fff" />
          <rect x="24.5" y="14" width="17" height="12" rx="6" stroke={sub} strokeWidth="1.3" />
          <rect x="29" y="18.8" width="8" height="2.4" rx="1.2" fill={muted} />
          <rect x="44" y="14" width="15" height="12" rx="6" stroke={sub} strokeWidth="1.3" />
          <rect x="48" y="18.8" width="7" height="2.4" rx="1.2" fill={muted} />
        </>,
      );
    case 'input-multi-select':
      return svg(
        <>
          <rect
            x="6"
            y="11"
            width="52"
            height="18"
            rx="4"
            fill={surf}
            stroke={fg}
            strokeWidth="1.4"
          />
          <rect x="10" y="15.5" width="14" height="9" rx="2.5" fill={acc} fillOpacity="0.28" />
          <rect x="12.5" y="18.8" width="9" height="2.4" rx="1.2" fill={acc} />
          <rect x="26.5" y="15.5" width="14" height="9" rx="2.5" fill={acc} fillOpacity="0.28" />
          <rect x="29" y="18.8" width="9" height="2.4" rx="1.2" fill={acc} />
          <path
            d="M47 18.5L50 21.5L53 18.5"
            stroke={sub}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>,
      );
    case 'input-amount':
      return svg(
        <>
          <rect x="9" y="8" width="30" height="8" rx="2" fill={fg} />
          <rect x="43" y="11" width="7" height="5" rx="1.5" fill={muted} />
          <path d="M9 20H55" stroke={acc} strokeWidth="1.8" strokeLinecap="round" />
          {[9, 25, 41].map((x) => (
            <rect
              key={x}
              x={x}
              y="25"
              width="13"
              height="7"
              rx="3.5"
              stroke={sub}
              strokeWidth="1.2"
            />
          ))}
        </>,
      );
    case 'input-image-upload':
      return svg(
        <>
          <rect
            x="7"
            y="10"
            width="20"
            height="20"
            rx="4"
            stroke={acc}
            strokeWidth="1.4"
            strokeDasharray="3 2.5"
          />
          <path
            d="M17 15.5V24.5M12.5 20H21.5"
            stroke={acc}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <rect x="31" y="10" width="20" height="20" rx="4" fill={line} fillOpacity="0.55" />
          <path d="M34 26L39.5 19.5L43.5 24L45.5 22L48 26H34Z" fill={sub} />
          <circle cx="45" cy="15.5" r="2" fill={sub} />
          <rect x="54" y="10" width="6" height="20" rx="2" fill={line} fillOpacity="0.35" />
        </>,
      );
    case 'input-scale':
      return svg(
        <>
          {[6, 17, 28, 39, 50].map((x, i) => (
            <rect
              key={x}
              x={x}
              y="13"
              width="9"
              height="11"
              rx="2.5"
              fill={i === 3 ? acc : surf}
              stroke={i === 3 ? acc : sub}
              strokeWidth="1.2"
            />
          ))}
          <rect x="6" y="28.5" width="10" height="2" rx="1" fill={muted} />
          <rect x="49" y="28.5" width="10" height="2" rx="1" fill={muted} />
        </>,
      );
    case 'input-card-number':
      return svg(
        <>
          <rect
            x="9"
            y="8"
            width="46"
            height="24"
            rx="4"
            fill={surf}
            stroke={fg}
            strokeWidth="1.4"
          />
          <rect x="9" y="13" width="46" height="4.5" fill={sub} fillOpacity="0.55" />
          <rect x="14" y="22" width="9" height="6" rx="1.5" fill={acc} />
          {[28, 35, 42].map((x) => (
            <rect key={x} x={x} y="24" width="5" height="2.4" rx="1.2" fill={muted} />
          ))}
        </>,
      );
    case 'frame-grid':
      return svg(
        [6, 24, 42].map((x) => (
          <rect
            key={x}
            x={x}
            y="9"
            width="16"
            height="22"
            rx="3"
            fill={acc}
            fillOpacity="0.14"
            stroke={acc}
            strokeWidth="1.2"
            strokeDasharray="3 2"
          />
        )),
      );
    case 'frame-spacer':
      return svg(
        <>
          <rect x="12" y="6" width="40" height="5" rx="2" fill={line} />
          <rect x="12" y="29" width="40" height="5" rx="2" fill={line} />
          <path
            d="M32 14.5V25.5M29 17L32 14L35 17M29 23L32 26L35 23"
            stroke={acc}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>,
      );
    case 'data-tag-list':
      return svg(
        [
          [5, 18],
          [26, 14],
          [43, 16],
        ].map(([x, w]) => (
          <g key={x}>
            <rect x={x} y="14" width={w} height="12" rx="6" fill={acc} fillOpacity="0.2" />
            <path
              d={`M${x + 5} 17.5L${x + 4} 22.5M${x + 7.2} 17.5L${x + 6.2} 22.5M${x + 3.4} 19H${x + 8}M${x + 3} 21H${x + 7.6}`}
              stroke={acc}
              strokeWidth="0.9"
              strokeLinecap="round"
            />
            <rect x={x + 10} y="18.8" width={w - 14} height="2.4" rx="1.2" fill={acc} />
          </g>
        )),
      );
    default:
      return null;
  }
}
