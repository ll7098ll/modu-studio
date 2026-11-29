import { render } from '@testing-library/react';
import { transformWithOxc } from 'vite';
import { describe, expect, it } from 'vitest';
import { MiniComponentGlyph } from '@/components/workbench/MiniComponentGlyph';
import { renderEssentialTsx } from '@/engines/codegen/essentialExport';
import { buildTextEditPropPatch } from '@/engines/sandbox/directTextEdit';
import { buildItemCountPropPatch, getItemCountControls } from '@/engines/sandbox/itemCount';
import { SWAP_ROLE_GROUPS } from '@/engines/swap/alternatives';
import { getCatalogItem, searchCatalog } from '@/registry/catalog';
import { ESSENTIAL_BLOCK_TYPES } from '@/registry/catalog/essentialBlocks';
import { ELEMENT_GROUPS, easyText, getEasyElement } from '@/registry/easyLanguage';
import { BlockRenderer } from '@/registry/renderers/BlockRenderer';
import { createNodeFromCatalog } from '@/registry/templates/starterTemplates';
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
const CONTRACT_TYPES: string[] = [...ESSENTIAL_BLOCK_TYPES];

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

describe('Block contract — everyday essentials (bundle A)', () => {
  it('registers all 18 essentials in the catalog', () => {
    expect(CONTRACT_TYPES).toHaveLength(18);
    expect(new Set(CONTRACT_TYPES).size).toBe(18);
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
        const tsx = renderEssentialTsx(node, { indent: '      ', styleAttr: '', clickAttr: '' });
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
    expect(renderEssentialTsx(other, { indent: '', styleAttr: '', clickAttr: '' })).toBeNull();
  });

  it('has a hand-written easy name and "when to use" line in a purpose group', () => {
    const purposeGroups = ELEMENT_GROUPS.slice(1);
    for (const type of CONTRACT_TYPES) {
      const item = itemOf(type);
      const easy = getEasyElement(item);
      const autoWhen = easyText(item.description.split('(')[0].trim());
      expect(easy.when, type).not.toBe(autoWhen);
      expect(easy.when.endsWith('요'), `${type}: ${easy.when}`).toBe(true);
      expect(easy.name, type).not.toMatch(/[A-Za-z]/);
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
