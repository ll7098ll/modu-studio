import type { SandboxNode } from '@/types/studio';

export interface EssentialExportContext {
  indent: string;
  /** ` style={{ ... }}` built from the node's style override, or an empty string. */
  styleAttr: string;
  /** ` onClick={() => onNavigate('...')}` when the node starts a screen flow, else empty. */
  clickAttr: string;
}

function esc(text: string): string {
  return text.replace(/[{}<>]/g, (ch) =>
    ch === '{' ? '&#123;' : ch === '}' ? '&#125;' : ch === '<' ? '&lt;' : '&gt;',
  );
}

/** Attribute-safe text (double-quoted JSX attribute). */
function attr(text: string): string {
  return esc(text).replace(/"/g, '&quot;');
}

function prop(node: SandboxNode, key: string, fb: string): string {
  const v = node.props[key];
  return typeof v === 'string' ? v : fb;
}

function propNum(node: SandboxNode, key: string, fb: number): number {
  const v = node.props[key];
  return typeof v === 'number' && !Number.isNaN(v) ? v : fb;
}

function propList(node: SandboxNode, key: string, fb: string): string[] {
  return prop(node, key, fb)
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

const FIELD = 'rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)]';
const FACE_EMOJI = ['😠', '🙁', '😐', '🙂', '😄'];

/**
 * Real React + Tailwind output for the everyday essentials (bundle A).
 * Returns null for any other component so reactExporter keeps its own handling.
 */
export function renderEssentialTsx(node: SandboxNode, ctx: EssentialExportContext): string | null {
  const { indent: i, styleAttr, clickAttr } = ctx;
  const mark = `data-mark="${node.markId}"`;
  const join = (rows: Array<string | false | null | undefined>) =>
    rows.filter((r): r is string => typeof r === 'string').join('\n');

  switch (node.componentType) {
    case 'typo-bullet-list': {
      const items = propList(node, 'items', '항목 1,항목 2,항목 3');
      const marker =
        node.variant === 'arrow'
          ? '<span aria-hidden="true" className="text-[var(--accent)]">›</span>'
          : node.variant === 'dash'
            ? '<span aria-hidden="true" className="text-[var(--text-muted)]">–</span>'
            : '<span aria-hidden="true" className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />';
      return join([
        `${i}<ul ${mark} className="flex flex-col gap-1.5 text-sm leading-relaxed"${styleAttr}>`,
        ...items.map(
          (item) =>
            `${i}  <li className="flex items-start gap-2">${marker}<span>${esc(item)}</span></li>`,
        ),
        `${i}</ul>`,
      ]);
    }

    case 'typo-caption': {
      const tone =
        node.variant === 'error' ? 'text-[var(--destructive)]' : 'text-[var(--text-muted)]';
      const role = node.variant === 'error' ? ' role="alert"' : '';
      const icon =
        node.variant === 'muted'
          ? ''
          : `<span aria-hidden="true">${node.variant === 'error' ? '⚠' : 'ⓘ'}</span> `;
      return `${i}<p ${mark}${role} className="text-xs leading-snug ${tone}"${styleAttr}>${icon}${esc(prop(node, 'text', ''))}</p>`;
    }

    case 'typo-price': {
      const isSale = node.variant === 'sale';
      const unit = prop(node, 'unit', '');
      return join([
        `${i}<p ${mark} className="flex flex-wrap items-baseline gap-x-2"${styleAttr}>`,
        isSale &&
          `${i}  <span className="text-xl font-extrabold text-[var(--destructive)]">${esc(prop(node, 'discount', '20%'))}</span>`,
        `${i}  <span className="text-2xl font-extrabold tracking-tight">${esc(prop(node, 'price', '12,000원'))}</span>`,
        isSale &&
          `${i}  <s className="text-xs text-[var(--text-muted)]">${esc(prop(node, 'original', '15,000원'))}</s>`,
        node.variant === 'unit' &&
          Boolean(unit) &&
          `${i}  <span className="text-xs text-[var(--text-muted)]">/ ${esc(unit)}</span>`,
        `${i}</p>`,
      ]);
    }

    case 'typo-highlight': {
      const markCls =
        node.variant === 'box'
          ? 'rounded-[var(--radius-sm)] bg-[var(--accent)] px-1.5 text-[var(--accent-fg)]'
          : node.variant === 'underline'
            ? 'bg-transparent text-inherit underline decoration-[var(--accent)] decoration-4 underline-offset-4'
            : 'bg-[linear-gradient(transparent_52%,color-mix(in_srgb,var(--accent)_36%,transparent)_52%)] text-inherit';
      return `${i}<p ${mark} className="text-lg font-bold leading-snug tracking-tight"${styleAttr}>${esc(prop(node, 'before', ''))}<mark className="${markCls}">${esc(prop(node, 'highlight', ''))}</mark>${esc(prop(node, 'after', ''))}</p>`;
    }

    case 'btn-text': {
      const label = esc(prop(node, 'label', '더 보기'));
      const underline = node.variant === 'underline' ? ' underline underline-offset-4' : '';
      const arrow = node.variant === 'arrow' ? ' <span aria-hidden="true">→</span>' : '';
      return `${i}<button ${mark} type="button"${clickAttr} className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)] hover:opacity-80${underline}"${styleAttr}>${label}${arrow}</button>`;
    }

    case 'btn-danger': {
      const label = esc(prop(node, 'label', '삭제하기'));
      const tone =
        node.variant === 'outline'
          ? 'border border-[var(--destructive)] bg-[var(--surface)] text-[var(--destructive)]'
          : 'bg-[var(--destructive)] text-white';
      const icon = node.variant === 'icon' ? '<span aria-hidden="true">🗑</span> ' : '';
      return `${i}<button ${mark} type="button"${clickAttr} className="inline-flex items-center justify-center gap-1.5 rounded-[var(--radius-sm)] px-4 py-2.5 text-xs font-semibold hover:opacity-90 ${tone}"${styleAttr}>${icon}${label}</button>`;
    }

    case 'btn-like': {
      const active = Boolean(node.props.active);
      const isBookmark = node.variant === 'bookmark';
      const onTone = isBookmark ? 'var(--accent)' : 'var(--destructive)';
      const tone = active
        ? `border-[${onTone}] text-[${onTone}]`
        : 'border-[var(--border)] text-[var(--text)]';
      const glyph = isBookmark ? (active ? '🔖' : '📑') : active ? '♥' : '♡';
      const text =
        node.variant === 'icon-only'
          ? ''
          : ` <span>${esc(isBookmark ? prop(node, 'label', '찜하기') : prop(node, 'count', '128'))}</span>`;
      const ariaLabel = node.variant === 'icon-only' ? ' aria-label="좋아요"' : '';
      return `${i}<button ${mark} type="button" aria-pressed={${active}}${ariaLabel}${clickAttr} className="inline-flex items-center justify-center gap-1.5 rounded-full border bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold ${tone}"${styleAttr}><span aria-hidden="true">${glyph}</span>${text}</button>`;
    }

    case 'btn-share': {
      if (node.variant === 'icon-row') {
        const targets: Array<[string, string]> = [
          ['🔗', '링크 복사'],
          ['💬', '메시지로 보내기'],
          ['✉', '메일로 보내기'],
        ];
        return join([
          `${i}<div ${mark} className="flex items-center gap-2"${styleAttr}>`,
          ...targets.map(
            ([glyph, label]) =>
              `${i}  <button type="button" aria-label="${label}" className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-muted)]"><span aria-hidden="true">${glyph}</span></button>`,
          ),
          `${i}</div>`,
        ]);
      }
      if (node.variant === 'copy-link') {
        const url = prop(node, 'url', 'modu.studio/s/cafe');
        return join([
          `${i}<div ${mark} className="flex items-center gap-1.5 ${FIELD} py-1 pr-1 pl-2.5"${styleAttr}>`,
          `${i}  <span className="min-w-0 flex-1 truncate font-mono text-xs text-[var(--text-muted)]">${esc(url)}</span>`,
          `${i}  <button type="button" onClick={() => navigator.clipboard?.writeText("${attr(url)}")} className="shrink-0 rounded-[var(--radius-sm)] bg-[var(--accent)] px-2.5 py-1.5 text-xs font-semibold text-[var(--accent-fg)]">${esc(prop(node, 'copyLabel', '복사'))}</button>`,
          `${i}</div>`,
        ]);
      }
      return `${i}<button ${mark} type="button"${clickAttr} className="inline-flex items-center justify-center gap-1.5 ${FIELD} px-4 py-2.5 text-xs font-semibold"${styleAttr}><span aria-hidden="true">↗</span> ${esc(prop(node, 'label', '공유하기'))}</button>`;
    }

    case 'btn-sticky-cta': {
      const primaryCls =
        'h-11 rounded-[var(--radius-sm)] bg-[var(--accent)] px-5 text-sm font-bold text-[var(--accent-fg)] hover:opacity-95';
      return join([
        `${i}<div ${mark} className="sticky bottom-0 z-20 flex items-center gap-2.5 border-t border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-md"${styleAttr}>`,
        node.variant === 'with-price' &&
          join([
            `${i}  <div className="min-w-0 flex-1">`,
            `${i}    <div className="truncate text-[11px] text-[var(--text-muted)]">${esc(prop(node, 'caption', '총 결제 금액'))}</div>`,
            `${i}    <div className="truncate text-base font-extrabold tracking-tight">${esc(prop(node, 'price', '32,000원'))}</div>`,
            `${i}  </div>`,
          ]),
        node.variant === 'dual' &&
          `${i}  <button type="button" className="h-11 flex-1 ${FIELD} px-3 text-sm font-semibold">${esc(prop(node, 'secondaryLabel', '문의하기'))}</button>`,
        `${i}  <button type="button"${clickAttr} className="${primaryCls}${node.variant === 'with-price' ? '' : ' flex-[2]'}">${esc(prop(node, 'label', '예약하기'))}</button>`,
        `${i}</div>`,
      ]);
    }

    case 'input-choice-chips': {
      const options = propList(node, 'options', '조용한,활기찬,아늑한,모던한');
      const isMulti = node.variant === 'multi';
      const selected = isMulti ? [0, 2] : [0];
      const label = prop(node, 'label', '');
      const onCls =
        node.variant === 'filled'
          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
          : 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] text-[var(--accent)]';
      return join([
        `${i}<fieldset ${mark} className="flex flex-col gap-2"${styleAttr}>`,
        Boolean(label) &&
          `${i}  <legend className="mb-2 text-sm font-semibold">${esc(label)}</legend>`,
        `${i}  <div className="flex flex-wrap gap-1.5">`,
        ...options.map((opt, idx) => {
          const on = selected.includes(idx);
          return `${i}    <button type="button" aria-pressed={${on}} className="rounded-full border px-3 py-1 text-xs font-medium ${on ? onCls : 'border-[var(--border)] bg-[var(--surface)]'}">${on && isMulti ? '✓ ' : ''}${esc(opt)}</button>`;
        }),
        `${i}  </div>`,
        `${i}</fieldset>`,
      ]);
    }

    case 'input-multi-select': {
      const options = propList(node, 'options', '디자인,개발,마케팅,기획,영상');
      const count = Math.max(
        0,
        Math.min(options.length, Math.round(propNum(node, 'selectedCount', 2))),
      );
      const label = prop(node, 'label', '');
      return join([
        `${i}<fieldset ${mark} className="flex flex-col gap-1.5"${styleAttr}>`,
        Boolean(label) &&
          `${i}  <legend className="mb-1.5 text-xs font-semibold">${esc(label)}</legend>`,
        `${i}  <div className="flex flex-col gap-1 ${FIELD} p-2 text-xs">`,
        ...options.map(
          (opt, idx) =>
            `${i}    <label className="flex items-center gap-2"><input type="checkbox" defaultChecked={${idx < count}} className="accent-[var(--accent)]" /> ${esc(opt)}</label>`,
        ),
        `${i}  </div>`,
        `${i}</fieldset>`,
      ]);
    }

    case 'input-amount': {
      const presets = propList(node, 'options', '+1만,+5만,+10만,전액');
      const label = prop(node, 'label', '금액');
      return join([
        `${i}<div ${mark} className="flex flex-col gap-1.5"${styleAttr}>`,
        `${i}  <label className="flex flex-col gap-1.5 text-xs font-semibold">`,
        `${i}    ${esc(label)}`,
        `${i}    <span className="flex items-baseline gap-1 border-b-2 border-[var(--accent)] pb-1">`,
        `${i}      <input inputMode="numeric" defaultValue="${attr(prop(node, 'value', '50,000'))}" className="min-w-0 flex-1 bg-transparent text-2xl font-extrabold tracking-tight outline-none" />`,
        `${i}      <span className="text-sm font-semibold text-[var(--text-muted)]">${esc(prop(node, 'unit', '원'))}</span>`,
        `${i}    </span>`,
        `${i}  </label>`,
        node.variant === 'presets' &&
          join([
            `${i}  <div className="flex flex-wrap gap-1.5">`,
            ...presets.map(
              (preset) =>
                `${i}    <button type="button" className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-medium">${esc(preset)}</button>`,
            ),
            `${i}  </div>`,
          ]),
        node.variant === 'balance' &&
          `${i}  <p className="text-[11px] text-[var(--text-muted)]">${esc(prop(node, 'caption', ''))}</p>`,
        `${i}</div>`,
      ]);
    }

    case 'input-image-upload': {
      const label = esc(prop(node, 'label', '사진 올리기'));
      const hint = esc(prop(node, 'hint', ''));
      const multiple = node.variant === 'grid' ? ' multiple' : '';
      const shape =
        node.variant === 'avatar'
          ? 'h-20 w-20 rounded-full'
          : node.variant === 'cover'
            ? 'h-32 w-full rounded-[var(--radius-md)]'
            : 'h-20 w-20 rounded-[var(--radius-md)]';
      return join([
        `${i}<div ${mark} className="flex flex-col gap-1.5"${styleAttr}>`,
        `${i}  <span className="text-xs font-semibold">${label}</span>`,
        `${i}  <label className="flex ${shape} cursor-pointer flex-col items-center justify-center gap-0.5 border border-dashed border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)]">`,
        `${i}    <span aria-hidden="true" className="text-lg text-[var(--accent)]">+</span>`,
        `${i}    <input type="file" accept="image/*"${multiple} className="sr-only" />`,
        `${i}  </label>`,
        Boolean(hint) && `${i}  <p className="text-[11px] text-[var(--text-muted)]">${hint}</p>`,
        `${i}</div>`,
      ]);
    }

    case 'input-scale': {
      const isNps = node.variant === 'nps';
      const isFaces = node.variant === 'faces';
      const values = isNps
        ? Array.from({ length: 11 }, (_, n) => n)
        : Array.from({ length: 5 }, (_, n) => n + 1);
      const current = Math.round(propNum(node, 'selected', 4));
      const label = prop(node, 'label', '만족도');
      return join([
        `${i}<fieldset ${mark} className="flex flex-col gap-1.5"${styleAttr}>`,
        `${i}  <legend className="mb-1.5 text-sm font-semibold">${esc(label)}</legend>`,
        `${i}  <div className="flex gap-1">`,
        ...values.map(
          (value) =>
            `${i}    <label className="flex h-9 min-w-0 flex-1 cursor-pointer items-center justify-center ${FIELD} text-xs font-semibold has-[:checked]:border-[var(--accent)] has-[:checked]:bg-[var(--accent)] has-[:checked]:text-[var(--accent-fg)]"><input type="radio" name="scale-${node.markId}" value="${value}" defaultChecked={${value === current}} aria-label="${value}점" className="sr-only" />${isFaces ? (FACE_EMOJI[value - 1] ?? value) : value}</label>`,
        ),
        `${i}  </div>`,
        `${i}  <div className="flex justify-between text-[11px] text-[var(--text-muted)]"><span>${esc(prop(node, 'lowLabel', '별로예요'))}</span><span>${esc(prop(node, 'highLabel', '최고예요'))}</span></div>`,
        `${i}</fieldset>`,
      ]);
    }

    case 'input-card-number': {
      const label = prop(node, 'label', '카드 정보');
      const inputCls = `h-9 min-w-0 ${FIELD} px-2.5 font-mono text-xs`;
      if (node.variant === 'saved') {
        return join([
          `${i}<div ${mark} className="flex flex-col gap-1.5"${styleAttr}>`,
          `${i}  <span className="text-xs font-semibold">${esc(label)}</span>`,
          `${i}  <div className="flex h-10 items-center gap-2 ${FIELD} px-2.5 text-xs">`,
          `${i}    <span className="min-w-0 flex-1 truncate font-medium">${esc(prop(node, 'savedCard', '끝자리 4242 카드'))}</span>`,
          `${i}    <button type="button" className="font-semibold text-[var(--accent)]">${esc(prop(node, 'action', '변경'))}</button>`,
          `${i}  </div>`,
          `${i}</div>`,
        ]);
      }
      const row = node.variant === 'inline' ? 'flex gap-1.5' : 'grid grid-cols-2 gap-1.5';
      const numberCls =
        node.variant === 'inline' ? `${inputCls} flex-[3]` : `${inputCls} col-span-2`;
      const smallCls = node.variant === 'inline' ? `${inputCls} flex-1` : inputCls;
      return join([
        `${i}<fieldset ${mark} className="flex flex-col gap-1.5"${styleAttr}>`,
        `${i}  <legend className="mb-1.5 text-xs font-semibold">${esc(label)}</legend>`,
        `${i}  <div className="${row}">`,
        `${i}    <input inputMode="numeric" autoComplete="cc-number" aria-label="카드 번호" placeholder="${attr(prop(node, 'number', '0000 0000 0000 0000'))}" className="${numberCls}" />`,
        `${i}    <input inputMode="numeric" autoComplete="cc-exp" aria-label="유효기간" placeholder="${attr(prop(node, 'expiry', 'MM / YY'))}" className="${smallCls}" />`,
        `${i}    <input inputMode="numeric" autoComplete="cc-csc" aria-label="보안코드" placeholder="${attr(prop(node, 'cvc', 'CVC'))}" className="${smallCls}" />`,
        `${i}  </div>`,
        `${i}</fieldset>`,
      ]);
    }

    case 'frame-grid': {
      const cols = node.variant === 'cols-2' ? 2 : node.variant === 'cols-4' ? 4 : 3;
      const gap = Math.max(0, Math.min(48, propNum(node, 'gap', 16)));
      const cells = Math.max(cols, node.childIds.length + (node.slots.body?.length ?? 0));
      return join([
        `${i}<div ${mark} className="grid grid-cols-1 md:grid-cols-${cols}" style={{ gap: '${gap}px' }}>`,
        ...Array.from(
          { length: cells },
          (_, n) =>
            `${i}  <div className="min-h-24 rounded-[var(--radius-md)] border border-dashed border-[var(--border)]">{/* ${n + 1}번 칸 */}</div>`,
        ),
        `${i}</div>`,
      ]);
    }

    case 'frame-spacer': {
      const height = Math.max(8, Math.round(node.bounds.height));
      if (node.variant === 'dots') {
        return `${i}<div ${mark} aria-hidden="true" className="flex items-center justify-center gap-2 text-[var(--text-muted)]" style={{ height: '${height}px' }}>· · ·</div>`;
      }
      if (node.variant === 'short-line') {
        return `${i}<div ${mark} aria-hidden="true" className="flex items-center justify-center" style={{ height: '${height}px' }}><span className="h-0.5 w-10 rounded-full bg-[var(--accent)]" /></div>`;
      }
      return `${i}<div ${mark} aria-hidden="true" style={{ height: '${height}px' }} />`;
    }

    case 'data-tag-list': {
      const items = propList(node, 'items', '#브런치,#디저트,#주차 가능');
      const tone =
        node.variant === 'solid'
          ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
          : node.variant === 'outline'
            ? 'border-[var(--border)] bg-transparent'
            : 'border-transparent bg-[var(--surface-muted)]';
      return join([
        `${i}<ul ${mark} className="flex flex-wrap items-center gap-1.5"${styleAttr}>`,
        ...items.map(
          (item) =>
            `${i}  <li className="rounded-full border px-2.5 py-1 text-[11px] font-medium leading-none ${tone}">${esc(item)}</li>`,
        ),
        `${i}</ul>`,
      ]);
    }

    default:
      return null;
  }
}
