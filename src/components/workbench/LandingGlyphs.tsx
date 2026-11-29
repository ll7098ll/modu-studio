import type { ReactNode } from 'react';
import type { GlyphPalette } from './EssentialGlyphs';

/**
 * Dedicated mini icons for the introduction-page sections (bundle B).
 * Returns null for any other type so MiniComponentGlyph falls through to its own library.
 */
export function renderLandingGlyph(type: string, p: GlyphPalette): ReactNode | null {
  const { fg, sub, muted, line, surf, acc, svgCls } = p;
  const svg = (children: ReactNode) => (
    <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
      {children}
    </svg>
  );
  const frame = <rect x="4" y="4" width="56" height="32" rx="4" fill={surf} stroke={line} />;

  switch (type) {
    case 'mkt-faq':
      return svg(
        <>
          {frame}
          <rect x="9" y="9" width="20" height="3" rx="1.5" fill={fg} />
          {[16, 23, 30].map((y, i) => (
            <g key={y}>
              <rect x="9" y={y} width={[30, 26, 33][i]} height="2.4" rx="1.2" fill={sub} />
              <path
                d={`M50 ${y}L52.5 ${y + 2.4}L55 ${y}`}
                stroke={i === 0 ? acc : muted}
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          ))}
          <path d="M9 20.4H55M9 27.4H55" stroke={line} strokeWidth="0.8" />
        </>,
      );
    case 'mkt-contact-form':
      return svg(
        <>
          {frame}
          <rect x="9" y="10" width="14" height="3" rx="1.5" fill={fg} />
          <rect x="9" y="17" width="12" height="2.2" rx="1.1" fill={muted} />
          <rect x="9" y="22" width="15" height="2.2" rx="1.1" fill={muted} />
          <rect x="30" y="9" width="25" height="5.5" rx="1.5" stroke={sub} />
          <rect x="30" y="17" width="25" height="8" rx="1.5" stroke={sub} />
          <rect x="30" y="27.5" width="25" height="5" rx="1.5" fill={acc} />
        </>,
      );
    case 'mkt-how-it-works':
      return svg(
        <>
          {frame}
          <path d="M17 17H47" stroke={line} strokeWidth="1.2" />
          {[15, 32, 49].map((cx, i) => (
            <g key={cx}>
              <circle cx={cx} cy="17" r="4.5" fill={i === 0 ? acc : surf} stroke={acc} />
              <rect x={cx - 6} y="25" width="12" height="2.4" rx="1.2" fill={sub} />
              <rect x={cx - 4.5} y="29.5" width="9" height="2" rx="1" fill={muted} />
            </g>
          ))}
        </>,
      );
    case 'mkt-feature-zigzag':
      return svg(
        <>
          {frame}
          <rect x="8" y="8" width="20" height="10.5" rx="2" fill={acc} fillOpacity="0.3" />
          <rect x="32" y="10" width="20" height="2.6" rx="1.3" fill={fg} />
          <rect x="32" y="14.5" width="14" height="2.2" rx="1.1" fill={muted} />
          <rect x="36" y="21.5" width="20" height="10.5" rx="2" fill={acc} fillOpacity="0.3" />
          <rect x="8" y="23.5" width="20" height="2.6" rx="1.3" fill={fg} />
          <rect x="8" y="28" width="14" height="2.2" rx="1.1" fill={muted} />
        </>,
      );
    case 'mkt-feature-icons':
      return svg(
        <>
          {frame}
          {[9, 26, 43].map((x) => (
            <g key={x}>
              <rect x={x} y="10" width="8" height="8" rx="2" fill={acc} fillOpacity="0.85" />
              <rect x={x} y="22" width="12" height="2.6" rx="1.3" fill={fg} />
              <rect x={x} y="27" width="10" height="2" rx="1" fill={muted} />
            </g>
          ))}
        </>,
      );
    case 'mkt-quote-single':
      return svg(
        <>
          {frame}
          <path
            d="M27 9.5C25 10.4 24 11.8 24 13.6H27V16.6H22.5V13.4C22.5 11 23.9 9.2 26.4 8.4L27 9.5ZM34 9.5C32 10.4 31 11.8 31 13.6H34V16.6H29.5V13.4C29.5 11 30.9 9.2 33.4 8.4L34 9.5Z"
            fill={acc}
            transform="translate(4 0)"
          />
          <rect x="12" y="20" width="40" height="3" rx="1.5" fill={fg} />
          <rect x="18" y="25" width="28" height="3" rx="1.5" fill={fg} />
          <circle cx="27" cy="32" r="2" fill={acc} />
          <rect x="31" y="31" width="10" height="2" rx="1" fill={muted} />
        </>,
      );
    case 'mkt-hero-video':
      return svg(
        <>
          {frame}
          <rect x="20" y="8" width="24" height="3" rx="1.5" fill={fg} />
          <rect x="14" y="15" width="36" height="17" rx="2.5" fill={acc} fillOpacity="0.25" />
          <circle cx="32" cy="23.5" r="5" fill={acc} />
          <path d="M30.6 21.2V25.8L34.4 23.5L30.6 21.2Z" fill="#fff" />
        </>,
      );
    case 'mkt-event-agenda':
      return svg(
        <>
          {frame}
          <rect x="9" y="8.5" width="18" height="3" rx="1.5" fill={fg} />
          {[16, 22.5, 29].map((y, i) => (
            <g key={y}>
              <rect x="9" y={y} width="9" height="3.4" rx="1.2" fill={acc} fillOpacity="0.85" />
              <rect x="22" y={y + 0.4} width={[22, 26, 18][i]} height="2.6" rx="1.3" fill={sub} />
              <rect x="49" y={y + 0.6} width="6" height="2.2" rx="1.1" fill={muted} />
            </g>
          ))}
        </>,
      );
    case 'mkt-case-study':
      return svg(
        <>
          {frame}
          {[8, 25, 42].map((x) => (
            <g key={x}>
              <rect x={x} y="8" width="14" height="24" rx="2" stroke={line} />
              <rect
                x={x + 1.5}
                y="9.5"
                width="11"
                height="9"
                rx="1.2"
                fill={acc}
                fillOpacity="0.3"
              />
              <rect x={x + 1.5} y="21" width="9" height="2.2" rx="1.1" fill={fg} />
              <rect x={x + 1.5} y="25.5" width="6" height="2.4" rx="1.2" fill={acc} />
            </g>
          ))}
        </>,
      );
    case 'mkt-job-list':
      return svg(
        <>
          {frame}
          {[9, 17.5, 26].map((y, i) => (
            <g key={y}>
              <rect x="9" y={y} width={[18, 14, 20][i]} height="2.6" rx="1.3" fill={fg} />
              <rect x="9" y={y + 4} width="12" height="1.8" rx="0.9" fill={muted} />
              <rect x="44" y={y + 0.3} width="11" height="5" rx="1.5" stroke={acc} />
            </g>
          ))}
          <path d="M9 16H55M9 24.5H55" stroke={line} strokeWidth="0.8" />
        </>,
      );
    case 'media-sns-grid':
      return svg(
        <>
          {frame}
          <circle cx="11.5" cy="10.5" r="3" fill={acc} />
          <rect x="17" y="9.3" width="14" height="2.4" rx="1.2" fill={fg} />
          <rect x="45" y="8" width="10" height="5" rx="1.5" fill={acc} />
          {[9, 25, 41].map((x) => (
            <g key={x}>
              <rect x={x} y="16" width="14" height="7.5" rx="1.5" fill={acc} fillOpacity="0.3" />
              <rect x={x} y="25.5" width="14" height="7.5" rx="1.5" fill={sub} fillOpacity="0.35" />
            </g>
          ))}
        </>,
      );
    case 'overlay-lightbox':
      return svg(
        <>
          <rect x="4" y="4" width="56" height="32" rx="4" fill={fg} fillOpacity="0.82" />
          <rect x="17" y="10" width="30" height="20" rx="2" fill={surf} />
          <path d="M20 27L27 19L32 24.5L35 22L44 27H20Z" fill={acc} fillOpacity="0.7" />
          <path
            d="M10 17.5L7.5 20L10 22.5M54 17.5L56.5 20L54 22.5"
            stroke={surf}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M52.5 7.5L55.5 10.5M55.5 7.5L52.5 10.5" stroke={surf} strokeWidth="1.3" />
        </>,
      );
    default:
      return null;
  }
}
