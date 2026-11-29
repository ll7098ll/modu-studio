import { type InferredLayoutNode, inferArtboardLayout } from '@/engines/layout-inference/xyCut';
import { getItemCountControls } from '@/engines/sandbox/itemCount';
import type { ArtboardDocument, SandboxNode, ScreenFlowEdge, StudioProject } from '@/types/studio';
import { renderEssentialTsx } from './essentialExport';
import { renderLandingTsx } from './landingExport';
import { renderMobileTsx } from './mobileExport';
import { renderWorkTsx } from './workExport';

export interface GeneratedFileEntry {
  path: string;
  language: 'tsx' | 'css' | 'json' | 'html' | 'md';
  content: string;
}

function toPascalName(raw: string, fallbackIndex: number): string {
  const ascii = raw
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join('');
  if (ascii && /^[A-Za-z]/.test(ascii)) return `${ascii}Page`;
  return `Screen${fallbackIndex + 1}Page`;
}

function escJsx(text: string): string {
  return text.replace(/[{}<>]/g, (ch) =>
    ch === '{' ? '&#123;' : ch === '}' ? '&#125;' : ch === '<' ? '&lt;' : '&gt;',
  );
}

function propStr(node: SandboxNode, key: string, fb: string): string {
  const v = node.props[key];
  return typeof v === 'string' && v.trim() ? v.trim() : fb;
}

function buildInlineStyleAttr(node: SandboxNode): string {
  const ov = node.styleOverride;
  if (!ov || Object.keys(ov).length === 0) return '';
  const entries: string[] = [];
  if (ov.fontSize) entries.push(`fontSize: '${ov.fontSize}px'`);
  if (ov.fontWeight) entries.push(`fontWeight: ${ov.fontWeight}`);
  if (ov.textAlign) entries.push(`textAlign: '${ov.textAlign}'`);
  if (ov.textColor) entries.push(`color: '${ov.textColor}'`);
  if (ov.backgroundColor) entries.push(`backgroundColor: '${ov.backgroundColor}'`);
  if (ov.borderColor) entries.push(`borderColor: '${ov.borderColor}'`);
  if (ov.borderRadius !== undefined) entries.push(`borderRadius: '${ov.borderRadius}px'`);
  if (ov.padding !== undefined) entries.push(`padding: '${ov.padding}px'`);
  if (entries.length === 0) return '';
  return ` style={{ ${entries.join(', ')} }}`;
}

