import {
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  Mail,
  MapPin,
  Phone,
  Play,
  Quote,
  ShieldCheck,
  Sparkles,
  Star,
  X,
  Zap,
} from 'lucide-react';
import { type CSSProperties, type ReactNode, useState } from 'react';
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
  str(node, key, fb)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

/** Parses "a|b|c;a|b|c" into rows of trimmed cells, dropping empty rows. */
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
const ACCENT_TINT = 'color-mix(in srgb, var(--bs-accent) 12%, transparent)';
const SCRIM = 'rgba(12, 12, 16, 0.58)';
const ON_DARK_SOFT = 'rgba(255, 255, 255, 0.16)';

const cardStyle: CSSProperties = {
  background: 'var(--bs-surface)',
  borderColor: BORDER,
  borderRadius: 'var(--bs-radius-md)',
  boxShadow: 'var(--bs-shadow-sm)',
  color: TEXT,
};

const mutedStyle: CSSProperties = {
  background: 'var(--bs-surface-muted)',
  borderColor: BORDER,
  borderRadius: 'var(--bs-radius-md)',
  color: TEXT,
};

const fieldStyle: CSSProperties = {
  background: 'var(--bs-surface)',
  borderColor: BORDER,
  borderRadius: 'var(--bs-radius-sm)',
  color: TEXT,
};

const accentStyle: CSSProperties = {
  background: ACCENT,
  color: ACCENT_FG,
  borderRadius: 'var(--bs-radius-sm)',
};

const FEATURE_ICONS = [Zap, ShieldCheck, CalendarCheck, MapPin, Heart, Sparkles];

const SHELL = 'flex h-full w-full overflow-hidden border';

function SectionHeading({
  node,
  align = 'left',
  showSubcopy = true,
}: {
  node: SandboxNode;
  align?: 'left' | 'center';
  showSubcopy?: boolean;
}) {
  const heading = !isPartHidden(node, 'heading') && str(node, 'heading', '');
  const subcopy = showSubcopy && !isPartHidden(node, 'subcopy') && str(node, 'subcopy', '');
  if (!heading && !subcopy) return null;
  return (
    <div
      className={`flex shrink-0 flex-col gap-1 ${align === 'center' ? 'items-center text-center' : ''}`}
    >
      {heading && <h2 className="text-lg font-bold leading-tight tracking-tight">{heading}</h2>}
      {subcopy && (
        <p className="text-xs leading-relaxed" style={{ color: MUTED }}>
          {subcopy}
        </p>
      )}
    </div>
  );
}

