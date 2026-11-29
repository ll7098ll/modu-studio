import {
  Archive,
  ArrowDown,
  Bell,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  CreditCard,
  Gift,
  Globe,
  Headphones,
  Loader2,
  MailOpen,
  MapPin,
  Mic,
  Plus,
  Search,
  Send,
  ShoppingBag,
  Sparkles,
  Star,
  Ticket,
  Trash2,
  TrendingUp,
  User,
  X,
} from 'lucide-react';
import { type ComponentType, type CSSProperties, type ReactNode, useState } from 'react';
import type { SandboxNode } from '@/types/studio';
import { isPartHidden } from '../parts';
import type { RendererContext } from './CoreFamilyRenderers';
import { EditorialMediaArt } from './VisualArtwork';

const str = (node: SandboxNode, key: string, fb: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fb;

const num = (node: SandboxNode, key: string, fb: number) =>
  typeof node.props[key] === 'number' && !Number.isNaN(node.props[key])
    ? (node.props[key] as number)
    : fb;

const list = (node: SandboxNode, key: string, fb: string) =>
  (str(node, key, fb) || fb)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

const rows = (node: SandboxNode, key: string, fb: string): string[][] =>
  (str(node, key, fb) || fb)
    .split(';')
    .map((row) => row.split('|').map((cell) => cell.trim()))
    .filter((row) => Boolean(row[0]));

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const TEXT = 'var(--bs-text)';
const MUTED = 'var(--bs-text-muted)';
const ACCENT = 'var(--bs-accent)';
const ACCENT_FG = 'var(--bs-accent-fg)';
const BORDER = 'var(--bs-border)';
const DANGER = 'var(--bs-destructive)';
const ACCENT_TINT = 'color-mix(in srgb, var(--bs-accent) 12%, transparent)';
const ON_DANGER = '#ffffff';

const surface: CSSProperties = {
  background: 'var(--bs-surface)',
  borderColor: BORDER,
  borderRadius: 'var(--bs-radius-md)',
  color: TEXT,
};

const muted: CSSProperties = {
  background: 'var(--bs-surface-muted)',
  borderColor: BORDER,
  borderRadius: 'var(--bs-radius-md)',
  color: TEXT,
};

const accent: CSSProperties = {
  background: ACCENT,
  color: ACCENT_FG,
  borderRadius: 'var(--bs-radius-sm)',
};

type Icon = ComponentType<{ className?: string; style?: CSSProperties }>;

/** Icons picked by keyword so a renamed menu item still gets a sensible picture. */
const MENU_ICONS: Array<[RegExp, Icon]> = [
  [/예약|일정|캘린더/, Calendar],
  [/주문|포장|장바구니|쇼핑/, ShoppingBag],
  [/쿠폰|할인|티켓/, Ticket],
  [/선물|이벤트|혜택/, Gift],
  [/매장|지도|위치|찾기/, MapPin],
  [/후기|리뷰|별점/, Star],
  [/고객|상담|문의|센터/, Headphones],
  [/결제|카드/, CreditCard],
  [/알림/, Bell],
  [/언어/, Globe],
  [/프로필|계정|정보/, User],
];
const iconFor = (label: string, idx: number): Icon =>
  MENU_ICONS.find(([pattern]) => pattern.test(label))?.[1] ??
  [Sparkles, Star, Gift, MapPin][idx % 4];

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative h-6 w-10 shrink-0 rounded-full transition"
      style={{ background: on ? ACCENT : 'var(--bs-surface-muted)', border: `1px solid ${BORDER}` }}
    >
      <span
        className="absolute top-0.5 h-[18px] w-[18px] rounded-full shadow transition"
        style={{ left: on ? 18 : 2, background: 'var(--bs-surface)' }}
      />
    </span>
  );
}

/**
 * Renderers for the phone-app parts (bundle C). They are drawn at phone scale (14px body,
 * 44px+ rows) because that is where they live; on a wide page they simply stretch.
 */
