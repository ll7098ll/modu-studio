import { render } from '@testing-library/react';
import { transformWithOxc } from 'vite';
import { describe, expect, it } from 'vitest';
import { MiniComponentGlyph } from '@/components/workbench/MiniComponentGlyph';
import { applyBrandKitToArtboard, createDefaultBrandKit } from '@/engines/auto-apply/brandKit';
import { renderEssentialTsx } from '@/engines/codegen/essentialExport';
import { renderLandingTsx } from '@/engines/codegen/landingExport';
import { renderMobileTsx } from '@/engines/codegen/mobileExport';
import { renderWorkTsx } from '@/engines/codegen/workExport';
import { buildTextEditPropPatch } from '@/engines/sandbox/directTextEdit';
import { buildItemCountPropPatch, getItemCountControls } from '@/engines/sandbox/itemCount';
import { SWAP_ROLE_GROUPS } from '@/engines/swap/alternatives';
import { getCatalogItem, searchCatalog } from '@/registry/catalog';
import { ESSENTIAL_BLOCK_TYPES } from '@/registry/catalog/essentialBlocks';
import {
  LANDING_PAGE_SECTION_TYPES,
  LANDING_SECTION_TYPES,
} from '@/registry/catalog/landingSectionBlocks';
import { MOBILE_APP_TYPES } from '@/registry/catalog/mobileAppBlocks';
import { WORK_PATTERN_TYPES } from '@/registry/catalog/workPatternBlocks';
import {
  ELEMENT_GROUPS,
  easyText,
  GUIDE_KINDS,
  getEasyElement,
  guideCandidates,
  guideStepIndexOf,
  roleOfNode,
} from '@/registry/easyLanguage';
import { getPartDefs } from '@/registry/parts';
import { BlockRenderer } from '@/registry/renderers/BlockRenderer';
import { LANDING_SECTION_HEIGHTS, landingMobileHeight } from '@/registry/sections/landingHeights';
import { LANDING_SECTION_RECIPES } from '@/registry/sections/recipes/landingSections';
import { MOBILE_APP_SECTION_RECIPES } from '@/registry/sections/recipes/mobileAppSections';
import { WORK_PATTERN_SECTION_RECIPES } from '@/registry/sections/recipes/workPatternSections';
import { SECTION_RECIPES } from '@/registry/sections/sectionRecipes';
import { createNodeFromCatalog, STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import type { CatalogItem, SandboxNode } from '@/types/studio';

/**
 * The full block contract ("완성 기준").
 *
 * A block listed here must be complete for BOTH modes, not just present in the catalog:
 *  - common: renders every variant from theme tokens, has its own mini glyph, exports real code
 *  - easy mode: hand-written plain name + "when to use", sits in a purpose group, is searchable
 *  - pro mode: 3+ variants, inspector fields, a swap role group
 * Add each new bundle's types to CONTRACT_TYPES as it lands.
 */
const CONTRACT_TYPES: string[] = [
  ...ESSENTIAL_BLOCK_TYPES,
  ...LANDING_SECTION_TYPES,
  ...MOBILE_APP_TYPES,
  ...WORK_PATTERN_TYPES,
];

const EXPORT_CTX = { indent: '      ', styleAttr: '', clickAttr: '' };

/** The bundle exporters, tried in the same order reactExporter tries them. */
function exportTsx(node: SandboxNode): string | null {
  return (
    renderEssentialTsx(node, EXPORT_CTX) ??
    renderLandingTsx(node, EXPORT_CTX) ??
    renderMobileTsx(node, EXPORT_CTX) ??
    renderWorkTsx(node, EXPORT_CTX)
  );
}

function itemOf(type: string): CatalogItem {
  const item = getCatalogItem(type);
  if (!item) throw new Error(`missing catalog item: ${type}`);
  return item;
}

function renderNode(node: SandboxNode, isPlayMode = false): string {
  const { container, unmount } = render(
    <BlockRenderer
      node={node}
      isPlayMode={isPlayMode}
      renderSlot={(_key, fallback) => fallback ?? null}
      renderChildren={() => null}
      onPropEdit={() => {}}
    />,
  );
  const html = container.innerHTML;
  unmount();
  return html;
}

function renderGlyph(item: CatalogItem, type: string): string {
  const { container, unmount } = render(
    <MiniComponentGlyph category={item.category} type={type} />,
  );
  const html = container.innerHTML;
  unmount();
  return html;
}

describe('Block contract — every block added since bundle A', () => {
  it('registers all 60 blocks of bundles A to D', () => {
    expect(ESSENTIAL_BLOCK_TYPES).toHaveLength(18);
    expect(LANDING_SECTION_TYPES).toHaveLength(12);
    expect(MOBILE_APP_TYPES).toHaveLength(14);
    expect(WORK_PATTERN_TYPES).toHaveLength(16);
    expect(CONTRACT_TYPES).toHaveLength(60);
    expect(new Set(CONTRACT_TYPES).size).toBe(CONTRACT_TYPES.length);
    for (const type of CONTRACT_TYPES) expect(getCatalogItem(type), type).toBeDefined();
  });

  it('gives every block 3+ variants and inspector fields backed by default props', () => {
    for (const type of CONTRACT_TYPES) {
      const item = itemOf(type);
      expect(item.variants.length, type).toBeGreaterThanOrEqual(3);
      expect(
        item.variants.some((v) => v.id === item.defaultVariant),
        type,
      ).toBe(true);
      expect(item.inspectorFields?.length ?? 0, type).toBeGreaterThanOrEqual(1);
      for (const field of item.inspectorFields ?? []) {
        expect(field.key in item.defaultProps, `${type}.${field.key}`).toBe(true);
      }
      expect(item.semanticSummary(createNodeFromCatalog(type), 'ko').length, type).toBeGreaterThan(
        4,
      );
      expect(item.semanticSummary(createNodeFromCatalog(type), 'en').length, type).toBeGreaterThan(
        4,
      );
    }
  });

  it('renders every variant differently, without errors, using theme tokens only', () => {
    for (const type of CONTRACT_TYPES) {
      const item = itemOf(type);
      const seen = new Set<string>();
      for (const variant of item.variants) {
        const html = renderNode(createNodeFromCatalog(type, { variant: variant.id }));
        expect(html, `${type}/${variant.id}`).not.toContain('블록 렌더 오류');
        expect(html.length, `${type}/${variant.id}`).toBeGreaterThan(60);
        // White on the destructive colour is the only literal colour allowed.
        const literals = (html.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []).filter(
          (c) => c.toLowerCase() !== '#ffffff',
        );
        expect(literals, `${type}/${variant.id}`).toEqual([]);
        seen.add(html);
      }
      expect(seen.size, `${type} variants look identical`).toBe(item.variants.length);
    }
  });

  it('keeps a blank spacer invisible in play mode', () => {
    const spacer = createNodeFromCatalog('frame-spacer', { variant: 'blank' });
    expect(renderNode(spacer, false)).toContain('data-capture="exclude"');
    expect(renderNode(spacer, true)).not.toContain('빈 공간');
  });

  it('draws a dedicated mini glyph instead of the category fallback', () => {
    for (const type of CONTRACT_TYPES) {
      const item = itemOf(type);
      const own = renderGlyph(item, type);
      const fallback = renderGlyph(item, '__no-such-block__');
      expect(own, type).toContain('<svg');
      expect(own, type).not.toBe(fallback);
    }
  });

  it('exports real, syntactically valid React code for every variant', async () => {
    for (const type of CONTRACT_TYPES) {
      const item = itemOf(type);
      for (const variant of item.variants) {
        const node = createNodeFromCatalog(type, { variant: variant.id, markId: 'M1' });
        const tsx = exportTsx(node);
        expect(tsx, `${type}/${variant.id}`).not.toBeNull();
        expect(tsx, `${type}/${variant.id}`).toContain('data-mark="M1"');
        const source = `export function Probe() {\n  return (\n    <>\n${tsx}\n    </>\n  );\n}\n`;
        const out = await transformWithOxc(source, 'probe.tsx');
        expect(out.code.length, `${type}/${variant.id}`).toBeGreaterThan(40);
      }
    }
  });

  it('leaves non-essential blocks to the main exporter', () => {
    const other = createNodeFromCatalog('btn-primary');
    expect(exportTsx(other)).toBeNull();
  });

  it('has a hand-written easy name and "when to use" line in a purpose group', () => {
    const purposeGroups = ELEMENT_GROUPS.slice(1);
    for (const type of CONTRACT_TYPES) {
      const item = itemOf(type);
      const easy = getEasyElement(item);
      const autoWhen = easyText(item.description.split('(')[0].trim());
      expect(easy.when, type).not.toBe(autoWhen);
      expect(easy.when.endsWith('요'), `${type}: ${easy.when}`).toBe(true);
      // "SNS" is everyday Korean; any other Latin word means jargon leaked into the easy name.
      expect(easy.name.replace(/SNS/g, ''), type).not.toMatch(/[A-Za-z]/);
      expect(
        purposeGroups.some((g) => g.match(item)),
        type,
      ).toBe(true);
    }
  });

  it('can be found by its easy Korean name and by initial consonants', () => {
    for (const type of CONTRACT_TYPES) {
      const item = itemOf(type);
      const keyword = item.koName.split('(')[0].trim();
      expect(
        searchCatalog(keyword).some((i) => i.type === type),
        `${type} by "${keyword}"`,
      ).toBe(true);
    }
    expect(searchCatalog('ㄱㅁㄹ').some((i) => i.type === 'typo-bullet-list')).toBe(true);
    expect(searchCatalog('삭제').some((i) => i.type === 'btn-danger')).toBe(true);
  });

  it('belongs to a swap role group so pro mode can offer alternatives', () => {
    for (const type of CONTRACT_TYPES) {
      expect(
        SWAP_ROLE_GROUPS.some((g) => g.types.includes(type)),
        type,
      ).toBe(true);
    }
    for (const group of SWAP_ROLE_GROUPS) {
      for (const type of group.types) expect(getCatalogItem(type), type).toBeDefined();
    }
  });

  it('adds and removes list items through the count control', () => {
    const node = createNodeFromCatalog('typo-bullet-list');
    const [control] = getItemCountControls(node);
    expect(control.count).toBe(3);
    const patch = buildItemCountPropPatch(node, control.spec.id, 5);
    const grown: SandboxNode = { ...node, props: { ...node.props, ...patch } };
    expect(getItemCountControls(grown)[0].count).toBe(5);
    expect(renderNode(grown).split('<li').length - 1).toBe(5);
  });

  it('writes an on-canvas text edit back to the matching prop', () => {
    const list = createNodeFromCatalog('typo-bullet-list');
    expect(
      buildTextEditPropPatch(list, 1, '반려동물 동반 가능', '아이와 함께 오기 좋아요'),
    ).toEqual({ items: '무료 주차 2시간,아이와 함께 오기 좋아요,단체석 예약 가능' });
    const highlight = createNodeFromCatalog('typo-highlight');
    expect(buildTextEditPropPatch(highlight, 1, '내일 도착', '오늘 도착')).toEqual({
      highlight: '오늘 도착',
    });
  });
});

describe('Block contract — introduction-page sections (bundle B)', () => {
  it('lets easy mode switch at least two pieces on and off in every section', () => {
    for (const type of LANDING_SECTION_TYPES) {
      const parts = getPartDefs(createNodeFromCatalog(type));
      expect(parts.length, type).toBeGreaterThanOrEqual(2);
      expect(new Set(parts.map((p) => p.id)).size, type).toBe(parts.length);
    }
  });

  it('leaves switched-off pieces out of the exported code too', () => {
    const faq = createNodeFromCatalog('mkt-faq');
    expect(exportTsx(faq)).toContain('찾는 답이 없나요?');
    const trimmed: SandboxNode = { ...faq, props: { ...faq.props, hiddenParts: ['contact'] } };
    expect(exportTsx(trimmed)).not.toContain('찾는 답이 없나요?');

    for (const type of LANDING_SECTION_TYPES) {
      const node = createNodeFromCatalog(type);
      const full = exportTsx(node) ?? '';
      for (const part of getPartDefs(node)) {
        const hidden: SandboxNode = { ...node, props: { ...node.props, hiddenParts: [part.id] } };
        expect((exportTsx(hidden) ?? '').length, `${type}/${part.id}`).toBeLessThan(full.length);
      }
    }
  });

  it('renders every section variant at phone width without errors', () => {
    for (const type of LANDING_SECTION_TYPES) {
      for (const variant of itemOf(type).variants) {
        const html = renderNode(
          createNodeFromCatalog(type, {
            variant: variant.id,
            bounds: { x: 16, y: 0, width: 358, height: 480 },
          }),
        );
        expect(html, `${type}/${variant.id}`).not.toContain('블록 렌더 오류');
        expect(html.length, `${type}/${variant.id}`).toBeGreaterThan(200);
      }
    }
  });

  it('offers every page section as a ready-made recipe tagged with its role', () => {
    // Recipes are inserted by id, so a reused id silently inserts the wrong section.
    const allIds = SECTION_RECIPES.map((r) => r.id);
    expect(allIds.filter((id, idx) => allIds.indexOf(id) !== idx)).toEqual([]);
    expect(LANDING_SECTION_RECIPES).toHaveLength(LANDING_PAGE_SECTION_TYPES.length);
    for (const type of LANDING_PAGE_SECTION_TYPES) {
      const recipe = LANDING_SECTION_RECIPES.find((r) =>
        r.buildNodes(1280).some((n) => n.componentType === type),
      );
      expect(recipe, type).toBeDefined();
      if (!recipe) continue;
      expect(SECTION_RECIPES).toContain(recipe);
      for (const width of [1280, 980, 390]) {
        const [node] = recipe.buildNodes(width);
        expect(node.sectionRole, `${recipe.id}@${width}`).toBe(recipe.category);
        expect(roleOfNode(node), `${recipe.id}@${width}`).toBe(recipe.category);
      }
      // Without the recipe tag the type name alone must still map to the same role.
      expect(roleOfNode(createNodeFromCatalog(type)), type).toBe(recipe.category);
    }
  });

  it('ticks the FAQ guide step with an FAQ, not with any other trust section', () => {
    const shop = GUIDE_KINDS.find((k) => k.id === 'shop');
    expect(shop).toBeDefined();
    if (!shop) return;
    const faqIdx = shop.steps.findIndex((s) => s.id === 'faq');
    const reviewIdx = shop.steps.findIndex((s) => s.id === 'reviews');
    expect(faqIdx).toBeGreaterThan(reviewIdx);

    expect(guideStepIndexOf(shop, [createNodeFromCatalog('mkt-faq')])).toBe(faqIdx);
    expect(guideStepIndexOf(shop, [createNodeFromCatalog('data-accordion')])).toBe(faqIdx);
    expect(guideStepIndexOf(shop, [createNodeFromCatalog('mkt-testimonials')])).toBe(reviewIdx);
    expect(guideStepIndexOf(shop, [createNodeFromCatalog('mkt-quote-single')])).toBe(reviewIdx);
    expect(guideStepIndexOf(shop, [createNodeFromCatalog('frame-spacer')])).toBe(-1);

    // A page kind without an FAQ step still counts an FAQ as a trust section.
    const commerce = GUIDE_KINDS.find((k) => k.id === 'commerce');
    expect(commerce?.steps.some((s) => s.id === 'faq')).toBe(false);
    if (commerce) {
      expect(guideStepIndexOf(commerce, [createNodeFromCatalog('mkt-faq')])).toBe(
        commerce.steps.findIndex((s) => s.id === 'reviews'),
      );
    }
  });

  it('offers the new sections first in the guide and never an unknown recipe', () => {
    const ids = new Set(SECTION_RECIPES.map((r) => r.id));
    for (const kind of GUIDE_KINDS) {
      const device = kind.id === 'mobile-app' ? 'mobile' : 'desktop';
      for (const step of kind.steps) {
        for (const id of step.recipeIds ?? []) expect(ids.has(id), `${kind.id}/${id}`).toBe(true);
        const offered = guideCandidates(step, device, 4);
        expect(offered.length, `${kind.id}/${step.id}`).toBeGreaterThan(0);
        expect(offered.length, `${kind.id}/${step.id}`).toBeLessThanOrEqual(4);
        expect(new Set(offered).size, `${kind.id}/${step.id}`).toBe(offered.length);
      }
    }
    const shop = GUIDE_KINDS.find((k) => k.id === 'shop');
    const stepOf = (id: string) => shop?.steps.find((s) => s.id === id);
    const offeredIds = (id: string) => {
      const step = stepOf(id);
      return step ? guideCandidates(step, 'desktop', 4).map((r) => r.id) : [];
    };
    expect(offeredIds('faq')).toEqual(['sec-faq-section', 'sec-faq-accordion']);
    expect(offeredIds('story').slice(0, 3)).toEqual([
      'sec-feature-zigzag',
      'sec-feature-icons',
      'sec-how-it-works',
    ]);
    expect(offeredIds('action')).toContain('sec-contact-section');
    expect(offeredIds('reviews')).toContain('sec-quote-single');
  });

  it('fills the sections with brand and industry copy without touching edited text', () => {
    const project = STARTER_TEMPLATES.find((t) => t.id !== 'blank-sandbox')?.build();
    const artboard = project ? Object.values(project.artboards)[0] : undefined;
    expect(artboard).toBeDefined();
    if (!artboard) return;

    const hero = createNodeFromCatalog('mkt-hero-video', { id: 'b-hero' });
    const faq = createNodeFromCatalog('mkt-faq', { id: 'b-faq' });
    const quote = createNodeFromCatalog('mkt-quote-single', { id: 'b-quote' });
    quote.userEditedProps = ['quote', 'author', 'role'];
    const untouched = createNodeFromCatalog('mkt-quote-single', { id: 'b-quote-2' });
    for (const node of [hero, faq, quote, untouched]) artboard.nodes[node.id] = node;
    const editedQuote = quote.props.quote;

    const kit = { ...createDefaultBrandKit('cafe'), brandName: '모두 베이커리' };
    applyBrandKitToArtboard(artboard, kit);

    expect(hero.props.headline).not.toBe('영상으로 먼저 만나 보세요');
    expect(String(faq.props.heading)).toContain('모두 베이커리');
    const rows = String(faq.props.items).split(';');
    expect(rows.length).toBeGreaterThanOrEqual(2);
    for (const row of rows) expect(row.split('|')).toHaveLength(2);
    expect(quote.props.quote).toBe(editedQuote);
    expect(untouched.props.quote).not.toBe(editedQuote);
    expect(String(untouched.props.quote)).not.toMatch(/^"|"$/);
  });

  it('changes the number of questions and steps through the count control', () => {
    for (const [type, start] of [
      ['mkt-faq', 4],
      ['mkt-how-it-works', 3],
      ['mkt-event-agenda', 4],
    ] as const) {
      const node = createNodeFromCatalog(type);
      const [control] = getItemCountControls(node);
      expect(control.count, type).toBe(start);
      const patch = buildItemCountPropPatch(node, control.spec.id, start + 1);
      const grown: SandboxNode = { ...node, props: { ...node.props, ...patch } };
      expect(getItemCountControls(grown)[0].count, type).toBe(start + 1);
      expect(renderNode(grown).length, type).toBeGreaterThan(renderNode(node).length);
    }
  });

  it('writes an edited question back into the list prop', () => {
    const faq = createNodeFromCatalog('mkt-faq');
    const patch = buildTextEditPropPatch(faq, 3, '주차할 수 있나요?', '주차 공간이 있나요?');
    expect(String(patch.items)).toContain('주차 공간이 있나요?|가게 앞에 4대를');
    expect(String(patch.items).split(';')).toHaveLength(4);
  });

  it('gives every section its own phone height instead of a scaled desktop one', () => {
    expect(Object.keys(LANDING_SECTION_HEIGHTS).sort()).toEqual(
      [...LANDING_PAGE_SECTION_TYPES].sort(),
    );
    for (const recipe of LANDING_SECTION_RECIPES) {
      const [wide] = recipe.buildNodes(1280);
      const [phone] = recipe.buildNodes(390);
      const heights = LANDING_SECTION_HEIGHTS[wide.componentType];
      expect(wide.bounds.height, recipe.id).toBe(heights.desktop);
      expect(phone.bounds.height, recipe.id).toBe(heights.mobile);
      // "휴대폰용도 만들기" must land on the same height the phone recipe uses.
      expect(landingMobileHeight(wide.componentType, wide.bounds.height), recipe.id).toBe(
        heights.mobile,
      );
    }
    // A section the user made taller keeps that extra room on the phone.
    expect(landingMobileHeight('mkt-faq', 570)).toBe(690);
    expect(landingMobileHeight('btn-primary', 42)).toBeNull();
  });
});

describe('Block contract — phone-app parts (bundle C)', () => {
  it('gathers every phone part under the easy-mode "휴대폰 전용" group', () => {
    const phone = ELEMENT_GROUPS.find((g) => g.id === 'phone');
    expect(phone).toBeDefined();
    if (!phone) return;
    for (const type of MOBILE_APP_TYPES) expect(phone.match(itemOf(type)), type).toBe(true);
    expect(phone.match(itemOf('nav-bottom-tabs'))).toBe(true);
    expect(phone.match(itemOf('btn-sticky-cta'))).toBe(true);
    expect(phone.match(itemOf('typo-h1'))).toBe(false);
  });

  it('builds every phone screen recipe from known parts inside a phone-width column', () => {
    expect(MOBILE_APP_SECTION_RECIPES.length).toBeGreaterThanOrEqual(6);
    for (const recipe of MOBILE_APP_SECTION_RECIPES) {
      expect(SECTION_RECIPES).toContain(recipe);
      expect(recipe.preferredDevice, recipe.id).toBe('mobile');
      for (const width of [390, 980, 1280]) {
        const nodes = recipe.buildNodes(width);
        expect(nodes.length, recipe.id).toBeGreaterThan(0);
        for (const node of nodes) {
          expect(getCatalogItem(node.componentType), node.componentType).toBeDefined();
          expect(node.bounds.width, `${recipe.id}@${width}`).toBeLessThanOrEqual(400);
          expect(roleOfNode(node), `${recipe.id}@${width}`).toBe('mobile-app');
        }
        const used = new Set(nodes.map((n) => n.componentType));
        expect(used.size, recipe.id).toBe(nodes.length);
      }
    }
    // Together the recipes put most of the new parts on a page in one tap.
    const covered = new Set(
      MOBILE_APP_SECTION_RECIPES.flatMap((r) => r.buildNodes(390).map((n) => n.componentType)),
    );
    expect(MOBILE_APP_TYPES.filter((t) => covered.has(t)).length).toBeGreaterThanOrEqual(10);
  });

  it('adds a "내 정보 · 설정" step to the phone app guide that only settings parts tick', () => {
    const app = GUIDE_KINDS.find((k) => k.id === 'mobile-app');
    expect(app).toBeDefined();
    if (!app) return;
    const myIdx = app.steps.findIndex((s) => s.id === 'my');
    const mainIdx = app.steps.findIndex((s) => s.id === 'app-main');
    expect(myIdx).toBeGreaterThan(mainIdx);
    expect(guideStepIndexOf(app, [createNodeFromCatalog('mobile-profile-header')])).toBe(myIdx);
    expect(guideStepIndexOf(app, [createNodeFromCatalog('mobile-icon-grid')])).toBe(mainIdx);
    expect(guideCandidates(app.steps[myIdx], 'mobile', 4).map((r) => r.id)).toEqual([
      'sec-mob-settings',
    ]);
    expect(guideCandidates(app.steps[mainIdx], 'mobile', 4)[0]?.id).toBe('sec-mob-quick-menu');
  });

  it('keeps phone parts phone-sized so they read at 14px on a 390px screen', () => {
    for (const type of MOBILE_APP_TYPES) {
      const item = itemOf(type);
      expect(item.defaultSize.width, type).toBeLessThanOrEqual(390);
      expect(item.minSize.height, type).toBeGreaterThanOrEqual(16);
    }
    const row = itemOf('mobile-list-row');
    expect(row.defaultSize.height).toBeGreaterThanOrEqual(44);
  });

  it('adds and removes chat bubbles and quick-menu icons through the count control', () => {
    for (const [type, start] of [
      ['mobile-chat-bubble', 3],
      ['mobile-icon-grid', 8],
      ['mobile-grouped-list', 4],
    ] as const) {
      const node = createNodeFromCatalog(type);
      const [control] = getItemCountControls(node);
      expect(control.count, type).toBe(start);
      const patch = buildItemCountPropPatch(node, control.spec.id, start - 1);
      const shrunk: SandboxNode = { ...node, props: { ...node.props, ...patch } };
      expect(getItemCountControls(shrunk)[0].count, type).toBe(start - 1);
      expect(renderNode(shrunk).length, type).toBeLessThan(renderNode(node).length);
    }
  });

  it('names the app after the brand on the splash screen and widgets', () => {
    const project = STARTER_TEMPLATES.find((t) => t.id !== 'blank-sandbox')?.build();
    const artboard = project ? Object.values(project.artboards)[0] : undefined;
    expect(artboard).toBeDefined();
    if (!artboard) return;
    const splash = createNodeFromCatalog('mobile-splash', { id: 'c-splash' });
    const widget = createNodeFromCatalog('mobile-home-widget', { id: 'c-widget' });
    artboard.nodes[splash.id] = splash;
    artboard.nodes[widget.id] = widget;
    applyBrandKitToArtboard(artboard, {
      ...createDefaultBrandKit('cafe'),
      brandName: '모두 베이커리',
    });
    expect(splash.props.brand).toBe('모두 베이커리');
    expect(widget.props.appName).toBe('모두 베이커리');
  });
});

describe('Block contract — states and work patterns (bundle D)', () => {
  const STATE_TYPES = [
    'data-table-empty',
    'input-error-summary',
    'overlay-page-loading',
    'overlay-offline',
    'overlay-no-results',
    'overlay-unsaved-bar',
  ];

  it('announces every state to screen readers, on the canvas and in the exported code', () => {
    const announces = /role="(alert|status|alertdialog|progressbar)"|aria-busy="true"/;
    for (const type of STATE_TYPES) {
      for (const variant of itemOf(type).variants) {
        const node = createNodeFromCatalog(type, { variant: variant.id });
        const exported = exportTsx(node) ?? '';
        // A first-use empty table is guidance, not an error, so it only has to read well.
        if (type === 'data-table-empty' && variant.id !== 'error') continue;
        expect(exported, `${type}/${variant.id} export`).toMatch(announces);
        if (type === 'overlay-offline' || type === 'input-error-summary') {
          expect(renderNode(node), `${type}/${variant.id} canvas`).toMatch(announces);
        }
      }
    }
  });

  it('marks a failed field as invalid and links it to its message', () => {
    const field = createNodeFromCatalog('input-error-summary', { variant: 'field', markId: 'M7' });
    const tsx = exportTsx(field) ?? '';
    expect(tsx).toContain('aria-invalid="true"');
    expect(tsx).toContain('aria-describedby="M7-error"');
    expect(tsx).toContain('id="M7-error"');
  });

  it('keeps the danger action last and red in the bulk action bar', () => {
    const bar = createNodeFromCatalog('data-bulk-actions');
    const tsx = exportTsx(bar) ?? '';
    const deleteAt = tsx.indexOf('삭제');
    expect(deleteAt).toBeGreaterThan(tsx.indexOf('보관'));
    expect(tsx.slice(tsx.lastIndexOf('<button', deleteAt), deleteAt)).toContain('destructive');
  });

  it('offers the admin recipes for the dashboard table step', () => {
    const dashboard = GUIDE_KINDS.find((k) => k.id === 'dashboard');
    const tables = dashboard?.steps.find((s) => s.id === 'tables');
    expect(tables).toBeDefined();
    if (!tables) return;
    expect(
      guideCandidates(tables, 'desktop', 4)
        .slice(0, 2)
        .map((r) => r.id),
    ).toEqual(['sec-data-workbench', 'sec-data-history']);
    for (const recipe of WORK_PATTERN_SECTION_RECIPES) {
      expect(SECTION_RECIPES).toContain(recipe);
      for (const width of [1280, 980, 390]) {
        for (const node of recipe.buildNodes(width)) {
          expect(getCatalogItem(node.componentType), node.componentType).toBeDefined();
          expect(node.sectionRole, `${recipe.id}@${width}`).toBe('data');
        }
      }
    }
  });

  it('adds and removes filter conditions and log entries through the count control', () => {
    for (const [type, start] of [
      ['data-filter-builder', 3],
      ['data-activity-log', 4],
      ['overlay-notification-popover', 4],
    ] as const) {
      const node = createNodeFromCatalog(type);
      const [control] = getItemCountControls(node);
      expect(control.count, type).toBe(start);
      const patch = buildItemCountPropPatch(node, control.spec.id, start + 1);
      const grown: SandboxNode = { ...node, props: { ...node.props, ...patch } };
      expect(renderNode(grown).length, type).toBeGreaterThan(renderNode(node).length);
    }
  });
});
