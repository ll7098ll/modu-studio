import {
  AlertCircle,
  Angry,
  ArrowRight,
  Bookmark,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Frown,
  Heart,
  Image as ImageIcon,
  ImagePlus,
  Info,
  Laugh,
  Link2,
  Mail,
  Meh,
  MessageCircle,
  Share2,
  Smile,
  Trash2,
  X,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';
import type { SandboxNode } from '@/types/studio';
import type { RendererContext } from './CoreFamilyRenderers';

const str = (node: SandboxNode, key: string, fb: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fb;

const num = (node: SandboxNode, key: string, fb: number) =>
  typeof node.props[key] === 'number' && !Number.isNaN(node.props[key])
    ? (node.props[key] as number)
    : fb;

const list = (node: SandboxNode, key: string, fb: string) =>
  str(node, key, fb)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const TEXT = 'var(--bs-text)';
const MUTED = 'var(--bs-text-muted)';
const ACCENT = 'var(--bs-accent)';
const BORDER = 'var(--bs-border)';
const DANGER = 'var(--bs-destructive)';
const ACCENT_TINT = 'color-mix(in srgb, var(--bs-accent) 14%, transparent)';

const fieldStyle = {
  background: 'var(--bs-surface)',
  borderColor: BORDER,
  borderRadius: 'var(--bs-radius-sm)',
  color: TEXT,
};

const mutedStyle = {
  background: 'var(--bs-surface-muted)',
  borderColor: BORDER,
  borderRadius: 'var(--bs-radius-sm)',
  color: MUTED,
};

const accentStyle = {
  background: ACCENT,
  color: 'var(--bs-accent-fg)',
  borderRadius: 'var(--bs-radius-sm)',
};

const FACES = [Angry, Frown, Meh, Smile, Laugh];
const SHARE_TARGETS = [
  { Icon: Link2, label: '링크 복사' },
  { Icon: MessageCircle, label: '메시지로 보내기' },
  { Icon: Mail, label: '메일로 보내기' },
];

/**
 * Renderers for the everyday essentials (bundle A). Each block reads only `--bs-*` theme
 * tokens, fills its box at any size, and exposes list/text props under the keys the
 * on-canvas text editor already understands (`items`, `options`, `label`, ...).
 */
export function EssentialFamilyRenderer(ctx: RendererContext): ReactNode {
  const { node, isPlayMode, renderSlot, renderChildren } = ctx;
  // Play-mode-only interaction state; `null` means "show what the props say".
  const [toggled, setToggled] = useState<boolean | null>(null);
  const [picked, setPicked] = useState<number[] | null>(null);
  const [score, setScore] = useState<number | null>(null);

  switch (node.componentType) {
    /* ------------------------------- Text -------------------------------- */
    case 'typo-bullet-list': {
      const items = list(node, 'items', '항목 1,항목 2,항목 3');
      return (
        <ul
          className="flex h-full w-full flex-col justify-center gap-1.5 px-1 text-xs"
          style={{ color: TEXT }}
        >
          {items.map((item, i) => (
            <li key={`${item}-${i}`} className="flex items-start gap-2 leading-relaxed">
              {node.variant === 'arrow' ? (
                <ChevronRight
                  className="mt-[0.2em] h-3.5 w-3.5 shrink-0"
                  style={{ color: ACCENT }}
                />
              ) : node.variant === 'dash' ? (
                <span
                  aria-hidden="true"
                  className="mt-[0.78em] h-px w-2.5 shrink-0"
                  style={{ background: MUTED }}
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: ACCENT }}
                />
              )}
              <span className="min-w-0">{item}</span>
            </li>
          ))}
        </ul>
      );
    }

    case 'typo-caption': {
      const isError = node.variant === 'error';
      const Icon = isError ? AlertCircle : Info;
      return (
        <div
          className="flex h-full w-full items-center gap-1.5 px-1 text-[11px] leading-snug"
          style={{ color: isError ? DANGER : MUTED }}
        >
          {node.variant !== 'muted' && (
            <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: isError ? DANGER : ACCENT }} />
          )}
          <span className="min-w-0">{str(node, 'text', '부가세가 포함된 가격이에요.')}</span>
        </div>
      );
    }

    case 'typo-price': {
      const isSale = node.variant === 'sale';
      const unit = str(node, 'unit', '1인분');
      return (
        <div className="flex h-full w-full flex-wrap content-center items-baseline gap-x-2 px-1">
          {isSale && (
            <span className="text-xl font-extrabold tracking-tight" style={{ color: DANGER }}>
              {str(node, 'discount', '20%')}
            </span>
          )}
          <span className="text-2xl font-extrabold tracking-tight" style={{ color: TEXT }}>
            {str(node, 'price', '12,000원')}
          </span>
          {isSale && (
            <span className="text-xs line-through" style={{ color: MUTED }}>
              {str(node, 'original', '15,000원')}
            </span>
          )}
          {node.variant === 'unit' && unit && (
            <span className="flex items-baseline gap-1 text-xs" style={{ color: MUTED }}>
              <span aria-hidden="true">/</span>
              <span>{unit}</span>
            </span>
          )}
        </div>
      );
    }

    case 'typo-highlight': {
      const markStyle =
        node.variant === 'box'
          ? { ...accentStyle, padding: '0.05em 0.35em' }
          : node.variant === 'underline'
            ? {
                background: 'transparent',
                color: 'inherit',
                textDecorationLine: 'underline' as const,
                textDecorationColor: ACCENT,
                textDecorationThickness: '0.18em',
                textUnderlineOffset: '0.22em',
              }
            : {
                color: 'inherit',
                background:
                  'linear-gradient(transparent 52%, color-mix(in srgb, var(--bs-accent) 36%, transparent) 52%)',
              };
      return (
        <div className="flex h-full w-full items-center px-1">
          <p
            className="w-full text-lg font-bold leading-snug tracking-tight"
            style={{ color: TEXT }}
          >
            <span>{str(node, 'before', '오늘 주문하면 ')}</span>
            <mark style={markStyle}>{str(node, 'highlight', '내일 도착')}</mark>
            <span>{str(node, 'after', '해요')}</span>
          </p>
        </div>
      );
    }

    /* ----------------------------- Pressable ----------------------------- */
    case 'btn-text':
      return (
        <button
          type="button"
          className="flex h-full w-full items-center gap-1 px-1 text-xs font-semibold transition hover:opacity-80"
          style={{ color: ACCENT, background: 'transparent' }}
        >
          <span
            className={`truncate ${node.variant === 'underline' ? 'underline underline-offset-4' : ''}`}
          >
            {str(node, 'label', '더 보기')}
          </span>
          {node.variant === 'arrow' && <ArrowRight className="h-3.5 w-3.5 shrink-0" />}
        </button>
      );

    case 'btn-danger': {
      const isOutline = node.variant === 'outline';
      return (
        <button
          type="button"
          className="flex h-full w-full items-center justify-center gap-1.5 border px-3 text-xs font-semibold transition hover:opacity-90"
          style={{
            background: isOutline ? 'var(--bs-surface)' : DANGER,
            borderColor: DANGER,
            color: isOutline ? DANGER : '#ffffff',
            borderRadius: 'var(--bs-radius-sm)',
          }}
        >
          {node.variant === 'icon' && <Trash2 className="h-3.5 w-3.5 shrink-0" />}
          <span className="truncate">{str(node, 'label', '삭제하기')}</span>
        </button>
      );
    }

    case 'btn-like': {
      const active = toggled ?? Boolean(node.props.active);
      const isBookmark = node.variant === 'bookmark';
      const Icon = isBookmark ? Bookmark : Heart;
      const onColor = isBookmark ? ACCENT : DANGER;
      const iconOnly = node.variant === 'icon-only';
      return (
        <div className="flex h-full w-full items-center justify-center">
          <button
            type="button"
            aria-pressed={active}
            aria-label={iconOnly ? '좋아요' : undefined}
            onClick={() => isPlayMode && setToggled(!active)}
            className={`flex h-full items-center justify-center gap-1.5 border text-xs font-semibold transition ${
              iconOnly ? 'aspect-square max-w-full' : 'w-full px-3'
            }`}
            style={{
              ...fieldStyle,
              borderRadius: '999px',
              borderColor: active ? onColor : BORDER,
              color: active ? onColor : TEXT,
            }}
          >
            <Icon className="h-4 w-4 shrink-0" fill={active ? 'currentColor' : 'none'} />
            {!iconOnly && (
              <span className="truncate">
                {isBookmark ? str(node, 'label', '찜하기') : str(node, 'count', '128')}
              </span>
            )}
          </button>
        </div>
      );
    }

    case 'btn-share': {
      if (node.variant === 'icon-row') {
        return (
          <div className="flex h-full w-full items-center gap-2">
            {SHARE_TARGETS.map(({ Icon, label }) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                title={label}
                className="flex aspect-square h-full max-h-11 items-center justify-center border"
                style={{ ...mutedStyle, borderRadius: '999px', color: TEXT }}
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        );
      }
      if (node.variant === 'copy-link') {
        return (
          <div
            className="flex h-full w-full items-center gap-1.5 border py-1 pr-1 pl-2.5"
            style={fieldStyle}
          >
            <Link2 className="h-3.5 w-3.5 shrink-0" style={{ color: MUTED }} />
            <span
              className="min-w-0 flex-1 truncate font-mono text-[11px]"
              style={{ color: MUTED }}
            >
              {str(node, 'url', 'modu.studio/s/cafe')}
            </span>
            <button
              type="button"
              className="h-full shrink-0 px-2.5 text-[11px] font-semibold"
              style={accentStyle}
            >
              {str(node, 'copyLabel', '복사')}
            </button>
          </div>
        );
      }
      return (
        <button
          type="button"
          className="flex h-full w-full items-center justify-center gap-1.5 border px-3 text-xs font-semibold transition hover:opacity-90"
          style={fieldStyle}
        >
          <Share2 className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{str(node, 'label', '공유하기')}</span>
        </button>
      );
    }

    case 'btn-sticky-cta': {
      const primary = (
        <button
          type="button"
          className="h-[62%] max-h-12 min-h-9 min-w-0 px-5 text-sm font-bold transition hover:opacity-95"
          style={{ ...accentStyle, flex: node.variant === 'with-price' ? '0 0 auto' : '2 1 0%' }}
        >
          <span className="block truncate">{str(node, 'label', '예약하기')}</span>
        </button>
      );
      return (
        <div
          className="flex h-full w-full items-center gap-2.5 border-t px-4"
          style={{
            background: 'var(--bs-surface)',
            borderColor: BORDER,
            boxShadow: 'var(--bs-shadow-md)',
            color: TEXT,
          }}
        >
          {node.variant === 'with-price' && (
            <div className="min-w-0 flex-1">
              <div className="truncate text-[10px]" style={{ color: MUTED }}>
                {str(node, 'caption', '총 결제 금액')}
              </div>
              <div className="truncate text-base font-extrabold tracking-tight">
                {str(node, 'price', '32,000원')}
              </div>
            </div>
          )}
          {node.variant === 'dual' && (
            <button
              type="button"
              className="h-[62%] max-h-12 min-h-9 min-w-0 border px-3 text-sm font-semibold"
              style={{ ...fieldStyle, flex: '1 1 0%' }}
            >
              <span className="block truncate">{str(node, 'secondaryLabel', '문의하기')}</span>
            </button>
          )}
          {primary}
        </div>
      );
    }

    /* ------------------------------ Inputs ------------------------------- */
    case 'input-choice-chips': {
      const options = list(node, 'options', '조용한,활기찬,아늑한,모던한');
      const isMulti = node.variant === 'multi';
      const selected = picked ?? (isMulti ? [0, 2] : [0]);
      const label = str(node, 'label', '');
      const toggle = (idx: number) => {
        if (!isPlayMode) return;
        if (!isMulti) setPicked([idx]);
        else
          setPicked(
            selected.includes(idx) ? selected.filter((v) => v !== idx) : [...selected, idx],
          );
      };
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2" style={{ color: TEXT }}>
          {label && <span className="text-xs font-semibold">{label}</span>}
          <div className="flex flex-wrap gap-1.5">
            {options.map((opt, idx) => {
              const on = selected.includes(idx);
              const chipStyle = !on
                ? { ...fieldStyle, borderRadius: '999px' }
                : node.variant === 'filled'
                  ? { ...accentStyle, borderColor: ACCENT, borderRadius: '999px' }
                  : {
                      background: ACCENT_TINT,
                      borderColor: ACCENT,
                      color: ACCENT,
                      borderRadius: '999px',
                    };
              return (
                <button
                  key={`${opt}-${idx}`}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(idx)}
                  className="flex items-center gap-1 border px-3 py-1 text-xs font-medium"
                  style={chipStyle}
                >
                  {on && isMulti && <Check className="h-3 w-3 shrink-0" strokeWidth={3} />}
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    case 'input-multi-select': {
      const options = list(node, 'options', '디자인,개발,마케팅,기획,영상');
      const count = clamp(Math.round(num(node, 'selectedCount', 2)), 0, options.length);
      const chosen = options.slice(0, count);
      const label = str(node, 'label', '');
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1" style={{ color: TEXT }}>
          {label && <span className="text-[11px] font-semibold">{label}</span>}
          <div className="flex h-9 shrink-0 items-center gap-1.5 border px-2" style={fieldStyle}>
            <div className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden text-xs">
              {count === 0 ? (
                <span className="truncate" style={{ color: MUTED }}>
                  {str(node, 'placeholder', '선택하세요')}
                </span>
              ) : node.variant === 'count' ? (
                <span className="truncate font-medium">{`${count}개 선택`}</span>
              ) : node.variant === 'summary' ? (
                <span className="truncate font-medium">
                  {count > 2
                    ? `${chosen.slice(0, 2).join(', ')} 외 ${count - 2}개`
                    : chosen.join(', ')}
                </span>
              ) : (
                chosen.map((opt) => (
                  <span
                    key={opt}
                    className="inline-flex shrink-0 items-center gap-1 px-1.5 py-0.5 text-[10.5px] font-semibold"
                    style={{ ...mutedStyle, color: TEXT }}
                  >
                    <span>{opt}</span>
                    <X className="h-2.5 w-2.5 opacity-60" />
                  </span>
                ))
              )}
            </div>
            <ChevronDown className="h-3.5 w-3.5 shrink-0" style={{ color: MUTED }} />
          </div>
        </div>
      );
    }

    case 'input-amount': {
      const presets = list(node, 'options', '+1만,+5만,+10만,전액');
      const label = str(node, 'label', '');
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1.5" style={{ color: TEXT }}>
          {label && <span className="text-[11px] font-semibold">{label}</span>}
          <div
            className="flex items-baseline gap-1 border-b-2 pb-1"
            style={{ borderColor: ACCENT }}
          >
            <span className="min-w-0 flex-1 truncate text-2xl font-extrabold tracking-tight">
              {str(node, 'value', '50,000')}
            </span>
            <span className="shrink-0 text-sm font-semibold" style={{ color: MUTED }}>
              {str(node, 'unit', '원')}
            </span>
          </div>
          {node.variant === 'presets' && (
            <div className="flex flex-wrap gap-1.5">
              {presets.map((preset, i) => (
                <button
                  key={`${preset}-${i}`}
                  type="button"
                  className="border px-2.5 py-0.5 text-[11px] font-medium"
                  style={{ ...fieldStyle, borderRadius: '999px' }}
                >
                  {preset}
                </button>
              ))}
            </div>
          )}
          {node.variant === 'balance' && (
            <span className="text-[10.5px]" style={{ color: MUTED }}>
              {str(node, 'caption', '보낼 수 있는 금액 1,250,000원')}
            </span>
          )}
        </div>
      );
    }

    case 'input-image-upload': {
      const label = str(node, 'label', '사진 올리기');
      const hint = str(node, 'hint', '최대 5장까지 올릴 수 있어요');
      const dashed = {
        background: 'var(--bs-surface-muted)',
        borderColor: BORDER,
        borderRadius: 'var(--bs-radius-md)',
        color: MUTED,
      };
      if (node.variant === 'avatar') {
        return (
          <div className="flex h-full w-full items-center gap-3" style={{ color: TEXT }}>
            <div
              className="flex aspect-square h-full max-h-20 shrink-0 items-center justify-center border"
              style={{ ...mutedStyle, borderRadius: '999px' }}
            >
              <Camera className="h-[34%] w-[34%]" />
            </div>
            <div className="flex min-w-0 flex-col items-start gap-1">
              <span className="truncate text-xs font-semibold">{label}</span>
              <span className="truncate text-[10.5px]" style={{ color: MUTED }}>
                {hint}
              </span>
              <button
                type="button"
                className="border px-2.5 py-1 text-[11px] font-semibold"
                style={fieldStyle}
              >
                {str(node, 'action', '사진 바꾸기')}
              </button>
            </div>
          </div>
        );
      }
      if (node.variant === 'cover') {
        return (
          <div
            className="flex h-full w-full flex-col items-center justify-center gap-1 border border-dashed p-2 text-center"
            style={dashed}
          >
            <ImagePlus className="h-5 w-5" style={{ color: ACCENT }} />
            <span className="text-xs font-semibold" style={{ color: TEXT }}>
              {label}
            </span>
            <span className="text-[10.5px]">{hint}</span>
          </div>
        );
      }
      const photoCount = clamp(Math.round(num(node, 'photoCount', 2)), 0, 5);
      return (
        <div className="flex h-full w-full flex-col gap-1.5" style={{ color: TEXT }}>
          <div className="flex items-baseline justify-between gap-2">
            <span className="truncate text-[11px] font-semibold">{label}</span>
            <span className="truncate text-[10px]" style={{ color: MUTED }}>
              {hint}
            </span>
          </div>
          <div className="flex min-h-0 flex-1 gap-2">
            <button
              type="button"
              className="flex aspect-square h-full shrink-0 flex-col items-center justify-center gap-0.5 border border-dashed"
              style={dashed}
            >
              <ImagePlus className="h-4 w-4" style={{ color: ACCENT }} />
              <span className="font-mono text-[10px]">{`${photoCount}/5`}</span>
            </button>
            {Array.from({ length: photoCount }, (_, i) => (
              <div
                key={i}
                className="relative flex aspect-square h-full shrink-0 items-center justify-center border"
                style={{ ...mutedStyle, borderRadius: 'var(--bs-radius-md)' }}
              >
                <ImageIcon className="h-[36%] w-[36%] opacity-60" />
                <span
                  className="absolute top-1 right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full"
                  style={{ background: TEXT, color: 'var(--bs-surface)' }}
                >
                  <X className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'input-scale': {
      const isNps = node.variant === 'nps';
      const isFaces = node.variant === 'faces';
      const values = isNps
        ? Array.from({ length: 11 }, (_, i) => i)
        : Array.from({ length: 5 }, (_, i) => i + 1);
      const current = score ?? Math.round(num(node, 'selected', 4));
      const label = str(node, 'label', '');
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1.5" style={{ color: TEXT }}>
          {label && <span className="text-xs font-semibold">{label}</span>}
          <div role="radiogroup" aria-label={label || '만족도'} className="flex gap-1">
            {values.map((value) => {
              const on = value === current;
              const Face = FACES[value - 1] ?? Meh;
              return (
                // biome-ignore lint/a11y/useSemanticElements: a visual radio pill, not a native input
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={on}
                  aria-label={`${value}점`}
                  onClick={() => isPlayMode && setScore(value)}
                  className="flex h-9 min-w-0 flex-1 items-center justify-center border text-xs font-semibold"
                  style={
                    !on
                      ? fieldStyle
                      : isFaces
                        ? {
                            background: ACCENT_TINT,
                            borderColor: ACCENT,
                            color: ACCENT,
                            borderRadius: 'var(--bs-radius-sm)',
                          }
                        : { ...accentStyle, borderColor: ACCENT }
                  }
                >
                  {isFaces ? <Face className="h-[18px] w-[18px]" /> : value}
                </button>
              );
            })}
          </div>
          <div className="flex justify-between gap-2 text-[10px]" style={{ color: MUTED }}>
            <span className="truncate">{str(node, 'lowLabel', '별로예요')}</span>
            <span className="truncate">{str(node, 'highLabel', '최고예요')}</span>
          </div>
        </div>
      );
    }

    case 'input-card-number': {
      const label = str(node, 'label', '');
      const placeholder = (key: string, fb: string, extra = '') => (
        <span className={`truncate font-mono text-[11px] ${extra}`} style={{ color: MUTED }}>
          {str(node, key, fb)}
        </span>
      );
      const cardIcon = <CreditCard className="h-4 w-4 shrink-0" style={{ color: ACCENT }} />;
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1.5" style={{ color: TEXT }}>
          {label && <span className="text-[11px] font-semibold">{label}</span>}
          {node.variant === 'saved' ? (
            <div className="flex h-10 shrink-0 items-center gap-2 border px-2.5" style={fieldStyle}>
              {cardIcon}
              <span className="min-w-0 flex-1 truncate text-xs font-medium">
                {str(node, 'savedCard', '끝자리 4242 카드')}
              </span>
              <button
                type="button"
                className="shrink-0 text-[11px] font-semibold"
                style={{ color: ACCENT }}
              >
                {str(node, 'action', '변경')}
              </button>
            </div>
          ) : node.variant === 'inline' ? (
            <div className="flex h-9 shrink-0 items-center gap-2 border px-2.5" style={fieldStyle}>
              {cardIcon}
              {placeholder('number', '0000 0000 0000 0000', 'min-w-0 flex-1')}
              <span className="h-4 w-px shrink-0" style={{ background: BORDER }} />
              {placeholder('expiry', 'MM / YY', 'shrink-0')}
              <span className="h-4 w-px shrink-0" style={{ background: BORDER }} />
              {placeholder('cvc', 'CVC', 'shrink-0')}
            </div>
          ) : (
            <>
              <div
                className="flex h-9 shrink-0 items-center gap-2 border px-2.5"
                style={fieldStyle}
              >
                {cardIcon}
                {placeholder('number', '0000 0000 0000 0000', 'min-w-0 flex-1')}
              </div>
              <div className="flex shrink-0 gap-1.5">
                <div
                  className="flex h-9 min-w-0 flex-1 items-center border px-2.5"
                  style={fieldStyle}
                >
                  {placeholder('expiry', 'MM / YY')}
                </div>
                <div
                  className="flex h-9 min-w-0 flex-1 items-center border px-2.5"
                  style={fieldStyle}
                >
                  {placeholder('cvc', 'CVC')}
                </div>
              </div>
            </>
          )}
        </div>
      );
    }

    /* --------------------------- Boxes & tags ---------------------------- */
    case 'frame-grid': {
      const cols = node.variant === 'cols-2' ? 2 : node.variant === 'cols-4' ? 4 : 3;
      const gap = clamp(num(node, 'gap', 16), 0, 48);
      const hasContent = node.childIds.length > 0 || (node.slots.body?.length ?? 0) > 0;
      return (
        <div
          className="grid h-full w-full"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: `${gap}px` }}
        >
          {renderSlot('body')}
          {renderChildren()}
          {!hasContent &&
            Array.from({ length: cols }, (_, i) => (
              <div
                key={i}
                className="flex items-center justify-center border border-dashed text-[11px]"
                style={{
                  background: 'var(--bs-surface-muted)',
                  borderColor: BORDER,
                  borderRadius: 'var(--bs-radius-md)',
                  color: MUTED,
                }}
              >
                {`${i + 1}번 칸`}
              </div>
            ))}
        </div>
      );
    }

    case 'frame-spacer': {
      if (node.variant === 'dots') {
        return (
          <div className="flex h-full w-full items-center justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <span key={i} className="h-1 w-1 rounded-full" style={{ background: MUTED }} />
            ))}
          </div>
        );
      }
      if (node.variant === 'short-line') {
        return (
          <div className="flex h-full w-full items-center justify-center">
            <span className="h-0.5 w-10 rounded-full" style={{ background: ACCENT }} />
          </div>
        );
      }
      // A blank spacer must stay invisible in play mode and in every export.
      return (
        <div className="relative h-full w-full">
          {!isPlayMode && (
            <div
              data-capture="exclude"
              data-export-exclude="true"
              className="absolute inset-0 flex items-center justify-center overflow-hidden border border-dashed text-[10px]"
              style={{ borderColor: BORDER, color: MUTED, borderRadius: 'var(--bs-radius-sm)' }}
            >
              {str(node, 'hint', '빈 공간')}
            </div>
          )}
        </div>
      );
    }

    case 'data-tag-list': {
      const items = list(node, 'items', '#브런치,#디저트,#주차 가능');
      const tagStyle =
        node.variant === 'solid'
          ? { ...accentStyle, borderColor: ACCENT, borderRadius: '999px' }
          : node.variant === 'outline'
            ? { ...fieldStyle, background: 'transparent', borderRadius: '999px' }
            : { ...mutedStyle, borderColor: 'transparent', color: TEXT, borderRadius: '999px' };
      return (
        <ul className="flex h-full w-full flex-wrap content-center items-center gap-1.5">
          {items.map((item, i) => (
            <li
              key={`${item}-${i}`}
              className="border px-2.5 py-1 text-[11px] font-medium leading-none"
              style={tagStyle}
            >
              {item}
            </li>
          ))}
        </ul>
      );
    }

    default:
      return (
        <div className="h-full w-full border p-3 text-xs" style={fieldStyle}>
          <div className="font-semibold">{node.name}</div>
          {renderSlot('body')}
          {renderChildren()}
        </div>
      );
  }
}
