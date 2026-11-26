import { type InferredLayoutNode, inferArtboardLayout } from '@/engines/layout-inference/xyCut';
import { getItemCountControls } from '@/engines/sandbox/itemCount';
import type { ArtboardDocument, SandboxNode, ScreenFlowEdge, StudioProject } from '@/types/studio';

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

  switch (node.componentType) {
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

    case 'data-table':
    case 'ui-table': {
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
      return `${indent}<section data-mark="${node.markId}" className="flex flex-col items-center justify-center gap-4 rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] px-8 py-12 text-center"${styleAttr}>
${indent}  <span className="rounded-full border border-[var(--border)] bg-[var(--surface-muted)] px-3 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">${eyebrow}</span>
${indent}  <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight">${headline}</h1>
${indent}  <p className="max-w-xl text-sm text-[var(--text-muted)]">${sub}</p>
${indent}  <button type="button"${clickAttr} className="mt-2 rounded-[var(--radius-sm)] bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[var(--accent-fg)] hover:opacity-90">${cta}</button>
${indent}</section>`;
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

    const pageTsx = `interface PageProps {
  onNavigate: (route: string) => void;
}

/**
 * Screen: ${s.ab.name} (${s.route})
 * Base Viewport: ${s.ab.width}x${s.ab.height}px (${s.ab.preset})
 */
export function ${s.componentName}({ onNavigate }: PageProps) {
  return (
    <div className="${isMobile ? 'mx-auto max-w-[420px]' : 'w-full'} space-y-5">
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
