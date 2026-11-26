import { computeDesignAuditReport } from '@/engines/ux-lint/autoFixer';
import type { StudioProject } from '@/types/studio';

export function buildRoutesAndFlowsMd(project: StudioProject): string {
  const artboards = Object.values(project.artboards);
  const flows = project.screenFlows ?? [];

  const routeRows = artboards
    .map(
      (ab) =>
        `| ${ab.isEntryScreen ? '🚩 ' : ''}**${ab.name}** | \`${ab.route}\` | \`${ab.preset}\` (${ab.width}×${ab.height}) | ${Object.keys(ab.nodes).length}개 |`,
    )
    .join('\n');

  const mermaidEdges =
    flows.length > 0
      ? flows
          .map((f) => {
            const fromAb = project.artboards[f.fromArtboardId];
            const toAb = project.artboards[f.toArtboardId];
            if (!fromAb || !toAb) return null;
            const fromId = f.fromArtboardId.replace(/[^a-zA-Z0-9]/g, '_');
            const toId = f.toArtboardId.replace(/[^a-zA-Z0-9]/g, '_');
            const lbl = `${f.trigger}: ${f.label}${f.condition ? ` (${f.condition})` : ''}`.replace(
              /"/g,
              "'",
            );
            return `  ${fromId}["${fromAb.name} (${fromAb.route})"] -->|"${lbl} [${f.transition}]"| ${toId}["${toAb.name} (${toAb.route})"]`;
          })
          .filter(Boolean)
          .join('\n')
      : artboards
          .map((ab) => {
            const id = ab.id.replace(/[^a-zA-Z0-9]/g, '_');
            return `  ${id}["${ab.name} (${ab.route})"]`;
          })
          .join('\n');

  const flowTable =
    flows.length > 0
      ? flows
          .map((f) => {
            const fromAb = project.artboards[f.fromArtboardId];
            const toAb = project.artboards[f.toArtboardId];
            const node = f.fromNodeId !== '*' ? fromAb?.nodes[f.fromNodeId] : undefined;
            return `| ${fromAb?.name ?? f.fromArtboardId} | ${node ? `\`[${node.markId}]\` ${node.name}` : '화면 기본'} | \`${f.trigger}\` | → **${toAb?.name ?? f.toArtboardId}** (\`${toAb?.route ?? ''}\`) | \`${f.transition}\` | ${f.condition ?? '-'} |`;
          })
          .join('\n')
      : '| - | - | - | 연결된 화면 전환 없음 | - | - |';

  return `# Routes & Screen Flow Specification — ${project.name}

## 1. Screen Inventory (${artboards.length} Screens)

| Screen | Route | Viewport | Blocks |
| :--- | :--- | :--- | :---: |
${routeRows}

## 2. Multi-Screen Flow Diagram (Mermaid)

\`\`\`mermaid
flowchart LR
${mermaidEdges}
\`\`\`

## 3. Detailed Transition Matrix (${flows.length} Flows)

| Source Screen | Trigger Element | Event | Target Screen | Transition | Condition |
| :--- | :--- | :--- | :--- | :--- | :--- |
${flowTable}
`;
}

export function buildAuditReportMd(project: StudioProject): string {
  const report = computeDesignAuditReport(project);

  const catTable = report.categories
    .map(
      (c) => `| ${c.label} | **${c.score} / ${c.max}** | ${Math.round((c.score / c.max) * 100)}% |`,
    )
    .join('\n');

  const issueLines =
    report.issues.length > 0
      ? report.issues
          .map(
            (i) =>
              `- **[${i.severity.toUpperCase()} / ${i.ruleId}] ${i.title}**: ${i.message} → _${i.suggestion}_`,
          )
          .join('\n')
      : '- ✅ 모든 자동 검수 항목(WCAG 대비, 8px 그리드, 예외 상태, 화면 플로우, CTA 위계)을 통과했습니다.';

  return `# Automated Design Quality Audit Report — ${project.name}

- **Overall Quality Score**: **${report.score} / 100 (Grade ${report.grade})**
- **Design System Preset**: \`${project.designSystem.presetId}\` (Fidelity: \`${project.designSystem.fidelity}\`)

## Category Breakdown

| Category | Score | Ratio |
| :--- | :---: | :---: |
${catTable}

## Findings & Actionable Recommendations

${issueLines}
`;
}