function renderNodeTsx(
  node: SandboxNode,
  outgoingFlow: ScreenFlowEdge | undefined,
  targetRoute: string | undefined,
  indent: string,
): string {
  const styleAttr = buildInlineStyleAttr(node);
  const clickAttr =
    outgoingFlow && targetRoute ? ` onClick={() => onNavigate('${targetRoute}')}` : '';
  const clickableCls =
    outgoingFlow && targetRoute
      ? ' cursor-pointer hover:ring-2 hover:ring-[var(--accent)] transition'
      : '';
  const counts = getItemCountControls(node);
  const primaryCount = counts[0]?.count;

  const bundleCtx = { indent, styleAttr, clickAttr };
  const bundled =
    renderEssentialTsx(node, bundleCtx) ??
    renderLandingTsx(node, bundleCtx) ??
    renderMobileTsx(node, bundleCtx) ??
    renderWorkTsx(node, bundleCtx);
  if (bundled !== null) return bundled;

  switch (node.componentType) {
    /* =========================== NAVIGATION =========================== */
    case 'nav-top-bar': {
      const brand = escJsx(propStr(node, 'brand', 'Modu'));
      const links = propStr(node, 'links', '대시보드,프로젝트,분석,설정')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const cta = escJsx(propStr(node, 'cta', '시작하기'));
      return `${indent}<header data-mark="${node.markId}" className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-6 py-3.5"${styleAttr}>
${indent}  <div className="flex items-center gap-6">
${indent}    <span className="text-sm font-bold tracking-tight">${brand}</span>
${indent}    <nav className="hidden md:flex items-center gap-5 text-xs font-medium text-[var(--text-muted)]">
${links.map((l) => `${indent}      <a href="#top" className="hover:text-[var(--text)]">${escJsx(l)}</a>`).join('\n')}
${indent}    </nav>
${indent}  </div>
${indent}  <button type="button"${clickAttr} className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-fg)] hover:opacity-90">
${indent}    ${cta}
${indent}  </button>
${indent}</header>`;
    }

    case 'nav-announcement-strip': {
      const badge = escJsx(propStr(node, 'badge', 'NEW'));
      const text = escJsx(
        propStr(node, 'text', '새로운 기능이 출시되었습니다. 지금 바로 확인해 보세요.'),
      );
      const cta = escJsx(propStr(node, 'cta', '자세히 보기 →'));
      return `${indent}<div data-mark="${node.markId}" className="flex flex-wrap items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--accent)] px-4 py-2 text-xs text-[var(--accent-fg)]"${styleAttr}>
${indent}  <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold">${badge}</span>
${indent}  <span className="font-medium">${text}</span>
${indent}  <button type="button"${clickAttr} className="font-bold underline underline-offset-2">${cta}</button>
${indent}</div>`;
    }

    case 'nav-sidebar': {
      const ws = escJsx(propStr(node, 'workspace', 'Workspace'));
      const items = propStr(node, 'items', '홈,분석,고객,설정')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return `${indent}<aside data-mark="${node.markId}" className="flex flex-col gap-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4"${styleAttr}>
${indent}  <div className="rounded-[var(--radius-sm)] bg-[var(--surface-muted)] px-3 py-2 text-xs font-bold">${ws}</div>
${indent}  <nav className="space-y-1 text-xs">
${items.map((it, i) => `${indent}    <button type="button" className="flex w-full items-center rounded-[var(--radius-sm)] px-3 py-2 text-left font-medium ${i === 0 ? 'bg-[var(--surface-muted)] text-[var(--accent)] font-semibold' : 'text-[var(--text-muted)] hover:bg-[var(--surface-muted)]'}">${escJsx(it)}</button>`).join('\n')}
${indent}  </nav>
${indent}</aside>`;
    }

    case 'nav-icon-rail': {
      const items = propStr(node, 'items', '홈,분석,메시지,팀,설정')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return `${indent}<aside data-mark="${node.markId}" className="flex flex-col items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-2"${styleAttr}>
${items.map((it, i) => `${indent}  <button type="button" title="${escJsx(it)}" className="flex h-10 w-10 items-center justify-center rounded-[var(--radius-sm)] text-[10px] font-bold ${i === 0 ? 'bg-[var(--accent)] text-[var(--accent-fg)]' : 'bg-[var(--surface-muted)] text-[var(--text-muted)]'}">${escJsx(it.slice(0, 2))}</button>`).join('\n')}
${indent}</aside>`;
    }

    case 'nav-mobile-header': {
      const title = escJsx(propStr(node, 'title', 'Modu App'));
      const action = escJsx(propStr(node, 'action', '알림'));
      return `${indent}<header data-mark="${node.markId}" className="flex h-14 items-center justify-between border-b border-[var(--border)] bg-[var(--surface)] px-4"${styleAttr}>
${indent}  <button type="button" className="text-xs font-semibold text-[var(--text-muted)]">←</button>
${indent}  <h1 className="text-sm font-bold">${title}</h1>
${indent}  <button type="button"${clickAttr} className="text-xs font-semibold text-[var(--accent)]">${action}</button>
${indent}</header>`;
    }

    case 'nav-bottom-tabs': {
      const tabs = propStr(node, 'tabs', '홈,탐색,알림,마이')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return `${indent}<nav data-mark="${node.markId}" className="grid grid-cols-${Math.max(2, Math.min(5, tabs.length))} border-t border-[var(--border)] bg-[var(--surface)] py-2 text-center text-[11px]"${styleAttr}>
${tabs.map((t, i) => `${indent}  <button type="button"${i === 1 ? clickAttr : ''} className="flex flex-col items-center gap-0.5 py-1 ${i === 0 ? 'font-bold text-[var(--accent)]' : 'text-[var(--text-muted)]'}"><span>${escJsx(t)}</span></button>`).join('\n')}
${indent}</nav>`;
    }

    case 'nav-page-header': {
      const bc = escJsx(propStr(node, 'breadcrumb', '홈 / 워크스페이스'));
      const title = escJsx(propStr(node, 'title', node.name));
      const sub = escJsx(propStr(node, 'subtitle', '핵심 현황과 최근 변경 이력을 확인하세요.'));
      return `${indent}<div data-mark="${node.markId}" className="flex flex-col justify-between gap-2 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-end"${styleAttr}>
${indent}  <div>
${indent}    <div className="text-[11px] font-medium text-[var(--text-muted)]">${bc}</div>
${indent}    <h1 className="mt-0.5 text-xl font-extrabold tracking-tight">${title}</h1>
${indent}    <p className="mt-1 text-xs text-[var(--text-muted)]">${sub}</p>
${indent}  </div>
${indent}  <button type="button"${clickAttr} className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-fg)]">새로 만들기</button>
${indent}</div>`;
    }

    case 'nav-tabs':
    case 'nav-filter-bar': {
      const items = propStr(node, 'tabs', propStr(node, 'filters', '전체,인기순,최신순,완료됨'))
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return `${indent}<div data-mark="${node.markId}" className="flex flex-wrap items-center gap-1.5 border-b border-[var(--border)] pb-2"${styleAttr}>
${items.map((it, i) => `${indent}  <button type="button" className="rounded-full px-3 py-1 text-xs font-semibold ${i === 0 ? 'bg-[var(--accent)] text-[var(--accent-fg)]' : 'bg-[var(--surface-muted)] text-[var(--text-muted)]'}">${escJsx(it)}</button>`).join('\n')}
${indent}</div>`;
    }

    case 'nav-stepper': {
      const steps = propStr(node, 'steps', '정보 입력,확인,결제,완료')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return `${indent}<ol data-mark="${node.markId}" className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-xs"${styleAttr}>
${steps.map((s, i) => `${indent}  <li className="flex items-center gap-2 ${i === 0 ? 'font-bold text-[var(--accent)]' : 'text-[var(--text-muted)]'}"><span className="flex h-5 w-5 items-center justify-center rounded-full border border-current text-[10px]">${i + 1}</span><span>${escJsx(s)}</span></li>`).join('\n')}
${indent}</ol>`;
    }

    /* =========================== MARKETING & HERO =========================== */
    case 'mkt-hero-centered':
    case 'mkt-hero-split': {
      const eyebrow = escJsx(propStr(node, 'eyebrow', 'NEW RELEASE'));
      const headline = escJsx(propStr(node, 'headline', '시각적으로 설계하고 빠르게 출시하세요'));
      const sub = escJsx(
        propStr(
          node,
          'subtitle',
          propStr(node, 'subcopy', '팀 전체의 UI/UX 설계부터 프로덕션 코드까지 하나로 연결합니다.'),
        ),
      );
      const cta = escJsx(propStr(node, 'primaryCta', '무료로 시작하기'));
      const secCta = escJsx(propStr(node, 'secondaryCta', '데모 보기'));
      const isSplit = node.componentType === 'mkt-hero-split';
      if (isSplit) {
        return `${indent}<section data-mark="${node.markId}" className="grid items-center gap-8 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-8 md:grid-cols-2"${styleAttr}>
${indent}  <div className="space-y-4">
${indent}    <span className="inline-block rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">${eyebrow}</span>
${indent}    <h1 className="text-3xl font-extrabold tracking-tight">${headline}</h1>
${indent}    <p className="text-sm leading-relaxed text-[var(--text-muted)]">${sub}</p>
${indent}    <div className="flex flex-wrap gap-2.5 pt-1">
${indent}      <button type="button"${clickAttr} className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[var(--accent-fg)] hover:opacity-90">${cta}</button>
${indent}      <button type="button" className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold">${secCta}</button>
${indent}    </div>
${indent}  </div>
${indent}  <div className="flex aspect-[4/3] items-center justify-center rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-muted)] text-xs font-medium text-[var(--text-muted)]">Hero Preview Visual</div>
${indent}</section>`;
      }
      return `${indent}<section data-mark="${node.markId}" className="flex flex-col items-center justify-center gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] px-8 py-12 text-center"${styleAttr}>
${indent}  <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">${eyebrow}</span>
${indent}  <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight">${headline}</h1>
${indent}  <p className="max-w-xl text-sm text-[var(--text-muted)]">${sub}</p>
${indent}  <div className="mt-2 flex gap-2.5">
${indent}    <button type="button"${clickAttr} className="rounded-[var(--radius-sm)] bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[var(--accent-fg)] hover:opacity-90">${cta}</button>
${indent}    <button type="button" className="rounded-[var(--radius-sm)] border border-[var(--border)] px-4 py-2.5 text-xs font-semibold">${secCta}</button>
${indent}  </div>
${indent}</section>`;
    }

    case 'mkt-feature-bento': {
      const title = escJsx(propStr(node, 'title', '핵심 기능 한눈에 보기'));
      const count = Math.max(2, Math.min(6, primaryCount ?? 3));
      const cards = [
        '자동화 워크플로우',
        '실시간 팀 협업',
        '보안 · 권한 제어',
        '원클릭 분석 리포트',
        '다국어 · 반응형',
        'API · 웹훅 확장',
      ].slice(0, count);
      return `${indent}<section data-mark="${node.markId}" className="space-y-4"${styleAttr}>
${indent}  <h2 className="text-lg font-extrabold tracking-tight">${title}</h2>
${indent}  <div className="grid gap-4 md:grid-cols-3">
${cards.map((c) => `${indent}    <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-5"><div className="text-sm font-bold">${escJsx(c)}</div><p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">실무 팀이 바로 적용할 수 있도록 검증된 표준 구조로 설계되었습니다.</p></div>`).join('\n')}
${indent}  </div>
${indent}</section>`;
    }

    case 'mkt-pricing':
    case 'mkt-pricing-calculator': {
      const title = escJsx(propStr(node, 'title', '투명하고 합리적인 요금제'));
      const tiers = [
        { name: 'Starter', price: '₩0', desc: '개인 · 초기 테스트용' },
        { name: 'Pro', price: '₩29,000/월', desc: '성장하는 실무 팀 추천', popular: true },
        { name: 'Enterprise', price: '맞춤 견적', desc: '전담 보안 · SSO · SLA' },
      ];
      return `${indent}<section data-mark="${node.markId}" className="space-y-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6"${styleAttr}>
${indent}  <h2 className="text-center text-lg font-extrabold">${title}</h2>
${indent}  <div className="grid gap-4 md:grid-cols-3">
${tiers
  .map(
    (
      t,
    ) => `${indent}    <div className="flex flex-col justify-between rounded-[var(--radius-md)] border ${t.popular ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]' : 'border-[var(--border)]'} bg-[var(--bg)] p-5">
${indent}      <div>
${indent}        <div className="text-xs font-bold text-[var(--text-muted)]">${t.name}</div>
${indent}        <div className="mt-1 font-mono text-2xl font-extrabold">${t.price}</div>
${indent}        <p className="mt-1.5 text-xs text-[var(--text-muted)]">${t.desc}</p>
${indent}      </div>
${indent}      <button type="button"${clickAttr} className="mt-5 w-full rounded-[var(--radius-sm)] py-2 text-xs font-bold ${t.popular ? 'bg-[var(--accent)] text-[var(--accent-fg)]' : 'border border-[var(--border)] bg-[var(--surface)]'}">시작하기</button>
${indent}    </div>`,
  )
  .join('\n')}
${indent}  </div>
${indent}</section>`;
    }

    case 'mkt-paywall-card': {
      const title = escJsx(propStr(node, 'title', 'Pro 멤버십 업그레이드'));
      return `${indent}<section data-mark="${node.markId}" className="rounded-[var(--radius-lg)] border-2 border-[var(--accent)] bg-[var(--surface)] p-6 text-center"${styleAttr}>
${indent}  <h2 className="text-lg font-extrabold">${title}</h2>
${indent}  <div className="mt-2 font-mono text-3xl font-extrabold text-[var(--accent)]">₩9,900<span className="text-xs font-normal text-[var(--text-muted)]">/월</span></div>
${indent}  <ul className="mt-4 space-y-1.5 text-left text-xs text-[var(--text-muted)]"><li>✓ 무제한 프로젝트 &amp; 고해상도 내보내기</li><li>✓ 우선 고객 지원 및 실시간 동기화</li></ul>
${indent}  <button type="button"${clickAttr} className="mt-5 w-full rounded-[var(--radius-sm)] bg-[var(--accent)] py-2.5 text-xs font-bold text-[var(--accent-fg)]">7일 무료 체험 시작</button>
${indent}</section>`;
    }

    case 'mkt-testimonials': {
      const title = escJsx(propStr(node, 'title', '실제 고객 후기'));
      return `${indent}<section data-mark="${node.markId}" className="space-y-4"${styleAttr}>
${indent}  <h2 className="text-lg font-bold">${title}</h2>
${indent}  <div className="grid gap-4 md:grid-cols-3">
${['김서연 · 프로덕트 리드', '박도현 · 대표이사', '이수민 · 디자인 팀장']
  .map(
    (author) =>
      `${indent}    <blockquote className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4 text-xs"><p className="leading-relaxed">“도입 첫 주 만에 팀 작업 속도가 두 배 이상 빨라졌습니다.”</p><footer className="mt-3 font-semibold text-[var(--text-muted)]">${author}</footer></blockquote>`,
  )
  .join('\n')}
${indent}  </div>
${indent}</section>`;
    }

    case 'mkt-cta-banner': {
      const headline = escJsx(propStr(node, 'headline', '지금 바로 무료로 시작해 보세요'));
      const cta = escJsx(propStr(node, 'cta', '무료 시작하기 →'));
      return `${indent}<section data-mark="${node.markId}" className="flex flex-col items-center justify-between gap-4 rounded-[var(--radius-lg)] bg-[var(--accent)] p-8 text-[var(--accent-fg)] sm:flex-row"${styleAttr}>
${indent}  <div><h2 className="text-xl font-extrabold">${headline}</h2><p className="mt-1 text-xs opacity-90">신용카드 등록 없이 1분 만에 시작할 수 있습니다.</p></div>
${indent}  <button type="button"${clickAttr} className="shrink-0 rounded-[var(--radius-sm)] bg-white px-5 py-2.5 text-xs font-bold text-slate-900">${cta}</button>
${indent}</section>`;
    }

    case 'mkt-logo-cloud':
    case 'mkt-marquee-strip': {
      const items = propStr(
        node,
        'items',
        propStr(node, 'logos', 'TOSS,MUSINSA,KURLY,RIDI,KAKAO,NAVER'),
      )
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return `${indent}<section data-mark="${node.markId}" className="flex flex-wrap items-center justify-around gap-4 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-6 py-4 text-xs font-extrabold tracking-wider text-[var(--text-muted)]"${styleAttr}>
${items.map((l) => `${indent}  <span>${escJsx(l)}</span>`).join('\n')}
${indent}</section>`;
    }

    case 'mkt-stats-banner': {
      return `${indent}<section data-mark="${node.markId}" className="grid grid-cols-2 gap-4 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6 text-center md:grid-cols-4"${styleAttr}>
${[
  ['99.98%', '서비스 가동률'],
  ['48,000+', '누적 활성 팀'],
  ['3.4x', '평균 생산성 향상'],
  ['4.9 / 5', '고객 만족도'],
]
  .map(
    ([v, l]) =>
      `${indent}  <div><div className="font-mono text-2xl font-extrabold text-[var(--accent)]">${v}</div><div className="mt-1 text-xs text-[var(--text-muted)]">${l}</div></div>`,
  )
  .join('\n')}
${indent}</section>`;
    }

    case 'mkt-footer': {
      const brand = escJsx(propStr(node, 'brand', 'Modu Studio'));
      return `${indent}<footer data-mark="${node.markId}" className="flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center"${styleAttr}>
${indent}  <div className="font-bold text-[var(--text)]">${brand}</div>
${indent}  <div className="flex gap-4"><a href="#terms">이용약관</a><a href="#privacy">개인정보처리방침</a><a href="#support">고객지원</a></div>
${indent}  <div>© ${new Date().getFullYear()} ${brand}. All rights reserved.</div>
${indent}</footer>`;
    }

    /* =========================== CHARTS & KPI =========================== */
    case 'chart-kpi-row': {
      const raw = propStr(
        node,
        'metrics',
        '월 매출(MRR)|₩84.2M|+14.2%;활성 유저|12,480|+8.4%;전환율|4.82%|+0.6%;이탈률|1.18%|-0.3%',
      );
      const sep = raw.includes(';') ? ';' : ',';
      const items = raw.split(sep).map((entry) => {
        const [label, value, delta] = entry.split('|');
        return {
          label: escJsx(label?.trim() || '지표'),
          value: escJsx(value?.trim() || '0'),
          delta: escJsx(delta?.trim() || '+0%'),
        };
      });
      const cols = Math.max(1, Math.min(6, items.length));
      return `${indent}<section data-mark="${node.markId}" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${cols} gap-3"${styleAttr}>
${items
  .map(
    (
      m,
    ) => `${indent}  <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4">
${indent}    <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
${indent}      <span>${m.label}</span>
${indent}      <span className="rounded bg-[var(--surface-muted)] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--success)]">${m.delta}</span>
${indent}    </div>
${indent}    <div className="mt-2 font-mono text-xl font-bold tabular-nums">${m.value}</div>
${indent}  </div>`,
  )
  .join('\n')}
${indent}</section>`;
    }

    case 'chart-kpi-card': {
      const title = escJsx(propStr(node, 'title', '핵심 지표'));
      const value = escJsx(propStr(node, 'value', '₩42,800,000'));
      const delta = escJsx(propStr(node, 'delta', '+12.4%'));
      return `${indent}<div data-mark="${node.markId}" className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4"${styleAttr}>
${indent}  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]"><span>${title}</span><span className="font-mono font-semibold text-[var(--success)]">${delta}</span></div>
${indent}  <div className="mt-2 font-mono text-2xl font-extrabold tabular-nums">${value}</div>
${indent}</div>`;
    }

    case 'chart-area':
    case 'chart-bar':
    case 'chart-donut':
    case 'chart-cohort-matrix':
    case 'chart-sla-calendar': {
      const title = escJsx(propStr(node, 'title', node.name));
      const sub = escJsx(propStr(node, 'subtitle', '실시간 데이터 집계'));
      const bars = [42, 65, 58, 84, 73, 94, 88];
      return `${indent}<section data-mark="${node.markId}" className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-5"${styleAttr}>