export function MobileAppRenderer(ctx: RendererContext): ReactNode {
  const { node, isPlayMode } = ctx;
  const [toggled, setToggled] = useState<boolean | null>(null);

  switch (node.componentType) {
    case 'mobile-list-row': {
      const on = toggled ?? Boolean(node.props.active ?? true);
      const isDanger = node.variant === 'danger';
      const rowClass = 'flex h-full w-full items-center gap-3 border-b px-4 text-left text-sm';
      const rowStyle = { background: 'var(--bs-surface)', borderColor: BORDER, color: TEXT };
      const label = (
        <span
          className="min-w-0 flex-1 truncate font-medium"
          style={{ color: isDanger ? DANGER : TEXT }}
        >
          {str(node, 'label', '알림 설정')}
        </span>
      );
      if (node.variant === 'toggle') {
        return (
          <button
            type="button"
            role="switch"
            aria-checked={on}
            onClick={() => isPlayMode && setToggled(!on)}
            className={rowClass}
            style={rowStyle}
          >
            {label}
            <Toggle on={on} />
          </button>
        );
      }
      return (
        <div className={rowClass} style={rowStyle}>
          {label}
          {node.variant === 'value' && (
            <span className="shrink-0 text-[13px]" style={{ color: MUTED }}>
              {str(node, 'value', '켜짐')}
            </span>
          )}
          {node.variant !== 'danger' && (
            <ChevronRight className="h-4 w-4 shrink-0" style={{ color: MUTED }} />
          )}
        </div>
      );
    }

    case 'mobile-grouped-list': {
      const items = rows(node, 'items', '항목|');
      const inset = node.variant !== 'plain';
      const withIcons = node.variant === 'icons';
      return (
        <div
          className="flex h-full w-full flex-col gap-1.5 overflow-hidden"
          style={{ color: TEXT }}
        >
          {!isPartHidden(node, 'title') && (
            <span className="px-1 text-xs font-semibold" style={{ color: MUTED }}>
              {str(node, 'title', '내 계정')}
            </span>
          )}
          <ul
            className={`flex min-h-0 flex-1 flex-col overflow-hidden ${inset ? 'border' : 'border-y'}`}
            style={inset ? surface : { borderColor: BORDER, background: 'var(--bs-surface)' }}
          >
            {items.map(([label, value], idx) => {
              const Glyph = iconFor(label, idx);
              return (
                <li
                  key={`${label}-${idx}`}
                  className={`flex min-h-0 flex-1 items-center gap-3 px-3.5 text-sm ${
                    idx < items.length - 1 ? 'border-b' : ''
                  }`}
                  style={{ borderColor: BORDER }}
                >
                  {withIcons && (
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center"
                      style={{ ...accent, borderRadius: 'var(--bs-radius-sm)' }}
                    >
                      <Glyph className="h-4 w-4" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1 truncate">{label}</span>
                  {value && (
                    <span className="shrink-0 text-[13px]" style={{ color: MUTED }}>
                      {value}
                    </span>
                  )}
                  <ChevronRight className="h-4 w-4 shrink-0" style={{ color: MUTED }} />
                </li>
              );
            })}
          </ul>
          {!isPartHidden(node, 'footer') && str(node, 'footer', '') && (
            <span className="px-1 text-[11px]" style={{ color: MUTED }}>
              {str(node, 'footer', '')}
            </span>
          )}
        </div>
      );
    }

    case 'mobile-chat-bubble': {
      const items = rows(node, 'items', '상대|안녕하세요');
      const compact = node.variant === 'compact';
      const support = node.variant === 'support';
      const showTime = !isPartHidden(node, 'time');
      const showRead = !isPartHidden(node, 'read');
      const lastMine = items.map((r) => r[0] === '나').lastIndexOf(true);
      return (
        <div
          className={`flex h-full w-full flex-col justify-end overflow-hidden px-1 ${compact ? 'gap-1' : 'gap-2'}`}
          style={{ color: TEXT }}
        >
          {support && (
            <div className="mb-auto flex items-center gap-2 self-start pt-1">
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold"
                style={{ background: ACCENT_TINT, color: ACCENT }}
              >
                {str(node, 'name', '모두 카페').slice(0, 1)}
              </span>
              <span className="text-xs font-semibold">{str(node, 'name', '모두 카페')}</span>
            </div>
          )}
          {items.map(([who, text], idx) => {
            const mine = who === '나';
            return (
              <div
                key={`${idx}-${text}`}
                className={`flex items-end gap-1.5 ${mine ? 'flex-row-reverse' : ''}`}
              >
                <p
                  className={`max-w-[78%] px-3 text-[13px] leading-snug ${compact ? 'py-1.5' : 'py-2'}`}
                  style={{
                    ...(mine ? accent : muted),
                    borderRadius: 16,
                    [mine ? 'borderBottomRightRadius' : 'borderBottomLeftRadius']: 4,
                  }}
                >
                  {text}
                </p>
                {(showTime || (showRead && idx === lastMine)) && (
                  <span
                    className={`flex shrink-0 flex-col pb-0.5 text-[10px] leading-tight ${mine ? 'items-end' : ''}`}
                    style={{ color: MUTED }}
                  >
                    {showRead && idx === lastMine && <span>{str(node, 'readLabel', '읽음')}</span>}
                    {showTime && idx === items.length - 1 && (
                      <span>{str(node, 'time', '오후 2:14')}</span>
                    )}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    case 'mobile-chat-input': {
      const sendLabel = str(node, 'send', '보내기');
      return (
        <div
          className="flex h-full w-full items-center gap-2 border-t px-3"
          style={{ background: 'var(--bs-surface)', borderColor: BORDER }}
        >
          {node.variant === 'attach' && (
            <button
              type="button"
              aria-label="사진 첨부"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
              style={{ ...muted, borderRadius: 999, color: MUTED }}
            >
              <Plus className="h-5 w-5" />
            </button>
          )}
          <div
            className="flex h-9 min-w-0 flex-1 items-center border px-3.5 text-[13px]"
            style={{ ...muted, borderRadius: 999, color: MUTED }}
          >
            <span className="truncate">{str(node, 'placeholder', '메시지를 입력하세요')}</span>
          </div>
          {node.variant === 'voice' && (
            <button
              type="button"
              aria-label="음성으로 말하기"
              className="flex h-9 w-9 shrink-0 items-center justify-center"
              style={{ color: MUTED }}
            >
              <Mic className="h-5 w-5" />
            </button>
          )}
          <button
            type="button"
            aria-label={sendLabel}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
            style={{ ...accent, borderRadius: 999 }}
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      );
    }

    case 'mobile-swipe-row': {
      const items = rows(node, 'items', '줄 이름|방금');
      const variant = node.variant;
      const actions =
        variant === 'mark-read'
          ? [{ label: str(node, 'readLabel', '읽음'), Glyph: MailOpen, bg: ACCENT, fg: ACCENT_FG }]
          : variant === 'two-actions'
            ? [
                {
                  label: str(node, 'archiveLabel', '보관'),
                  Glyph: Archive,
                  bg: 'var(--bs-text-muted)',
                  fg: 'var(--bs-surface)',
                },
                {
                  label: str(node, 'deleteLabel', '지우기'),
                  Glyph: Trash2,
                  bg: DANGER,
                  fg: ON_DANGER,
                },
              ]
            : [
                {
                  label: str(node, 'deleteLabel', '지우기'),
                  Glyph: Trash2,
                  bg: DANGER,
                  fg: ON_DANGER,
                },
              ];
      const fromLeft = variant === 'mark-read';
      const shift = 72 * actions.length;
      return (
        <ul
          className="flex h-full w-full flex-col overflow-hidden border-y"
          style={{ borderColor: BORDER, background: 'var(--bs-surface)', color: TEXT }}
        >
          {items.map(([title, time], idx) => {
            const open = idx === 0;
            return (
              <li
                key={`${title}-${idx}`}
                className={`relative min-h-0 flex-1 overflow-hidden ${idx < items.length - 1 ? 'border-b' : ''}`}
                style={{ borderColor: BORDER }}
              >
                {open && (
                  <div className={`absolute inset-y-0 flex ${fromLeft ? 'left-0' : 'right-0'}`}>
                    {actions.map(({ label, Glyph, bg, fg }) => (
                      <button
                        key={label}
                        type="button"
                        className="flex h-full w-[72px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold"
                        style={{ background: bg, color: fg }}
                      >
                        <Glyph className="h-4 w-4" />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                )}
                <div
                  className="relative flex h-full items-center gap-3 px-4"
                  style={{
                    background: 'var(--bs-surface)',
                    transform: open ? `translateX(${fromLeft ? shift : -shift}px)` : undefined,
                  }}
                >
                  <span className="min-w-0 flex-1 truncate text-sm">{title}</span>
                  <span className="shrink-0 text-[11px]" style={{ color: MUTED }}>
                    {time}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      );
    }

    case 'mobile-pull-refresh': {
      const state = node.variant;
      const text =
        state === 'loading'
          ? str(node, 'loadingText', '새 소식을 불러오는 중이에요')
          : state === 'done'
            ? str(node, 'doneText', '방금 새로 고쳤어요')
            : str(node, 'pullText', '당겨서 새로고침');
      const Glyph = state === 'loading' ? Loader2 : state === 'done' ? Check : ArrowDown;
      return (
        <div
          role="status"
          className="flex h-full w-full flex-col items-center justify-center gap-1.5"
          style={{ color: MUTED }}
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded-full border"
            style={{
              ...surface,
              borderRadius: 999,
              color: state === 'done' ? 'var(--bs-success)' : ACCENT,
            }}
          >
            <Glyph className={`h-4 w-4 ${state === 'loading' ? 'animate-spin' : ''}`} />
          </span>
          <span className="text-xs">{text}</span>
        </div>
      );
    }

    case 'mobile-page-dots': {
      const total = clamp(Math.round(num(node, 'total', 5)), 2, 8);
      const current = clamp(Math.round(num(node, 'current', 2)), 1, total);
      if (node.variant === 'numbers') {
        return (
          <div className="flex h-full w-full items-center justify-center">
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold"
              style={{ background: 'rgba(12, 12, 16, 0.55)', color: '#ffffff' }}
            >
              {current} / {total}
            </span>
          </div>
        );
      }
      return (
        <div
          role="img"
          aria-label={`${total}쪽 중 ${current}쪽`}
          className="flex h-full w-full items-center justify-center gap-1.5"
        >
          {Array.from({ length: total }, (_, idx) => {
            const on = idx + 1 === current;
            return (
              <span
                key={idx}
                className="h-2 rounded-full transition-all"
                style={{
                  width: node.variant === 'pill' && on ? 20 : 8,
                  background: on ? ACCENT : BORDER,
                }}
              />
            );
          })}
        </div>
      );
    }

    case 'mobile-home-widget': {
      const percent = clamp(Math.round(num(node, 'percent', 60)), 0, 100);
      const items = list(node, 'items', '항목 1,항목 2,항목 3').slice(0, 3);
      return (
        <div
          className="flex h-full w-full flex-col gap-2 overflow-hidden p-3.5"
          style={{ ...surface, borderRadius: 22, boxShadow: 'var(--bs-shadow-md)' }}
        >
          {!isPartHidden(node, 'appName') && (
            <div className="flex items-center gap-1.5">
              <span
                className="flex h-4 w-4 items-center justify-center text-[8px] font-bold"
                style={{ ...accent, borderRadius: 5 }}
              >
                {str(node, 'appName', '모두 카페').slice(0, 1)}
              </span>
              <span className="truncate text-[10px] font-semibold" style={{ color: MUTED }}>
                {str(node, 'appName', '모두 카페')}
              </span>
            </div>
          )}
          <span className="text-[11px] font-semibold" style={{ color: MUTED }}>
            {str(node, 'title', '다음 예약')}
          </span>
          {node.variant === 'progress' ? (
            <div className="flex min-h-0 flex-1 items-center justify-center">
              <svg viewBox="0 0 36 36" className="h-full max-h-20 w-auto" aria-hidden="true">
                <circle cx="18" cy="18" r="15" fill="none" stroke={BORDER} strokeWidth="4" />
                <circle
                  cx="18"
                  cy="18"
                  r="15"
                  fill="none"
                  stroke={ACCENT}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={`${(percent / 100) * 94.2} 94.2`}
                  transform="rotate(-90 18 18)"
                />
                <text x="18" y="21" textAnchor="middle" fontSize="9" fontWeight="700" fill={TEXT}>
                  {percent}%
                </text>
              </svg>
            </div>
          ) : node.variant === 'list' ? (
            <ul className="flex min-h-0 flex-1 flex-col justify-center gap-1 text-xs">
              {items.map((item) => (
                <li key={item} className="flex items-center gap-1.5 truncate">
                  <span
                    className="h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ background: ACCENT }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          ) : (
            <span className="text-xl leading-tight font-extrabold tracking-tight">
              {str(node, 'value', '오늘 14:00')}
            </span>
          )}
          {!isPartHidden(node, 'caption') && node.variant !== 'list' && (
            <span className="mt-auto truncate text-[11px]" style={{ color: MUTED }}>
              {str(node, 'caption', '창가 자리 · 2명')}
            </span>
          )}
        </div>
      );
    }

    case 'mobile-push-notification': {
      const card = (layer = 0) => (
        <div
          className="flex w-full flex-col gap-1 p-3"
          style={{
            background: 'color-mix(in srgb, var(--bs-surface) 92%, transparent)',
            backdropFilter: 'blur(12px)',
            borderRadius: 18,
            border: `1px solid ${BORDER}`,
            boxShadow: 'var(--bs-shadow-md)',
            color: TEXT,
            opacity: layer ? 1 - layer * 0.25 : 1,
          }}
        >
          <div className="flex items-center gap-1.5 text-[11px]" style={{ color: MUTED }}>
            <span
              className="flex h-4 w-4 items-center justify-center text-[8px] font-bold"
              style={{ ...accent, borderRadius: 5 }}
            >
              {str(node, 'appName', '모두 카페').slice(0, 1)}
            </span>
            <span className="flex-1 truncate font-semibold uppercase">
              {str(node, 'appName', '모두 카페')}
            </span>
            {!isPartHidden(node, 'time') && <span>{str(node, 'time', '지금')}</span>}
          </div>
          <span className="truncate text-[13px] font-semibold">
            {str(node, 'title', '주문하신 메뉴가 준비됐어요')}
          </span>
          {!isPartHidden(node, 'body') && (
            <span className="truncate text-xs" style={{ color: MUTED }}>
              {str(node, 'body', '카운터에서 받아 가세요.')}
            </span>
          )}
        </div>
      );
      if (node.variant === 'stack') {
        return (
          <div className="relative flex h-full w-full flex-col justify-start">
            <div className="relative z-10">{card()}</div>
            <div
              className="relative -mt-3 h-4 self-center"
              style={{
                width: '92%',
                background: 'var(--bs-surface)',
                border: `1px solid ${BORDER}`,
                borderRadius: '0 0 16px 16px',
                opacity: 0.8,
              }}
            />
            <div
              className="relative -mt-2 h-3 self-center"
              style={{
                width: '84%',
                background: 'var(--bs-surface)',
                border: `1px solid ${BORDER}`,
                borderRadius: '0 0 14px 14px',
                opacity: 0.55,
              }}
            />
          </div>
        );
      }
      if (node.variant === 'actions') {
        return (
          <div className="flex h-full w-full flex-col gap-1.5">
            {card()}
            <div className="flex gap-1.5">
              {[str(node, 'actionSecondary', '나중에'), str(node, 'actionPrimary', '확인')].map(
                (label, idx) => (
                  <button
                    key={label}
                    type="button"
                    className="flex-1 py-2 text-xs font-semibold"
                    style={
                      idx === 1 ? { ...accent, borderRadius: 14 } : { ...muted, borderRadius: 14 }
                    }
                  >
                    {label}
                  </button>
                ),
              )}
            </div>
          </div>
        );
      }
      return <div className="flex h-full w-full items-start">{card()}</div>;
    }

    case 'mobile-filter-sheet': {
      const groups = rows(node, 'items', '정렬|추천순,가까운 순');
      const asList = node.variant === 'list';
      return (
        <div
          role="dialog"
          aria-label={str(node, 'title', '필터')}
          className="flex h-full w-full flex-col overflow-hidden border"
          style={{ ...surface, borderRadius: '20px 20px 0 0', boxShadow: 'var(--bs-shadow-md)' }}
        >
          <span
            aria-hidden="true"
            className="mx-auto mt-2 h-1 w-9 shrink-0 rounded-full"
            style={{ background: BORDER }}
          />
          <div className="flex shrink-0 items-center justify-between px-4 pt-2 pb-3">
            <span className="text-base font-bold">{str(node, 'title', '필터')}</span>
            {!isPartHidden(node, 'reset') && (
              <span className="text-xs font-semibold" style={{ color: MUTED }}>
                {str(node, 'reset', '초기화')}
              </span>
            )}
          </div>
          <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden px-4">
            {groups.map(([label, values], gIdx) => {
              const opts = (values ?? '')
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean);
              return (
                <div key={`${label}-${gIdx}`} className="flex flex-col gap-2">
                  <span className="text-xs font-semibold" style={{ color: MUTED }}>
                    {label}
                  </span>
                  {asList ? (
                    <ul className="flex flex-col">
                      {opts.map((opt, idx) => (
                        <li key={opt} className="flex items-center justify-between py-1.5 text-sm">
                          <span>{opt}</span>
                          {idx === 0 && <Check className="h-4 w-4" style={{ color: ACCENT }} />}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {opts.map((opt, idx) => (
                        <span
                          key={opt}
                          className="border px-3 py-1.5 text-xs font-medium"
                          style={
                            idx === 0
                              ? {
                                  background: ACCENT_TINT,
                                  borderColor: ACCENT,
                                  color: ACCENT,
                                  borderRadius: 999,
                                }
                              : { ...surface, borderRadius: 999 }
                          }
                        >
                          {opt}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            {node.variant === 'range' && (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold" style={{ color: MUTED }}>
                    {str(node, 'rangeLabel', '가격')}
                  </span>
                  <span className="font-semibold">
                    {str(node, 'rangeValue', '5천 원 – 2만 원')}
                  </span>
                </div>
                <div className="relative h-5">
                  <span
                    className="absolute top-2 h-1 w-full rounded-full"
                    style={{ background: BORDER }}
                  />
                  <span
                    className="absolute top-2 left-[18%] h-1 w-[46%] rounded-full"
                    style={{ background: ACCENT }}
                  />
                  {['18%', '64%'].map((left) => (
                    <span
                      key={left}
                      className="absolute top-0 h-5 w-5 -translate-x-1/2 rounded-full border-2 shadow"
                      style={{ left, background: 'var(--bs-surface)', borderColor: ACCENT }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="shrink-0 p-4">
            <span
              className="flex h-11 w-full items-center justify-center text-sm font-bold"
              style={{ ...accent, borderRadius: 12 }}
            >
              {str(node, 'apply', '결과 24개 보기')}
            </span>
          </div>
        </div>
      );
    }

    case 'mobile-splash': {
      const onAccent = node.variant === 'accent';
      const brand = str(node, 'brand', '모두 카페');
      return (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden"
          style={{
            background: onAccent ? ACCENT : 'var(--bs-surface)',
            color: onAccent ? ACCENT_FG : TEXT,
            borderRadius: 'var(--bs-radius-md)',
          }}
        >
          {node.variant === 'picture' && (
            <div className="absolute inset-x-0 top-0 h-[46%] opacity-90">
              <EditorialMediaArt seed={7} />
            </div>
          )}
          <span
            className={`relative z-10 flex h-16 w-16 items-center justify-center text-2xl font-extrabold ${
              node.variant === 'picture' ? 'mt-[30%]' : ''
            }`}
            style={
              onAccent
                ? { background: ACCENT_FG, color: ACCENT, borderRadius: 18 }
                : { ...accent, borderRadius: 18 }
            }
          >
            {brand.slice(0, 1)}
          </span>
          <span className="relative z-10 text-xl font-extrabold tracking-tight">{brand}</span>
          {!isPartHidden(node, 'tagline') && (
            <span className="relative z-10 text-xs" style={{ opacity: 0.8 }}>
              {str(node, 'tagline', '매일 굽는 빵과 커피')}
            </span>
          )}
          {!isPartHidden(node, 'version') && (
            <span className="absolute bottom-5 text-[10px]" style={{ opacity: 0.6 }}>
              {str(node, 'version', '버전 1.2.0')}
            </span>
          )}
        </div>
      );
    }

    case 'mobile-profile-header': {
      const stats = rows(node, 'items', '0|방문');
      const name = str(node, 'name', '김하늘');
      const side = node.variant === 'side';
      const cover = node.variant === 'cover';
      const avatar = (
        <span
          aria-hidden="true"
          className={`relative z-10 flex shrink-0 items-center justify-center rounded-full border-4 text-xl font-bold ${
            side ? 'h-16 w-16' : 'h-20 w-20'
          }`}
          style={{ background: ACCENT_TINT, color: ACCENT, borderColor: 'var(--bs-surface)' }}
        >
          {name.slice(0, 1)}
        </span>
      );
      const identity = (
        <div className={`flex min-w-0 flex-col ${side ? '' : 'items-center text-center'}`}>
          <span className="text-base font-bold">{name}</span>
          <span className="text-xs" style={{ color: MUTED }}>
            {str(node, 'handle', '@haneul')}
          </span>
          {!isPartHidden(node, 'bio') && (
            <span className="mt-1 text-xs">{str(node, 'bio', '빵과 커피를 좋아해요.')}</span>
          )}
        </div>
      );
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden border"
          style={{ ...surface, color: TEXT }}
        >
          {cover && (
            <div className="h-20 shrink-0">
              <EditorialMediaArt seed={8} />
            </div>
          )}
          <div
            className={`flex min-h-0 flex-1 gap-3 px-4 ${side ? 'flex-row items-center' : 'flex-col items-center'} ${
              cover ? '-mt-10' : 'pt-4'
            }`}
          >
            {avatar}
            {identity}
          </div>
          {!isPartHidden(node, 'stats') && (
            <ul className="flex shrink-0 border-t" style={{ borderColor: BORDER }}>
              {stats.map(([value, label], idx) => (
                <li
                  key={`${label}-${idx}`}
                  className={`flex flex-1 flex-col items-center py-2 ${idx ? 'border-l' : ''}`}
                  style={{ borderColor: BORDER }}
                >
                  <span className="text-sm font-bold">{value}</span>
                  <span className="text-[11px]" style={{ color: MUTED }}>
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          )}
          {!isPartHidden(node, 'action') && (
            <div className="shrink-0 px-4 pb-3 pt-2">
              <span
                className="flex h-9 w-full items-center justify-center border text-xs font-semibold"
                style={{ ...surface, borderRadius: 10 }}
              >
                {str(node, 'action', '프로필 수정')}
              </span>
            </div>
          )}
        </div>
      );
    }

    case 'mobile-icon-grid': {
      const items = list(node, 'items', '예약,주문,쿠폰,선물');
      const isRow = node.variant === 'row';
      const cols = node.variant === 'grid-3' ? 3 : 4;
      const showLabels = !isPartHidden(node, 'labels');
      return (
        <ul
          className={
            isRow
              ? 'flex h-full w-full items-center gap-4 overflow-hidden'
              : 'grid h-full w-full content-center gap-y-3'
          }
          style={isRow ? undefined : { gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {items.map((label, idx) => {
            const Glyph = iconFor(label, idx);
            return (
              <li
                key={`${label}-${idx}`}
                className={`flex flex-col items-center gap-1.5 ${isRow ? 'w-16 shrink-0' : ''}`}
              >
                <span
                  className="flex h-12 w-12 items-center justify-center"
                  style={{ background: ACCENT_TINT, color: ACCENT, borderRadius: 16 }}
                >
                  <Glyph className="h-[22px] w-[22px]" />
                </span>
                {showLabels && (
                  <span className="w-full truncate text-center text-[11px]" style={{ color: TEXT }}>
                    {label}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      );
    }

    case 'mobile-search-suggest': {
      const recent = list(node, 'items', '최근 1,최근 2');
      const trending = list(node, 'options', '인기 1,인기 2,인기 3');
      const showRecent = node.variant !== 'ranking';
      const showTrending = node.variant !== 'recent';
      return (
        <div className="flex h-full w-full flex-col gap-4 overflow-hidden" style={{ color: TEXT }}>
          {showRecent && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold">{str(node, 'recentTitle', '최근 검색')}</span>
                {!isPartHidden(node, 'clear') && (
                  <span className="text-xs" style={{ color: MUTED }}>
                    {str(node, 'clearLabel', '모두 지우기')}
                  </span>
                )}
              </div>
              {node.variant === 'recent' ? (
                <ul className="flex flex-col">
                  {recent.map((word) => (
                    <li key={word} className="flex items-center gap-2.5 py-1.5 text-sm">
                      <Clock className="h-4 w-4 shrink-0" style={{ color: MUTED }} />
                      <span className="flex-1 truncate">{word}</span>
                      <X className="h-3.5 w-3.5 shrink-0" style={{ color: MUTED }} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {recent.map((word) => (
                    <span
                      key={word}
                      className="inline-flex items-center gap-1 border px-3 py-1.5 text-xs"
                      style={{ ...surface, borderRadius: 999 }}
                    >
                      {word}
                      <X className="h-3 w-3" style={{ color: MUTED }} />
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
          {showTrending && (
            <div className="flex min-h-0 flex-1 flex-col gap-2">
              <span className="flex items-center gap-1.5 text-sm font-bold">
                <TrendingUp className="h-4 w-4" style={{ color: ACCENT }} />
                {str(node, 'trendingTitle', '인기 검색어')}
              </span>
              <ol className="flex flex-col">
                {trending.map((word, idx) => (
                  <li key={word} className="flex items-center gap-3 py-1 text-sm">
                    <span
                      className="w-4 text-center font-bold"
                      style={{ color: idx < 3 ? ACCENT : MUTED }}
                    >
                      {idx + 1}
                    </span>
                    <span className="truncate">{word}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      );
    }

    default:
      return (
        <div className="flex h-full w-full items-center gap-2 border p-3 text-xs" style={surface}>
          <Search className="h-4 w-4" />
          <span>{node.name}</span>
        </div>
      );
  }
}
