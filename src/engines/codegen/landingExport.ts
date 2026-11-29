import { isPartHidden } from '@/registry/parts';
import type { SandboxNode } from '@/types/studio';
import type { EssentialExportContext } from './essentialExport';

function esc(text: string): string {
  return text.replace(/[{}<>]/g, (ch) =>
    ch === '{' ? '&#123;' : ch === '}' ? '&#125;' : ch === '<' ? '&lt;' : '&gt;',
  );
}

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

function rows(node: SandboxNode, key: string): string[][] {
  return prop(node, key, '')
    .split(';')
    .map((row) => row.split('|').map((cell) => cell.trim()))
    .filter((row) => Boolean(row[0]));
}

const SECTION =
  'rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8';
const MUTED = 'text-[var(--text-muted)]';
const CTA =
  'inline-flex items-center justify-center rounded-[var(--radius-sm)] bg-[var(--accent)] px-4 py-2.5 text-sm font-bold text-[var(--accent-fg)] hover:opacity-90';
const TILE = 'rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-muted)]';
const PICTURE = 'rounded-[var(--radius-md)] bg-[var(--surface-muted)]';
const COLS: Record<number, string> = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
};

/**
 * Real React + Tailwind output for the introduction-page sections (bundle B).
 * Pieces switched off in the studio ("들어 있는 것") are left out of the code as well.
 * Returns null for any other component so reactExporter keeps its own handling.
 */