${indent}  <div className="flex items-center justify-between">
${indent}    <div><h3 className="text-sm font-bold">${title}</h3><p className="text-xs text-[var(--text-muted)]">${sub}</p></div>
${indent}    <span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">${node.componentType}</span>
${indent}  </div>
${indent}  <div className="mt-4 flex h-36 items-end gap-2">
${bars.map((h) => `${indent}    <div className="flex-1 rounded-t bg-[var(--accent)]/80" style={{ height: '${h}%' }} />`).join('\n')}
${indent}  </div>
${indent}</section>`;
    }

    /* =========================== DATA, SAAS, DOCS =========================== */
    case 'data-table':
    case 'ui-table':
    case 'mkt-comparison-table': {
      const title = escJsx(propStr(node, 'title', node.name));
      const cols = propStr(node, 'columns', '고객명,플랜,상태,월 결제액')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const rowCount = primaryCount ?? 4;
      const sampleRows = [
        ['토스 페이먼츠', 'Enterprise', '활성', '₩2,400,000', '김지현', '2026.12.15'],
        ['무신사 스튜디오', 'Pro', '활성', '₩890,000', '박서준', '2026.12.20'],
        ['당근 비즈니스', 'Enterprise', '갱신 예정', '₩3,100,000', '이민수', '2026.12.04'],
        ['리디북스 팀', 'Pro', '활성', '₩640,000', '정유진', '2027.01.10'],
        ['컬리 프로덕트', 'Enterprise', '활성', '₩2,850,000', '한도윤', '2027.01.18'],
        ['카카오페이 랩', 'Pro', '검토 중', '₩920,000', '최수빈', '2027.01.22'],
      ].slice(0, rowCount);
      return `${indent}<section data-mark="${node.markId}"${clickAttr} className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)]${clickableCls}"${styleAttr}>
