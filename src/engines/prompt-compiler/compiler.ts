import { buildRoutesAndFlowsMd } from '@/engines/codegen/agentSkillBundle';
import { formatInferredTreeLines, inferArtboardLayout } from '@/engines/layout-inference/xyCut';
import { extractCustomTextEdits } from '@/engines/sandbox/directTextEdit';
import { summarizeItemCounts } from '@/engines/sandbox/itemCount';
import { runOfflineUxLint } from '@/engines/ux-lint/analyzer';
import { getCatalogItem } from '@/registry/catalog';
import { getPartDefs, isPartHidden } from '@/registry/parts';
import { getThemePreset } from '@/registry/themes/presets';
import { exportProjectJsonSchema } from '@/types/schema';
import type {
  ArtboardDocument,
  CaptureSliceManifest,
  DesignSystemConfig,
  PromptLanguage,
  PromptTarget,
  PromptVerbosity,
  SandboxNode,
  StateSlotKey,
  StudioProject,
} from '@/types/studio';

export interface CompilePromptOptions {
  target: PromptTarget;
  language: PromptLanguage;
  verbosity: PromptVerbosity;
  slices?: CaptureSliceManifest[];
  includeJsonSchema?: boolean;
}

export interface CompiledPromptOutput {
  content: string;
  designMd: string;
  estimatedTokens: number;
  blockCount: number;
}

const STACK_LABELS: Record<StudioProject['techStack'], string> = {
  'react-tailwind-shadcn': 'React 19 + TypeScript + Tailwind CSS v4 + shadcn/ui + lucide-react',
  'nextjs-tailwind': 'Next.js App Router + TypeScript + Tailwind CSS v4 + lucide-react',
  'vue-tailwind': 'Vue 3 + TypeScript + Tailwind CSS v4',
  'html-css': 'Semantic HTML5 + Modern CSS (Grid/Flexbox/Container Queries)',
  flutter: 'Flutter (Material 3 Expressive)',
  swiftui: 'SwiftUI (iOS HIG)',
};

export function estimateTokenCount(text: string): number {
  // Rough multilingual estimate (Korean chars ~1.5 tokens, English words ~1.3 tokens)
  const koreanChars = (text.match(/[가-힣]/g) ?? []).length;
  const otherChars = text.length - koreanChars;
  return Math.max(1, Math.round(koreanChars * 0.9 + otherChars / 3.8));
}

/**
 * Generates a Google Stitch standard DESIGN.md file (YAML Front Matter + 8 Canonical Sections).
 */
