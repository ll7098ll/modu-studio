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

function propList(node: SandboxNode, key: string): string[] {
  return prop(node, key, '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

function rows(node: SandboxNode, key: string): string[][] {
  return prop(node, key, '')
    .split(';')
    .map((row) => row.split('|').map((cell) => cell.trim()))
    .filter((row) => Boolean(row[0]));
}

const MUTED = 'text-[var(--text-muted)]';
const SURFACE = 'border border-[var(--border)] bg-[var(--surface)]';
const ACCENT_BG = 'bg-[var(--accent)] text-[var(--accent-fg)]';
const TINT = 'bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent)]';

/**
 * Real React + Tailwind output for the phone-app parts (bundle C).
 * Returns null for any other component so reactExporter keeps its own handling.
 */
export function renderMobileTsx(node: SandboxNode, ctx: EssentialExportContext): string | null {
  const { indent: i, styleAttr, clickAttr } = ctx;
  const mark = `data-mark="${node.markId}"`;
  const shown = (part: string) => !isPartHidden(node, part);
  const join = (lines: Array<string | false | null | undefined>) =>
    lines.filter((line): line is string => typeof line === 'string').join('\n');

  switch (node.componentType) {
    case 'mobile-list-row': {
      const label = esc(prop(node, 'label', '알림 설정'));
      if (node.variant === 'toggle') {
        const on = Boolean(node.props.active ?? true);
        return `${i}<label ${mark} className="flex min-h-12 items-center gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 text-sm"${styleAttr}><span className="flex-1 font-medium">${label}</span><input type="checkbox" role="switch" defaultChecked={${on}} className="h-6 w-10 accent-[var(--accent)]" /></label>`;
      }
      const tone = node.variant === 'danger' ? ' text-[var(--destructive)]' : '';
      const value =
        node.variant === 'value'
          ? `<span className="text-[13px] ${MUTED}">${esc(prop(node, 'value', ''))}</span>`
          : '';
      const chevron =
        node.variant === 'danger' ? '' : `<span aria-hidden="true" className="${MUTED}">›</span>`;
      return `${i}<button ${mark} type="button"${clickAttr} className="flex min-h-12 w-full items-center gap-3 border-b border-[var(--border)] bg-[var(--surface)] px-4 text-left text-sm${tone}"${styleAttr}><span className="flex-1 font-medium">${label}</span>${value}${chevron}</button>`;
    }

    case 'mobile-grouped-list': {
      const items = rows(node, 'items');
      const inset = node.variant !== 'plain';
      return join([
        `${i}<section ${mark} className="flex flex-col gap-1.5"${styleAttr}>`,
        shown('title') &&
          `${i}  <h2 className="px-1 text-xs font-semibold ${MUTED}">${esc(prop(node, 'title', ''))}</h2>`,
        `${i}  <ul className="divide-y divide-[var(--border)] ${inset ? `overflow-hidden rounded-[var(--radius-md)] ${SURFACE}` : 'border-y border-[var(--border)] bg-[var(--surface)]'}">`,
        ...items.map(
          ([label, value]) =>
            `${i}    <li><a href="#top" className="flex min-h-12 items-center gap-3 px-3.5 text-sm">${node.variant === 'icons' ? `<span aria-hidden="true" className="h-7 w-7 rounded-[var(--radius-sm)] ${ACCENT_BG}" />` : ''}<span className="flex-1">${esc(label)}</span>${value ? `<span className="text-[13px] ${MUTED}">${esc(value)}</span>` : ''}<span aria-hidden="true" className="${MUTED}">›</span></a></li>`,
        ),
        `${i}  </ul>`,
        shown('footer') &&
          Boolean(prop(node, 'footer', '')) &&
          `${i}  <p className="px-1 text-[11px] ${MUTED}">${esc(prop(node, 'footer', ''))}</p>`,
        `${i}</section>`,
      ]);
    }

    case 'mobile-chat-bubble': {
      const items = rows(node, 'items');
      const lastMine = items.map((r) => r[0] === '나').lastIndexOf(true);
      return join([
        `${i}<ol ${mark} aria-live="polite" className="flex flex-col ${node.variant === 'compact' ? 'gap-1' : 'gap-2'}"${styleAttr}>`,
        node.variant === 'support' &&
          `${i}  <li className="text-xs font-semibold">${esc(prop(node, 'name', ''))}</li>`,
        ...items.map(([who, text], idx) => {
          const mine = who === '나';
          const meta = [
            shown('read') && idx === lastMine ? esc(prop(node, 'readLabel', '읽음')) : '',
            shown('time') && idx === items.length - 1 ? esc(prop(node, 'time', '')) : '',
          ]
            .filter(Boolean)
            .join(' · ');
          return `${i}  <li className="flex items-end gap-1.5${mine ? ' flex-row-reverse' : ''}"><p className="max-w-[78%] rounded-2xl ${mine ? `rounded-br-sm ${ACCENT_BG}` : 'rounded-bl-sm bg-[var(--surface-muted)]'} px-3 py-2 text-[13px]">${esc(text ?? '')}</p>${meta ? `<span className="text-[10px] ${MUTED}">${meta}</span>` : ''}</li>`;
        }),
        `${i}</ol>`,
      ]);
    }

    case 'mobile-chat-input': {
      const send = prop(node, 'send', '보내기');
      return join([
        `${i}<form ${mark} onSubmit={(e) => e.preventDefault()} className="sticky bottom-0 flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface)] px-3 py-2"${styleAttr}>`,
        node.variant === 'attach' &&
          `${i}  <label aria-label="사진 첨부" className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-muted)]">+<input type="file" accept="image/*" className="sr-only" /></label>`,
        `${i}  <input aria-label="메시지" placeholder="${attr(prop(node, 'placeholder', '메시지를 입력하세요'))}" className="h-9 min-w-0 flex-1 rounded-full bg-[var(--surface-muted)] px-3.5 text-[13px]" />`,
        node.variant === 'voice' &&
          `${i}  <button type="button" aria-label="음성으로 말하기" className="h-9 w-9 ${MUTED}">🎤</button>`,
        `${i}  <button type="submit" aria-label="${attr(send)}" className="flex h-9 w-9 items-center justify-center rounded-full ${ACCENT_BG}">↑</button>`,
        `${i}</form>`,
      ]);
    }

    case 'mobile-swipe-row': {
      const items = rows(node, 'items');
      const actions =
        node.variant === 'mark-read'
          ? [[prop(node, 'readLabel', '읽음'), ACCENT_BG]]
          : node.variant === 'two-actions'
            ? [
                [
                  prop(node, 'archiveLabel', '보관'),
                  'bg-[var(--text-muted)] text-[var(--surface)]',
                ],
                [prop(node, 'deleteLabel', '지우기'), 'bg-[var(--destructive)] text-white'],
              ]
            : [[prop(node, 'deleteLabel', '지우기'), 'bg-[var(--destructive)] text-white']];
      return join([
        `${i}<ul ${mark} className="divide-y divide-[var(--border)] border-y border-[var(--border)] bg-[var(--surface)]"${styleAttr}>`,
        `${i}  {/* 줄을 ${node.variant === 'mark-read' ? '오른쪽' : '왼쪽'}으로 밀면 버튼이 드러나요. 스와이프가 어려운 사람을 위해 같은 버튼을 길게 누르기 메뉴에도 두세요. */}`,
        ...items.map(([title, time]) =>
          join([
            `${i}  <li className="relative flex min-h-14 items-center overflow-hidden">`,
            `${i}    <div className="absolute inset-y-0 ${node.variant === 'mark-read' ? 'left-0' : 'right-0'} flex">${actions.map(([label, tone]) => `<button type="button" className="w-[72px] text-xs font-semibold ${tone}">${esc(label)}</button>`).join('')}</div>`,
            `${i}    <div className="relative flex w-full items-center gap-3 bg-[var(--surface)] px-4"><span className="flex-1 truncate text-sm">${esc(title)}</span><span className="text-[11px] ${MUTED}">${esc(time ?? '')}</span></div>`,
            `${i}  </li>`,
          ]),
        ),
        `${i}</ul>`,
      ]);
    }

    case 'mobile-pull-refresh': {
      const text =
        node.variant === 'loading'
          ? prop(node, 'loadingText', '')
          : node.variant === 'done'
            ? prop(node, 'doneText', '')
            : prop(node, 'pullText', '');
      const glyph = node.variant === 'loading' ? '⟳' : node.variant === 'done' ? '✓' : '↓';
      return `${i}<div ${mark} role="status" aria-live="polite" className="flex flex-col items-center gap-1.5 py-3 text-xs ${MUTED}"${styleAttr}><span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full ${SURFACE} text-[var(--accent)]${node.variant === 'loading' ? ' animate-spin' : ''}">${glyph}</span>${esc(text)}</div>`;
    }

    case 'mobile-page-dots': {
      const total = Math.max(2, Math.min(8, Math.round(propNum(node, 'total', 5))));
      const current = Math.max(1, Math.min(total, Math.round(propNum(node, 'current', 2))));
      if (node.variant === 'numbers') {
        return `${i}<span ${mark} className="rounded-full bg-black/55 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-white"${styleAttr}>${current} / ${total}</span>`;
      }
      const dots = Array.from({ length: total }, (_, idx) => {
        const on = idx + 1 === current;
        const width = node.variant === 'pill' && on ? 'w-5' : 'w-2';
        return `<span className="h-2 ${width} rounded-full ${on ? 'bg-[var(--accent)]' : 'bg-[var(--border)]'}" />`;
      }).join('');
      return `${i}<div ${mark} role="img" aria-label="${total}쪽 중 ${current}쪽" className="flex items-center justify-center gap-1.5"${styleAttr}>${dots}</div>`;
    }

    case 'mobile-home-widget': {
      const percent = Math.max(0, Math.min(100, Math.round(propNum(node, 'percent', 60))));
      const body =
        node.variant === 'progress'
          ? `<p className="text-3xl font-extrabold">${percent}%</p>`
          : node.variant === 'list'
            ? `<ul className="space-y-1 text-xs">${propList(node, 'items')
                .slice(0, 3)
                .map((item) => `<li>• ${esc(item)}</li>`)
                .join('')}</ul>`
            : `<p className="text-xl font-extrabold">${esc(prop(node, 'value', ''))}</p>`;
      return join([
        `${i}<a ${mark} href="#top"${clickAttr} className="flex aspect-square flex-col gap-2 rounded-[22px] ${SURFACE} p-3.5 shadow-md"${styleAttr}>`,
        shown('appName') &&
          `${i}  <span className="text-[10px] font-semibold ${MUTED}">${esc(prop(node, 'appName', ''))}</span>`,
        `${i}  <span className="text-[11px] font-semibold ${MUTED}">${esc(prop(node, 'title', ''))}</span>`,
        `${i}  ${body}`,
        shown('caption') &&
          node.variant !== 'list' &&
          `${i}  <span className="mt-auto text-[11px] ${MUTED}">${esc(prop(node, 'caption', ''))}</span>`,
        `${i}</a>`,
      ]);
    }

    case 'mobile-push-notification': {
      const card = join([
        `${i}  <div className="flex flex-col gap-1 rounded-[18px] ${SURFACE} p-3 shadow-md backdrop-blur">`,
        `${i}    <p className="flex items-center gap-1.5 text-[11px] ${MUTED}"><span className="flex-1 font-semibold">${esc(prop(node, 'appName', ''))}</span>${shown('time') ? esc(prop(node, 'time', '')) : ''}</p>`,
        `${i}    <p className="text-[13px] font-semibold">${esc(prop(node, 'title', ''))}</p>`,
        shown('body') &&
          `${i}    <p className="text-xs ${MUTED}">${esc(prop(node, 'body', ''))}</p>`,
        `${i}  </div>`,
      ]);
      return join([
        `${i}<div ${mark} role="status" className="flex flex-col gap-1.5"${styleAttr}>`,
        card,
        node.variant === 'stack' &&
          `${i}  <div aria-hidden="true" className="mx-auto -mt-3 h-4 w-[92%] rounded-b-2xl border border-t-0 border-[var(--border)] bg-[var(--surface)] opacity-80" />`,
        node.variant === 'actions' &&
          `${i}  <div className="flex gap-1.5"><button type="button" className="flex-1 rounded-[14px] bg-[var(--surface-muted)] py-2 text-xs font-semibold">${esc(prop(node, 'actionSecondary', '나중에'))}</button><button type="button"${clickAttr} className="flex-1 rounded-[14px] ${ACCENT_BG} py-2 text-xs font-semibold">${esc(prop(node, 'actionPrimary', '확인'))}</button></div>`,
        `${i}</div>`,
      ]);
    }

    case 'mobile-filter-sheet': {
      const groups = rows(node, 'items');
      const asList = node.variant === 'list';
      return join([
        `${i}<div ${mark} role="dialog" aria-modal="true" aria-label="${attr(prop(node, 'title', '필터'))}" className="flex flex-col rounded-t-[20px] ${SURFACE} shadow-md"${styleAttr}>`,
        `${i}  <span aria-hidden="true" className="mx-auto mt-2 h-1 w-9 rounded-full bg-[var(--border)]" />`,
        `${i}  <div className="flex items-center justify-between px-4 pt-2 pb-3"><h2 className="text-base font-bold">${esc(prop(node, 'title', '필터'))}</h2>${shown('reset') ? `<button type="button" className="text-xs font-semibold ${MUTED}">${esc(prop(node, 'reset', '초기화'))}</button>` : ''}</div>`,
        ...groups.map(([label, values], gIdx) => {
          const opts = (values ?? '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean);
          const controls = opts
            .map((opt, idx) =>
              asList
                ? `<label className="flex items-center justify-between py-1.5 text-sm">${esc(opt)}<input type="radio" name="filter-${node.markId}-${gIdx}" defaultChecked={${idx === 0}} className="accent-[var(--accent)]" /></label>`
                : `<button type="button" aria-pressed={${idx === 0}} className="rounded-full border px-3 py-1.5 text-xs ${idx === 0 ? `border-[var(--accent)] ${TINT}` : 'border-[var(--border)]'}">${esc(opt)}</button>`,
            )
            .join('');
          return `${i}  <fieldset className="px-4 pb-4"><legend className="mb-2 text-xs font-semibold ${MUTED}">${esc(label)}</legend><div className="${asList ? 'flex flex-col' : 'flex flex-wrap gap-1.5'}">${controls}</div></fieldset>`;
        }),
        node.variant === 'range' &&
          `${i}  <label className="flex flex-col gap-2 px-4 pb-4 text-xs"><span className="flex justify-between"><span className="font-semibold ${MUTED}">${esc(prop(node, 'rangeLabel', '가격'))}</span><span className="font-semibold">${esc(prop(node, 'rangeValue', ''))}</span></span><input type="range" className="accent-[var(--accent)]" /></label>`,
        `${i}  <div className="p-4"><button type="button"${clickAttr} className="h-11 w-full rounded-xl ${ACCENT_BG} text-sm font-bold">${esc(prop(node, 'apply', '결과 보기'))}</button></div>`,
        `${i}</div>`,
      ]);
    }

    case 'mobile-splash': {
      const brand = prop(node, 'brand', '모두 카페');
      const onAccent = node.variant === 'accent';
      return join([
        `${i}<div ${mark} role="img" aria-label="${attr(brand)}" className="relative flex min-h-dvh flex-col items-center justify-center gap-3 ${onAccent ? ACCENT_BG : 'bg-[var(--surface)]'}"${styleAttr}>`,
        node.variant === 'picture' &&
          `${i}  <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[46%] bg-[var(--surface-muted)]" />`,
        `${i}  <span aria-hidden="true" className="relative flex h-16 w-16 items-center justify-center rounded-[18px] text-2xl font-extrabold ${onAccent ? 'bg-[var(--accent-fg)] text-[var(--accent)]' : ACCENT_BG}">${esc(brand.slice(0, 1))}</span>`,
        `${i}  <span className="relative text-xl font-extrabold tracking-tight">${esc(brand)}</span>`,
        shown('tagline') &&
          `${i}  <span className="relative text-xs opacity-80">${esc(prop(node, 'tagline', ''))}</span>`,
        shown('version') &&
          `${i}  <span className="absolute bottom-5 text-[10px] opacity-60">${esc(prop(node, 'version', ''))}</span>`,
        `${i}</div>`,
      ]);
    }

    case 'mobile-profile-header': {
      const name = prop(node, 'name', '김하늘');
      const side = node.variant === 'side';
      return join([
        `${i}<section ${mark} className="overflow-hidden rounded-[var(--radius-md)] ${SURFACE}"${styleAttr}>`,
        node.variant === 'cover' &&
          `${i}  <div aria-hidden="true" className="h-20 bg-[var(--surface-muted)]" />`,
        `${i}  <div className="flex ${side ? 'items-center' : 'flex-col items-center text-center'} gap-3 px-4 ${node.variant === 'cover' ? '-mt-10' : 'pt-4'}">`,
        `${i}    <span aria-hidden="true" className="flex ${side ? 'h-16 w-16' : 'h-20 w-20'} items-center justify-center rounded-full border-4 border-[var(--surface)] text-xl font-bold ${TINT}">${esc(name.slice(0, 1))}</span>`,
        `${i}    <div>`,
        `${i}      <h1 className="text-base font-bold">${esc(name)}</h1>`,
        `${i}      <p className="text-xs ${MUTED}">${esc(prop(node, 'handle', ''))}</p>`,
        shown('bio') && `${i}      <p className="mt-1 text-xs">${esc(prop(node, 'bio', ''))}</p>`,
        `${i}    </div>`,
        `${i}  </div>`,
        shown('stats') &&
          `${i}  <dl className="mt-3 flex divide-x divide-[var(--border)] border-t border-[var(--border)]">${rows(
            node,
            'items',
          )
            .map(
              ([value, label]) =>
                `<div className="flex flex-1 flex-col-reverse items-center py-2"><dt className="text-[11px] ${MUTED}">${esc(label ?? '')}</dt><dd className="text-sm font-bold">${esc(value)}</dd></div>`,
            )
            .join('')}</dl>`,
        shown('action') &&
          `${i}  <div className="px-4 pt-2 pb-3"><a href="#top"${clickAttr} className="flex h-9 items-center justify-center rounded-[10px] ${SURFACE} text-xs font-semibold">${esc(prop(node, 'action', '프로필 수정'))}</a></div>`,
        `${i}</section>`,
      ]);
    }

    case 'mobile-icon-grid': {
      const items = propList(node, 'items');
      const layout =
        node.variant === 'row'
          ? 'flex gap-4 overflow-x-auto'
          : `grid ${node.variant === 'grid-3' ? 'grid-cols-3' : 'grid-cols-4'} gap-y-3`;
      return join([
        `${i}<nav ${mark} aria-label="빠른 메뉴"${styleAttr}>`,
        `${i}  <ul className="${layout}">`,
        ...items.map(
          (label) =>
            `${i}    <li className="${node.variant === 'row' ? 'w-16 shrink-0' : ''}"><a href="#top" ${shown('labels') ? '' : `aria-label="${attr(label)}" `}className="flex flex-col items-center gap-1.5"><span aria-hidden="true" className="h-12 w-12 rounded-2xl ${TINT}" />${shown('labels') ? `<span className="text-[11px]">${esc(label)}</span>` : ''}</a></li>`,
        ),
        `${i}  </ul>`,
        `${i}</nav>`,
      ]);
    }

    case 'mobile-search-suggest': {
      const recent = propList(node, 'items');
      const trending = propList(node, 'options');
      const showRecent = node.variant !== 'ranking';
      const showTrending = node.variant !== 'recent';
      return join([
        `${i}<div ${mark} className="flex flex-col gap-4"${styleAttr}>`,
        showRecent &&
          join([
            `${i}  <section>`,
            `${i}    <div className="flex items-center justify-between"><h2 className="text-sm font-bold">${esc(prop(node, 'recentTitle', '최근 검색'))}</h2>${shown('clear') ? `<button type="button" className="text-xs ${MUTED}">${esc(prop(node, 'clearLabel', '모두 지우기'))}</button>` : ''}</div>`,
            `${i}    <ul className="mt-2 ${node.variant === 'recent' ? 'flex flex-col' : 'flex flex-wrap gap-1.5'}">${recent
              .map(
                (word) =>
                  `<li><button type="button" className="${node.variant === 'recent' ? 'py-1.5 text-sm' : `rounded-full ${SURFACE} px-3 py-1.5 text-xs`}">${esc(word)}</button></li>`,
              )
              .join('')}</ul>`,
            `${i}  </section>`,
          ]),
        showTrending &&
          join([
            `${i}  <section>`,
            `${i}    <h2 className="text-sm font-bold">${esc(prop(node, 'trendingTitle', '인기 검색어'))}</h2>`,
            `${i}    <ol className="mt-2 flex flex-col">${trending
              .map(
                (word, idx) =>
                  `<li className="flex items-center gap-3 py-1 text-sm"><span className="w-4 text-center font-bold ${idx < 3 ? 'text-[var(--accent)]' : MUTED}">${idx + 1}</span>${esc(word)}</li>`,
              )
              .join('')}</ol>`,
            `${i}  </section>`,
          ]),
        `${i}</div>`,
      ]);
    }

    default:
      return null;
  }
}