${indent}  <div className="border-b border-[var(--border)] px-4 py-3 text-sm font-bold">${title}</div>
${indent}  <div className="overflow-x-auto">
${indent}    <table className="w-full text-left text-xs">
${indent}      <thead className="border-b border-[var(--border)] bg-[var(--surface-muted)] text-[var(--text-muted)]">
${indent}        <tr>${cols.map((c) => `<th className="px-4 py-2.5 font-semibold">${escJsx(c)}</th>`).join('')}</tr>
${indent}      </thead>
${indent}      <tbody className="divide-y divide-[var(--border)]">
${sampleRows.map((r) => `${indent}        <tr className="hover:bg-[var(--surface-muted)]/60">${cols.map((_, ci) => `<td className="px-4 py-2.5">${escJsx(r[ci] ?? '-')}</td>`).join('')}</tr>`).join('\n')}
${indent}      </tbody>
${indent}    </table>
${indent}  </div>
${indent}</section>`;
    }

    case 'data-accordion': {
      const title = escJsx(propStr(node, 'title', '자주 묻는 질문 (FAQ)'));
      return `${indent}<section data-mark="${node.markId}" className="space-y-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-5"${styleAttr}>
${indent}  <h3 className="text-sm font-bold">${title}</h3>
${[
  '무료 체험 기간은 얼마나 되나요?',
  '언제든 플랜을 변경하거나 해지할 수 있나요?',
  '팀원 초대 및 권한 관리를 지원하나요?',
]
  .map(
    (q) =>
      `${indent}  <details className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-xs"><summary className="cursor-pointer font-semibold">${q}</summary><p className="mt-2 text-[var(--text-muted)]">워크스페이스 설정에서 언제든 즉시 변경할 수 있습니다.</p></details>`,
  )
  .join('\n')}