function PrimaryCta({ label, className = '' }: { label: string; className?: string }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold ${className}`}
      style={accentStyle}
    >
      {label}
    </span>
  );
}

function Picture({ seed, className = '' }: { seed: number; className?: string }) {
  return (
    <div
      className={`overflow-hidden border ${className}`}
      style={{ borderColor: BORDER, borderRadius: 'var(--bs-radius-md)' }}
    >
      <EditorialMediaArt seed={seed} />
    </div>
  );
}

/**
 * Renderers for the introduction-page sections (bundle B).
 * Layout switches on the block's own width (`bounds.width`), so the same section reads well
 * on a 1280px page, a 980px tablet page and a 390px phone page.
 */
export function LandingSectionRenderer(ctx: RendererContext): ReactNode {
  const { node, isPlayMode } = ctx;
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const isNarrow = node.bounds.width <= 540;
  const isMid = node.bounds.width <= 820;
  const pad = isNarrow ? 'p-4' : 'p-6';

  switch (node.componentType) {
    case 'mkt-faq': {
      const items = rows(node, 'items', '질문을 적어 주세요|답을 적어 주세요');
      const allOpen = node.variant !== 'accordion';
      const twoCol = node.variant === 'two-col';
      const sideHeader = !twoCol && !isMid;
      const contact = !isPartHidden(node, 'contact') && (
        <div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-1 text-[11px]">
          <span style={{ color: MUTED }}>{str(node, 'contactText', '찾는 답이 없나요?')}</span>
          <span className="inline-flex items-center gap-1 font-semibold" style={{ color: ACCENT }}>
            <span>{str(node, 'contactCta', '문의하기')}</span>
            <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      );
      const body = (
        <div
          className={`min-h-0 flex-1 ${twoCol && !isNarrow ? 'grid grid-cols-2 content-start gap-3' : 'flex flex-col'}`}
        >
          {items.map(([question, answer], idx) => {
            const open = allOpen || idx === (openIdx ?? 0);
            if (twoCol) {
              return (
                <div key={`${question}-${idx}`} className="border p-3" style={mutedStyle}>
                  <div className="text-xs font-semibold">{question}</div>
                  <p className="mt-1 text-[11px] leading-relaxed" style={{ color: MUTED }}>
                    {answer}
                  </p>
                </div>
              );
            }
            return (
              <div
                key={`${question}-${idx}`}
                className="border-b py-2.5"
                style={{ borderColor: BORDER }}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  onClick={() => isPlayMode && setOpenIdx(idx)}
                  className="flex w-full items-center justify-between gap-3 text-left text-xs font-semibold"
                >
                  <span>{question}</span>
                  {!allOpen && (
                    <ChevronDown
                      className={`h-3.5 w-3.5 shrink-0 transition ${open ? 'rotate-180' : ''}`}
                      style={{ color: MUTED }}
                    />
                  )}
                </button>
                {open && (
                  <p className="mt-1.5 text-[11px] leading-relaxed" style={{ color: MUTED }}>
                    {answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      );
      if (sideHeader) {
        return (
          <section className={`${SHELL} ${pad} flex-row gap-8`} style={cardStyle}>
            <div className="flex w-[30%] shrink-0 flex-col justify-between gap-4">
              <SectionHeading node={node} />
              {contact}
            </div>
            {body}
          </section>
        );
      }
      return (
        <section className={`${SHELL} ${pad} flex-col gap-3`} style={cardStyle}>
          <SectionHeading node={node} align={twoCol ? 'center' : 'left'} />
          {body}
          {contact}
        </section>
      );
    }

    case 'mkt-contact-form': {
      const fields = list(node, 'fields', '이름,연락처,문의 내용');
      const isSimple = node.variant === 'simple';
      const isCard = node.variant === 'card';
      const showInfo = !isSimple && !isPartHidden(node, 'info');
      const contactRows: Array<[typeof Phone, string]> = [
        [Phone, str(node, 'phone', '02-123-4567')],
        [Mail, str(node, 'email', 'hello@example.com')],
        [Clock, str(node, 'hours', '평일 10:00 – 18:00')],
      ];
      const info = showInfo && (
        <ul className={`flex gap-x-4 gap-y-1.5 text-xs ${isCard ? 'flex-wrap' : 'flex-col'}`}>
          {contactRows.map(([Icon, value]) => (
            <li key={value} className="flex items-center gap-2">
              <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: ACCENT }} />
              <span>{value}</span>
            </li>
          ))}
        </ul>
      );
      const form = (
        <div className="flex min-h-0 flex-1 flex-col gap-2">
          {fields.map((field, idx) => {
            const isLong = fields.length >= 3 && idx === fields.length - 1;
            return (
              <div
                key={`${field}-${idx}`}
                className={`flex flex-col gap-1 ${isLong ? 'min-h-0 flex-1' : 'shrink-0'}`}
              >
                <span className="text-[11px] font-semibold">{field}</span>
                <div
                  className={`border ${isLong ? 'min-h-10 flex-1' : 'h-9'}`}
                  style={fieldStyle}
                />
              </div>
            );
          })}
          {!isPartHidden(node, 'consent') && (
            <div className="flex shrink-0 items-center gap-2 text-[11px]" style={{ color: MUTED }}>
              <span className="h-3.5 w-3.5 shrink-0 rounded-sm border" style={fieldStyle} />
              <span>{str(node, 'consent', '개인정보 수집 · 이용에 동의합니다.')}</span>
            </div>
          )}
          <PrimaryCta label={str(node, 'cta', '문의 보내기')} className="h-10 w-full" />
        </div>
      );
      if (isSimple || isCard || isNarrow) {
        return (
          <section
            className={`${SHELL} ${pad} flex-col items-center`}
            style={isCard ? { ...cardStyle, background: ACCENT_TINT } : cardStyle}
          >
            <div
              className={`flex h-full w-full max-w-[560px] flex-col gap-3 ${isCard ? 'border p-5' : ''}`}
              style={isCard ? cardStyle : undefined}
            >
              <SectionHeading node={node} align={isCard || isSimple ? 'center' : 'left'} />
              {isNarrow && !isCard && info}
              {form}
              {isCard && info}
            </div>
          </section>
        );
      }
      return (
        <section className={`${SHELL} ${pad} flex-row gap-10`} style={cardStyle}>
          <div className="flex w-[38%] shrink-0 flex-col gap-5">
            <SectionHeading node={node} />
            {info}
          </div>
          {form}
        </section>
      );
    }

    case 'mkt-how-it-works': {
      const items = rows(node, 'items', '첫 단계|설명을 적어 주세요');
      const isTimeline = node.variant === 'timeline' || isNarrow;
      const isCards = node.variant === 'cards';
      const cta = !isPartHidden(node, 'cta') && (
        <PrimaryCta label={str(node, 'cta', '지금 예약하기')} className="self-center" />
      );
      const numberBadge = (idx: number) => (
        <span
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold"
          style={{ background: ACCENT, color: ACCENT_FG }}
        >
          {idx + 1}
        </span>
      );
      return (
        <section className={`${SHELL} ${pad} flex-col gap-4`} style={cardStyle}>
          <SectionHeading node={node} align={isTimeline ? 'left' : 'center'} />
          {isTimeline ? (
            <ol className="flex min-h-0 flex-1 flex-col">
              {items.map(([title, desc], idx) => (
                <li key={`${title}-${idx}`} className="flex min-h-0 flex-1 gap-3">
                  <div className="flex flex-col items-center">
                    {numberBadge(idx)}
                    {idx < items.length - 1 && (
                      <span className="w-px flex-1" style={{ background: BORDER }} />
                    )}
                  </div>
                  <div className="min-w-0 pb-3">
                    <div className="text-sm font-semibold leading-7">{title}</div>
                    <p className="text-xs leading-relaxed" style={{ color: MUTED }}>
                      {desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          ) : (
            <ol
              className="grid min-h-0 flex-1 gap-4"
              style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
            >
              {items.map(([title, desc], idx) =>
                isCards ? (
                  <li
                    key={`${title}-${idx}`}
                    className="flex flex-col gap-1.5 border p-4"
                    style={mutedStyle}
                  >
                    <span className="font-mono text-xs font-bold" style={{ color: ACCENT }}>
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="text-sm font-semibold">{title}</div>
                    <p className="text-xs leading-relaxed" style={{ color: MUTED }}>
                      {desc}
                    </p>
                  </li>
                ) : (
                  <li
                    key={`${title}-${idx}`}
                    className="relative flex flex-col items-center gap-2 text-center"
                  >
                    {idx < items.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute top-3.5 left-[calc(50%+22px)] h-px w-[calc(100%-28px)]"
                        style={{ background: BORDER }}
                      />
                    )}
                    {numberBadge(idx)}
                    <div className="text-sm font-semibold">{title}</div>
                    <p className="max-w-[240px] text-xs leading-relaxed" style={{ color: MUTED }}>
                      {desc}
                    </p>
                  </li>
                ),
              )}
            </ol>
          )}
          {cta}
        </section>
      );
    }

    case 'mkt-feature-zigzag': {
      const items = rows(node, 'items', '머리말|제목을 적어 주세요|설명을 적어 주세요');
      const showEyebrow = !isPartHidden(node, 'eyebrow');
      const showLink = !isPartHidden(node, 'link');
      return (
        <section className={`${SHELL} ${pad} flex-col gap-4`} style={cardStyle}>
          <SectionHeading node={node} showSubcopy={false} />
          <div className="flex min-h-0 flex-1 flex-col gap-4">
            {items.map(([eyebrow, title, desc], idx) => {
              const imageRight =
                node.variant === 'image-right' || (node.variant === 'zigzag' && idx % 2 === 1);
              return (
                <div
                  key={`${title}-${idx}`}
                  className={`flex min-h-0 flex-1 ${
                    isNarrow
                      ? 'flex-col gap-2.5'
                      : `items-center gap-8 ${imageRight ? 'flex-row-reverse' : 'flex-row'}`
                  }`}
                >
                  <Picture
                    seed={idx + 1}
                    className={isNarrow ? 'min-h-0 flex-1' : 'h-full flex-1'}
                  />
                  <div className={`flex flex-col gap-1.5 ${isNarrow ? 'shrink-0' : 'flex-1'}`}>
                    {showEyebrow && eyebrow && (
                      <span
                        className="font-mono text-[10px] font-bold tracking-wider"
                        style={{ color: ACCENT }}
                      >
                        {eyebrow}
                      </span>
                    )}
                    <h3 className="text-base font-bold leading-snug">{title}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: MUTED }}>
                      {desc}
                    </p>
                    {showLink && (
                      <span
                        className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-semibold"
                        style={{ color: ACCENT }}
                      >
                        <span>{str(node, 'linkLabel', '자세히 보기')}</span>
                        <ArrowRight className="h-3 w-3" />
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    case 'mkt-feature-icons': {
      const items = rows(node, 'items', '장점 이름|설명을 적어 주세요');
      const isCentered = node.variant === 'centered';
      const isCards = node.variant === 'cards';
      const cols = isNarrow ? (items.length >= 4 ? 2 : 1) : Math.min(items.length, 4);
      const showIcons = !isPartHidden(node, 'icons');
      const showDesc = !isPartHidden(node, 'descriptions');
      return (
        <section className={`${SHELL} ${pad} flex-col gap-4`} style={cardStyle}>
          <SectionHeading node={node} align={isCentered ? 'center' : 'left'} showSubcopy={false} />
          <ul
            className="grid min-h-0 flex-1 content-start gap-4"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {items.map(([title, desc], idx) => {
              const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
              return (
                <li
                  key={`${title}-${idx}`}
                  className={`flex flex-col gap-1.5 ${isCentered ? 'items-center text-center' : ''} ${
                    isCards ? 'border p-4' : ''
                  }`}
                  style={isCards ? mutedStyle : undefined}
                >
                  {showIcons && (
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center ${
                        isCentered ? 'rounded-full' : ''
                      }`}
                      style={{
                        background: ACCENT_TINT,
                        color: ACCENT,
                        borderRadius: isCentered ? '999px' : 'var(--bs-radius-sm)',
                      }}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                  )}
                  <div className="text-sm font-semibold">{title}</div>
                  {showDesc && (
                    <p className="text-xs leading-relaxed" style={{ color: MUTED }}>
                      {desc}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      );
    }

    case 'mkt-quote-single': {
      const isAccent = node.variant === 'accent';
      const isSide = node.variant === 'side-bar';
      const rating = clamp(Math.round(num(node, 'rating', 5)), 1, 5);
      const author = str(node, 'author', '김하늘');
      const soft = isAccent ? ACCENT_FG : MUTED;
      return (
        <section
          className={`${SHELL} ${pad} flex-col justify-center`}
          style={isAccent ? { ...cardStyle, background: ACCENT, color: ACCENT_FG } : cardStyle}
        >
          <figure
            className={`flex flex-col gap-3 ${
              isSide ? 'border-l-4 pl-5' : 'mx-auto max-w-[720px] items-center text-center'
            }`}
            style={isSide ? { borderColor: ACCENT } : undefined}
          >
            {!isSide && (
              <Quote className="h-6 w-6" style={{ color: isAccent ? ACCENT_FG : ACCENT }} />
            )}
            {!isPartHidden(node, 'stars') && (
              <div className="flex gap-0.5" role="img" aria-label={`별점 5점 중 ${rating}점`}>
                {[1, 2, 3, 4, 5].map((value) => (
                  <Star
                    key={value}
                    className="h-3.5 w-3.5"
                    style={{ color: isAccent ? ACCENT_FG : 'var(--bs-warning)' }}
                    fill={value <= rating ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
            )}
            <blockquote className="text-lg font-semibold leading-snug tracking-tight">
              {str(node, 'quote', '후기 글을 적어 주세요.')}
            </blockquote>
            <figcaption className="flex items-center gap-2.5 text-left">
              {!isPartHidden(node, 'avatar') && (
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                  style={
                    isAccent
                      ? { background: ACCENT_FG, color: ACCENT }
                      : { background: ACCENT_TINT, color: ACCENT }
                  }
                >
                  {author.slice(0, 1)}
                </span>
              )}
              <span className="flex flex-col">
                <span className="text-xs font-bold">{author}</span>
                {!isPartHidden(node, 'role') && (
                  <span
                    className="text-[11px]"
                    style={{ color: soft, opacity: isAccent ? 0.85 : 1 }}
                  >
                    {str(node, 'role', '동네 주민 · 3년째 단골')}
                  </span>
                )}
              </span>
            </figcaption>
          </figure>
        </section>
      );
    }

    case 'mkt-hero-video': {
      const isOverlay = node.variant === 'overlay';
      const isSplit = node.variant === 'split' && !isNarrow;
      const showDuration = !isPartHidden(node, 'duration');
      const playButton = (
        <span
          role="img"
          aria-label="영상 재생"
          className="flex h-12 w-12 items-center justify-center rounded-full shadow-lg"
          style={{ background: ACCENT, color: ACCENT_FG }}
        >
          <Play className="ml-0.5 h-5 w-5" fill="currentColor" />
        </span>
      );
      const durationBadge = showDuration && (
        <span
          className="absolute right-2.5 bottom-2.5 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold"
          style={{ background: SCRIM, color: '#ffffff' }}
        >
          {str(node, 'duration', '1:04')}
        </span>
      );
      const copy = (onDark: boolean, centered: boolean) => (
        <div className={`flex flex-col gap-2.5 ${centered ? 'items-center text-center' : ''}`}>
          {!isPartHidden(node, 'eyebrow') && (
            <span
              className="rounded-full border px-3 py-1 font-mono text-[10px] font-bold"
              style={
                onDark
                  ? { background: ON_DARK_SOFT, borderColor: ON_DARK_SOFT, color: '#ffffff' }
                  : { background: ACCENT_TINT, borderColor: 'transparent', color: ACCENT }
              }
            >
              {str(node, 'eyebrow', '1분 소개 영상')}
            </span>
          )}
          <h1
            className={`font-extrabold leading-tight tracking-tight ${isNarrow ? 'text-xl' : 'text-3xl'}`}
          >
            {str(node, 'headline', '영상으로 먼저 만나 보세요')}
          </h1>
          {!isPartHidden(node, 'subcopy') && (
            <p
              className="max-w-xl text-xs leading-relaxed"
              style={{ color: onDark ? '#ffffff' : MUTED, opacity: onDark ? 0.86 : 1 }}
            >
              {str(node, 'subcopy', '어떤 곳인지 1분이면 알 수 있어요.')}
            </p>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-2.5">
            <PrimaryCta label={str(node, 'primaryCta', '시작하기')} />
            {!isPartHidden(node, 'ctaSecondary') && (
              <span
                className="rounded border px-4 py-2 text-xs font-semibold"
                style={{ borderColor: onDark ? ON_DARK_SOFT : BORDER }}
              >
                {str(node, 'secondaryCta', '더 알아보기')}
              </span>
            )}
          </div>
        </div>
      );
      if (isOverlay) {
        return (
          <section className="relative h-full w-full overflow-hidden border" style={cardStyle}>
            <div className="absolute inset-0">
              <EditorialMediaArt seed={2} />
            </div>
            <div className="absolute inset-0" style={{ background: SCRIM }} />
            <div
              className={`relative flex h-full flex-col items-center justify-center gap-4 ${pad}`}
              style={{ color: '#ffffff' }}
            >
              {playButton}
              {copy(true, true)}
            </div>
            {durationBadge}
          </section>
        );
      }
      const video = (
        <div
          className={`relative min-h-0 overflow-hidden border ${
            isSplit ? 'h-full flex-1' : 'mx-auto w-full max-w-[820px] flex-1'
          }`}
          style={{ borderColor: BORDER, borderRadius: 'var(--bs-radius-md)' }}
        >
          <EditorialMediaArt seed={2} />
          <div className="absolute inset-0 flex items-center justify-center">{playButton}</div>
          {durationBadge}
        </div>
      );
      return (
        <section
          className={`${SHELL} ${pad} ${isSplit ? 'flex-row items-center gap-8' : 'flex-col gap-5'}`}
          style={cardStyle}
        >
          <div className={isSplit ? 'flex-1' : 'shrink-0'}>{copy(false, !isSplit)}</div>
          {video}
        </section>
      );
    }

    case 'mkt-event-agenda': {
      const items = rows(node, 'items', '10:00|순서 이름|진행자');
      const showSpeaker = !isPartHidden(node, 'speaker');
      const isCards = node.variant === 'cards' && !isNarrow;
      const isTimeline = node.variant === 'timeline';
      const meta = !isPartHidden(node, 'meta') && (
        <span className="inline-flex items-center gap-1.5 text-xs" style={{ color: MUTED }}>
          <CalendarDays className="h-3.5 w-3.5 shrink-0" style={{ color: ACCENT }} />
          <span>{str(node, 'meta', '5월 24일 토요일 · 성수동 스튜디오')}</span>
        </span>
      );
      return (
        <section className={`${SHELL} ${pad} flex-col gap-4`} style={cardStyle}>
          <div
            className={`flex shrink-0 gap-3 ${isNarrow ? 'flex-col' : 'items-end justify-between'}`}
          >
            <div className="flex flex-col gap-1.5">
              <SectionHeading node={node} showSubcopy={false} />
              {meta}
            </div>
            {!isPartHidden(node, 'cta') && (
              <PrimaryCta
                label={str(node, 'cta', '참가 신청하기')}
                className={isNarrow ? 'w-full' : ''}
              />
            )}
          </div>
          {isCards ? (
            <ol
              className="grid min-h-0 flex-1 gap-3"
              style={{
                gridTemplateColumns: `repeat(${Math.min(items.length, 4)}, minmax(0, 1fr))`,
              }}
            >
              {items.map(([time, title, speaker], idx) => (
                <li
                  key={`${time}-${idx}`}
                  className="flex flex-col gap-1.5 border p-3.5"
                  style={mutedStyle}
                >
                  <span
                    className="self-start rounded px-1.5 py-0.5 font-mono text-[11px] font-bold"
                    style={{ background: ACCENT_TINT, color: ACCENT }}
                  >
                    {time}
                  </span>
                  <span className="text-sm font-semibold leading-snug">{title}</span>
                  {showSpeaker && speaker && (
                    <span className="text-[11px]" style={{ color: MUTED }}>
                      {speaker}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          ) : (
            <ol className="flex min-h-0 flex-1 flex-col">
              {items.map(([time, title, speaker], idx) => (
                <li
                  key={`${time}-${idx}`}
                  className={`flex min-h-0 flex-1 items-center gap-3 text-xs ${
                    isTimeline ? '' : 'border-b'
                  }`}
                  style={{ borderColor: BORDER }}
                >
                  {isTimeline && (
                    <span className="flex h-full flex-col items-center">
                      <span className="w-px flex-1" style={{ background: BORDER }} />
                      <span className="h-2 w-2 rounded-full" style={{ background: ACCENT }} />
                      <span className="w-px flex-1" style={{ background: BORDER }} />
                    </span>
                  )}
                  <span className="w-12 shrink-0 font-mono font-bold" style={{ color: ACCENT }}>
                    {time}
                  </span>
                  <span className="min-w-0 flex-1 truncate font-semibold">{title}</span>
                  {showSpeaker && speaker && (
                    <span className="shrink-0 text-[11px]" style={{ color: MUTED }}>
                      {speaker}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          )}
        </section>
      );
    }

    case 'mkt-case-study': {
      const items = rows(node, 'items', '분류|제목을 적어 주세요|성과');
      const showTags = !isPartHidden(node, 'tags');
      const showResults = !isPartHidden(node, 'results');
      const showLink = !isPartHidden(node, 'link');
      const isList = node.variant === 'list' || isNarrow;
      const isFeatured = node.variant === 'featured' && !isNarrow && items.length >= 2;
      const meta = (tag: string, title: string, result: string, big = false) => (
        <div className="flex min-w-0 flex-col gap-1">
          {showTags && tag && (
            <span
              className="self-start rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ background: ACCENT_TINT, color: ACCENT }}
            >
              {tag}
            </span>
          )}
          <span className={`font-semibold leading-snug ${big ? 'text-base' : 'text-sm'}`}>
            {title}
          </span>
          {showResults && result && (
            <span className="text-xs font-bold" style={{ color: ACCENT }}>
              {result}
            </span>
          )}
          {showLink && (
            <span
              className="inline-flex items-center gap-1 text-[11px] font-semibold"
              style={{ color: MUTED }}
            >
              <span>{str(node, 'linkLabel', '사례 보기')}</span>
              <ArrowRight className="h-3 w-3" />
            </span>
          )}
        </div>
      );
      const rowCard = ([tag, title, result]: string[], idx: number) => (
        <li
          key={`${title}-${idx}`}
          className="flex min-h-0 flex-1 items-center gap-3 border p-2.5"
          style={mutedStyle}
        >
          <Picture seed={idx + 3} className="h-full w-24 shrink-0" />
          {meta(tag, title, result)}
        </li>
      );
      const tallCard = ([tag, title, result]: string[], idx: number, big = false) => (
        <li
          key={`${title}-${idx}`}
          className="flex min-h-0 flex-col gap-2.5 border p-3"
          style={{ ...mutedStyle, flex: big ? '1.5 1 0%' : '1 1 0%' }}
        >
          <Picture seed={idx + 3} className="min-h-0 flex-1" />
          {meta(tag, title, result, big)}
        </li>
      );
      return (
        <section className={`${SHELL} ${pad} flex-col gap-4`} style={cardStyle}>
          <SectionHeading node={node} showSubcopy={false} />
          {isList ? (
            <ul className="flex min-h-0 flex-1 flex-col gap-2.5">{items.map(rowCard)}</ul>
          ) : isFeatured ? (
            <div className="flex min-h-0 flex-1 gap-3">
              <ul className="flex min-h-0" style={{ flex: '1.4 1 0%' }}>
                {tallCard(items[0], 0, true)}
              </ul>
              <ul className="flex min-h-0 flex-1 flex-col gap-3">
                {items.slice(1, 4).map((item, idx) => rowCard(item, idx + 1))}
              </ul>
            </div>
          ) : (
            <ul className="flex min-h-0 flex-1 gap-3">
              {items.slice(0, 4).map((item, idx) => tallCard(item, idx))}
            </ul>
          )}
        </section>
      );
    }

    case 'mkt-job-list': {
      const items = rows(node, 'items', '자리 이름|부서|근무지');
      const showMeta = !isPartHidden(node, 'meta');
      const showCta = !isPartHidden(node, 'cta');
      const isCards = node.variant === 'cards' && !isNarrow;
      const isCompact = node.variant === 'compact';
      const applyLabel = str(node, 'cta', '지원하기');
      const apply = (compact: boolean) =>
        showCta &&
        (compact ? (
          <ArrowRight className="h-3.5 w-3.5 shrink-0" style={{ color: ACCENT }} />
        ) : (
          <span
            className="shrink-0 border px-2.5 py-1 text-[11px] font-semibold"
            style={{ ...fieldStyle, color: ACCENT }}
          >
            {applyLabel}
          </span>
        ));
      return (
        <section className={`${SHELL} ${pad} flex-col gap-4`} style={cardStyle}>
          <SectionHeading node={node} />
          {isCards ? (
            <ul
              className="grid min-h-0 flex-1 gap-3"
              style={{
                gridTemplateColumns: `repeat(${Math.min(items.length, 3)}, minmax(0, 1fr))`,
              }}
            >
              {items.map(([title, team, place], idx) => (
                <li
                  key={`${title}-${idx}`}
                  className="flex flex-col justify-between gap-2 border p-4"
                  style={mutedStyle}
                >
                  <div className="flex flex-col gap-1">
                    <span className="text-sm font-semibold">{title}</span>
                    {showMeta && (
                      <span className="text-[11px] leading-relaxed" style={{ color: MUTED }}>
                        {[team, place].filter(Boolean).join(' · ')}
                      </span>
                    )}
                  </div>
                  <div className="flex">{apply(false)}</div>
                </li>
              ))}
            </ul>
          ) : (
            <ul
              className={`flex min-h-0 flex-1 flex-col ${isCompact ? '' : 'border'}`}
              style={isCompact ? undefined : { ...mutedStyle, background: 'transparent' }}
            >
              {items.map(([title, team, place], idx) => (
                <li
                  key={`${title}-${idx}`}
                  className={`flex min-h-0 flex-1 items-center gap-3 ${isCompact ? '' : 'px-4'} ${
                    idx < items.length - 1 ? 'border-b' : ''
                  }`}
                  style={{ borderColor: BORDER }}
                >
                  <div
                    className={`flex min-w-0 flex-1 ${
                      isCompact && !isNarrow ? 'items-baseline gap-3' : 'flex-col gap-0.5'
                    }`}
                  >
                    <span className="truncate text-sm font-semibold">{title}</span>
                    {showMeta && (
                      <span className="truncate text-[11px]" style={{ color: MUTED }}>
                        {[team, place].filter(Boolean).join(' · ')}
                      </span>
                    )}
                  </div>
                  {apply(isCompact)}
                </li>
              ))}
            </ul>
          )}
        </section>
      );
    }

    case 'media-sns-grid': {
      const count = clamp(Math.round(num(node, 'photoCount', 8)), 3, 8);
      const handle = str(node, 'handle', '@modu.cafe');
      const showLikes = !isPartHidden(node, 'likes');
      const isMosaic = node.variant === 'mosaic';
      const isRow = node.variant === 'row';
      // One row shows as many roughly square photos as the block's shape allows.
      const perRow = clamp(
        Math.round(node.bounds.width / Math.max(120, node.bounds.height - 110)),
        2,
        count,
      );
      const shown = isMosaic
        ? Math.min(count, 5)
        : isRow
          ? perRow
          : isNarrow
            ? Math.min(count, 6)
            : count;
      const cols = isMosaic ? 4 : isRow ? shown : isNarrow ? 3 : Math.ceil(shown / 2);
      const gridRows = isRow ? 1 : isMosaic ? 2 : isNarrow ? Math.ceil(shown / 3) : 2;
      return (
        <section className={`${SHELL} ${pad} flex-col gap-3`} style={cardStyle}>
          {!isPartHidden(node, 'header') && (
            <div className="flex shrink-0 items-center gap-2.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                style={{ background: ACCENT_TINT, color: ACCENT }}
              >
                {handle.replace('@', '').slice(0, 1).toUpperCase()}
              </span>
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-bold">{handle}</span>
                <span className="truncate text-[11px]" style={{ color: MUTED }}>
                  {str(node, 'caption', '매일의 소식을 사진으로 전해요.')}
                </span>
              </div>
              {!isPartHidden(node, 'follow') && (
                <PrimaryCta label={str(node, 'follow', '팔로우')} className="py-1.5" />
              )}
            </div>
          )}
          <ul
            className="grid min-h-0 flex-1 gap-2"
            style={{
              gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${gridRows}, minmax(0, 1fr))`,
            }}
          >
            {Array.from({ length: shown }, (_, idx) => (
              <li
                key={idx}
                className={`relative min-h-0 overflow-hidden ${
                  isMosaic && idx === 0 ? 'col-span-2 row-span-2' : ''
                }`}
                style={{ borderRadius: 'var(--bs-radius-sm)' }}
              >
                <EditorialMediaArt seed={idx + 5} />
                {showLikes && (
                  <span
                    className="absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-semibold"
                    style={{ background: SCRIM, color: '#ffffff' }}
                  >
                    <Heart className="h-2.5 w-2.5" fill="currentColor" />
                    <span>{str(node, 'likes', '128')}</span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      );
    }

    case 'overlay-lightbox': {
      const showArrows = !isPartHidden(node, 'arrows');
      const arrow = (Icon: typeof ChevronLeft, label: string) =>
        showArrows && (
          <button
            type="button"
            aria-label={label}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
            style={{ background: ON_DARK_SOFT, color: '#ffffff' }}
          >
            <Icon className="h-5 w-5" />
          </button>
        );
      return (
        <div
          role="dialog"
          aria-label="사진 크게 보기"
          className="flex h-full w-full flex-col gap-3 overflow-hidden p-4"
          style={{
            background: 'rgba(12, 12, 16, 0.92)',
            borderRadius: 'var(--bs-radius-md)',
            color: '#ffffff',
          }}
        >
          <div className="flex h-8 shrink-0 items-center justify-between">
            <span className="font-mono text-[11px]" style={{ opacity: 0.8 }}>
              {!isPartHidden(node, 'counter') && str(node, 'counter', '2 / 8')}
            </span>
            {!isPartHidden(node, 'close') && (
              <button
                type="button"
                aria-label="닫기"
                className="flex h-8 w-8 items-center justify-center rounded-full"
                style={{ background: ON_DARK_SOFT, color: '#ffffff' }}
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div className="flex min-h-0 flex-1 items-center gap-3">
            {arrow(ChevronLeft, '이전 사진')}
            <div
              className="h-full min-w-0 flex-1 overflow-hidden"
              style={{ borderRadius: 'var(--bs-radius-sm)' }}
            >
              <EditorialMediaArt seed={4} />
            </div>
            {arrow(ChevronRight, '다음 사진')}
          </div>
          {node.variant === 'caption' && (
            <p className="shrink-0 text-center text-xs" style={{ opacity: 0.9 }}>
              {str(node, 'caption', '봄에만 만나는 딸기 타르트')}
            </p>
          )}
          {node.variant === 'thumbs' && (
            <ul className="flex h-12 shrink-0 justify-center gap-2">
              {[0, 1, 2, 3, 4].map((idx) => (
                <li
                  key={idx}
                  className="h-full w-16 overflow-hidden border-2"
                  style={{
                    borderColor: idx === 1 ? ACCENT : 'transparent',
                    borderRadius: 'var(--bs-radius-sm)',
                    opacity: idx === 1 ? 1 : 0.6,
                  }}
                >
                  <EditorialMediaArt seed={idx + 3} />
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    }

    default:
      return (
        <div className="h-full w-full border p-3 text-xs" style={cardStyle}>
          <div className="font-semibold">{node.name}</div>
        </div>
      );
  }
}
