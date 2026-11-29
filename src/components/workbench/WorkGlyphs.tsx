import type { ReactNode } from 'react';
import type { GlyphPalette } from './EssentialGlyphs';

const DANGER = 'var(--studio-danger)';
const WARN = 'var(--studio-warn)';

/**
 * Dedicated mini icons for states and work patterns (bundle D).
 * Returns null for any other type so MiniComponentGlyph falls through to its own library.
 */
export function renderWorkGlyph(type: string, p: GlyphPalette): ReactNode | null {
  const { fg, sub, muted, line, surf, acc, svgCls } = p;
  const svg = (children: ReactNode) => (
    <svg viewBox="0 0 64 40" className={svgCls} fill="none" aria-hidden="true">
      {children}
    </svg>
  );
  const frame = <rect x="6" y="5" width="52" height="30" rx="4" fill={surf} stroke={line} />;
  const statePanel = (badge: ReactNode) => (
    <>
      {frame}
      <circle cx="32" cy="15" r="5.5" fill={line} fillOpacity="0.5" />
      {badge}
      <rect x="22" y="24" width="20" height="2.6" rx="1.3" fill={fg} />
      <rect x="25" y="29" width="14" height="2.2" rx="1.1" fill={muted} />
    </>
  );

  switch (type) {
    case 'data-bulk-actions':
      return svg(
        <>
          <rect x="4" y="13" width="56" height="14" rx="3" fill={acc} fillOpacity="0.18" />
          <rect x="8" y="17" width="6" height="6" rx="1.5" fill={acc} />
          <path d="M9.5 20L10.8 21.3L12.7 18.8" stroke="#fff" strokeWidth="1.1" />
          <rect x="17" y="18.8" width="10" height="2.4" rx="1.2" fill={fg} />
          <rect x="31" y="16.5" width="10" height="7" rx="1.5" stroke={sub} />
          <rect x="44" y="16.5" width="10" height="7" rx="1.5" stroke={DANGER} />
        </>,
      );
    case 'data-table-empty':
      return svg(
        <>
          {frame}
          <rect x="6" y="5" width="52" height="6" rx="2" fill={line} fillOpacity="0.6" />
          <rect
            x="27"
            y="15"
            width="10"
            height="9"
            rx="1.5"
            stroke={muted}
            strokeDasharray="2 1.5"
          />
          <rect x="25" y="28" width="14" height="4" rx="1.5" fill={acc} />
        </>,
      );
    case 'input-error-summary':
      return svg(
        <>
          <rect x="6" y="7" width="52" height="26" rx="3" fill={DANGER} fillOpacity="0.1" />
          <rect x="6" y="7" width="2.5" height="26" rx="1" fill={DANGER} />
          <circle cx="15" cy="14" r="3" stroke={DANGER} strokeWidth="1.2" />
          <rect x="21" y="12.8" width="24" height="2.6" rx="1.3" fill={fg} />
          <rect x="15" y="21" width="30" height="2" rx="1" fill={DANGER} fillOpacity="0.7" />
          <rect x="15" y="26.5" width="24" height="2" rx="1" fill={DANGER} fillOpacity="0.7" />
        </>,
      );
    case 'overlay-page-loading':
      return svg(
        <>
          {frame}
          <circle cx="32" cy="18" r="6" stroke={line} strokeWidth="2" />
          <path d="M32 12A6 6 0 0 1 38 18" stroke={acc} strokeWidth="2" strokeLinecap="round" />
          <rect x="24" y="28" width="16" height="2.2" rx="1.1" fill={muted} />
        </>,
      );
    case 'overlay-offline':
      return svg(
        <>
          <rect x="4" y="12" width="56" height="16" rx="3" fill={WARN} fillOpacity="0.18" />
          <path
            d="M9 18.5C12.5 15.5 17.5 15.5 21 18.5M11.5 21.2C13.6 19.6 16.4 19.6 18.5 21.2"
            stroke={WARN}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M9.5 15L20.5 25" stroke={WARN} strokeWidth="1.4" strokeLinecap="round" />
          <rect x="25" y="18.8" width="20" height="2.4" rx="1.2" fill={fg} />
          <rect x="48" y="18.8" width="8" height="2.4" rx="1.2" fill={sub} />
        </>,
      );
    case 'overlay-no-results':
      return svg(
        statePanel(
          <path
            d="M30 13L34 17M34 13L30 17"
            stroke={muted}
            strokeWidth="1.4"
            strokeLinecap="round"
          />,
        ),
      );
    case 'overlay-no-access':
      return svg(
        statePanel(
          <>
            <rect x="29" y="14" width="6" height="5" rx="1" fill={acc} />
            <path
              d="M30.2 14V12.6C30.2 11.4 33.8 11.4 33.8 12.6V14"
              stroke={acc}
              strokeWidth="1.2"
            />
          </>,
        ),
      );
    case 'overlay-upload-dialog':
      return svg(
        <>
          <rect x="10" y="3" width="44" height="34" rx="4" fill={surf} stroke={line} />
          <rect x="14" y="8" width="14" height="2.6" rx="1.3" fill={fg} />
          {[15, 23].map((y, i) => (
            <g key={y}>
              <rect x="14" y={y} width="5" height="6" rx="1" fill={acc} fillOpacity="0.6" />
              <rect x="22" y={y + 1} width="20" height="1.8" rx="0.9" fill={sub} />
              <rect x="22" y={y + 4} width="28" height="1.6" rx="0.8" fill={line} />
              <rect x="22" y={y + 4} width={i ? 12 : 28} height="1.6" rx="0.8" fill={acc} />
            </g>
          ))}
          <rect x="40" y="31" width="10" height="3.5" rx="1.2" fill={acc} />
        </>,
      );
    case 'overlay-notification-popover':
      return svg(
        <>
          <rect x="12" y="3" width="40" height="34" rx="4" fill={surf} stroke={line} />
          <rect x="16" y="7" width="10" height="2.6" rx="1.3" fill={fg} />
          <rect x="28" y="6.5" width="5" height="3.6" rx="1.8" fill={acc} />
          {[14, 21.5, 29].map((y, i) => (
            <g key={y}>
              <circle cx="18" cy={y + 1.5} r="1.3" fill={i < 2 ? acc : 'none'} />
              <rect x="22" y={y} width="24" height="2.2" rx="1.1" fill={i < 2 ? fg : sub} />
              <rect x="22" y={y + 3.2} width="10" height="1.6" rx="0.8" fill={muted} />
            </g>
          ))}
        </>,
      );
    case 'nav-user-menu':
      return svg(
        <>
          <rect x="14" y="3" width="36" height="34" rx="4" fill={surf} stroke={line} />
          <circle cx="21" cy="10" r="3.5" fill={acc} fillOpacity="0.35" stroke={acc} />
          <rect x="27" y="8" width="16" height="2.4" rx="1.2" fill={fg} />
          <rect x="27" y="11.6" width="12" height="1.6" rx="0.8" fill={muted} />
          <path d="M14 16.5H50" stroke={line} strokeWidth="0.8" />
          <rect x="19" y="20" width="18" height="2" rx="1" fill={sub} />
          <rect x="19" y="25" width="14" height="2" rx="1" fill={sub} />
          <rect x="19" y="31" width="12" height="2" rx="1" fill={DANGER} />
        </>,
      );
    case 'nav-language-switcher':
      return svg(
        <>
          <circle cx="16" cy="20" r="6.5" stroke={acc} strokeWidth="1.3" />
          <path
            d="M9.5 20H22.5M16 13.5C18.4 16 18.4 24 16 26.5M16 13.5C13.6 16 13.6 24 16 26.5"
            stroke={acc}
            strokeWidth="1"
          />
          <rect x="27" y="12" width="28" height="16" rx="3" fill={surf} stroke={line} />
          <rect x="31" y="15.5" width="14" height="2.2" rx="1.1" fill={fg} />
          <rect x="31" y="21.5" width="18" height="2.2" rx="1.1" fill={sub} />
        </>,
      );
    case 'input-date-range-presets':
      return svg(
        <>
          {[4, 18, 33].map((x, i) => (
            <rect
              key={x}
              x={x}
              y="9"
              width={i === 2 ? 14 : 12}
              height="7"
              rx="3.5"
              fill={i === 1 ? acc : 'none'}
              fillOpacity={i === 1 ? 0.25 : undefined}
              stroke={i === 1 ? acc : sub}
            />
          ))}
          <rect x="4" y="21" width="56" height="10" rx="2.5" fill={surf} stroke={line} />
          <rect x="8" y="24" width="5" height="4" rx="1" fill={acc} />
          <rect x="16" y="25" width="30" height="2.2" rx="1.1" fill={fg} />
        </>,
      );
    case 'data-filter-builder':
      return svg(
        <>
          {frame}
          {[10, 19].map((y) => (
            <g key={y}>
              <rect x="10" y={y} width="12" height="6" rx="1.5" stroke={sub} />
              <rect x="24" y={y} width="10" height="6" rx="1.5" stroke={sub} />
              <rect x="36" y={y} width="17" height="6" rx="1.5" stroke={acc} />
            </g>
          ))}
          <path d="M11 30.5H15M13 28.5V32.5" stroke={acc} strokeWidth="1.3" strokeLinecap="round" />
          <rect x="45" y="28.5" width="8" height="4" rx="1.2" fill={acc} />
        </>,
      );
    case 'overlay-unsaved-bar':
      return svg(
        <>
          <rect x="4" y="13" width="56" height="14" rx="4" fill={fg} />
          <circle cx="11" cy="20" r="2.6" stroke={WARN} strokeWidth="1.2" />
          <rect x="16" y="18.8" width="18" height="2.4" rx="1.2" fill={surf} fillOpacity="0.8" />
          <rect x="37" y="17" width="8" height="6" rx="1.5" stroke={surf} strokeOpacity="0.6" />
          <rect x="47" y="17" width="9" height="6" rx="1.5" fill={acc} />
        </>,
      );
    case 'data-version-history':
      return svg(
        <>
          <path d="M14 8V32" stroke={line} strokeWidth="1.2" />
          {[9, 19, 29].map((y, i) => (
            <g key={y}>
              <circle
                cx="14"
                cy={y}
                r="2.6"
                fill={i === 0 ? acc : surf}
                stroke={acc}
                strokeWidth="1.2"
              />
              <rect
                x="20"
                y={y - 2}
                width={[22, 18, 20][i]}
                height="2.4"
                rx="1.2"
                fill={i === 0 ? fg : sub}
              />
              <rect x="20" y={y + 1.3} width="12" height="1.6" rx="0.8" fill={muted} />
            </g>
          ))}
          <path
            d="M48 17.5A4 4 0 1 1 49 21M48 17.5V20H50.5"
            stroke={acc}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </>,
      );
    case 'data-activity-log':
      return svg(
        [8, 18, 28].map((y) => (
          <g key={y}>
            <circle cx="11" cy={y + 2} r="3" fill={acc} fillOpacity="0.3" />
            <rect x="17" y={y} width="9" height="2.4" rx="1.2" fill={fg} />
            <rect x="28" y={y} width="12" height="2.4" rx="1.2" fill={sub} />
            <rect x="42" y={y} width="8" height="2.4" rx="1.2" fill={acc} />
            <rect x="17" y={y + 3.4} width="8" height="1.6" rx="0.8" fill={muted} />
          </g>
        )),
      );
    default:
      return null;
  }
}