${indent}</section>`;
    }

    case 'data-timeline': {
      const title = escJsx(propStr(node, 'title', '활동 타임라인'));
      return `${indent}<section data-mark="${node.markId}" className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-5"${styleAttr}>
${indent}  <h3 className="text-sm font-bold">${title}</h3>
${indent}  <ol className="mt-3 space-y-3 border-l-2 border-[var(--border)] pl-4 text-xs">
${[
  '10:24 · 신규 주문 및 결제 승인 완료',
  '09:40 · 팀 리뷰 코멘트 반영',
  '어제 · v2.4 프로덕션 배포',
]
  .map((item) => `${indent}    <li><span className="font-medium">${item}</span></li>`)
  .join('\n')}
${indent}  </ol>
${indent}</section>`;
    }

    case 'saas-kanban': {
      const title = escJsx(propStr(node, 'title', '스프린트 보드'));
      return `${indent}<section data-mark="${node.markId}" className="space-y-3"${styleAttr}>
${indent}  <h3 className="text-sm font-bold">${title}</h3>
${indent}  <div className="grid gap-3 md:grid-cols-3">
${['할 일', '진행 중', '완료']
  .map(
    (col) =>
      `${indent}    <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-muted)] p-3"><div className="mb-2 text-xs font-bold">${col}</div><div className="space-y-2"><div className="rounded bg-[var(--surface)] p-2.5 text-xs shadow-2xs">작업 카드 예시 #1</div><div className="rounded bg-[var(--surface)] p-2.5 text-xs shadow-2xs">작업 카드 예시 #2</div></div></div>`,
  )
  .join('\n')}
${indent}  </div>
${indent}</section>`;
    }

    case 'workplace-rich-doc-editor': {
      const title = escJsx(propStr(node, 'title', '팀 가이드 문서'));
      return `${indent}<article data-mark="${node.markId}" className="space-y-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-6"${styleAttr}>
${indent}  <h2 className="text-xl font-extrabold">${title}</h2>
${indent}  <p className="text-sm leading-relaxed text-[var(--text-muted)]">이 문서는 팀의 표준 온보딩 절차와 디자인·개발 가이드를 정리합니다.</p>
${indent}</article>`;
    }

    case 'workplace-docs-toc': {
      return `${indent}<aside data-mark="${node.markId}" className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4 text-xs"${styleAttr}>
${indent}  <div className="font-bold">이 페이지 목차</div>
${indent}  <ul className="mt-2 space-y-1.5 text-[var(--text-muted)]"><li className="font-semibold text-[var(--accent)]">개요</li><li>빠른 시작</li><li>핵심 설정</li><li>FAQ</li></ul>
${indent}</aside>`;
    }

    /* =========================== COMMERCE & KIOSK =========================== */
    case 'commerce-product-grid':
    case 'kiosk-menu-grid': {
      const title = escJsx(propStr(node, 'title', node.name));
      return `${indent}<section data-mark="${node.markId}" className="space-y-3"${styleAttr}>
${indent}  <h2 className="text-base font-bold">${title}</h2>
${indent}  <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
${[
  ['시그니처 에디션 A', '₩38,000'],
  ['데일리 베스트 B', '₩24,500'],
  ['프리미엄 세트 C', '₩64,000'],
]
  .map(
    ([name, price]) =>
      `${indent}    <button type="button"${clickAttr} className="flex flex-col overflow-hidden rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] text-left transition hover:border-[var(--accent)]"><div className="aspect-[4/3] bg-[var(--surface-muted)]" /><div className="p-3"><div className="text-xs font-bold">${name}</div><div className="mt-1 font-mono text-xs font-extrabold text-[var(--accent)]">${price}</div></div></button>`,
  )
  .join('\n')}
${indent}  </div>
${indent}</section>`;
    }

    case 'commerce-product-card':
    case 'commerce-variant-picker': {
      const title = escJsx(propStr(node, 'title', '시그니처 상품 옵션'));
      return `${indent}<section data-mark="${node.markId}" className="space-y-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-5"${styleAttr}>
