import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { insertNodesAsSection } from '@/engines/auto-apply/sectionStack';
import { getCatalogItem } from '@/registry/catalog';
import { getHiddenParts, isPartHidden, PART_DEFS, withPartVisibility } from '@/registry/parts';
import { BlockRenderer } from '@/registry/renderers/BlockRenderer';
import { createNodeFromCatalog, STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import type { SandboxNode } from '@/types/studio';

function renderNode(node: SandboxNode): string {
  const { container, unmount } = render(
    <BlockRenderer
      node={node}
      isPlayMode={false}
      renderSlot={(_key, fallback) => fallback ?? null}
      renderChildren={() => null}
      onPropEdit={() => {}}
    />,
  );
  const html = container.innerHTML;
  unmount();
  return html;
}

describe('Section parts on/off ("들어 있는 것")', () => {
  it('only lists components that exist in the catalog', () => {
    for (const type of Object.keys(PART_DEFS)) {
      expect(getCatalogItem(type), type).toBeTruthy();
    }
  });

  it('every listed part actually disappears from its renderer when switched off', () => {
    for (const [type, parts] of Object.entries(PART_DEFS)) {
      const base = createNodeFromCatalog(type, {
        bounds: { x: 0, y: 0, width: 1120, height: 420 },
      });
      const fullHtml = renderNode(base);
      for (const part of parts) {
        const hidden: SandboxNode = {
          ...base,
          props: { ...base.props, hiddenParts: [part.id] },
        };
        const html = renderNode(hidden);
        expect(html.length, `${type}/${part.id}`).toBeLessThan(fullHtml.length);
      }
    }
  });

  it('toggles visibility without touching other hidden parts', () => {
    const node = createNodeFromCatalog('mkt-hero-split');
    expect(getHiddenParts(node)).toEqual([]);
    const afterHide = {
      ...node,
      props: { hiddenParts: withPartVisibility(node, 'eyebrow', false) },
    };
    expect(isPartHidden(afterHide, 'eyebrow')).toBe(true);
    const afterSecond = {
      ...afterHide,
      props: { hiddenParts: withPartVisibility(afterHide, 'visual', false) },
    };
    expect(getHiddenParts(afterSecond).sort()).toEqual(['eyebrow', 'visual']);
    const afterShow = {
      ...afterSecond,
      props: { hiddenParts: withPartVisibility(afterSecond, 'eyebrow', true) },
    };
    expect(getHiddenParts(afterShow)).toEqual(['visual']);
  });
});

describe('Adding one element into the page flow', () => {
  it('pushes later sections down so nothing overlaps', () => {
    const tpl = STARTER_TEMPLATES.find((t) => t.id === 'tpl-saas-marquee-calc');
    const project = tpl?.build();
    const artboard = project ? Object.values(project.artboards)[0] : undefined;
    expect(artboard).toBeDefined();
    if (!artboard) return;

    const button = createNodeFromCatalog('btn-primary', {
      bounds: { x: 80, y: 0, width: 152, height: 42 },
    });
    const [insertedId] = insertNodesAsSection(artboard, [button], { insertIndex: 2 });
    const inserted = artboard.nodes[insertedId];
    expect(inserted).toBeDefined();

    const top = inserted.bounds.y;
    const bottom = top + inserted.bounds.height;
    const overlapping = artboard.rootNodeIds
      .map((id) => artboard.nodes[id])
      .filter((n) => n && n.id !== insertedId)
      .filter((n) => n.bounds.y < bottom && n.bounds.y + n.bounds.height > top);
    expect(overlapping.map((n) => n.componentType)).toEqual([]);
  });
});
