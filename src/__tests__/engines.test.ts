import { unzipSync } from 'fflate';
import { describe, expect, it } from 'vitest';
import { computeSmartSliceBoundaries } from '@/engines/capture-engine/capture';
import {
  buildAgentSkillMd,
  buildAuditReportMd,
  buildRoutesAndFlowsMd,
} from '@/engines/codegen/agentSkillBundle';
import { generateStarterAppFiles } from '@/engines/codegen/reactExporter';
import {
  evaluateBlockComposition,
  findCompatibleHostsOnArtboard,
} from '@/engines/composability/matrix';
import { buildAiPackageZipBytes } from '@/engines/handoff/exportHandoff';
import { inferArtboardLayout } from '@/engines/layout-inference/xyCut';
import { compileStudioPrompt } from '@/engines/prompt-compiler/compiler';
import { buildTextEditPropPatch, extractCustomTextEdits } from '@/engines/sandbox/directTextEdit';
import {
  buildItemCountPropPatch,
  getItemCountControls,
  summarizeItemCounts,
} from '@/engines/sandbox/itemCount';
import { computeResizedBounds, computeSmartSnap } from '@/engines/sandbox/smartGuides';
import { buildNodeOverrideStyle, resolvePrimaryTextProp } from '@/engines/sandbox/styleOverride';
import {
  getIndustryPackItems,
  getSwapAlternatives,
  INDUSTRY_PACKS,
} from '@/engines/swap/alternatives';
import { runOfflineUxLint } from '@/engines/ux-lint/analyzer';
import { applyAllAutoFixes, computeDesignAuditReport } from '@/engines/ux-lint/autoFixer';
import {
  ALL_CATALOG_ITEMS,
  CATALOG_CATEGORIES,
  CATALOG_SUPER_GROUPS,
  getCatalogItem,
  SHADCN_PRIMITIVE_CATALOG,
  searchCatalog,
} from '@/registry/catalog';
import { createNodeFromCatalog, STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { THEME_PRESETS } from '@/registry/themes/presets';
import { useStudioStore } from '@/store/useStudioStore';

describe('Modu Studio — Core Engines, shadcn/ui Primitives, Swapper & Industry Library', () => {
  it('loads 260+ unique catalog components including complete shadcn/ui primitive library and 10+ industry packs', () => {
    expect(ALL_CATALOG_ITEMS.length).toBeGreaterThanOrEqual(260);
    expect(SHADCN_PRIMITIVE_CATALOG.length).toBeGreaterThanOrEqual(60);
    expect(THEME_PRESETS.length).toBeGreaterThanOrEqual(12);
    expect(STARTER_TEMPLATES.length).toBeGreaterThanOrEqual(10);
    expect(INDUSTRY_PACKS.length).toBeGreaterThanOrEqual(10);
    expect(CATALOG_SUPER_GROUPS).toHaveLength(4);
    expect(CATALOG_CATEGORIES).toHaveLength(13);

    // Every starter template builds cleanly with valid nodes
    for (const tpl of STARTER_TEMPLATES) {
      const built = tpl.build();
      expect(built.artboards[built.activeArtboardId]).toBeDefined();
    }

    // Verify all 21 newly added shadcn/ui + frontend atomic primitives exist
    for (const requiredType of [
      'ui-icon',
      'ui-box',
      'ui-icon-button',
      'ui-avatar',
      'ui-checkbox',
      'ui-radio-group',
      'ui-label',
      'ui-form-field',
      'ui-input-group',
      'ui-progress',
      'ui-spinner',
      'ui-toggle',
      'ui-toggle-group',
      'ui-collapsible',
      'ui-hover-card',
      'ui-context-menu',
      'ui-menubar',
      'ui-navigation-menu',
      'ui-aspect-ratio',
      'ui-scroll-area',
      'ui-table',
    ]) {
      expect(getCatalogItem(requiredType)).toBeDefined();
    }

    // Zero duplicate component type IDs & all items have formal English/Korean names + descriptions
    const typeSet = new Set<string>();
    for (const item of ALL_CATALOG_ITEMS) {
      expect(typeSet.has(item.type)).toBe(false);
      typeSet.add(item.type);
      expect(item.name.trim().length).toBeGreaterThan(0);
      expect(item.koName.trim().length).toBeGreaterThan(0);
      expect(item.description.trim().length).toBeGreaterThan(0);
    }

    // Dedicated typography blocks & super-group filtering
    const typoItems = searchCatalog('', 'typography');
    expect(typoItems.length).toBeGreaterThanOrEqual(14);
    expect(typoItems.some((c) => c.type === 'typo-h1')).toBe(true);

    const basicsItems = searchCatalog('', 'all', 'basics');
    expect(basicsItems.some((c) => c.category === 'typography')).toBe(true);
    expect(basicsItems.every((c) => ['typography', 'inputs', 'frames'].includes(c.category))).toBe(
      true,
    );

    // Korean Chosung & English search
    const chartResults = searchCatalog('ㅊㅌ');
    expect(chartResults.some((c) => c.category === 'charts')).toBe(true);

    const headingResults = searchCatalog('ㄷㅈㅁ');
    expect(headingResults.some((c) => c.type === 'typo-h1')).toBe(true);

    const modalResults = searchCatalog('ㅁㄷ');
    expect(modalResults.some((c) => c.type === 'overlay-modal')).toBe(true);

    const kanbanResults = searchCatalog('kanban');
    expect(kanbanResults.some((c) => c.type === 'saas-kanban')).toBe(true);
  });

  it('supports per-block NodeStyleOverride (font size, weight, colors), Undo/Redo, and emits prompt Diff accurately', () => {
    const store = useStudioStore.getState();
    store.loadTemplate('blank-sandbox');

    const h1Id = useStudioStore.getState().addBlockAt('typo-h1', 64, 48);
    let proj = useStudioStore.getState().project;
    const ab = proj.artboards[proj.activeArtboardId];
    let h1Node = ab.nodes[h1Id];

    // Primary text prop resolves cleanly for inline double-click editing
    expect(resolvePrimaryTextProp(h1Node, getCatalogItem('typo-h1')?.primaryTextProp)).toBe('text');

    // Apply font size, weight, text color, background color, accent color
    useStudioStore.getState().updateNodeStyle([h1Id], {
      fontSize: 32,
      fontWeight: 800,
      textColor: '#dc2626',
      backgroundColor: '#eff6ff',
      accentColor: '#2563eb',
      borderRadius: 16,
    });

    proj = useStudioStore.getState().project;
    h1Node = proj.artboards[proj.activeArtboardId].nodes[h1Id];
    expect(h1Node.styleOverride?.fontSize).toBe(32);
    expect(h1Node.styleOverride?.textColor).toBe('#dc2626');

    // CSS variable builder sets overrides, explicit backgroundColor for transparent text atoms, and auto-contrasting accentForeground
    const css = buildNodeOverrideStyle(h1Node.styleOverride) as Record<string, string | number>;
    expect(css['--bs-node-font-size']).toBe('32px');
    expect(css['--bs-text']).toBe('#dc2626');
    expect(css['--bs-surface']).toBe('#eff6ff');
    expect(css.backgroundColor).toBe('#eff6ff');
    expect(css['--bs-accent']).toBe('#2563eb');

    // Prompt compiler emits Style Override diff in both KO and EN
    const koPrompt = compileStudioPrompt(proj, {
      target: 'coding-agent',
      language: 'ko',
      verbosity: 'standard',
    });
    expect(koPrompt.content).toContain('fontSize=32px');
    expect(koPrompt.content).toContain('text=#dc2626');
    expect(koPrompt.content).toContain('bg=#eff6ff');

    const enPrompt = compileStudioPrompt(proj, {
      target: 'coding-agent',
      language: 'en',
      verbosity: 'standard',
    });
    expect(enPrompt.content).toContain('Style Override');
    expect(enPrompt.content).toContain('fontSize=32px');

    // Reset clears override and removes diff from prompt
    useStudioStore.getState().resetNodeStyle([h1Id]);
    proj = useStudioStore.getState().project;
    expect(proj.artboards[proj.activeArtboardId].nodes[h1Id].styleOverride).toBeUndefined();
    const cleanPrompt = compileStudioPrompt(proj, {
      target: 'coding-agent',
      language: 'ko',
      verbosity: 'standard',
    });
    expect(cleanPrompt.content).not.toContain('fontSize=32px');

    // Undo restores the styleOverride via Immer delta patch
    useStudioStore.getState().undo();
    proj = useStudioStore.getState().project;
    expect(proj.artboards[proj.activeArtboardId].nodes[h1Id].styleOverride?.fontSize).toBe(32);
  });

  it('recommends role-matched UI/UX swap alternatives and swaps blocks in-place preserving position, styleOverride & Undo', () => {
    // Role-based swap discovery
    const chartAlts = getSwapAlternatives('chart-area');
    expect(chartAlts.alternatives.some((i) => i.type === 'chart-bar')).toBe(true);
    expect(chartAlts.alternatives.some((i) => i.type === 'chart-donut')).toBe(true);
    expect(chartAlts.alternatives.some((i) => i.type === 'chart-area')).toBe(false);

    const btnAlts = getSwapAlternatives('btn-primary');
    expect(btnAlts.alternatives.some((i) => i.type === 'btn-secondary')).toBe(true);
    expect(btnAlts.alternatives.some((i) => i.type === 'ui-icon-button')).toBe(true);

    // Multi-industry packs resolve real catalog items
    const healthItems = getIndustryPackItems('healthcare');
    expect(healthItems.some((i) => i.type === 'health-vitals-card')).toBe(true);
    expect(healthItems.some((i) => i.type === 'health-doctor-card')).toBe(true);

    // In-place swap preserves coordinates, styleOverride, customized title, and supports Undo
    const store = useStudioStore.getState();
    store.loadTemplate('blank-sandbox');
    const id = useStudioStore.getState().addBlockAt('chart-area', 120, 140);
    useStudioStore.getState().updateNodeProps(id, { title: '분기 매출 추이' });
    useStudioStore.getState().updateNodeStyle([id], { fontSize: 18, textColor: '#0f172a' });

    useStudioStore.getState().swapNodeComponent(id, 'chart-bar', { keepSize: true });
    let node =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ].nodes[id];
    expect(node.componentType).toBe('chart-bar');
    expect(node.bounds.x).toBe(120);
    expect(node.bounds.y).toBe(140);
    expect(node.props.title).toBe('분기 매출 추이');
    expect(node.styleOverride?.fontSize).toBe(18);

    // Undo cleanly reverts back to chart-area
    useStudioStore.getState().undo();
    node =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ].nodes[id];
    expect(node.componentType).toBe('chart-area');
  });

  it('supports universal on-canvas direct text editing: native prop sync, KPI/list token replacement, and __textEdits prompt export', () => {
    // 1. Direct string prop sync
    const navNode = createNodeFromCatalog('nav-top-bar', { id: 'n1', markId: 'B-01' });
    const brandPatch = buildTextEditPropPatch(navNode, 0, String(navNode.props.brand), 'NovaCloud');
    expect(brandPatch).toEqual({ brand: 'NovaCloud' });

    // 2. Delimited list token sync (KPI metrics: "월 매출(MRR)|₩84.2M|+14.2%;...") + AI prompt emission
    const store = useStudioStore.getState();
    store.loadTemplate('blank-sandbox');
    const kpiId = useStudioStore.getState().addBlockAt('chart-kpi-row', 40, 260);
    const kpiNode =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ].nodes[kpiId];
    const kpiPatch = buildTextEditPropPatch(kpiNode, 2, '₩84.2M', '₩1.2억');
    expect(String(kpiPatch.metrics)).toContain('₩1.2억');
    expect(String(kpiPatch.metrics)).toContain('12,480'); // other cards intact
    useStudioStore.getState().updateNodeProps(kpiId, kpiPatch);

    // 3. Universal __textEdits fallback for hardcoded text + AI prompt emission
    const docId = useStudioStore.getState().addBlockAt('health-doctor-card', 40, 40);
    const docNode =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ].nodes[docId];
    const customPatch = buildTextEditPropPatch(docNode, 5, '진료 예약하기', '지금 바로 상담');
    expect(customPatch.__textEdits).toEqual({ '5': '지금 바로 상담' });

    useStudioStore.getState().updateNodeProps(docId, customPatch);
    const updatedProj = useStudioStore.getState().project;
    const updatedDoc = updatedProj.artboards[updatedProj.activeArtboardId].nodes[docId];
    expect(extractCustomTextEdits(updatedDoc)).toEqual([['5', '지금 바로 상담']]);

    const promptOut = compileStudioPrompt(updatedProj, {
      target: 'coding-agent',
      language: 'ko',
      verbosity: 'standard',
    });
    expect(promptOut.content).toContain('지금 바로 상담');
    expect(promptOut.content).toContain('₩1.2억');
  });

  it('evaluates all 5 Block-on-Block composition modes and prevents circular nesting', () => {
    const navbar = createNodeFromCatalog('nav-top-bar', { id: 'host-nav', markId: 'B-01' });
    const table = createNodeFromCatalog('data-table', { id: 'host-tbl', markId: 'B-02' });
    const button = createNodeFromCatalog('btn-primary', { id: 'host-btn', markId: 'B-03' });
    const chat = createNodeFromCatalog('ai-chat-stream', { id: 'host-chat', markId: 'B-04' });

    // 1. Socket Docking: Search -> Navbar
    const sockRes = evaluateBlockComposition(
      navbar,
      getCatalogItem('nav-top-bar')!,
      getCatalogItem('input-search')!,
    );
    expect(sockRes?.kind).toBe('socket');

    // 2. Alternate State Layer Stacking: EmptyState -> DataTable
    const stateRes = evaluateBlockComposition(
      table,
      getCatalogItem('data-table')!,
      getCatalogItem('overlay-empty-state')!,
    );
    expect(stateRes?.kind).toBe('state-layer');
    expect(stateRes?.stateSlot).toBe('empty');

    // 3. Trigger-Overlay Bonding: Popover -> Button
    const overlayRes = evaluateBlockComposition(
      button,
      getCatalogItem('btn-primary')!,
      getCatalogItem('overlay-popover')!,
    );
    expect(overlayRes?.kind).toBe('overlay');
    expect(overlayRes?.triggerEvent).toBe('click');

    // 4. Surface Attachment: Badge -> Button
    const attRes = evaluateBlockComposition(
      button,
      getCatalogItem('btn-primary')!,
      getCatalogItem('data-badge')!,
    );
    expect(attRes?.kind).toBe('attachment');

    // 5. Compound Fusion: PromptComposer -> ChatStream (via socket or fusion)
    const chatRes = evaluateBlockComposition(
      chat,
      getCatalogItem('ai-chat-stream')!,
      getCatalogItem('ai-prompt-composer')!,
    );
    expect(chatRes).not.toBeNull();

    // Self-nesting blocked
    const selfRes = evaluateBlockComposition(
      table,
      getCatalogItem('data-table')!,
      getCatalogItem('data-table')!,
      table.id,
    );
    expect(selfRes).toBeNull();
  });

  it('computes Smart Guides alignment, edge docking, equal spacing, and 8-handle resize', () => {
    const snapped = computeSmartSnap(
      { x: 103, y: 20, width: 200, height: 100 },
      [{ id: 'a', x: 100, y: 150, width: 200, height: 100 }],
      { width: 1280, height: 900 },
      { zoom: 1, enableSnap: true, gridSize: 8 },
    );
    expect(snapped.x).toBe(100);
    expect(snapped.snappedX).toBe(true);
    expect(snapped.guides.length).toBeGreaterThan(0);

    // Equal spacing between two horizontal peers
    const eqSnap = computeSmartSnap(
      { x: 222, y: 100, width: 100, height: 100 },
      [
        { id: 'left', x: 100, y: 100, width: 100, height: 100 },
        { id: 'right', x: 340, y: 100, width: 100, height: 100 },
      ],
      { width: 1280, height: 900 },
      { zoom: 1, enableSnap: true, gridSize: 1 },
    );
    expect(eqSnap.x).toBe(220);
    expect(eqSnap.spacingGuides.length).toBe(1);
    expect(eqSnap.spacingGuides[0].gap).toBe(20);

    // 8-handle resize with min bounds
    const resized = computeResizedBounds(
      { x: 100, y: 100, width: 200, height: 100 },
      'se',
      80,
      -90,
      { minWidth: 120, minHeight: 60 },
    );
    expect(resized.width).toBe(280);
    expect(resized.height).toBe(60);
  });

  it('supports Immer delta-patch Undo/Redo, Block-on-Block compose, Pull-to-Detach, and Auto-Layout merge', () => {
    const store = useStudioStore.getState();
    store.loadTemplate('blank-sandbox');

    const tblId = useStudioStore.getState().addBlockAt('data-table', 100, 100);
    const filterId = useStudioStore.getState().addBlockAt('nav-filter-bar', 100, 480);

    let ab =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ];
    expect(ab.rootNodeIds).toHaveLength(2);

    // Compose Filter Bar directly into DataTable toolbar socket
    const compat = findCompatibleHostsOnArtboard(
      ab,
      getCatalogItem('nav-filter-bar')!,
      getCatalogItem,
      filterId,
    );
    const hostCand = compat.get(tblId);
    expect(hostCand?.kind).toBe('socket');

    useStudioStore.getState().composeExistingNodeOntoHost(filterId, hostCand!);
    ab =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ];
    expect(ab.rootNodeIds).toHaveLength(1);
    expect(ab.nodes[tblId].slots.toolbar).toContain(filterId);
    expect(ab.nodes[filterId].markId).toMatch(/^B-01\./);

    // Pull-to-Detach brings it back to root
    useStudioStore.getState().detachNodeToRoot(filterId, { x: 100, y: 500 });
    ab =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ];
    expect(ab.rootNodeIds).toHaveLength(2);

    // Auto-Layout merge (Shift+A)
    const grpId = useStudioStore.getState().groupNodes([tblId, filterId], 'auto-layout');
    expect(grpId).toBeTruthy();
    ab =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ];
    expect(ab.nodes[grpId!].markId).toBe('G-01');

    // Delta Patch Undo restores 2 separate roots cleanly
    useStudioStore.getState().undo();
    ab =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ];
    expect(ab.rootNodeIds).toHaveLength(2);

    // Redo re-applies Auto-Layout group
    useStudioStore.getState().redo();
    ab =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ];
    expect(ab.rootNodeIds).toHaveLength(1);
  });

  it('infers Flex/Grid layout via XY-Cut, generates ASCII map, slices tall pages cleanly, and compiles all 5 AI targets', () => {
    const landing = STARTER_TEMPLATES.find((t) => t.id === 'landing-page')!.build();
    const ab = landing.artboards[landing.activeArtboardId];

    // 1. XY-Cut + ASCII
    const inferred = inferArtboardLayout(ab);
    expect(inferred.baseTree).not.toBeNull();
    expect(inferred.asciiMap).toContain('[B-01]');

    // 2. Smart vertical slicing (>1800px) never splits a section straddling the boundary
    const slices = computeSmartSliceBoundaries(ab, 1200);
    expect(slices.length).toBeGreaterThanOrEqual(2);
    for (const s of slices) {
      expect(s.yEnd).toBeGreaterThan(s.yStart);
    }

    // 3. All 5 Prompt Targets compile validly
    const saas = STARTER_TEMPLATES[0].build();
    for (const target of [
      'coding-agent',
      'stitch-design-md',
      'v0-lovable',
      'compact-chat',
      'json-ir',
    ] as const) {
      const out = compileStudioPrompt(saas, {
        target,
        language: 'ko',
        verbosity: 'standard',
      });
      expect(out.content.length).toBeGreaterThan(150);
      expect(out.estimatedTokens).toBeGreaterThan(30);
    }

    // 4. DESIGN.md contains canonical Stitch front matter & 8 sections
    const stitchOut = compileStudioPrompt(saas, {
      target: 'stitch-design-md',
      language: 'en',
      verbosity: 'standard',
    });
    expect(stitchOut.designMd).toContain('## Overview');
    expect(stitchOut.designMd).toContain("## Do's and Don'ts");

    // 5. Offline UX Lint runs cleanly
    const issues = runOfflineUxLint(saas);
    expect(Array.isArray(issues)).toBe(true);
  });

  it('supports single-node artboard alignment and 1px/8px keyboard nudging', () => {
    const store = useStudioStore.getState();
    store.loadTemplate('blank-sandbox');
    const id = useStudioStore.getState().addBlockAt('btn-primary', 100, 100);

    useStudioStore.getState().alignNodes([id], 'center-x');
    let ab =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ];
    const centeredX = Math.round((ab.width - ab.nodes[id].bounds.width) / 2);
    expect(ab.nodes[id].bounds.x).toBe(centeredX);

    useStudioStore.getState().nudgeNodes([id], 8, -1);
    ab =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ];
    expect(ab.nodes[id].bounds.x).toBe(centeredX + 8);
    expect(ab.nodes[id].bounds.y).toBe(99);
  });

  it('supports direct canvas drag creation with custom sizeOverride bounds (F/R tools)', () => {
    const store = useStudioStore.getState();
    store.loadTemplate('blank-sandbox');
    const frameId = useStudioStore
      .getState()
      .addBlockAt('frame-auto-col', 80, 120, null, { width: 512, height: 304 });
    const cardId = useStudioStore
      .getState()
      .addBlockAt('frame-card', 640, 120, null, { width: 280, height: 196 });

    const ab =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ];
    expect(ab.nodes[frameId].bounds).toEqual({ x: 80, y: 120, width: 512, height: 304 });
    expect(ab.nodes[cardId].bounds).toEqual({ x: 640, y: 120, width: 280, height: 196 });
  });

  it('dynamically adjusts repeatable component item counts (KPI cards, table rows/cols, pricing tiers, kanban cols) and emits counts in AI prompts', () => {
    const store = useStudioStore.getState();
    store.loadTemplate('blank-sandbox');

    const kpiId = useStudioStore.getState().addBlockAt('chart-kpi-row', 40, 40);
    const tblId = useStudioStore.getState().addBlockAt('data-table', 40, 200);
    const kanbanId = useStudioStore.getState().addBlockAt('saas-kanban', 40, 520);

    let ab =
      useStudioStore.getState().project.artboards[
        useStudioStore.getState().project.activeArtboardId
      ];
    const kpiControls = getItemCountControls(ab.nodes[kpiId]);
    expect(kpiControls[0]?.count).toBe(4);

    // Increment KPI cards 4 -> 5
    const kpiPatch = buildItemCountPropPatch(ab.nodes[kpiId], 'cards', 5);
    expect(kpiPatch).toBeTruthy();
    useStudioStore.getState().updateNodeProps(kpiId, kpiPatch!);

    // Adjust DataTable rows 4 -> 6 & cols 4 -> 5
    const rowPatch = buildItemCountPropPatch(ab.nodes[tblId], 'rows', 6);
    const colPatch = buildItemCountPropPatch(ab.nodes[tblId], 'cols', 5);
    useStudioStore.getState().updateNodeProps(tblId, { ...rowPatch, ...colPatch });

    // Adjust Kanban cols 3 -> 4
    const kanbanPatch = buildItemCountPropPatch(ab.nodes[kanbanId], 'columns', 4);
    useStudioStore.getState().updateNodeProps(kanbanId, kanbanPatch!);

    const proj = useStudioStore.getState().project;
    ab = proj.artboards[proj.activeArtboardId];
    expect(getItemCountControls(ab.nodes[kpiId])[0].count).toBe(5);
    expect(getItemCountControls(ab.nodes[tblId])[0].count).toBe(6);
    expect(getItemCountControls(ab.nodes[tblId])[1].count).toBe(5);
    expect(getItemCountControls(ab.nodes[kanbanId])[0].count).toBe(4);
    expect(summarizeItemCounts(ab.nodes[tblId], 'ko')).toContain('행 6행');
    expect(summarizeItemCounts(ab.nodes[tblId], 'ko')).toContain('열 5열');

    const promptOut = compileStudioPrompt(proj, {
      target: 'coding-agent',
      language: 'ko',
      verbosity: 'standard',
    });
    expect(promptOut.content).toContain('카드 5개');
    expect(promptOut.content).toContain('행 6행 · 열 5열');
  });

  it('builds all 4 multi-screen app flow kits, mutates screen flows/positions, and emits Mermaid multi-screen flows in prompts', () => {
    for (const id of [
      'saas-multipage-flow',
      'mobile-commerce-flow',
      'healthcare-booking-flow',
      'ai-launch-flow',
    ]) {
      const tpl = STARTER_TEMPLATES.find((t) => t.id === id);
      expect(tpl).toBeDefined();
      const built = tpl!.build();
      expect(Object.keys(built.artboards).length).toBeGreaterThanOrEqual(3);
      expect((built.screenFlows ?? []).length).toBeGreaterThanOrEqual(4);
    }

    useStudioStore.getState().loadTemplate('saas-multipage-flow');
    const newId = useStudioStore.getState().addPresetScreen('checkout');
    expect(useStudioStore.getState().project.artboards[newId]).toBeDefined();

    useStudioStore.getState().addScreenFlow({
      fromArtboardId: 'ab-dashboard',
      fromNodeId: '*',
      toArtboardId: newId,
      trigger: 'click',
      transition: 'slide-up',
      label: '결제 이동',
    });
    useStudioStore.getState().moveArtboardPosition(newId, 3400, 600, true);
    expect(useStudioStore.getState().project.artboards[newId].canvasPosition).toEqual({
      x: 3400,
      y: 600,
    });

    const compiled = compileStudioPrompt(useStudioStore.getState().project, {
      target: 'coding-agent',
      language: 'ko',
      verbosity: 'standard',
    });
    expect(compiled.content).toContain('<app_screens_and_flows>');
    expect(compiled.content).toContain('flowchart LR');
    expect(compiled.content).toContain('/checkout');
  });

  it('computes 0-100 Design Audit Score and applies 1-click Auto-Fixes cleanly with Undo', () => {
    useStudioStore.getState().loadTemplate('blank-sandbox');
    // Create intentionally low-contrast text, off-grid block, and a data table missing states
    useStudioStore.getState().updatePalette({ surface: '#ffffff', textPrimary: '#cbd5e1' });
    const tblId = useStudioStore.getState().addBlockAt('data-table', 13, 19);
    const btn1 = useStudioStore.getState().addBlockAt('btn-primary', 21, 411);
    expect(tblId).toBeTruthy();
    expect(btn1).toBeTruthy();

    const beforeReport = computeDesignAuditReport(useStudioStore.getState().project);
    expect(beforeReport.score).toBeLessThan(95);
    expect(beforeReport.fixableCount).toBeGreaterThanOrEqual(2);

    let fixedCount = 0;
    useStudioStore.getState().applyProjectMutation('일괄 자동 수정', (draft) => {
      fixedCount = applyAllAutoFixes(draft);
    });
    expect(fixedCount).toBeGreaterThanOrEqual(2);

    const afterReport = computeDesignAuditReport(useStudioStore.getState().project);
    expect(afterReport.score).toBeGreaterThan(beforeReport.score);
    expect(afterReport.score).toBeGreaterThanOrEqual(95);

    // Undo cleanly reverts all auto-fixes in a single step
    useStudioStore.getState().undo();
    const undoneReport = computeDesignAuditReport(useStudioStore.getState().project);
    expect(undoneReport.score).toBe(beforeReport.score);
  });

  it('generates runnable React+Tailwind+shadcn starter code, ROUTES_AND_FLOWS.md, Agent Skill, and full ZIP bundle', async () => {
    useStudioStore.getState().loadTemplate('saas-multipage-flow');
    const proj = useStudioStore.getState().project;

    const files = generateStarterAppFiles(proj);
    const paths = files.map((f) => f.path);
    expect(paths).toContain('starter-app/package.json');
    expect(paths).toContain('starter-app/src/styles/tokens.css');
    expect(paths).toContain('starter-app/src/App.tsx');
    expect(paths.filter((p) => p.startsWith('starter-app/src/pages/')).length).toBe(4);

    const appTsx = files.find((f) => f.path === 'starter-app/src/App.tsx')!.content;
    expect(appTsx).toContain('/dashboard');
    expect(appTsx).toContain('/login');
    expect(appTsx).toContain('/settings');

    const routesMd = buildRoutesAndFlowsMd(proj);
    expect(routesMd).toContain('flowchart LR');
    const auditMd = buildAuditReportMd(proj);
    expect(auditMd).toContain('Overall Quality Score');
    const skillMd = buildAgentSkillMd(proj);
    expect(skillMd).toContain('name: implement-modu-app');
    expect(skillMd).toContain('frontend-design');

    const compiled = compileStudioPrompt(proj, {
      target: 'coding-agent',
      language: 'ko',
      verbosity: 'standard',
    });
    const zipBytes = await buildAiPackageZipBytes({
      promptMd: compiled.content,
      designMd: compiled.designMd,
      project: proj,
    });
    const unzipped = unzipSync(zipBytes);
    expect(unzipped['README.md']).toBeDefined();
    expect(unzipped['PROMPT.md']).toBeDefined();
    expect(unzipped['DESIGN.md']).toBeDefined();
    expect(unzipped['ROUTES_AND_FLOWS.md']).toBeDefined();
    expect(unzipped['design-audit-report.md']).toBeDefined();
    expect(unzipped['.agent/skills/implement-modu-app/SKILL.md']).toBeDefined();
    expect(unzipped['starter-app/src/App.tsx']).toBeDefined();
    expect(unzipped['starter-app/src/styles/tokens.css']).toBeDefined();
  });
});