${indent}  <h3 className="text-base font-bold">${title}</h3>
${indent}  <div className="flex gap-2">${['S', 'M', 'L', 'XL'].map((sz, i) => `<button type="button" className="rounded border px-3 py-1 text-xs font-semibold ${i === 1 ? 'border-[var(--accent)] text-[var(--accent)]' : 'border-[var(--border)]'}">${sz}</button>`).join('')}</div>
${indent}  <button type="button"${clickAttr} className="w-full rounded-[var(--radius-sm)] bg-[var(--accent)] py-2.5 text-xs font-bold text-[var(--accent-fg)]">장바구니 담기</button>
${indent}</section>`;
    }

    case 'commerce-cart-summary':
    case 'commerce-checkout-payment':
    case 'kiosk-order-tray': {
      const title = escJsx(propStr(node, 'title', '주문 요약 · 결제'));
      return `${indent}<section data-mark="${node.markId}" className="space-y-3 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-5"${styleAttr}>
${indent}  <h3 className="text-sm font-bold">${title}</h3>
${indent}  <div className="space-y-1.5 border-y border-[var(--border)] py-3 text-xs">
${indent}    <div className="flex justify-between"><span>상품 금액</span><span className="font-mono">₩48,000</span></div>
${indent}    <div className="flex justify-between font-bold"><span>총 결제 금액</span><span className="font-mono text-[var(--accent)]">₩48,000</span></div>
${indent}  </div>
${indent}  <button type="button"${clickAttr} className="w-full rounded-[var(--radius-sm)] bg-[var(--accent)] py-2.5 text-xs font-bold text-[var(--accent-fg)]">결제 진행하기</button>
${indent}</section>`;
    }

    /* =========================== AUTH, FORMS, OVERLAYS =========================== */
    case 'btn-primary':
    case 'btn-secondary': {
      const label = escJsx(propStr(node, 'label', node.name));
      const isPrimary = node.componentType === 'btn-primary';
      return `${indent}<button data-mark="${node.markId}" type="button"${clickAttr} className="inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] px-4 py-2.5 text-xs font-semibold transition ${
        isPrimary
          ? 'bg-[var(--accent)] text-[var(--accent-fg)] hover:opacity-90'
          : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--surface-muted)]'
      }"${styleAttr}>
${indent}  ${label}
${indent}</button>`;
    }

    case 'mkt-auth-card': {
      const title = escJsx(propStr(node, 'title', '워크스페이스 로그인'));
      const cta = escJsx(propStr(node, 'cta', '계속하기'));
      return `${indent}<form data-mark="${node.markId}" onSubmit={(e) => { e.preventDefault(); ${targetRoute ? `onNavigate('${targetRoute}');` : ''} }} className="mx-auto flex w-full max-w-md flex-col gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm"${styleAttr}>
${indent}  <div>
${indent}    <h2 className="text-lg font-bold">${title}</h2>
${indent}    <p className="mt-1 text-xs text-[var(--text-muted)]">이메일과 비밀번호를 입력해 시작하세요.</p>
${indent}  </div>
${indent}  <input type="email" placeholder="name@company.com" className="h-10 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] px-3 text-xs" />
${indent}  <input type="password" placeholder="••••••••" className="h-10 rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] px-3 text-xs" />
${indent}  <button type="submit" className="h-10 rounded-[var(--radius-sm)] bg-[var(--accent)] text-xs font-bold text-[var(--accent-fg)] hover:opacity-90">${cta}</button>
${indent}</form>`;
    }

    case 'input-social-auth-stack': {
      return `${indent}<div data-mark="${node.markId}" className="mx-auto flex w-full max-w-md flex-col gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4"${styleAttr}>
${['카카오로 3초 시작하기', '네이버로 계속하기', 'Google로 계속하기', 'Apple로 계속하기']
  .map(
    (lbl) =>
      `${indent}  <button type="button"${clickAttr} className="h-10 w-full rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--bg)] text-xs font-bold hover:bg-[var(--surface-muted)]">${lbl}</button>`,
  )
  .join('\n')}
${indent}</div>`;
    }

    case 'input-consent-checklist': {
      return `${indent}<fieldset data-mark="${node.markId}" className="space-y-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4 text-xs"${styleAttr}>
${indent}  <legend className="font-bold">약관 동의</legend>
${[
  '전체 동의하기',
  '[필수] 서비스 이용약관 동의',
  '[필수] 개인정보 수집·이용 동의',
  '[선택] 마케팅 혜택 알림 수신',
]
  .map(
    (lbl) =>
      `${indent}  <label className="flex items-center gap-2"><input type="checkbox" className="accent-[var(--accent)]" /><span>${lbl}</span></label>`,
  )
  .join('\n')}
${indent}</fieldset>`;
    }

    case 'overlay-success-receipt': {
      const title = escJsx(propStr(node, 'title', '주문 · 결제가 완료되었습니다'));
      return `${indent}<section data-mark="${node.markId}" className="mx-auto max-w-md rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 text-center"${styleAttr}>
${indent}  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--success)]/15 text-lg font-bold text-[var(--success)]">✓</div>
${indent}  <h2 className="mt-3 text-lg font-extrabold">${title}</h2>
${indent}  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">승인번호 #ORD-2026-8412</p>
${indent}  <button type="button"${clickAttr} className="mt-5 w-full rounded-[var(--radius-sm)] bg-[var(--accent)] py-2.5 text-xs font-bold text-[var(--accent-fg)]">확인</button>
${indent}</section>`;
    }

    case 'overlay-error-404': {
      const title = escJsx(propStr(node, 'title', '페이지를 찾을 수 없습니다'));
      return `${indent}<section data-mark="${node.markId}" className="mx-auto max-w-lg rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-10 text-center"${styleAttr}>
