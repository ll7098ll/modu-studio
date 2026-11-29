import { describe, expect, it } from 'vitest';
import { ALL_CATALOG_ITEMS } from '@/registry/catalog';
import {
  CATEGORY_EASY_NAME,
  ELEMENT_GROUPS,
  easyText,
  GUIDE_KINDS,
  getEasyElement,
  inferGuideKind,
  POPULAR_ELEMENT_TYPES,
  roleOfNode,
  SECTION_GROUPS,
  START_PURPOSES,
} from '@/registry/easyLanguage';
import { SECTION_CATEGORIES, SECTION_RECIPES } from '@/registry/sections/sectionRecipes';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';

describe('Easy-mode plain language layer', () => {
  it('rewrites jargon and drops an echoed explanation', () => {
    expect(easyText('좌우 분할 히어로')).toBe('좌우 분할 첫인상 소개');
    expect(easyText('전환 CTA 배너')).toBe('전환 행동 유도 배너');
    expect(easyText('FAQ (자주 묻는 질문)')).toBe('자주 묻는 질문');
    expect(easyText('가격표')).toBe('가격표');
  });

  it('gives every section category an easy name and exactly one position group', () => {
    for (const cat of SECTION_CATEGORIES) {
      expect(CATEGORY_EASY_NAME[cat.id]).toBeTruthy();
      const owners = SECTION_GROUPS.filter((g) => g.categories.includes(cat.id));
      expect(owners, cat.id).toHaveLength(1);
    }
  });

  it('keeps the popular element list in sync with the catalog', () => {
    const types = new Set(ALL_CATALOG_ITEMS.map((i) => i.type));
    for (const type of POPULAR_ELEMENT_TYPES) expect(types.has(type), type).toBe(true);
    const popular = ELEMENT_GROUPS[0];
    expect(ALL_CATALOG_ITEMS.filter(popular.match)).toHaveLength(POPULAR_ELEMENT_TYPES.length);
  });

  it('places every non-UX catalog item in at least one purpose group', () => {
    const groups = ELEMENT_GROUPS.slice(1);
    const orphans = ALL_CATALOG_ITEMS.filter(
      (item) => item.category !== 'ux' && !groups.some((g) => g.match(item)),
    ).map((i) => i.type);
    expect(orphans).toEqual([]);
  });

  it('names every element in plain words with a "when to use" line', () => {
    for (const item of ALL_CATALOG_ITEMS) {
      const easy = getEasyElement(item);
      expect(easy.name.length, item.type).toBeGreaterThan(0);
      expect(easy.when.length, item.type).toBeGreaterThan(0);
    }
  });

  it('offers at least one ready-made shape for every guide step', () => {
    for (const kind of GUIDE_KINDS) {
      const device = kind.id === 'mobile-app' ? 'mobile' : 'desktop';
      for (const step of kind.steps) {
        const candidates = SECTION_RECIPES.filter((r) => {
          if (!step.categories.includes(r.category)) return false;
          const dev = r.preferredDevice ?? 'both';
          return dev === 'both' || dev === device;
        });
        expect(candidates.length, `${kind.id}/${step.id}`).toBeGreaterThan(0);
      }
    }
  });

  it('recognises the sections of recipe-built templates so the guide can tick them off', () => {
    const tpl = STARTER_TEMPLATES.find((t) => t.id === 'tpl-saas-marquee-calc');
    expect(tpl).toBeDefined();
    const project = tpl?.build();
    const artboard = project ? Object.values(project.artboards)[0] : undefined;
    const roles = new Set(Object.values(artboard?.nodes ?? {}).map(roleOfNode));
    expect(roles.has('header')).toBe(true);
    expect(roles.has('hero')).toBe(true);
    expect(roles.has('footer')).toBe(true);
    expect(inferGuideKind(artboard)).toBe('landing');
  });

  it('maps every start purpose to a known guide', () => {
    for (const purpose of START_PURPOSES) {
      expect(GUIDE_KINDS.some((k) => k.id === purpose.guideKind)).toBe(true);
    }
  });
});
