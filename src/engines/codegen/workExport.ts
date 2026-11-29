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
const CARD = 'rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)]';
const BTN =
  'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold';
const BTN_PRIMARY =
  'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[var(--accent-fg)]';
const BTN_DANGER =
  'inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--destructive)] bg-[var(--surface)] px-3 py-1.5 text-xs font-semibold text-[var(--destructive)]';
const DANGER_TINT = 'bg-[color-mix(in_srgb,var(--destructive)_10%,transparent)]';
const WARNING_TINT = 'bg-[color-mix(in_srgb,var(--warning)_14%,transparent)]';
const ACCENT_TINT = 'bg-[color-mix(in_srgb,var(--accent)_12%,transparent)]';
const INVERSE = 'bg-[var(--text)] text-[var(--surface)]';

/**
 * Real React + Tailwind output for states and work patterns (bundle D).
 * Returns null for any other component so reactExporter keeps its own handling.
 */
export function renderWorkTsx(node: SandboxNode, ctx: EssentialExportContext): string | null {
  const { indent: i, styleAttr, clickAttr } = ctx;
  const mark = `data-mark="${node.markId}"`;
  const join = (lines: Array<string | false | null | undefined>) =>
    lines.filter((line): line is string => typeof line === 'string').join('\n');
  /** Centred icon + title + body + actions, the shape every empty/error state shares. */
  const statePanel = (opts: {
    role?: string;
    glyph: string;
    title: string;
    body: string;
    actions: string[];
    extra?: string;
  }) =>
    join([
      `${i}<section ${mark}${opts.role ? ` role="${opts.role}"` : ''} className="${CARD} flex flex-col items-center gap-2 px-6 py-10 text-center"${styleAttr}>`,
      `${i}  <span aria-hidden="true" className="flex h-11 w-11 items-center justify-center rounded-full ${ACCENT_TINT} text-[var(--accent)]">${opts.glyph}</span>`,
      `${i}  <h2 className="text-sm font-bold">${esc(opts.title)}</h2>`,
      Boolean(opts.body) && `${i}  <p className="max-w-sm text-xs ${MUTED}">${esc(opts.body)}</p>`,
      opts.extra,
      opts.actions.length > 0 &&
        `${i}  <div className="mt-1 flex flex-wrap justify-center gap-2">${opts.actions.join('')}</div>`,
      `${i}</section>`,
    ]);

  switch (node.componentType) {
    case 'data-bulk-actions': {
      const actions = propList(node, 'items');
      const count = esc(prop(node, 'count', '3'));
      const floating = node.variant === 'floating';
      const compact = node.variant === 'compact';
      return join([
        `${i}<div ${mark} role="toolbar" aria-label="${count}개 선택됨" className="${floating ? `fixed inset-x-0 bottom-6 mx-auto w-fit rounded-[var(--radius-md)] ${INVERSE} shadow-lg` : `rounded-[var(--radius-sm)] ${ACCENT_TINT}`} flex items-center gap-2 px-3 py-2"${styleAttr}>`,
        `${i}  <span className="text-xs font-bold">${count}개 선택됨</span>`,
        ...actions.map((label, idx) => {
          const danger = idx === actions.length - 1;
          return compact
            ? `${i}  <button type="button" aria-label="${attr(label)}" className="h-7 w-7 ${danger ? 'text-[var(--destructive)]' : ''}">${danger ? '🗑' : '⋯'}</button>`
            : `${i}  <button type="button"${danger ? clickAttr : ''} className="${danger ? BTN_DANGER : BTN}">${esc(label)}</button>`;
        }),
        `${i}  <button type="button" className="ml-auto text-xs font-semibold ${floating ? '' : MUTED}">✕${compact ? '' : ` ${esc(prop(node, 'clearLabel', '선택 해제'))}`}</button>`,
        `${i}</div>`,
      ]);
    }

    case 'data-table-empty': {
      const columns = propList(node, 'columns');
      const variant = node.variant;
      const message =
        variant === 'error'
          ? [
              '목록을 불러오지 못했어요',
              '잠시 뒤 다시 시도해 주세요.',
              `<button type="button" className="${BTN_PRIMARY}">↻ 다시 시도</button>`,
            ]
          : variant === 'filtered'
            ? [
                '조건에 맞는 항목이 없어요',
                '걸어 둔 조건을 바꾸거나 모두 지워 보세요.',
                `<button type="button" className="${BTN}">조건 모두 지우기</button>`,
              ]
            : [
                prop(node, 'title', ''),
                prop(node, 'body', ''),
                `<button type="button"${clickAttr} className="${BTN_PRIMARY}">+ ${esc(prop(node, 'cta', '추가하기'))}</button>${prop(node, 'secondary', '') ? `<button type="button" className="${BTN}">${esc(prop(node, 'secondary', ''))}</button>` : ''}`,
              ];
      return join([
        `${i}<div ${mark} className="${CARD} overflow-hidden"${styleAttr}>`,
        `${i}  <table className="w-full text-xs">`,
        `${i}    <thead className="bg-[var(--surface-muted)] text-left ${MUTED}"><tr>${columns.map((c) => `<th scope="col" className="px-4 py-2.5 font-semibold">${esc(c)}</th>`).join('')}</tr></thead>`,
        `${i}    <tbody><tr><td colSpan={${Math.max(1, columns.length)}} className="px-6 py-10 text-center">`,
        `${i}      <p ${variant === 'error' ? 'role="alert" ' : ''}className="text-sm font-bold">${esc(message[0])}</p>`,
        `${i}      <p className="mt-1 ${MUTED}">${esc(message[1])}</p>`,
        `${i}      <div className="mt-3 flex justify-center gap-2">${message[2]}</div>`,
        `${i}    </td></tr></tbody>`,
        `${i}  </table>`,
        `${i}</div>`,
      ]);
    }

    case 'input-error-summary': {
      const errors = propList(node, 'items');
      if (node.variant === 'field') {
        const label = prop(node, 'label', '이메일');
        return join([
          `${i}<label ${mark} className="flex flex-col gap-1 text-xs font-semibold"${styleAttr}>`,
          `${i}  ${esc(label)}`,
          `${i}  <input aria-invalid="true" aria-describedby="${node.markId}-error" defaultValue="${attr(prop(node, 'value', ''))}" className="h-9 rounded-[var(--radius-sm)] border-2 border-[var(--destructive)] bg-[var(--surface)] px-2.5 text-sm font-normal" />`,
          `${i}  <span id="${node.markId}-error" role="alert" className="text-[11px] font-medium text-[var(--destructive)]">${esc(errors[0] ?? '')}</span>`,
          `${i}</label>`,
        ]);
      }
      if (node.variant === 'banner') {
        return `${i}<div ${mark} role="alert" className="flex items-center gap-2.5 border-l-4 border-[var(--destructive)] ${DANGER_TINT} px-3.5 py-2.5 text-xs"${styleAttr}><strong>${esc(prop(node, 'title', ''))}</strong><span className="${MUTED}">${errors.length}개 칸을 고쳐야 해요</span></div>`;
      }
      return join([
        `${i}<div ${mark} role="alert" tabIndex={-1} className="rounded-[var(--radius-sm)] border-l-4 border-[var(--destructive)] ${DANGER_TINT} p-3.5"${styleAttr}>`,
        `${i}  <h2 className="text-sm font-bold">${esc(prop(node, 'title', ''))}</h2>`,
        `${i}  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-[var(--destructive)]">${errors.map((e, idx) => `<li><a href="#field-${idx + 1}" className="underline underline-offset-2">${esc(e)}</a></li>`).join('')}</ul>`,
        `${i}</div>`,
      ]);
    }

    case 'overlay-page-loading': {
      const label = prop(node, 'text', '불러오는 중이에요');
      if (node.variant === 'skeleton') {
        const bar = (w: string) =>
          `<span className="block h-2.5 ${w} animate-pulse rounded bg-[var(--surface-muted)]" />`;
        return join([
          `${i}<div ${mark} aria-busy="true" aria-label="${attr(label)}" className="${CARD} flex flex-col gap-4 p-5"${styleAttr}>`,
          `${i}  <div className="flex items-center gap-3"><span className="h-10 w-10 animate-pulse rounded-full bg-[var(--surface-muted)]" /><div className="flex flex-1 flex-col gap-2">${bar('w-2/5')}${bar('w-1/4')}</div></div>`,
          `${i}  <div className="grid grid-cols-3 gap-3">${[0, 1, 2].map(() => '<span className="h-24 animate-pulse rounded-lg bg-[var(--surface-muted)]" />').join('')}</div>`,
          `${i}  ${bar('w-11/12')}`,
          `${i}</div>`,
        ]);
      }
      if (node.variant === 'progress') {
        const percent = Math.max(0, Math.min(100, Math.round(propNum(node, 'percent', 64))));
        return `${i}<div ${mark} aria-busy="true" className="${CARD} flex flex-col gap-2 p-8"${styleAttr}><div className="flex justify-between text-xs"><span>${esc(label)}</span><span className="font-mono">${percent}%</span></div><div role="progressbar" aria-valuenow={${percent}} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded-full bg-[var(--surface-muted)]"><span className="block h-full rounded-full bg-[var(--accent)]" style={{ width: '${percent}%' }} /></div></div>`;
      }
      return `${i}<div ${mark} role="status" aria-busy="true" className="${CARD} flex flex-col items-center justify-center gap-3 p-10"${styleAttr}><span aria-hidden="true" className="h-9 w-9 animate-spin rounded-full border-[3px] border-[var(--surface-muted)] border-t-[var(--accent)]" /><span className="text-xs ${MUTED}">${esc(label)}</span></div>`;
    }

    case 'overlay-offline': {
      const title = prop(node, 'title', '');
      const cta = `<button type="button" onClick={() => window.location.reload()} className="${node.variant === 'screen' ? BTN_PRIMARY : 'text-xs font-semibold underline underline-offset-2'}">${esc(prop(node, 'cta', '다시 시도'))}</button>`;
      if (node.variant === 'screen') {
        return statePanel({
          role: 'alert',
          glyph: '⚠',
          title,
          body: prop(node, 'body', ''),
          actions: [cta],
        });
      }
      const tone =
        node.variant === 'toast'
          ? `fixed bottom-6 left-1/2 -translate-x-1/2 rounded-[var(--radius-md)] ${INVERSE} shadow-lg`
          : `rounded-[var(--radius-sm)] ${WARNING_TINT}`;
      return `${i}<div ${mark} role="alert" className="${tone} flex items-center gap-2.5 px-3.5 py-2.5 text-xs"${styleAttr}><strong>${esc(title)}</strong>${node.variant === 'banner' ? `<span className="hidden flex-1 sm:inline ${MUTED}">${esc(prop(node, 'body', ''))}</span>` : ''}${cta}</div>`;
    }

    case 'overlay-no-results': {
      const suggestions = propList(node, 'options');
      return statePanel({
        role: 'status',
        glyph: '⌕',
        title: `"${prop(node, 'query', '')}" ${prop(node, 'title', '검색 결과가 없어요')}`,
        body: prop(node, 'body', ''),
        actions:
          node.variant === 'reset'
            ? [
                `<button type="button"${clickAttr} className="${BTN}">↻ ${esc(prop(node, 'cta', '조건 초기화'))}</button>`,
              ]
            : [],
        extra:
          node.variant === 'suggestions' && suggestions.length > 0
            ? `${i}  <ul aria-label="추천 검색어" className="flex flex-wrap justify-center gap-1.5">${suggestions.map((s) => `<li><button type="button" className="rounded-full border border-[var(--border)] px-2.5 py-1 text-xs text-[var(--accent)]">${esc(s)}</button></li>`).join('')}</ul>`
            : undefined,
      });
    }

    case 'overlay-no-access': {
      const login = node.variant === 'login';
      const actions = [
        login
          ? `<a href="/login"${clickAttr} className="${BTN_PRIMARY}">로그인</a>`
          : node.variant === 'request'
            ? `<button type="button"${clickAttr} className="${BTN_PRIMARY}">${esc(prop(node, 'cta', '권한 요청하기'))}</button>`
            : '',
        `<a href="/" className="${BTN}">${esc(prop(node, 'secondary', '홈으로 가기'))}</a>`,
      ].filter(Boolean);
      return statePanel({
        glyph: login ? '→' : '🔒',
        title: login ? '로그인이 필요해요' : prop(node, 'title', ''),
        body: login ? '로그인하면 이어서 볼 수 있어요.' : prop(node, 'body', ''),
        actions,
        extra:
          node.variant === 'request'
            ? `${i}  <p className="text-[11px] ${MUTED}">${esc(prop(node, 'owner', ''))}</p>`
            : undefined,
      });
    }

    case 'overlay-upload-dialog': {
      const files = rows(node, 'items');
      const body =
        node.variant === 'dropzone'
          ? `${i}  <label className="flex flex-col items-center gap-2 rounded-[var(--radius-sm)] border-2 border-dashed border-[var(--accent)] ${ACCENT_TINT} px-4 py-10 text-center"><span className="text-sm font-semibold">여기에 파일을 놓으세요</span><span className="text-[11px] ${MUTED}">${esc(prop(node, 'hint', ''))}</span><input type="file" multiple className="sr-only" /></label>`
          : `${i}  <ul className="flex flex-col gap-2">${files
              .map(([name, size, pct]) => {
                const p =
                  node.variant === 'done' ? 100 : Math.max(0, Math.min(100, Number(pct) || 0));
                return `<li className="rounded-[var(--radius-sm)] bg-[var(--surface-muted)] p-2.5"><div className="flex justify-between text-xs"><span className="font-medium">${esc(name)}</span><span className="${MUTED}">${p >= 100 ? esc(size ?? '') : `${p}%`}</span></div><progress value={${p}} max={100} aria-label="${attr(name)} 올리는 중" className="mt-1 h-1.5 w-full accent-[var(--accent)]" /></li>`;
              })
              .join('')}</ul>`;
      return join([
        `${i}<div ${mark} role="dialog" aria-modal="true" aria-labelledby="${node.markId}-title" className="${CARD} flex flex-col gap-3 p-4 shadow-lg"${styleAttr}>`,
        `${i}  <h2 id="${node.markId}-title" className="text-sm font-bold">${esc(prop(node, 'title', '파일 올리기'))}</h2>`,
        body,
        `${i}  <div className="flex justify-end gap-2"><button type="button" className="${BTN}">${esc(prop(node, 'cancel', '취소'))}</button><button type="button"${clickAttr} className="${BTN_PRIMARY}">${esc(prop(node, 'cta', '완료'))}</button></div>`,
        `${i}</div>`,
      ]);
    }

    case 'overlay-notification-popover': {
      const items = rows(node, 'items');
      const unread = Math.max(0, Math.min(items.length, Math.round(propNum(node, 'unread', 2))));
      const empty = node.variant === 'empty';
      return join([
        `${i}<div ${mark} role="dialog" aria-label="${attr(prop(node, 'title', '알림'))}" className="${CARD} w-full overflow-hidden shadow-lg"${styleAttr}>`,
        `${i}  <div className="flex items-center justify-between border-b border-[var(--border)] px-4 py-3"><h2 className="text-sm font-bold">${esc(prop(node, 'title', '알림'))}${!empty && unread ? ` <span className="rounded-full bg-[var(--accent)] px-1.5 text-[10px] text-[var(--accent-fg)]">${unread}</span>` : ''}</h2>${empty ? '' : `<button type="button" className="text-[11px] font-semibold text-[var(--accent)]">${esc(prop(node, 'markAll', '모두 읽음'))}</button>`}</div>`,
        node.variant === 'tabs' &&
          `${i}  <div role="tablist" className="flex gap-4 border-b border-[var(--border)] px-4 text-xs">${['전체', '나를 언급', '승인'].map((t, idx) => `<button type="button" role="tab" aria-selected={${idx === 0}} className="border-b-2 py-2 font-semibold ${idx === 0 ? 'border-[var(--accent)]' : `border-transparent ${MUTED}`}">${t}</button>`).join('')}</div>`,
        empty
          ? `${i}  <p className="px-4 py-10 text-center text-sm ${MUTED}">${esc(prop(node, 'emptyText', '새 알림이 없어요'))}</p>`
          : `${i}  <ul>${items.map(([t, time], idx) => `<li className="border-b border-[var(--border)] px-4 py-2.5 ${idx < unread ? ACCENT_TINT : ''}"><a href="#top" className="flex flex-col"><span className="text-xs${idx < unread ? ' font-semibold' : ''}">${esc(t)}</span><span className="text-[10px] ${MUTED}">${esc(time ?? '')}</span></a></li>`).join('')}</ul>`,
        `${i}</div>`,
      ]);
    }

    case 'nav-user-menu': {
      const name = prop(node, 'name', '김하늘');
      const items = propList(node, 'items');
      if (node.variant === 'compact') {
        return `${i}<button ${mark} type="button" aria-haspopup="menu" className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5"${styleAttr}><span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-full ${ACCENT_TINT} text-sm font-bold text-[var(--accent)]">${esc(name.slice(0, 1))}</span><span className="text-sm font-semibold">${esc(name)}</span>▾</button>`;
      }
      return join([
        `${i}<div ${mark} role="menu" aria-label="내 계정" className="${CARD} w-64 overflow-hidden shadow-lg"${styleAttr}>`,
        `${i}  <div className="border-b border-[var(--border)] px-3.5 py-3"><p className="text-sm font-bold">${esc(name)}</p><p className="text-[11px] ${MUTED}">${esc(prop(node, 'email', ''))}</p></div>`,
        node.variant === 'workspace' &&
          `${i}  <button type="button" role="menuitem" className="flex w-full items-center justify-between border-b border-[var(--border)] px-3.5 py-2 text-xs"><span className="font-semibold">${esc(prop(node, 'workspace', ''))}</span><span className="text-[var(--accent)]">바꾸기</span></button>`,
        ...items.map((label, idx) =>
          idx === items.length - 1
            ? `${i}  <button type="button" role="menuitem"${clickAttr} className="w-full border-t border-[var(--border)] px-3.5 py-2 text-left text-[13px] text-[var(--destructive)]">${esc(label)}</button>`
            : `${i}  <a href="#top" role="menuitem" className="block px-3.5 py-2 text-[13px] hover:bg-[var(--surface-muted)]">${esc(label)}</a>`,
        ),
        `${i}</div>`,
      ]);
    }

    case 'nav-language-switcher': {
      const options = propList(node, 'options');
      const current = prop(node, 'current', options[0] ?? '');
      const langOf = (label: string) =>
        /English/.test(label) ? 'en' : /日本/.test(label) ? 'ja' : /中文/.test(label) ? 'zh' : 'ko';
      if (node.variant === 'inline') {
        return `${i}<nav ${mark} aria-label="언어" className="flex items-center gap-1 text-xs"${styleAttr}>${options.map((o) => `<a href="#top" lang="${langOf(o)}" hrefLang="${langOf(o)}"${o === current ? ' aria-current="true"' : ''} className="px-1 font-semibold ${o === current ? 'text-[var(--accent)]' : MUTED}">${esc(o)}</a>`).join('<span aria-hidden="true">|</span>')}</nav>`;
      }
      return `${i}<label ${mark} className="inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5 text-xs font-semibold"${styleAttr}><span aria-hidden="true">🌐</span><span className="sr-only">언어</span><select defaultValue="${attr(current)}" className="bg-transparent">${options.map((o) => `<option value="${attr(o)}" lang="${langOf(o)}">${esc(node.variant === 'button' ? o.slice(0, 2) : o)}</option>`).join('')}</select></label>`;
    }

    case 'input-date-range-presets': {
      const options = propList(node, 'options');
      const current = prop(node, 'current', options[0] ?? '');
      const value = esc(prop(node, 'value', ''));
      if (node.variant === 'compact') {
        return `${i}<button ${mark} type="button" aria-haspopup="dialog" className="${BTN}"${styleAttr}>📅 ${esc(current)} <span className="font-mono ${MUTED}">${value}</span> ▾</button>`;
      }
      const presets = options
        .map(
          (o) =>
            `<button type="button" aria-pressed={${o === current}} className="${node.variant === 'sidebar' ? 'w-full rounded px-2 py-1 text-left' : 'rounded-full border px-2.5 py-1'} text-xs ${o === current ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]' : 'border-[var(--border)]'}">${esc(o)}</button>`,
        )
        .join('');
      if (node.variant === 'sidebar') {
        return `${i}<div ${mark} className="${CARD} flex shadow-lg"${styleAttr}><div className="flex w-36 flex-col gap-0.5 border-r border-[var(--border)] p-1.5">${presets}</div><div className="flex-1 p-3"><p className="font-mono text-xs">${value}</p>{/* 달력 두 달을 나란히 두세요 */}</div></div>`;
      }
      return `${i}<fieldset ${mark} className="flex flex-col gap-1.5"${styleAttr}><legend className="flex w-full items-center justify-between text-xs font-semibold">${esc(prop(node, 'label', '기간'))}<span className="font-mono font-normal">${value}</span></legend><div className="flex flex-wrap gap-1.5">${presets}</div></fieldset>`;
    }

    case 'data-filter-builder': {
      const conditions = rows(node, 'items');
      if (node.variant === 'compact') {
        return `${i}<button ${mark} type="button" aria-haspopup="dialog" className="${BTN}"${styleAttr}>⚲ <span className="max-w-xs truncate font-normal">${esc(conditions.map(([f, op, v]) => `${f} ${op} ${v}`).join(' · '))}</span><span className="rounded-full bg-[var(--accent)] px-1.5 text-[10px] text-[var(--accent-fg)]">${conditions.length}</span></button>`;
      }
      if (node.variant === 'chips') {
        return `${i}<div ${mark} className="flex flex-wrap items-center gap-1.5"${styleAttr}>${conditions.map(([f, op, v]) => `<span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] px-2.5 py-1 text-xs"><span className="${MUTED}">${esc(`${f} ${op}`)}</span><strong>${esc(v ?? '')}</strong><button type="button" aria-label="${attr(`${f} 조건 지우기`)}">✕</button></span>`).join('')}<button type="button" className="text-xs font-semibold text-[var(--accent)]">+ ${esc(prop(node, 'addLabel', '조건 추가'))}</button></div>`;
      }
      const select = (value: string, label: string) =>
        `<select aria-label="${label}" defaultValue="${attr(value)}" className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-2 py-1.5"><option>${esc(value)}</option></select>`;
      return join([
        `${i}<fieldset ${mark} className="${CARD} flex flex-col gap-2 p-3 text-xs"${styleAttr}>`,
        `${i}  <legend className="font-semibold ${MUTED}">${esc(prop(node, 'matchLabel', ''))}</legend>`,
        ...conditions.map(
          ([f, op, v]) =>
            `${i}  <div className="flex items-center gap-1.5">${select(f, '항목')}${select(op ?? '', '비교')}<input aria-label="값" defaultValue="${attr(v ?? '')}" className="min-w-0 flex-1 rounded-[var(--radius-sm)] border border-[var(--border)] px-2 py-1.5" /><button type="button" aria-label="조건 지우기">✕</button></div>`,
        ),
        `${i}  <div className="flex items-center justify-between"><button type="button" className="font-semibold text-[var(--accent)]">+ ${esc(prop(node, 'addLabel', '조건 추가'))}</button><button type="button"${clickAttr} className="${BTN_PRIMARY}">${esc(prop(node, 'apply', '적용'))}</button></div>`,
        `${i}</fieldset>`,
      ]);
    }

    case 'overlay-unsaved-bar': {
      const save = esc(prop(node, 'save', '저장'));
      const discard = esc(prop(node, 'discard', '되돌리기'));
      if (node.variant === 'dialog') {
        return `${i}<div ${mark} role="alertdialog" aria-modal="true" aria-labelledby="${node.markId}-title" className="${CARD} flex flex-col gap-2 p-4 shadow-lg"${styleAttr}><h2 id="${node.markId}-title" className="text-sm font-bold">${esc(prop(node, 'title', ''))}</h2><p className="text-xs ${MUTED}">${esc(prop(node, 'text', ''))}</p><div className="mt-2 flex justify-end gap-2"><button type="button" className="${BTN_DANGER}">${discard}</button><button type="button"${clickAttr} className="${BTN_PRIMARY}">${save}</button></div></div>`;
      }
      const tone =
        node.variant === 'top'
          ? `rounded-[var(--radius-sm)] ${WARNING_TINT}`
          : `fixed inset-x-0 bottom-6 mx-auto w-fit rounded-[var(--radius-md)] ${INVERSE} shadow-lg`;
      return `${i}<div ${mark} role="status" className="${tone} flex items-center gap-2.5 px-3.5 py-2"${styleAttr}><span className="text-xs font-semibold">${esc(prop(node, 'text', ''))}</span><button type="button" className="px-2.5 py-1.5 text-xs font-semibold">${discard}</button><button type="button"${clickAttr} className="${BTN_PRIMARY}">${save}</button></div>`;
    }

    case 'data-version-history': {
      const versions = rows(node, 'items');
      if (node.variant === 'compare') {
        const [what, who, when] = versions[1] ?? versions[0] ?? ['', '', ''];
        return join([
          `${i}<section ${mark} className="${CARD} flex flex-col gap-2.5 p-3.5"${styleAttr}>`,
          `${i}  <h3 className="text-sm font-bold">${esc(what)}</h3>`,
          `${i}  <p className="text-[11px] ${MUTED}">${esc(`${who} · ${when}`)}</p>`,
          `${i}  <del className="rounded px-2 py-1 font-mono text-xs ${DANGER_TINT} text-[var(--destructive)]">− ${esc(prop(node, 'before', ''))}</del>`,
          `${i}  <ins className="rounded bg-[color-mix(in_srgb,var(--success)_14%,transparent)] px-2 py-1 font-mono text-xs text-[var(--success)] no-underline">+ ${esc(prop(node, 'after', ''))}</ins>`,
          `${i}  <button type="button"${clickAttr} className="${BTN} self-start">↺ ${esc(prop(node, 'restore', '되돌리기'))}</button>`,
          `${i}</section>`,
        ]);
      }
      return join([
        `${i}<ol ${mark} className="${CARD} flex flex-col p-3 ${node.variant === 'timeline' ? 'border-l-2' : 'divide-y divide-[var(--border)]'}"${styleAttr}>`,
        ...versions.map(
          ([what, who, when], idx) =>
            `${i}  <li className="flex items-start justify-between gap-2 py-1.5"><div><p className="text-xs ${idx === 0 ? 'font-bold' : 'font-medium'}">${esc(what)}</p><p className="text-[11px] ${MUTED}"><span>${esc(who ?? '')}</span> · <time>${esc(when ?? '')}</time></p></div>${idx === 1 ? `<button type="button"${clickAttr} className="text-[11px] font-semibold text-[var(--accent)]">${esc(prop(node, 'restore', '되돌리기'))}</button>` : ''}</li>`,
        ),
        `${i}</ol>`,
      ]);
    }

    case 'data-activity-log': {
      const events = rows(node, 'items');
      if (node.variant === 'table') {
        const cols = propList(node, 'columns');
        return join([
          `${i}<table ${mark} className="${CARD} w-full overflow-hidden text-xs"${styleAttr}>`,
          `${i}  <thead className="bg-[var(--surface-muted)] text-left ${MUTED}"><tr>${cols
            .slice(0, 4)
            .map((c) => `<th scope="col" className="px-3 py-2 font-semibold">${esc(c)}</th>`)
            .join('')}</tr></thead>`,
          `${i}  <tbody className="divide-y divide-[var(--border)]">${events.map(([who, what, target, when]) => `<tr><td className="px-3 py-2 font-semibold">${esc(who)}</td><td className="px-3 py-2">${esc(what ?? '')}</td><td className="px-3 py-2 ${MUTED}">${esc(target ?? '')}</td><td className="px-3 py-2 ${MUTED}"><time>${esc(when ?? '')}</time></td></tr>`).join('')}</tbody>`,
          `${i}</table>`,
        ]);
      }
      return join([
        `${i}<ul ${mark} className="${node.variant === 'compact' ? 'divide-y divide-[var(--border)]' : `${CARD} p-3`} flex flex-col"${styleAttr}>`,
        ...events.map(
          ([who, what, target, when]) =>
            `${i}  <li className="flex items-center gap-2.5 py-1.5 text-xs"><span className="flex-1"><strong>${esc(who)}</strong> ${esc(what ?? '')} · <strong className="text-[var(--accent)]">${esc(target ?? '')}</strong></span><time className="text-[10px] ${MUTED}">${esc(when ?? '')}</time></li>`,
        ),
        `${i}</ul>`,
      ]);
    }

    default:
      return null;
  }
}