${indent}  <div className="font-mono text-4xl font-black text-[var(--accent)]">404</div>
${indent}  <h2 className="mt-2 text-lg font-bold">${title}</h2>
${indent}  <button type="button"${clickAttr} className="mt-5 rounded-[var(--radius-sm)] bg-[var(--accent)] px-5 py-2 text-xs font-bold text-[var(--accent-fg)]">홈으로 돌아가기</button>
${indent}</section>`;
    }

    case 'webapp-channel-chat':
    case 'webapp-mail-reader':
    case 'webapp-calendar-timegrid':
    case 'webapp-booking-slots':
    case 'webapp-whiteboard-canvas':
    case 'webapp-form-canvas':
    case 'webapp-video-timeline':
    case 'webapp-slide-stage':
    case 'webapp-token-palette':
    case 'webapp-vibe-preview':
    case 'webapp-audio-transcript':
    case 'webapp-ai-doc-canvas':
    case 'webapp-chatbot-simulator':
    case 'webapp-notion-db':
    case 'webapp-sql-grid':
    case 'webapp-api-client':
    case 'webapp-log-stream':
    case 'webapp-pomodoro-timer':
    case 'webapp-bookmark-reader': {
      const title = escJsx(
        propStr(
          node,
          'title',
          propStr(
            node,
            'channel',
            propStr(
              node,
              'subject',
              propStr(
                node,
                'slideTitle',
                propStr(
                  node,
                  'appTitle',
                  propStr(node, 'docTitle', propStr(node, 'tableName', node.name)),
                ),
              ),
            ),
          ),
        ),
      );
      const meta = escJsx(
        propStr(
          node,
          'topic',
          propStr(
            node,
            'subtitle',
            propStr(
              node,
              'status',
              propStr(
                node,
                'endpoint',
                propStr(node, 'query', `${node.componentType} 워크스페이스`),
              ),
            ),
          ),
        ),
      );
      const states =
        node.ux.states.length > 0
          ? `\n${indent}  <div className="mt-3 flex flex-wrap gap-1.5">${node.ux.states.map((s) => `<span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">${s}</span>`).join('')}</div>`
          : '';
      return `${indent}<section data-mark="${node.markId}"${clickAttr} className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm${clickableCls}"${styleAttr}>
${indent}  <div className="flex items-center justify-between gap-2 border-b border-[var(--border)] pb-2.5">
${indent}    <h3 className="text-sm font-extrabold">${title}</h3>
${indent}    <span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">${node.componentType}</span>
${indent}  </div>
${indent}  <p className="mt-2 text-xs text-[var(--text-muted)]">${meta}</p>
${indent}  <div className="mt-3 grid gap-2 sm:grid-cols-2">
${indent}    <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-xs font-semibold">주요 작업 영역</div>
${indent}    <div className="rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-xs text-[var(--text-muted)]">실시간 상태 · 액션 바</div>
${indent}  </div>${states}
${indent}</section>`;
    }

    case 'webapp-mail-list':
    case 'webapp-thread-inspector':
    case 'webapp-inspector-panel':
    case 'webapp-source-notebook':
    case 'webapp-prompt-presets': {
      const title = escJsx(propStr(node, 'title', node.name));
      return `${indent}<aside data-mark="${node.markId}"${clickAttr} className="flex flex-col justify-between rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-3.5${clickableCls}"${styleAttr}>
${indent}  <div className="border-b border-[var(--border)] pb-2 text-xs font-extrabold">${title}</div>
${indent}  <ul className="my-3 space-y-1.5 text-xs">
${indent}    <li className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-2 font-semibold">선택 항목 #1</li>
${indent}    <li className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-2 text-[var(--text-muted)]">연관 속성 · 필터 #2</li>
${indent}    <li className="rounded border border-[var(--border)] bg-[var(--surface-muted)] px-2.5 py-2 text-[var(--text-muted)]">상태 · 메타 정보 #3</li>
${indent}  </ul>
${indent}  <button type="button" className="w-full rounded-[var(--radius-sm)] bg-[var(--accent)] py-2 text-xs font-bold text-[var(--accent-fg)]">적용</button>
${indent}</aside>`;
    }

    default: {
      const heading = escJsx(
        propStr(
          node,
          'title',
          propStr(node, 'heading', propStr(node, 'text', propStr(node, 'label', node.name))),
        ),
      );
      const subtitle = escJsx(
        propStr(node, 'subtitle', node.ux.intentNote ?? `${node.componentType} 모듈`),
      );
      const stateBadges =
        node.ux.states.length > 0
          ? `\n${indent}  <div className="mt-3 flex flex-wrap gap-1.5">${node.ux.states.map((s) => `<span className="rounded bg-[var(--surface-muted)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)]">${s}</span>`).join('')}</div>`
          : '';
      return `${indent}<section data-mark="${node.markId}"${clickAttr} className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] p-4${clickableCls}"${styleAttr}>
${indent}  <div className="flex items-center justify-between gap-2">
${indent}    <h3 className="text-sm font-bold">${heading}</h3>
${indent}    <span className="font-mono text-[10px] text-[var(--text-muted)]">[${node.markId}]${primaryCount ? ` · ${primaryCount} items` : ''}</span>
${indent}  </div>
${indent}  <p className="mt-1.5 text-xs text-[var(--text-muted)]">${subtitle}</p>${stateBadges}
${indent}</section>`;
    }
  }
}

function renderLayoutNodeTree(
  tree: InferredLayoutNode,
  ab: ArtboardDocument,
  flows: ScreenFlowEdge[],
  artboards: Record<string, ArtboardDocument>,
  indent = '      ',
): string {
  if (tree.kind === 'leaf' && tree.nodeId) {
    const node = ab.nodes[tree.nodeId];
    if (!node || !node.visible) return '';
    const flow = flows.find((f) => f.fromArtboardId === ab.id && f.fromNodeId === node.id);
    const targetRoute = flow ? artboards[flow.toArtboardId]?.route : undefined;
    return renderNodeTsx(node, flow, targetRoute, indent);
  }

  const children = (tree.children ?? [])
    .map((child) => renderLayoutNodeTree(child, ab, flows, artboards, `${indent}  `))
    .filter(Boolean);

  if (children.length === 0) return '';
  if (children.length === 1) return children[0];

  const isRow = tree.kind === 'row' || tree.kind === 'grid';
  const cls = isRow
    ? `grid grid-cols-1 md:grid-cols-${Math.min(4, children.length)} gap-4`
    : 'flex flex-col gap-4';

  return `${indent}<div className="${cls}">\n${children.join('\n')}\n${indent}</div>`;
}

export function generateStarterAppFiles(project: StudioProject): GeneratedFileEntry[] {
  const ds = project.designSystem;
  const r = ds.dials.roundness;
  const artboards = Object.values(project.artboards);
  const flows = project.screenFlows ?? [];

  const screenMeta = artboards.map((ab, idx) => ({
    ab,
    componentName: toPascalName(ab.route.replace(/^\//, '') || ab.name, idx),
    route: ab.route || (idx === 0 ? '/' : `/screen-${idx + 1}`),
  }));

  const entryMeta =
    screenMeta.find((s) => s.ab.isEntryScreen) ??
    screenMeta.find((s) => s.ab.id === project.activeArtboardId) ??
    screenMeta[0];

  // 1. package.json
  const packageJson = JSON.stringify(
    {
      name:
        project.name
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') || 'modu-app',
      private: true,
      version: '0.1.0',
      type: 'module',
      scripts: {
        dev: 'vite',
        build: 'tsc -b && vite build',
        preview: 'vite preview',
      },
      dependencies: {
        'lucide-react': '^0.511.0',
        react: '^19.1.0',
        'react-dom': '^19.1.0',
      },
      devDependencies: {
        '@tailwindcss/vite': '^4.1.0',
        '@types/react': '^19.1.0',
        '@types/react-dom': '^19.1.0',
        '@vitejs/plugin-react': '^4.4.0',
        tailwindcss: '^4.1.0',
        typescript: '^5.8.0',
        vite: '^6.3.0',
      },
    },
    null,
    2,
  );

  // 2. tokens.css
  const tokensCss = `@import "tailwindcss";