export function compileDesignMd(project: StudioProject, lang: PromptLanguage): string {
  const ds: DesignSystemConfig = project.designSystem;
  const preset = getThemePreset(ds.presetId);
  const r = ds.dials.roundness;
  const densityLabel =
    ds.dials.density <= 3
      ? 'Spacious / Editorial'
      : ds.dials.density >= 7
        ? 'Compact / High-Density'
        : 'Balanced';
  const motionLabel =
    ds.dials.motion <= 2
      ? 'Minimal / Near-Instant (120ms)'
      : ds.dials.motion >= 7
        ? 'Expressive Spring Choreography (280–420ms)'
        : 'Refined Product Motion (180–240ms power2.out)';

  const frontMatter = `---
name: "${project.name}"
preset: "${preset.name}"
fidelity: "${ds.fidelity}"
colors:
  background: "${ds.palette.background}"
  surface: "${ds.palette.surface}"
  surfaceMuted: "${ds.palette.surfaceMuted}"
  border: "${ds.palette.border}"
  textPrimary: "${ds.palette.textPrimary}"
  textSecondary: "${ds.palette.textSecondary}"
  accent: "${ds.palette.accent}"
  accentForeground: "${ds.palette.accentForeground}"
  destructive: "${ds.palette.destructive}"
  success: "${ds.palette.success}"
  warning: "${ds.palette.warning}"
typography:
  headingFont: "${ds.typography.headingFont}"
  bodyFont: "${ds.typography.bodyFont}"
  monoFont: "${ds.typography.monoFont}"
  scale: "${ds.typography.scale}"
rounded:
  sm: "${Math.round(r * 0.8)}px"
  md: "${Math.round(r * 1.6)}px"
  lg: "${Math.round(r * 2.4)}px"
dials:
  density: ${ds.dials.density}
  roundness: ${ds.dials.roundness}
  elevation: ${ds.dials.elevation}
  motion: ${ds.dials.motion}
---`;

  const dos = ds.customDos.length > 0 ? ds.customDos : preset.dos;
  const donts = ds.customDonts.length > 0 ? ds.customDonts : preset.donts;

  if (lang === 'ko') {
    return `${frontMatter}

## Overview
- **제품 컨텍스트**: ${project.description || project.name}
- **시각 톤앤매너**: ${preset.koName} (${preset.mood})
- **충실도 의도**: ${
      ds.fidelity === 'lofi'
        ? 'Lo-Fi Wireframe — 배치·정보계층·UX 구조만 엄격히 따르고 세부 비주얼 스타일은 브랜드에 맞게 정교화하세요.'
        : ds.fidelity === 'midfi'
          ? 'Mid-Fi Blueprint — 컴포넌트 계층·강조점·비율을 정확히 따르되 프로덕션 퀄리티 스타일링을 입히세요.'
          : 'Hi-Fi Styled — 제공된 색상 토큰, 표면 계층, 여백 밀도, 시각적 톤을 그대로 구현하세요.'
    }

## Colors
- **Background (\`${ds.palette.background}\`)**: 기본 페이지 캔버스 배경
- **Surface (\`${ds.palette.surface}\`)**: 카드, 패널, 테이블, 모달의 1차 표면
- **Surface Muted (\`${ds.palette.surfaceMuted}\`)**: 보조 배경, 입력 필드, 호버 하이라이트
- **Border (\`${ds.palette.border}\`)**: 1px 구조 구분선
- **Text Primary / Secondary (\`${ds.palette.textPrimary}\` / \`${ds.palette.textSecondary}\`)**: 본문과 보조 메타 텍스트
- **Accent (\`${ds.palette.accent}\`, 전경 \`${ds.palette.accentForeground}\`)**: 핵심 CTA 및 활성 인디케이터

## Typography
- **Heading / Body**: \`${ds.typography.headingFont}\` / \`${ds.typography.bodyFont}\` (Scale: \`${ds.typography.scale}\`)
- **Monospace**: \`${ds.typography.monoFont}\` (수치, 코드, ID, 키보드 단축키에 \`tabular-nums\`와 함께 사용)

## Layout
- **정보 밀도(Density)**: \`${ds.dials.density}/10\` (${densityLabel})
- 모바일 퍼스트 반응형 그리드와 컨테이너 쿼리(\`@container\`)를 활용해 화면 폭 변화에 자연스럽게 대응하세요.

## Elevation & Depth
- **깊이감(Elevation)**: \`${ds.dials.elevation}/10\` — ${
      ds.dials.elevation <= 3
        ? '그림자보다 1px 구조 보더와 표면 명도 차이로 위계를 표현하세요.'
        : '다층 중립 Ambient 그림자와 미세 보더를 결합해 자연스러운 입체감을 주세요.'
    }

## Shapes
- **곡률(Roundness)**: \`${ds.dials.roundness}/10\` (sm: \`${Math.round(r * 0.8)}px\`, md: \`${Math.round(r * 1.6)}px\`, lg: \`${Math.round(r * 2.4)}px\`)

## Components & Motion
- **모션 강도(Motion)**: \`${ds.dials.motion}/10\` — ${motionLabel}
- 모든 애니메이션은 \`prefers-reduced-motion\`을 준수해야 합니다.

## Do's and Don'ts
### Do
${dos.map((d) => `- ${d}`).join('\n')}
- 모든 인터랙티브 요소는 키보드 접근성(\`Tab\`, \`Enter\`, \`Esc\`, \`:focus-visible\`)을 지원하세요.

### Don't
${donts.map((d) => `- ${d}`).join('\n')}
- Lorem Ipsum 플레이스홀더나 진부한 AI-Slop(무의미한 보라 네온 글로우, 획일적 카드 남발)을 금지합니다.`;
  }

  return `${frontMatter}

## Overview
- **Product Context**: ${project.description || project.name}
- **Aesthetic Direction**: ${preset.name} — ${preset.mood}
- **Fidelity Intent**: ${
    ds.fidelity === 'lofi'
      ? 'Lo-Fi Wireframe — strictly follow spatial layout, hierarchy, and UX flows while elevating visual polish.'
      : ds.fidelity === 'midfi'
        ? 'Mid-Fi Blueprint — preserve exact structure, focal emphasis, and proportions with production visual finish.'
        : 'Hi-Fi Styled — faithfully reproduce the specified palette tokens, surface hierarchy, density, and aesthetic.'
  }

## Colors
- **Background (\`${ds.palette.background}\`)**: Base canvas background
- **Surface (\`${ds.palette.surface}\`)**: Primary cards, panels, tables, and overlays
- **Surface Muted (\`${ds.palette.surfaceMuted}\`)**: Secondary wells, inputs, hover fills
- **Border (\`${ds.palette.border}\`)**: 1px structural dividers
- **Text Primary / Secondary (\`${ds.palette.textPrimary}\` / \`${ds.palette.textSecondary}\`)**: Content & metadata
- **Accent (\`${ds.palette.accent}\`, fg \`${ds.palette.accentForeground}\`)**: Primary CTA & active indicators

## Typography
- **Heading / Body**: \`${ds.typography.headingFont}\` / \`${ds.typography.bodyFont}\` (Scale: \`${ds.typography.scale}\`)
- **Monospace**: \`${ds.typography.monoFont}\` (use \`tabular-nums\` for KPI figures, code, shortcuts)

## Layout
- **Density**: \`${ds.dials.density}/10\` (${densityLabel}). Build responsive layouts with mobile-first breakpoints and container queries.

## Elevation & Depth
- **Elevation**: \`${ds.dials.elevation}/10\` — ${
    ds.dials.elevation <= 3
      ? 'Prefer crisp 1px borders and surface stepping over drop shadows.'
      : 'Use subtle layered neutral elevation shadows with crisp borders.'
  }

## Shapes
- **Roundness**: \`${ds.dials.roundness}/10\` (sm: \`${Math.round(r * 0.8)}px\`, md: \`${Math.round(r * 1.6)}px\`, lg: \`${Math.round(r * 2.4)}px\`)

## Components & Motion
- **Motion**: \`${ds.dials.motion}/10\` — ${motionLabel}. Always respect \`prefers-reduced-motion\`.

## Do's and Don'ts
### Do
${dos.map((d) => `- ${d}`).join('\n')}
- Ensure WCAG 2.1 AA keyboard accessibility and visible focus rings.

### Don't
${donts.map((d) => `- ${d}`).join('\n')}
- No Lorem Ipsum placeholders, no generic purple AI-slop glows, no unrequested layout reordering.`;
}