export function renderLandingTsx(node: SandboxNode, ctx: EssentialExportContext): string | null {
  const { indent: i, styleAttr, clickAttr } = ctx;
  const mark = `data-mark="${node.markId}"`;
  const shown = (part: string) => !isPartHidden(node, part);
  const join = (lines: Array<string | false | null | undefined>) =>
    lines.filter((line): line is string => typeof line === 'string').join('\n');
  /** `<h2>` for the section title, or false when the piece is switched off or empty. */
  const heading = (ind = `${i}  `) =>
    shown('heading') &&
    Boolean(prop(node, 'heading', '')) &&
    `${ind}<h2 className="text-xl font-bold tracking-tight">${esc(prop(node, 'heading', ''))}</h2>`;
  const subcopy = (ind = `${i}  `) =>
    shown('subcopy') &&
    Boolean(prop(node, 'subcopy', '')) &&
    `${ind}<p className="mt-1 text-sm ${MUTED}">${esc(prop(node, 'subcopy', ''))}</p>`;

  switch (node.componentType) {
    case 'mkt-faq': {
      const items = rows(node, 'items');
      const twoCol = node.variant === 'two-col';
      const allOpen = node.variant === 'open';
      return join([
        `${i}<section ${mark} className="${SECTION}"${styleAttr}>`,
        heading(),
        subcopy(),
        `${i}  <div className="mt-5 ${twoCol ? 'grid gap-3 md:grid-cols-2' : 'divide-y divide-[var(--border)]'}">`,
        ...items.map(([question, answer], idx) =>
          twoCol
            ? `${i}    <div className="${TILE} p-4"><h3 className="text-sm font-semibold">${esc(question)}</h3><p className="mt-1 text-sm ${MUTED}">${esc(answer ?? '')}</p></div>`
            : `${i}    <details className="group py-3"${allOpen || idx === 0 ? ' open' : ''}><summary className="cursor-pointer list-none text-sm font-semibold">${esc(question)}</summary><p className="mt-2 text-sm ${MUTED}">${esc(answer ?? '')}</p></details>`,
        ),
        `${i}  </div>`,
        shown('contact') &&
          `${i}  <p className="mt-5 text-sm ${MUTED}">${esc(prop(node, 'contactText', ''))} <a href="#contact"${clickAttr} className="font-semibold text-[var(--accent)]">${esc(prop(node, 'contactCta', '문의하기'))} →</a></p>`,
        `${i}</section>`,
      ]);
    }

    case 'mkt-contact-form': {
      const fields = prop(node, 'fields', '이름,연락처,문의 내용')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const showInfo = node.variant !== 'simple' && shown('info');
      const inputCls =
        'mt-1 w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm';
      const tone =
        node.variant === 'card'
          ? `${SECTION} bg-[color-mix(in_srgb,var(--accent)_12%,transparent)]`
          : SECTION;
      return join([
        `${i}<section ${mark} id="contact" className="${tone} grid gap-8 ${showInfo && node.variant === 'split' ? 'md:grid-cols-[2fr_3fr]' : 'mx-auto max-w-xl'}"${styleAttr}>`,
        `${i}  <div>`,
        heading(`${i}    `),
        subcopy(`${i}    `),
        showInfo &&
          join([
            `${i}    <ul className="mt-5 space-y-2 text-sm">`,
            `${i}      <li><a href="tel:${attr(prop(node, 'phone', ''))}">${esc(prop(node, 'phone', ''))}</a></li>`,
            `${i}      <li><a href="mailto:${attr(prop(node, 'email', ''))}">${esc(prop(node, 'email', ''))}</a></li>`,
            `${i}      <li className="${MUTED}">${esc(prop(node, 'hours', ''))}</li>`,
            `${i}    </ul>`,
          ]),
        `${i}  </div>`,
        `${i}  <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>`,
        ...fields.map((field, idx) => {
          const isLong = fields.length >= 3 && idx === fields.length - 1;
          const control = isLong
            ? `<textarea name="field-${idx}" rows={4} required className="${inputCls}" />`
            : `<input name="field-${idx}" required className="${inputCls}" />`;
          return `${i}    <label className="text-xs font-semibold">${esc(field)}${control}</label>`;
        }),
        shown('consent') &&
          `${i}    <label className="flex items-center gap-2 text-xs ${MUTED}"><input type="checkbox" required className="accent-[var(--accent)]" /> ${esc(prop(node, 'consent', ''))}</label>`,
        `${i}    <button type="submit"${clickAttr} className="${CTA}">${esc(prop(node, 'cta', '문의 보내기'))}</button>`,
        `${i}  </form>`,
        `${i}</section>`,
      ]);
    }

    case 'mkt-how-it-works': {
      const items = rows(node, 'items');
      const vertical = node.variant === 'timeline';
      const card = node.variant === 'cards' ? ` ${TILE} p-4` : '';
      return join([
        `${i}<section ${mark} className="${SECTION}${vertical ? '' : ' text-center'}"${styleAttr}>`,
        heading(),
        subcopy(),
        `${i}  <ol className="mt-6 grid gap-5 ${vertical ? '' : (COLS[Math.min(items.length, 4)] ?? 'md:grid-cols-3')}">`,
        ...items.map(
          ([title, desc], idx) =>
            `${i}    <li className="flex ${vertical ? 'gap-3 text-left' : 'flex-col items-center gap-2'}${card}"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-sm font-bold text-[var(--accent-fg)]">${idx + 1}</span><div><h3 className="text-sm font-semibold">${esc(title)}</h3><p className="mt-1 text-sm ${MUTED}">${esc(desc ?? '')}</p></div></li>`,
        ),
        `${i}  </ol>`,
        shown('cta') &&
          `${i}  <a href="#top"${clickAttr} className="${CTA} mt-6">${esc(prop(node, 'cta', '지금 예약하기'))}</a>`,
        `${i}</section>`,
      ]);
    }

    case 'mkt-feature-zigzag': {
      const items = rows(node, 'items');
      return join([
        `${i}<section ${mark} className="${SECTION} space-y-8"${styleAttr}>`,
        heading(),
        ...items.map(([eyebrow, title, desc], idx) => {
          const right =
            node.variant === 'image-right' || (node.variant === 'zigzag' && idx % 2 === 1);
          return join([
            `${i}  <div className="grid items-center gap-6 md:grid-cols-2">`,
            `${i}    <div role="img" aria-label="${attr(title ?? '')}" className="${PICTURE} aspect-[16/9]${right ? ' md:order-2' : ''}" />`,
            `${i}    <div>`,
            shown('eyebrow') &&
              Boolean(eyebrow) &&
              `${i}      <p className="text-xs font-bold tracking-wider text-[var(--accent)]">${esc(eyebrow)}</p>`,
            `${i}      <h3 className="mt-1 text-lg font-bold">${esc(title ?? '')}</h3>`,
            `${i}      <p className="mt-2 text-sm ${MUTED}">${esc(desc ?? '')}</p>`,
            shown('link') &&
              `${i}      <a href="#top" className="mt-3 inline-block text-sm font-semibold text-[var(--accent)]">${esc(prop(node, 'linkLabel', '자세히 보기'))} →</a>`,
            `${i}    </div>`,
            `${i}  </div>`,
          ]);
        }),
        `${i}</section>`,
      ]);
    }

    case 'mkt-feature-icons': {
      const items = rows(node, 'items');
      const centered = node.variant === 'centered';
      const card = node.variant === 'cards' ? ` ${TILE} p-4` : '';
      return join([
        `${i}<section ${mark} className="${SECTION}${centered ? ' text-center' : ''}"${styleAttr}>`,
        heading(),
        `${i}  <ul className="mt-5 grid grid-cols-2 gap-5 ${COLS[Math.min(items.length, 4)] ?? 'md:grid-cols-4'}">`,
        ...items.map(([title, desc]) =>
          join([
            `${i}    <li className="flex flex-col gap-1.5${centered ? ' items-center' : ''}${card}">`,
            shown('icons') &&
              `${i}      <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center ${centered ? 'rounded-full' : 'rounded-[var(--radius-sm)]'} bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]">✦</span>`,
            `${i}      <h3 className="text-sm font-semibold">${esc(title)}</h3>`,
            shown('descriptions') &&
              `${i}      <p className="text-sm ${MUTED}">${esc(desc ?? '')}</p>`,
            `${i}    </li>`,
          ]),
        ),
        `${i}  </ul>`,
        `${i}</section>`,
      ]);
    }

    case 'mkt-quote-single': {
      const rating = Math.max(1, Math.min(5, Math.round(propNum(node, 'rating', 5))));
      const accent = node.variant === 'accent';
      const side = node.variant === 'side-bar';
      const tone = accent
        ? 'rounded-[var(--radius-md)] bg-[var(--accent)] p-8 text-[var(--accent-fg)]'
        : SECTION;
      return join([
        `${i}<section ${mark} className="${tone}"${styleAttr}>`,
        `${i}  <figure className="${side ? 'border-l-4 border-[var(--accent)] pl-5' : 'mx-auto max-w-2xl text-center'}">`,
        shown('stars') &&
          `${i}    <p role="img" aria-label="별점 5점 중 ${rating}점" className="${accent ? '' : 'text-[var(--warning)]'}">${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}</p>`,
        `${i}    <blockquote className="mt-3 text-xl font-semibold leading-snug">${esc(prop(node, 'quote', ''))}</blockquote>`,
        `${i}    <figcaption className="mt-4 ${side ? 'flex' : 'inline-flex'} items-center gap-2 text-sm">`,
        shown('avatar') &&
          `${i}      <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full ${accent ? 'bg-[var(--accent-fg)] text-[var(--accent)]' : 'bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]'} text-xs font-bold">${esc(prop(node, 'author', '').slice(0, 1))}</span>`,
        `${i}      <span className="font-bold">${esc(prop(node, 'author', ''))}</span>`,
        shown('role') &&
          `${i}      <span className="${accent ? 'opacity-85' : MUTED}"> · ${esc(prop(node, 'role', ''))}</span>`,
        `${i}    </figcaption>`,
        `${i}  </figure>`,
        `${i}</section>`,
      ]);
    }

    case 'mkt-hero-video': {
      const split = node.variant === 'split';
      const overlay = node.variant === 'overlay';
      const video = join([
        `${i}  <div className="${overlay ? 'absolute inset-0' : 'relative aspect-video w-full'} overflow-hidden ${PICTURE}">`,
        `${i}    {/* <video controls preload="none" poster="..." /> — 자동 재생하지 않아요 */}`,
        !overlay &&
          `${i}    <button type="button" aria-label="영상 재생" className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-fg)]">▶</button>`,
        shown('duration') &&
          `${i}    <span className="absolute right-3 bottom-3 rounded bg-black/60 px-1.5 py-0.5 font-mono text-xs text-white">${esc(prop(node, 'duration', '1:04'))}</span>`,
        `${i}  </div>`,
      ]);
      const copy = join([
        `${i}  <div className="${overlay ? 'relative z-10 text-white' : ''}${split ? '' : ' text-center'}">`,
        shown('eyebrow') &&
          `${i}    <p className="text-xs font-bold tracking-wider ${overlay ? '' : 'text-[var(--accent)]'}">${esc(prop(node, 'eyebrow', ''))}</p>`,
        `${i}    <h1 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">${esc(prop(node, 'headline', ''))}</h1>`,
        shown('subcopy') &&
          `${i}    <p className="mt-3 text-sm ${overlay ? 'opacity-85' : MUTED}">${esc(prop(node, 'subcopy', ''))}</p>`,
        `${i}    <div className="mt-5 flex flex-wrap gap-2.5${split ? '' : ' justify-center'}">`,
        `${i}      <a href="#top"${clickAttr} className="${CTA}">${esc(prop(node, 'primaryCta', '시작하기'))}</a>`,
        shown('ctaSecondary') &&
          `${i}      <a href="#top" className="rounded-[var(--radius-sm)] border border-current px-4 py-2.5 text-sm font-semibold">${esc(prop(node, 'secondaryCta', '더 알아보기'))}</a>`,
        `${i}    </div>`,
        `${i}  </div>`,
      ]);
      const layout = overlay
        ? 'relative flex min-h-[420px] items-center justify-center overflow-hidden'
        : split
          ? 'grid items-center gap-8 md:grid-cols-2'
          : 'flex flex-col gap-6';
      return join([
        `${i}<section ${mark} className="${SECTION} ${layout}"${styleAttr}>`,
        overlay ? video : copy,
        overlay && `${i}  <div className="absolute inset-0 bg-black/55" />`,
        overlay ? copy : video,
        `${i}</section>`,
      ]);
    }

    case 'mkt-event-agenda': {
      const items = rows(node, 'items');
      const cards = node.variant === 'cards';
      return join([
        `${i}<section ${mark} className="${SECTION}"${styleAttr}>`,
        `${i}  <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">`,
        `${i}    <div>`,
        heading(`${i}      `),
        shown('meta') &&
          `${i}      <p className="mt-1 text-sm ${MUTED}">${esc(prop(node, 'meta', ''))}</p>`,
        `${i}    </div>`,
        shown('cta') &&
          `${i}    <a href="#top"${clickAttr} className="${CTA}">${esc(prop(node, 'cta', '참가 신청하기'))}</a>`,
        `${i}  </div>`,
        `${i}  <ol className="mt-5 ${cards ? `grid gap-3 ${COLS[Math.min(items.length, 4)] ?? 'md:grid-cols-4'}` : node.variant === 'timeline' ? 'space-y-3 border-l border-[var(--border)] pl-4' : 'divide-y divide-[var(--border)]'}">`,
        ...items.map(
          ([time, title, speaker]) =>
            `${i}    <li className="${cards ? `${TILE} flex flex-col gap-1.5 p-4` : 'flex items-center gap-4 py-3'} text-sm"><time className="font-mono font-bold text-[var(--accent)]">${esc(time)}</time><span className="flex-1 font-semibold">${esc(title ?? '')}</span>${shown('speaker') && speaker ? `<span className="text-xs ${MUTED}">${esc(speaker)}</span>` : ''}</li>`,
        ),
        `${i}  </ol>`,
        `${i}</section>`,
      ]);
    }

    case 'mkt-case-study': {
      const items = rows(node, 'items');
      const list = node.variant === 'list';
      const featured = node.variant === 'featured';
      return join([
        `${i}<section ${mark} className="${SECTION}"${styleAttr}>`,
        heading(),
        `${i}  <ul className="mt-5 grid gap-4 ${list ? '' : (COLS[Math.min(items.length, 3)] ?? 'md:grid-cols-3')}">`,
        ...items.map(([tag, title, result], idx) =>
          join([
            `${i}    <li className="${TILE} ${list ? 'flex items-center gap-4' : 'flex flex-col gap-3'} p-3${featured && idx === 0 ? ' md:col-span-2' : ''}">`,
            `${i}      <div role="img" aria-label="${attr(title ?? '')}" className="rounded-[var(--radius-md)] bg-[var(--border)] ${list ? 'h-20 w-28 shrink-0' : 'aspect-[4/3]'}" />`,
            `${i}      <div className="flex flex-col gap-1">`,
            shown('tags') &&
              Boolean(tag) &&
              `${i}        <span className="self-start rounded-full bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent)]">${esc(tag)}</span>`,
            `${i}        <h3 className="text-sm font-semibold">${esc(title ?? '')}</h3>`,
            shown('results') &&
              Boolean(result) &&
              `${i}        <p className="text-sm font-bold text-[var(--accent)]">${esc(result)}</p>`,
            shown('link') &&
              `${i}        <a href="#top" className="text-xs font-semibold ${MUTED}">${esc(prop(node, 'linkLabel', '사례 보기'))} →</a>`,
            `${i}      </div>`,
            `${i}    </li>`,
          ]),
        ),
        `${i}  </ul>`,
        `${i}</section>`,
      ]);
    }

    case 'mkt-job-list': {
      const items = rows(node, 'items');
      const cards = node.variant === 'cards';
      const compact = node.variant === 'compact';
      return join([
        `${i}<section ${mark} className="${SECTION}"${styleAttr}>`,
        heading(),
        subcopy(),
        `${i}  <ul className="mt-5 ${cards ? `grid gap-3 ${COLS[Math.min(items.length, 3)] ?? 'md:grid-cols-3'}` : compact ? 'divide-y divide-[var(--border)]' : 'divide-y divide-[var(--border)] rounded-[var(--radius-md)] border border-[var(--border)]'}">`,
        ...items.map(([title, team, place]) =>
          join([
            `${i}    <li className="${cards ? `${TILE} flex flex-col gap-3 p-4` : `flex items-center gap-3 py-3${compact ? '' : ' px-4'}`}">`,
            `${i}      <div className="min-w-0 flex-1">`,
            `${i}        <h3 className="text-sm font-semibold">${esc(title)}</h3>`,
            shown('meta') &&
              `${i}        <p className="text-xs ${MUTED}">${esc([team, place].filter(Boolean).join(' · '))}</p>`,
            `${i}      </div>`,
            shown('cta') &&
              `${i}      <a href="#top" aria-label="${attr(`${title} ${prop(node, 'cta', '지원하기')}`)}" className="shrink-0 ${compact ? 'text-[var(--accent)]' : 'rounded-[var(--radius-sm)] border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--accent)]'}">${compact ? '→' : esc(prop(node, 'cta', '지원하기'))}</a>`,
            `${i}    </li>`,
          ]),
        ),
        `${i}  </ul>`,
        `${i}</section>`,
      ]);
    }

    case 'media-sns-grid': {
      const count = Math.max(3, Math.min(8, Math.round(propNum(node, 'photoCount', 8))));
      const handle = prop(node, 'handle', '@modu.cafe');
      const mosaic = node.variant === 'mosaic';
      const grid =
        node.variant === 'row'
          ? 'flex gap-2 overflow-x-auto'
          : mosaic
            ? 'grid grid-cols-2 gap-2 md:grid-cols-4'
            : 'grid grid-cols-3 gap-2 md:grid-cols-4';
      return join([
        `${i}<section ${mark} className="${SECTION}"${styleAttr}>`,
        shown('header') &&
          join([
            `${i}  <div className="mb-4 flex items-center gap-3">`,
            `${i}    <div className="min-w-0 flex-1">`,
            `${i}      <h2 className="truncate text-sm font-bold">${esc(handle)}</h2>`,
            `${i}      <p className="truncate text-xs ${MUTED}">${esc(prop(node, 'caption', ''))}</p>`,
            `${i}    </div>`,
            shown('follow') &&
              `${i}    <a href="#top"${clickAttr} className="${CTA} py-1.5">${esc(prop(node, 'follow', '팔로우'))}</a>`,
            `${i}  </div>`,
          ]),
        `${i}  <ul className="${grid}">`,
        ...Array.from({ length: count }, (_, idx) =>
          join([
            `${i}    <li className="relative aspect-square ${node.variant === 'row' ? 'w-40 shrink-0 ' : ''}overflow-hidden ${PICTURE}${mosaic && idx === 0 ? ' col-span-2 row-span-2' : ''}">`,
            `${i}      <a href="#top" aria-label="${attr(`${handle} 게시물 ${idx + 1}`)}" className="absolute inset-0" />`,
            shown('likes') &&
              `${i}      <span className="absolute bottom-1.5 left-1.5 rounded bg-black/60 px-1.5 py-0.5 text-[11px] font-semibold text-white">♥ ${esc(prop(node, 'likes', '128'))}</span>`,
            `${i}    </li>`,
          ]),
        ),
        `${i}  </ul>`,
        `${i}</section>`,
      ]);
    }

    case 'overlay-lightbox': {
      const dark = 'flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white';
      return join([
        `${i}<div ${mark} role="dialog" aria-modal="true" aria-label="사진 크게 보기" className="fixed inset-0 z-50 flex flex-col gap-3 bg-black/90 p-4 text-white">`,
        `${i}  <div className="flex h-9 items-center justify-between">`,
        `${i}    <span className="font-mono text-xs opacity-80">${shown('counter') ? esc(prop(node, 'counter', '2 / 8')) : ''}</span>`,
        shown('close') &&
          `${i}    <button type="button" aria-label="닫기" className="${dark}">✕</button>`,
        `${i}  </div>`,
        `${i}  <div className="flex min-h-0 flex-1 items-center gap-3">`,
        shown('arrows') &&
          `${i}    <button type="button" aria-label="이전 사진" className="${dark}">‹</button>`,
        `${i}    <div role="img" aria-label="${attr(prop(node, 'caption', '사진'))}" className="h-full min-w-0 flex-1 rounded-[var(--radius-sm)] bg-white/10" />`,
        shown('arrows') &&
          `${i}    <button type="button" aria-label="다음 사진" className="${dark}">›</button>`,
        `${i}  </div>`,
        node.variant === 'caption' &&
          `${i}  <p className="text-center text-sm opacity-90">${esc(prop(node, 'caption', ''))}</p>`,
        node.variant === 'thumbs' &&
          join([
            `${i}  <ul className="flex h-12 justify-center gap-2">`,
            ...[0, 1, 2, 3, 4].map(
              (idx) =>
                `${i}    <li className="h-full w-16 rounded-[var(--radius-sm)] border-2 bg-white/10 ${idx === 1 ? 'border-[var(--accent)]' : 'border-transparent opacity-60'}" />`,
            ),
            `${i}  </ul>`,
          ]),
        `${i}</div>`,
      ]);
    }

    default:
      return null;
  }
}