:root {
  --bg: ${ds.palette.background};
  --surface: ${ds.palette.surface};
  --surface-muted: ${ds.palette.surfaceMuted};
  --border: ${ds.palette.border};
  --text: ${ds.palette.textPrimary};
  --text-muted: ${ds.palette.textSecondary};
  --accent: ${ds.palette.accent};
  --accent-fg: ${ds.palette.accentForeground};
  --destructive: ${ds.palette.destructive};
  --success: ${ds.palette.success};
  --warning: ${ds.palette.warning};
  --radius-sm: ${Math.round(r * 0.8)}px;
  --radius-md: ${Math.round(r * 1.6)}px;
  --radius-lg: ${Math.round(r * 2.4)}px;
}

body {
  margin: 0;
  background: var(--bg);
  color: var(--text);
  font-family: ${ds.typography.bodyFont}, 'Pretendard', system-ui, sans-serif;
}
`;

  // 3. index.html
  const indexHtml = `<!doctype html>
<html lang="ko">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escJsx(project.name)}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
`;

  // 4. src/main.tsx
  const mainTsx = `import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/tokens.css';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
`;

  // 5. src/App.tsx (Multi-screen router matching all artboards & ScreenFlowEdges)
  const imports = screenMeta
    .map((s) => `import { ${s.componentName} } from './pages/${s.componentName}';`)
    .join('\n');

  const routeCases = screenMeta
    .map((s) => `        {route === '${s.route}' && <${s.componentName} onNavigate={navigate} />}`)
    .join('\n');

  const appTsx = `import { useState } from 'react';
${imports}

const ROUTES = [
${screenMeta.map((s) => `  { route: '${s.route}', label: '${s.ab.name.replace(/'/g, "\\'")}' },`).join('\n')}
];

export function App() {
  const [route, setRoute] = useState('${entryMeta?.route ?? '/'}');
  const [history, setHistory] = useState<string[]>(['${entryMeta?.route ?? '/'}']);

  const navigate = (nextRoute: string) => {
    setRoute(nextRoute);
    setHistory((prev) => [...prev, nextRoute]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    if (history.length <= 1) return;
    const prev = history.slice(0, -1);
    setHistory(prev);
    setRoute(prev[prev.length - 1]);
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Multi-Screen Preview Switcher (remove in production if not needed) */}
      <div className="sticky top-0 z-50 flex items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface)]/90 px-4 py-2 text-xs backdrop-blur">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goBack}
            disabled={history.length <= 1}
            className="rounded border border-[var(--border)] px-2 py-0.5 text-[11px] disabled:opacity-35"
          >
            ← 뒤로
          </button>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">{route}</span>
        </div>
        <div className="flex flex-wrap items-center gap-1">
          {ROUTES.map((r) => (
            <button
              key={r.route}
              type="button"
              onClick={() => navigate(r.route)}
              className={\`rounded px-2.5 py-1 text-[11px] font-semibold \${
                route === r.route
                  ? 'bg-[var(--accent)] text-[var(--accent-fg)]'
                  : 'bg-[var(--surface-muted)] text-[var(--text-muted)] hover:text-[var(--text)]'
              }\`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-[1280px] p-6">
${routeCases}
      </main>
    </div>
  );
}
`;

  const files: GeneratedFileEntry[] = [
    { path: 'starter-app/src/App.tsx', language: 'tsx', content: appTsx },
    { path: 'starter-app/src/styles/tokens.css', language: 'css', content: tokensCss },
    { path: 'starter-app/package.json', language: 'json', content: packageJson },
    { path: 'starter-app/index.html', language: 'html', content: indexHtml },
    { path: 'starter-app/src/main.tsx', language: 'tsx', content: mainTsx },
  ];

  // 6. Per-screen Page TSX files
  for (const s of screenMeta) {
    const inferred = inferArtboardLayout(s.ab);
    const bodyJsx = inferred.baseTree
      ? renderLayoutNodeTree(inferred.baseTree, s.ab, flows, project.artboards)
      : '      <div className="rounded border border-dashed p-12 text-center text-sm text-[var(--text-muted)]">빈 화면</div>';
    const isMobile = s.ab.preset === 'mobile' || s.ab.width <= 440;
    const isTablet = !isMobile && (s.ab.preset === 'tablet' || s.ab.width <= 1060);
    const containerCls = isMobile
      ? 'mx-auto max-w-[420px]'
      : isTablet
        ? 'mx-auto max-w-[1024px]'
        : 'w-full';

    const pageTsx = `interface PageProps {
  onNavigate: (route: string) => void;
}

/**
 * Screen: ${s.ab.name} (${s.route})
 * Base Viewport: ${s.ab.width}x${s.ab.height}px (${s.ab.preset})
 */
export function ${s.componentName}({ onNavigate }: PageProps) {
  return (
    <div className="${containerCls} space-y-5">
${bodyJsx}
    </div>
  );
}
`;
    files.push({
      path: `starter-app/src/pages/${s.componentName}.tsx`,
      language: 'tsx',
      content: pageTsx,
    });
  }

  return files;
}