export function buildAgentSkillMd(project: StudioProject): string {
  const artboardCount = Object.keys(project.artboards).length;
  const flowCount = (project.screenFlows ?? []).length;

  return `---
name: implement-modu-app
description: Implement the complete multi-screen frontend application "${project.name}" (${artboardCount} screens, ${flowCount} flows) exported from Modu Studio with production-grade UI/UX quality, WCAG 2.1 AA accessibility, and zero design drift.
---

# Modu Studio Frontend Implementation Skill

Use this skill whenever an AI coding agent (Antigravity, Claude Code, Cursor, Codex) receives this exported package to build or refine **${project.name}**.

## 1. Required Context Reading Order (Mandatory)
Before writing any code, read these files in order:
1. \`DESIGN.md\` — Single source of truth for colors, typography, radius, elevation, motion dials, and Do/Don't guardrails.
2. \`ROUTES_AND_FLOWS.md\` — Full multi-screen route map, Mermaid navigation graph, and screen transition specs.
3. \`PROMPT.md\` — Detailed Set-of-Mark (\`[B-XX]\`) component hierarchy, exact item counts, custom on-canvas copy, and UX interaction rules.
4. \`design-audit-report.md\` — Accessibility & UX quality baseline.
5. \`01-blueprint-som.png\` & \`02-preview-clean.png\` — Visual spatial ground truth.
6. \`starter-app/\` — Deterministic scaffolded React + Tailwind v4 starter code.

## 2. Recommended Companion Frontend Design Skills
If installed in your agent environment, apply these specialist standards during polish:
- **Visual Direction & Anti-Slop**: \`frontend-design\` & \`theme-factory\` (honor \`DESIGN.md\` palette tokens strictly — no generic purple glows or Lorem Ipsum).
- **Layout & UI Craft**: \`ui-ux-pro-max\` & \`beautiful-shadows\` (use crisp 1px borders + layered neutral ambient shadows).
- **Accessibility & States**: \`frontend-ui-engineering\` (WCAG 2.1 AA contrast >= 4.5:1, semantic HTML, full keyboard Tab/Enter/Esc support, \`:focus-visible\` rings, Loading/Empty/Error states for every data block).
- **Motion Choreography**: \`animation-systems\` (respect \`prefers-reduced-motion\`, smooth \`power2.out\` / spring screen transitions matching \`ROUTES_AND_FLOWS.md\`).

## 3. Execution Checklist
1. **Tokens First**: Verify \`src/styles/tokens.css\` matches every color and radius token in \`DESIGN.md\`.
2. **All Screens & Flows**: Implement all **${artboardCount} screens** and wire all **${flowCount} navigation flows** so every linked CTA transitions seamlessly.
3. **Exact Structure & Counts**: Respect exact repeatable item counts (KPI cards, table rows/columns, tabs, pricing tiers) and all custom edited copy recorded in \`PROMPT.md\`.
4. **Responsive Verification**: Verify desktop (\`1280px\`), tablet (\`768px\`), and mobile (\`390px\`) layouts with zero horizontal overflow or clipping.
5. **Final Gate**: Run \`npm run build\` (0 TypeScript / bundler errors) and visually inspect the live running app in a browser before finishing.
`;
}

export function buildPackageReadmeMd(project: StudioProject): string {
  return `# ${project.name} — Modu Studio Handoff & Starter Package

> ${project.description || 'Modu Studio에서 생성된 멀티 스크린 UI/UX 설계 및 실행 코드 패키지입니다.'}

## 📦 포함된 파일 구성
- \`starter-app/\` — 바로 실행 가능한 **React 19 + Tailwind CSS v4 + TypeScript** 멀티 스크린 스타터 앱
- \`PROMPT.md\` — Set-of-Mark(\`[B-XX]\`) 기반 AI 코딩 에이전트 구현 명세서
- \`DESIGN.md\` — Google Stitch 표준 디자인 시스템 토큰 및 Do/Don't 가이드
- \`ROUTES_AND_FLOWS.md\` — 전체 화면 라우트 표 및 Mermaid 플로우 다이어그램
- \`design-audit-report.md\` — 접근성·그리드·상태·플로우 자동 품질 검수 리포트
- \`.agent/skills/implement-modu-app/SKILL.md\` — AI 코딩 에이전트용 프로덕션 구현 스킬 지침서
- \`01-blueprint-som.png\` / \`02-preview-clean.png\` — 시각 블루프린트 캡처 이미지
- \`layout-ir.json\` / \`schema.json\` — 기계 판독용 전체 레이아웃 IR

## 🚀 1분 만에 로컬에서 스타터 앱 실행하기
\`\`\`bash
cd starter-app
npm install
npm run dev
\`\`\`

## 🤖 AI 코딩 에이전트(Antigravity / Claude Code / Cursor)에 넘기기
이 폴더를 프로젝트 루트(예: \`docs/ui-spec/\`)에 풀고 아래와 같이 지시하세요:
> \`@docs/ui-spec/.agent/skills/implement-modu-app/SKILL.md\` 스킬과 \`@docs/ui-spec/PROMPT.md\`, \`@docs/ui-spec/DESIGN.md\`, \`@docs/ui-spec/ROUTES_AND_FLOWS.md\`를 따라 프로덕션 품질로 완성해줘.
`;
}
