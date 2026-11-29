import type { ReactNode } from 'react';
import type { GlyphPalette } from './EssentialGlyphs';

/**
 * Dedicated mini icons for the phone-app parts (bundle C).
 * Returns null for any other type so MiniComponentGlyph falls through to its own library.
 */
export function renderMobileGlyph(type: string, p: GlyphPalette): ReactNode | null {
  const { fg, sub, muted, line, surf, acc, svgCls } = p;
  const svg = (children: ReactNode) => (
    <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
      {children}
    </svg>
  );
  const chevron = (x: number, y: number) => (
    <path
      d={`M${x} ${y - 2.5}L${x + 2.5} ${y}L${x} ${y + 2.5}`}
      stroke={muted}
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );

  switch (type) {
    case 'mobile-list-row':
      return svg(
        <>
          <rect x="6" y="12" width="52" height="16" rx="3" fill={surf} stroke={line} />
          <rect x="11" y="18.6" width="22" height="2.8" rx="1.4" fill={fg} />
          <rect x="40" y="15.5" width="12" height="9" rx="4.5" fill={acc} />
          <circle cx="47.5" cy="20" r="3.2" fill="#fff" />
        </>,
      );
    case 'mobile-grouped-list':
      return svg(
        <>
          <rect x="10" y="4" width="14" height="2.4" rx="1.2" fill={muted} />
          <rect x="8" y="9" width="48" height="27" rx="4" fill={surf} stroke={line} />
          {[13.5, 22.5, 31].map((y, i) => (
            <g key={y}>
              <rect x="12" y={y - 2.5} width="5" height="5" rx="1.5" fill={acc} />
              <rect x="20" y={y - 1.2} width={[18, 14, 20][i]} height="2.4" rx="1.2" fill={sub} />
              {chevron(49, y)}
            </g>
          ))}
          <path d="M12 18H56M12 27H56" stroke={line} strokeWidth="0.8" />
        </>,
      );
    case 'mobile-chat-bubble':
      return svg(
        <>
          <rect x="6" y="5" width="28" height="9" rx="4.5" fill={line} fillOpacity="0.7" />
          <rect x="28" y="16.5" width="30" height="9" rx="4.5" fill={acc} />
          <rect x="6" y="28" width="22" height="8" rx="4" fill={line} fillOpacity="0.7" />
        </>,
      );
    case 'mobile-chat-input':
      return svg(
        <>
          <rect x="4" y="12" width="56" height="16" rx="3" fill={surf} stroke={line} />
          <rect x="8" y="15.5" width="38" height="9" rx="4.5" fill={line} fillOpacity="0.5" />
          <rect x="12" y="18.8" width="16" height="2.4" rx="1.2" fill={muted} />
          <circle cx="52.5" cy="20" r="4.5" fill={acc} />
          <path d="M50.5 20H54.5M53 18.3L54.7 20L53 21.7" stroke="#fff" strokeWidth="1.2" />
        </>,
      );
    case 'mobile-swipe-row':
      return svg(
        <>
          <rect x="6" y="8" width="52" height="11" rx="2" fill="var(--studio-danger)" />
          <rect x="4" y="8" width="40" height="11" rx="2" fill={surf} stroke={line} />
          <rect x="8" y="12.3" width="18" height="2.4" rx="1.2" fill={fg} />
          <path d="M48 11.5V15.5M51 11.5V15.5" stroke="#fff" strokeWidth="1.3" />
          <rect x="6" y="22" width="52" height="11" rx="2" fill={surf} stroke={line} />
          <rect x="10" y="26.3" width="22" height="2.4" rx="1.2" fill={sub} />
        </>,
      );
    case 'mobile-pull-refresh':
      return svg(
        <>
          <circle cx="32" cy="12" r="6" fill={surf} stroke={acc} strokeWidth="1.3" />
          <path
            d="M32 8.8V15.2M29.4 12.8L32 15.2L34.6 12.8"
            stroke={acc}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="10" y="22" width="44" height="6" rx="2" fill={line} fillOpacity="0.6" />
          <rect x="10" y="30.5" width="44" height="6" rx="2" fill={line} fillOpacity="0.4" />
        </>,
      );
    case 'mobile-page-dots':
      return svg(
        <>
          <circle cx="20" cy="20" r="3" fill={line} />
          <rect x="26" y="17" width="12" height="6" rx="3" fill={acc} />
          <circle cx="44" cy="20" r="3" fill={line} />
        </>,
      );
    case 'mobile-home-widget':
      return svg(
        <>
          <rect x="17" y="4" width="30" height="32" rx="8" fill={surf} stroke={line} />
          <rect x="21" y="8.5" width="5" height="5" rx="1.5" fill={acc} />
          <rect x="28" y="9.8" width="12" height="2.2" rx="1.1" fill={muted} />
          <rect x="21" y="18" width="20" height="5" rx="2" fill={fg} />
          <rect x="21" y="27" width="15" height="2.4" rx="1.2" fill={sub} />
        </>,
      );
    case 'mobile-push-notification':
      return svg(
        <>
          <rect x="6" y="9" width="52" height="22" rx="7" fill={surf} stroke={line} />
          <rect x="10" y="13" width="5" height="5" rx="1.5" fill={acc} />
          <rect x="17.5" y="14.2" width="14" height="2.4" rx="1.2" fill={muted} />
          <rect x="10" y="21" width="34" height="2.8" rx="1.4" fill={fg} />
          <rect x="10" y="25.8" width="24" height="2.2" rx="1.1" fill={sub} />
        </>,
      );
    case 'mobile-filter-sheet':
      return svg(
        <>
          <rect x="8" y="6" width="48" height="32" rx="6" fill={surf} stroke={line} />
          <rect x="28" y="8.5" width="8" height="1.6" rx="0.8" fill={line} />
          <rect x="12" y="13" width="10" height="2.6" rx="1.3" fill={fg} />
          <rect x="12" y="19" width="12" height="5" rx="2.5" fill={acc} fillOpacity="0.8" />
          <rect x="26" y="19" width="12" height="5" rx="2.5" stroke={sub} />
          <rect x="40" y="19" width="12" height="5" rx="2.5" stroke={sub} />
          <rect x="12" y="29" width="40" height="5" rx="2" fill={acc} />
        </>,
      );
    case 'mobile-splash':
      return svg(
        <>
          <rect x="20" y="2" width="24" height="36" rx="5" fill={surf} stroke={line} />
          <rect x="27" y="12" width="10" height="10" rx="3" fill={acc} />
          <rect x="26" y="25" width="12" height="2.4" rx="1.2" fill={fg} />
          <rect x="28" y="33" width="8" height="1.6" rx="0.8" fill={muted} />
        </>,
      );
    case 'mobile-profile-header':
      return svg(
        <>
          <rect x="8" y="3" width="48" height="34" rx="4" fill={surf} stroke={line} />
          <circle cx="32" cy="13" r="5.5" fill={acc} fillOpacity="0.3" stroke={acc} />
          <rect x="24" y="21" width="16" height="2.6" rx="1.3" fill={fg} />
          <path d="M8 27H56" stroke={line} strokeWidth="0.8" />
          {[16, 32, 48].map((cx) => (
            <rect key={cx} x={cx - 4} y="30" width="8" height="3" rx="1.5" fill={sub} />
          ))}
        </>,
      );
    case 'mobile-icon-grid':
      return svg(
        [12, 24, 36, 48].flatMap((cx) =>
          [10, 26].map((cy) => (
            <g key={`${cx}-${cy}`}>
              <rect
                x={cx - 4.5}
                y={cy - 5}
                width="9"
                height="9"
                rx="3"
                fill={acc}
                fillOpacity="0.28"
              />
              <rect x={cx - 3.5} y={cy + 6} width="7" height="1.8" rx="0.9" fill={muted} />
            </g>
          )),
        ),
      );
    case 'mobile-search-suggest':
      return svg(
        <>
          <rect x="6" y="5" width="52" height="8" rx="4" stroke={sub} />
          <circle cx="11" cy="9" r="2" stroke={muted} />
          {[18, 24.5, 31].map((y, i) => (
            <g key={y}>
              <rect x="8" y={y} width="3.5" height="3.5" rx="1" fill={i < 2 ? acc : muted} />
              <rect x="14" y={y + 0.6} width={[24, 18, 21][i]} height="2.4" rx="1.2" fill={sub} />
            </g>
          ))}
        </>,
      );
    default:
      return null;
  }
}