function describeNodeBlock(
  ab: ArtboardDocument,
  node: SandboxNode,
  lang: PromptLanguage,
  verbosity: PromptVerbosity,
  depth = 0,
): string {
  const item = getCatalogItem(node.componentType);
  const baseSummary = item
    ? item.semanticSummary(node, lang)
    : `${node.name} (${node.componentType})`;
  // Pieces the user switched off in Easy mode must not be built by the coding agent
  const hiddenLabels = getPartDefs(node)
    .filter((part) => isPartHidden(node, part.id))
    .map((part) => part.label);
  const summary =
    hiddenLabels.length > 0
      ? `${baseSummary} — ${lang === 'en' ? 'omit' : '제외'}: ${hiddenLabels.join(', ')}`
      : baseSummary;
  const indent = '  '.repeat(depth);
  const wPct = Math.min(100, Math.round((node.bounds.width / Math.max(1, ab.width)) * 100));

  const lines: string[] = [];
  if (depth === 0) {
    lines.push(`### \`[${node.markId}]\` ${node.name} (\`${node.componentType}\`)`);
  } else {
    const roleTag =
      node.compositionRole === 'slot-child'
        ? `slot:${node.slotKey}`
        : node.compositionRole === 'surface-attachment'
          ? `attached:${node.attachmentAnchor ?? 'top-right'}`
          : node.compositionRole === 'bound-overlay'
            ? `overlay on ${node.triggerEvent ?? 'click'}`
            : node.compositionRole === 'state-layer'
              ? `state:${node.stateSlot}`
              : 'child';
    lines.push(
      `${indent}- **\`[${node.markId}]\` ${node.name}** (\`${roleTag}\`, \`${node.componentType}\`): ${summary}`,
    );
  }

  if (depth === 0) {
    lines.push(lang === 'ko' ? `- **역할/내용**: ${summary}` : `- **Role/Content**: ${summary}`);
    lines.push(
      lang === 'ko'
        ? `- **배치/크기**: \`x:${node.bounds.x}px, y:${node.bounds.y}px\` · \`${node.bounds.width}×${node.bounds.height}px\` (아트보드 폭의 ~${wPct}%)${
            node.containerMode !== 'none' ? ` · 컨테이너 모드: \`${node.containerMode}\`` : ''
          }`
        : `- **Geometry**: \`x:${node.bounds.x}px, y:${node.bounds.y}px\` · \`${node.bounds.width}×${node.bounds.height}px\` (~${wPct}% width)${
            node.containerMode !== 'none' ? ` · container: \`${node.containerMode}\`` : ''
          }`,
    );
  }

  if (node.styleOverride && Object.keys(node.styleOverride).length > 0) {
    const so = node.styleOverride;
    const parts: string[] = [];
    if (so.fontSize) parts.push(`fontSize=${so.fontSize}px`);
    if (so.fontWeight) parts.push(`weight=${so.fontWeight}`);
    if (so.textAlign) parts.push(`align=${so.textAlign}`);
    if (so.textColor) parts.push(`text=${so.textColor}`);
    if (so.backgroundColor) parts.push(`bg=${so.backgroundColor}`);
    if (so.accentColor) parts.push(`accent=${so.accentColor}`);
    if (so.borderColor) parts.push(`border=${so.borderColor}`);
    if (so.borderRadius !== undefined) parts.push(`radius=${so.borderRadius}px`);
    if (so.padding !== undefined) parts.push(`padding=${so.padding}px`);
    if (parts.length > 0) {
      lines.push(
        `${indent}- **${lang === 'ko' ? '개별 스타일 오버라이드' : 'Custom Style Override'}**: \`${parts.join(', ')}\``,
      );
    }
  }

  const countSummary = summarizeItemCounts(node, lang);
  if (countSummary) {
    lines.push(
      `${indent}- **${lang === 'ko' ? '항목 개수 구조' : 'Repeatable Item Count'}**: \`${countSummary}\``,
    );
  }

  const customTextEdits = extractCustomTextEdits(node);
  const editedPropParts: string[] = [];
  if (item) {
    for (const [k, v] of Object.entries(node.props)) {
      if (k.startsWith('__') || typeof v !== 'string' || !v.trim()) continue;
      const defVal = item.defaultProps[k];
      if (v !== defVal && !summary.includes(v)) {
        editedPropParts.push(`${k}="${v.replace(/"/g, '\\"')}"`);
      }
    }
  }
  for (const [idx, val] of customTextEdits) {
    editedPropParts.push(`#${idx}="${val.replace(/"/g, '\\"')}"`);
  }
  if (editedPropParts.length > 0) {
    lines.push(
      `${indent}- **${lang === 'ko' ? '화면 직접 수정 텍스트' : 'Custom On-Canvas Copy'}**: ${editedPropParts.join(', ')}`,
    );
  }

  if (node.ux.intentNote) {
    lines.push(
      `${indent}- **${lang === 'ko' ? '핵심 UX 의도' : 'UX Intent'}**: ${node.ux.intentNote}`,
    );
  }

  if (verbosity !== 'concise') {
    if (node.ux.states.length > 0) {
      lines.push(
        `${indent}- **${lang === 'ko' ? '필수 UX 상태' : 'Required States'}**: ${node.ux.states.map((s) => `\`${s}\``).join(', ')}`,
      );
    }
    if (node.ux.gestures.length > 0) {
      lines.push(
        `${indent}- **${lang === 'ko' ? '제스처' : 'Gestures'}**: ${node.ux.gestures.map((g) => `\`${g}\``).join(', ')}`,
      );
    }
    if (node.ux.motion && node.ux.motion !== 'none') {
      lines.push(`${indent}- **Motion**: \`${node.ux.motion}\``);
    }
    if (
      node.ux.responsive.mobileBehavior !== 'auto-adapt' ||
      node.ux.responsive.sticky === 'top' ||
      node.ux.responsive.sticky === 'bottom'
    ) {
      lines.push(
        `${indent}- **${lang === 'ko' ? '반응형/고정' : 'Responsive'}**: mobile=\`${node.ux.responsive.mobileBehavior}\`${
          node.ux.responsive.sticky && node.ux.responsive.sticky !== 'none'
            ? `, sticky=\`${node.ux.responsive.sticky}\``
            : ''
        }${node.ux.responsive.customRule ? ` (${node.ux.responsive.customRule})` : ''}`,
      );
    }
    for (const rule of node.ux.interactions) {
      const targetNode = rule.targetNodeId ? ab.nodes[rule.targetNodeId] : undefined;
      lines.push(
        `${indent}- **Interaction**: On \`${rule.trigger}\` → \`${rule.action}\`${
          targetNode ? ` \`[${targetNode.markId}] ${targetNode.name}\`` : ''
        } — ${rule.detail}`,
      );
    }
  }

  // Emit composed children: slots, direct children, attachments, overlays, state layers
  const slotKeys = Object.keys(node.slots).filter((k) => (node.slots[k]?.length ?? 0) > 0);
  if (slotKeys.length > 0) {
    lines.push(
      `${indent}- **${lang === 'ko' ? '결합된 내부 슬롯 (Docked Sockets)' : 'Docked Socket Children'}**:`,
    );
    for (const key of slotKeys) {
      for (const cid of node.slots[key]) {
        const child = ab.nodes[cid];
        if (child) lines.push(describeNodeBlock(ab, child, lang, verbosity, depth + 1));
      }
    }
  }

  if (node.childIds.length > 0) {
    lines.push(
      `${indent}- **${lang === 'ko' ? '하위 그룹/컨테이너 자식' : 'Container Children'}**:`,
    );
    for (const cid of node.childIds) {
      const child = ab.nodes[cid];
      if (child) lines.push(describeNodeBlock(ab, child, lang, verbosity, depth + 1));
    }
  }

  if (node.attachmentIds.length > 0) {
    lines.push(
      `${indent}- **${lang === 'ko' ? '겉면 부착 요소 (Attachments / Stickers)' : 'Surface Attachments'}**:`,
    );
    for (const aid of node.attachmentIds) {
      const att = ab.nodes[aid];
      if (att) lines.push(describeNodeBlock(ab, att, lang, verbosity, depth + 1));
    }
  }

  if (node.boundOverlayIds.length > 0) {
    lines.push(
      `${indent}- **${lang === 'ko' ? '트리거 결합 오버레이 (Bound Overlays)' : 'Trigger-Bound Overlays'}**:`,
    );
    for (const oid of node.boundOverlayIds) {
      const ov = ab.nodes[oid];
      if (ov) lines.push(describeNodeBlock(ab, ov, lang, verbosity, depth + 1));
    }
  }

  const stateKeys: StateSlotKey[] = ['loading', 'empty', 'error'];
  const attachedStates = stateKeys.filter((sk) => Boolean(node.stateLayerIds[sk]));
  if (attachedStates.length > 0) {
    lines.push(
      `${indent}- **${lang === 'ko' ? '적층된 대체 상태 레이어 (State Layers)' : 'Stacked Alternate State Layers'}**:`,
    );
    for (const sk of attachedStates) {
      const stNode = ab.nodes[node.stateLayerIds[sk]!];
      if (stNode) lines.push(describeNodeBlock(ab, stNode, lang, verbosity, depth + 1));
    }
  }

  return lines.join('\n');
}

/**
 * Main Multi-Target Prompt Compiler (Single IR -> 5 AI Targets).
 */
export function compileStudioPrompt(
  project: StudioProject,
  options: CompilePromptOptions,
): CompiledPromptOutput {
  const ab = project.artboards[project.activeArtboardId];
  const designMd = compileDesignMd(project, options.language);

  if (!ab) {
    return { content: '', designMd, estimatedTokens: 0, blockCount: 0 };
  }

  const inferred = inferArtboardLayout(ab);
  const lintIssues = runOfflineUxLint(project);
  const allNodes = Object.values(ab.nodes).filter((n) => n.visible);
  const rootNodes = ab.rootNodeIds
    .map((id) => ab.nodes[id])
    .filter((n): n is SandboxNode => Boolean(n && n.visible))
    .sort((a, b) => a.bounds.y - b.bounds.y || a.bounds.x - b.bounds.x);

  const sliceGuide =
    options.slices && options.slices.length > 1
      ? options.slices
          .map(
            (s) =>
              `- \`${s.filename}\` (Y: ${s.yStart}–${s.yEnd}px): ${s.markIds.map((m) => `\`[${m}]\``).join(', ') || 'layout section'}`,
          )
          .join('\n')
      : options.language === 'ko'
        ? '- `01-blueprint-som.png`: 각 영역의 `[B-XX]` / `[G-XX]` / `[P-XX]` 배지가 아래 명세와 1:1 매핑됩니다.\n- `02-preview-clean.png`: 오버레이 없는 깔끔한 시각 레퍼런스입니다.'
        : '- `01-blueprint-som.png`: Numbered `[B-XX]` / `[G-XX]` / `[P-XX]` markers map 1:1 with sections below.\n- `02-preview-clean.png`: Clean visual reference without annotations.';

  const connectorLines = ab.connectors
    .map((c) => {
      const from = ab.nodes[c.fromNodeId];
      const to = ab.nodes[c.toNodeId];
      if (!from || !to) return null;
      return `- \`[${from.markId}] ${from.name}\` --(\`${c.trigger}\`: ${c.label})--> \`[${to.markId}] ${to.name}\``;
    })
    .filter(Boolean)
    .join('\n');

  const snapshotLines =
    project.snapshots.length > 0
      ? project.snapshots
          .map(
            (s, idx) =>
              `- Snapshot ${idx + 1}: **${s.label}** (\`${s.mode}\`, ${s.width}×${s.height}px)`,
          )
          .join('\n')
      : '';

  const allArtboards = Object.values(project.artboards);
  const screenFlows = project.screenFlows ?? [];
  const multiScreenSection =
    allArtboards.length > 1 || screenFlows.length > 0
      ? `\n<app_screens_and_flows>\n${buildRoutesAndFlowsMd(project).trim()}\n</app_screens_and_flows>\n`
      : '';

  // Target 5: JSON IR (+ optional Zod v4 JSON Schema)
  if (options.target === 'json-ir') {
    const payload: Record<string, unknown> = {
      schemaVersion: project.schemaVersion,
      project: {
        name: project.name,
        description: project.description,
        techStack: project.techStack,
      },
      screens: allArtboards.map((a) => ({
        id: a.id,
        name: a.name,
        route: a.route,
        preset: a.preset,
        width: a.width,
        height: a.height,
        isEntryScreen: Boolean(a.isEntryScreen),
        blockCount: Object.keys(a.nodes).length,
      })),
      screenFlows,
      artboard: {
        id: ab.id,
        name: ab.name,
        route: ab.route,
        width: ab.width,
        height: ab.height,
      },
      inferredLayout: inferred.baseTree,
      designSystem: project.designSystem,
      nodes: ab.nodes,
      connectors: ab.connectors,
    };
    if (options.includeJsonSchema) {
      payload.$schemaDefinition = exportProjectJsonSchema();
    }
    const content = JSON.stringify(payload, null, 2);
    return {
      content,
      designMd,
      estimatedTokens: estimateTokenCount(content),
      blockCount: allNodes.length,
    };
  }

  // Target 2: Google Stitch DESIGN.md + Blueprint
  if (options.target === 'stitch-design-md') {
    const screenSpec =
      options.language === 'ko'
        ? `\n\n---\n\n# Screen Blueprint Prompt (Google Stitch용)\n\n> 첨부된 블루프린트 이미지(\`blueprint-som.png\`)와 위 \`DESIGN.md\` 규칙을 엄격히 따라 **"${ab.name}" (\`${ab.route}\`, ${ab.width}×${ab.height}px)** 화면을 설계하세요.\n\n## 거시 공간 배치 (ASCII Map)\n\`\`\`text\n${inferred.asciiMap}\n\`\`\`\n\n## 컴포넌트 구성\n${rootNodes.map((n) => describeNodeBlock(ab, n, 'ko', options.verbosity)).join('\n\n')}`
        : `\n\n---\n\n# Screen Blueprint Prompt (For Google Stitch)\n\n> Follow the attached \`blueprint-som.png\` and the \`DESIGN.md\` system above strictly to design **"${ab.name}" (\`${ab.route}\`, ${ab.width}×${ab.height}px)**.\n\n## Macro Spatial Blueprint\n\`\`\`text\n${inferred.asciiMap}\n\`\`\`\n\n## Components\n${rootNodes.map((n) => describeNodeBlock(ab, n, 'en', options.verbosity)).join('\n\n')}`;

    const content = `${designMd}${screenSpec}`;
    return {
      content,
      designMd,
      estimatedTokens: estimateTokenCount(content),
      blockCount: allNodes.length,
    };
  }

  // Target 4: Compact Chat Prompt
  if (options.target === 'compact-chat') {
    const tableRows = rootNodes
      .map((n) => {
        const item = getCatalogItem(n.componentType);
        const wPct = Math.min(100, Math.round((n.bounds.width / Math.max(1, ab.width)) * 100));
        return `| \`[${n.markId}]\` | ${n.name} | \`${n.componentType}\` | ~${wPct}% (${n.bounds.width}×${n.bounds.height}) | ${item ? item.semanticSummary(n, options.language) : n.name} |`;
      })
      .join('\n');

    const content =
      options.language === 'ko'
        ? `# UI/UX 구현 요청: ${project.name} — ${ab.name}\n\n- **스택**: ${STACK_LABELS[project.techStack]}\n- **뷰포트**: ${ab.width}×${ab.height}px (\`${ab.preset}\`) · **충실도**: \`${project.designSystem.fidelity}\`\n- **컬러**: bg \`${project.designSystem.palette.background}\`, surface \`${project.designSystem.palette.surface}\`, accent \`${project.designSystem.palette.accent}\`\n\n## 첨부 이미지 매핑\n${sliceGuide}\n\n## 공간 배치도 (ASCII)\n\`\`\`text\n${inferred.asciiMap}\n\`\`\`\n\n## 블록 요약표\n| ID | 이름 | 타입 | 크기/비율 | 내용 |\n| :--- | :--- | :--- | :--- | :--- |\n${tableRows}\n${connectorLines ? `\n## 인터랙션 연결\n${connectorLines}` : ''}`
        : `# UI/UX Spec: ${project.name} — ${ab.name}\n\n- **Stack**: ${STACK_LABELS[project.techStack]}\n- **Viewport**: ${ab.width}×${ab.height}px (\`${ab.preset}\`) · **Fidelity**: \`${project.designSystem.fidelity}\`\n- **Palette**: bg \`${project.designSystem.palette.background}\`, surface \`${project.designSystem.palette.surface}\`, accent \`${project.designSystem.palette.accent}\`\n\n## Attached Visuals\n${sliceGuide}\n\n## Spatial Blueprint\n\`\`\`text\n${inferred.asciiMap}\n\`\`\`\n\n## Component Summary\n| ID | Name | Type | Size/Ratio | Details |\n| :--- | :--- | :--- | :--- | :--- |\n${tableRows}\n${connectorLines ? `\n## Interaction Flows\n${connectorLines}` : ''}`;

    return {
      content,
      designMd,
      estimatedTokens: estimateTokenCount(content),
      blockCount: allNodes.length,
    };
  }

  // Target 3: v0 / Lovable / Bolt
  if (options.target === 'v0-lovable') {
    const content =
      options.language === 'ko'
        ? `# ${project.name} — ${ab.name} UI/UX 생성 지시서 (v0 / Lovable / Bolt 최적화)

## 1. 목표 및 타겟
- **서비스 설명**: ${project.description}
- **타겟 사용자**: ${project.targetAudience}
- **기술 스택**: ${STACK_LABELS[project.techStack]}
- **디자인 톤**: ${getThemePreset(project.designSystem.presetId).koName} (밀도 ${project.designSystem.dials.density}/10, 곡률 ${project.designSystem.dials.roundness}/10, 모션 ${project.designSystem.dials.motion}/10)
- **팔레트**: Background \`${project.designSystem.palette.background}\` / Surface \`${project.designSystem.palette.surface}\` / Border \`${project.designSystem.palette.border}\` / Accent \`${project.designSystem.palette.accent}\`

## 2. 첨부된 블루프린트 이미지 해석 가이드
${sliceGuide}

## 3. 추론된 반응형 레이아웃 구조 (Flex/Grid)
\`\`\`text
${inferred.asciiMap}
\`\`\`
${formatInferredTreeLines(inferred.baseTree).join('\n')}

## 4. 블록별 상세 구성 및 블록-온-블록 결합 명세
${rootNodes.map((n) => describeNodeBlock(ab, n, 'ko', options.verbosity)).join('\n\n')}

${connectorLines ? `## 5. 인터랙션 흐름\n${connectorLines}\n` : ''}
## 6. 구현 규칙
- 첨부 이미지의 공간 배치와 블록 결합 구조를 임의로 재배치하지 마세요.
- Lorem Ipsum 대신 실제 서비스 맥락에 맞는 자연스러운 데이터를 채우세요.
- 모든 Loading / Empty / Error 상태와 반응형 모바일 뷰를 빠짐없이 구현하세요.
- 모호한 비즈니스 로직이 있다면 코드 작성 전 2~3개의 핵심 질문을 먼저 확인하세요.`
        : `# ${project.name} — ${ab.name} Visual Build Prompt (v0 / Lovable / Bolt)

## 1. Goal & Aesthetic
- **Product**: ${project.description}
- **Audience**: ${project.targetAudience}
- **Stack**: ${STACK_LABELS[project.techStack]}
- **Style**: ${getThemePreset(project.designSystem.presetId).name} (Density ${project.designSystem.dials.density}/10, Roundness ${project.designSystem.dials.roundness}/10, Motion ${project.designSystem.dials.motion}/10)
- **Colors**: bg \`${project.designSystem.palette.background}\`, surface \`${project.designSystem.palette.surface}\`, border \`${project.designSystem.palette.border}\`, accent \`${project.designSystem.palette.accent}\`

## 2. Attached Visual Blueprints
${sliceGuide}

## 3. Inferred Responsive Layout Topology
\`\`\`text
${inferred.asciiMap}
\`\`\`
${formatInferredTreeLines(inferred.baseTree).join('\n')}

## 4. Block-by-Block Component & Composed Add-ons
${rootNodes.map((n) => describeNodeBlock(ab, n, 'en', options.verbosity)).join('\n\n')}

${connectorLines ? `## 5. Interaction Connectors\n${connectorLines}\n` : ''}
## 6. Execution Rules
- Strictly match the attached visual blueprint proportions and block-on-block socket/overlay relationships.
- Use realistic domain data (no Lorem Ipsum). Implement Loading, Empty, and Error states.
- Ask 2-3 brief clarifying questions if any data contract is ambiguous before generating code.`;

    return {
      content,
      designMd,
      estimatedTokens: estimateTokenCount(content),
      blockCount: allNodes.length,
    };
  }

  // Target 1 (Default): Coding Agent Full-Spec (Antigravity / Claude Code / Cursor)
  const lintGuardrails =
    lintIssues.length > 0
      ? lintIssues.map((i) => `- [${i.ruleId}] ${i.title}: ${i.suggestion}`).join('\n')
      : options.language === 'ko'
        ? '- 오프라인 UX Lint 통과 (대비율/경계/계층 정상)'
        : '- Offline UX Lint passed (contrast, bounds, hierarchy clean)';

  const content =
    options.language === 'ko'
      ? `<ui_ux_blueprint_spec>
# ${project.name} — ${ab.name} (\`${ab.route}\`) 구현 명세서

<attached_visual_references>
${sliceGuide}
${snapshotLines ? `\n### 멀티 상태 스냅샷 세트\n${snapshotLines}` : ''}
</attached_visual_references>

<product_context>
- **제품 개요**: ${project.description}
- **타겟 사용자**: ${project.targetAudience}
- **타겟 스택**: ${STACK_LABELS[project.techStack]}
- **기준 뷰포트**: ${ab.width}×${ab.height}px (\`${ab.preset}\`${ab.foldLineY ? `, Above-the-Fold Y=${ab.foldLineY}px` : ''})
</product_context>

<design_system>
- **충실도(Fidelity)**: \`${project.designSystem.fidelity}\` · **프리셋**: \`${getThemePreset(project.designSystem.presetId).koName}\`
- **Design Dials**: Density \`${project.designSystem.dials.density}/10\` | Roundness \`${project.designSystem.dials.roundness}/10\` | Elevation \`${project.designSystem.dials.elevation}/10\` | Motion \`${project.designSystem.dials.motion}/10\`
- **Palette**: bg \`${project.designSystem.palette.background}\`, surface \`${project.designSystem.palette.surface}\`, surfaceMuted \`${project.designSystem.palette.surfaceMuted}\`, border \`${project.designSystem.palette.border}\`, text \`${project.designSystem.palette.textPrimary}\`, muted \`${project.designSystem.palette.textSecondary}\`, accent \`${project.designSystem.palette.accent}\` (fg \`${project.designSystem.palette.accentForeground}\`)
- **Typography**: Heading/Body \`${project.designSystem.typography.headingFont}\`, Mono \`${project.designSystem.typography.monoFont}\`
</design_system>

<spatial_layout_topology>
### 거시 공간 배치도 (ASCII Blueprint)
\`\`\`text
${inferred.asciiMap}
\`\`\`

### XY-Cut 자동 추론 반응형 Flex/Grid 계층
${formatInferredTreeLines(inferred.baseTree).join('\n') || '- (컴포넌트를 배치해 주세요)'}
</spatial_layout_topology>

<component_and_composition_specs>
${rootNodes.map((n) => describeNodeBlock(ab, n, 'ko', options.verbosity)).join('\n\n')}
</component_and_composition_specs>

${connectorLines ? `<interaction_flow_graph>\n${connectorLines}\n</interaction_flow_graph>\n` : ''}${multiScreenSection}
<constraints_and_guardrails>
### Do
${project.designSystem.customDos.map((d) => `- ${d}`).join('\n')}
- 모든 결합 소켓(\`[B-XX.a]\`), 겉면 부착(\`[B-XX.att]\`), 트리거 오버레이(\`[B-XX.overlay]\`), 대체 상태(\`[B-XX.state:*]\`)를 코드로 빠짐없이 구현하세요.
- 시맨틱 HTML, WCAG 2.1 AA 키보드 접근성(\`Tab/Enter/Esc\`), \`prefers-reduced-motion\`을 준수하세요.

### Don't
${project.designSystem.customDonts.map((d) => `- ${d}`).join('\n')}
- 블루프린트에 배치된 컴포넌트 위치·비율·계층을 임의로 생략하거나 재정렬하지 마세요.

### UX Lint 사전 점검 참고
${lintGuardrails}
</constraints_and_guardrails>
</ui_ux_blueprint_spec>`
      : `<ui_ux_blueprint_spec>
# ${project.name} — ${ab.name} (\`${ab.route}\`) Implementation Spec

<attached_visual_references>
${sliceGuide}
${snapshotLines ? `\n### Multi-State Snapshot Pack\n${snapshotLines}` : ''}
</attached_visual_references>

<product_context>
- **Product**: ${project.description}
- **Audience**: ${project.targetAudience}
- **Target Stack**: ${STACK_LABELS[project.techStack]}
- **Base Viewport**: ${ab.width}×${ab.height}px (\`${ab.preset}\`${ab.foldLineY ? `, Above-the-Fold Y=${ab.foldLineY}px` : ''})
</product_context>

<design_system>
- **Fidelity**: \`${project.designSystem.fidelity}\` · **Preset**: \`${getThemePreset(project.designSystem.presetId).name}\`
- **Design Dials**: Density \`${project.designSystem.dials.density}/10\` | Roundness \`${project.designSystem.dials.roundness}/10\` | Elevation \`${project.designSystem.dials.elevation}/10\` | Motion \`${project.designSystem.dials.motion}/10\`
- **Palette**: bg \`${project.designSystem.palette.background}\`, surface \`${project.designSystem.palette.surface}\`, surfaceMuted \`${project.designSystem.palette.surfaceMuted}\`, border \`${project.designSystem.palette.border}\`, text \`${project.designSystem.palette.textPrimary}\`, muted \`${project.designSystem.palette.textSecondary}\`, accent \`${project.designSystem.palette.accent}\` (fg \`${project.designSystem.palette.accentForeground}\`)
- **Typography**: Heading/Body \`${project.designSystem.typography.headingFont}\`, Mono \`${project.designSystem.typography.monoFont}\`
</design_system>

<spatial_layout_topology>
### Macro Spatial Blueprint (ASCII)
\`\`\`text
${inferred.asciiMap}
\`\`\`

### XY-Cut Inferred Responsive Flex/Grid Hierarchy
${formatInferredTreeLines(inferred.baseTree).join('\n') || '- (Empty artboard)'}
</spatial_layout_topology>

<component_and_composition_specs>
${rootNodes.map((n) => describeNodeBlock(ab, n, 'en', options.verbosity)).join('\n\n')}
</component_and_composition_specs>

${connectorLines ? `<interaction_flow_graph>\n${connectorLines}\n</interaction_flow_graph>\n` : ''}${multiScreenSection}
<constraints_and_guardrails>
### Do
${project.designSystem.customDos.map((d) => `- ${d}`).join('\n')}
- Implement every composed socket (\`[B-XX.a]\`), attachment (\`[B-XX.att]\`), bound overlay (\`[B-XX.overlay]\`), and alternate state layer (\`[B-XX.state:*]\`).
- Enforce semantic HTML, WCAG 2.1 AA keyboard navigation, and \`prefers-reduced-motion\`.

### Don't
${project.designSystem.customDonts.map((d) => `- ${d}`).join('\n')}
- Do not omit, invent, or reorder the composed layout blocks without explicit instruction.

### UX Lint Advisory
${lintGuardrails}
</constraints_and_guardrails>
</ui_ux_blueprint_spec>`;

  return {
    content,
    designMd,
    estimatedTokens: estimateTokenCount(content),
    blockCount: allNodes.length,
  };
}
