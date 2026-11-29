import { wcagContrast } from 'culori';
import { describe, expect, it } from 'vitest';
import { computeDesignAuditReport } from '@/engines/ux-lint/autoFixer';
import { SECTION_RECIPES } from '@/registry/sections/sectionRecipes';
import {
  buildProjectFromBlueprint,
  DECLARATIVE_TEMPLATE_BLUEPRINTS,
} from '@/registry/templates/composeTemplate';
import { getTemplateCopy } from '@/registry/templates/copy';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { THEME_PRESETS } from '@/registry/themes/presets';
import type { SandboxNode } from '@/types/studio';

const SINGLETON_TYPES = new Set([
  'nav-top-bar',
  'nav-mobile-header',
  'nav-bottom-tabs',
  'nav-sidebar',
  'nav-icon-rail',
  'mkt-footer',
  'commerce-kiosk-order-tray',
  'commerce-cart-summary',
]);

const CONTAINER_TYPES = new Set([
  'frame-browser',
  'frame-mobile',
  'frame-tablet',
  'frame-app-shell',
  'frame-card',
  'frame-section',
  'frame-bento-grid',
  'frame-auto-layout',
  'frame-group',
  'frame-split-pane',
]);

function overlapArea(a: SandboxNode, b: SandboxNode): number {
  const xOverlap = Math.max(
    0,
    Math.min(a.bounds.x + a.bounds.width, b.bounds.x + b.bounds.width) -
      Math.max(a.bounds.x, b.bounds.x),
  );
  const yOverlap = Math.max(
    0,
    Math.min(a.bounds.y + a.bounds.height, b.bounds.y + b.bounds.height) -
      Math.max(a.bounds.y, b.bounds.y),
  );
  return xOverlap * yOverlap;
}

describe('Template & Theme Quality Gate (All 216 Templates, 160 Recipes, 36 Themes)', () => {
  it('ensures every theme preset satisfies WCAG AA contrast for primary text, secondary text, and CTA accent', () => {
    const failures: string[] = [];
    for (const t of THEME_PRESETS) {
      const p = t.palette;
      const cTextBg = wcagContrast(p.textPrimary, p.background);
      const cTextSurf = wcagContrast(p.textPrimary, p.surface);
      const cSecBg = wcagContrast(p.textSecondary, p.background);
      const cSecSurf = wcagContrast(p.textSecondary, p.surface);
      const cAccent = wcagContrast(p.accentForeground, p.accent);
      if (cTextBg < 4.5 || cTextSurf < 4.5 || cSecBg < 4.5 || cSecSurf < 4.5 || cAccent < 4.5) {
        failures.push(
          `${t.id}: text/bg=${cTextBg.toFixed(2)} sec/bg=${cSecBg.toFixed(2)} acc=${cAccent.toFixed(2)}`,
        );
      }
    }
    expect(failures).toEqual([]);
  });

  it('ensures all 215 non-blank templates have zero overlaps, zero overflows, zero floating bottom tabs, zero orphan flows, and >= 90 (Grade S) audit score', () => {
    const overlaps: string[] = [];
    const overflows: string[] = [];
    const duplicates: string[] = [];
    const placements: string[] = [];
    const belowS: string[] = [];
    const orphanFlows: string[] = [];
    const wcagCtaFails: string[] = [];

    for (const tpl of STARTER_TEMPLATES) {
      if (tpl.id === 'blank-sandbox') continue;
      const proj = tpl.build();
      const report = computeDesignAuditReport(proj);

      if (report.score < 90) {
        belowS.push(
          `${tpl.id} (${report.score}): ${report.issues.map((i) => i.ruleId).join(', ')}`,
        );
      }
      if (report.issues.some((i) => i.ruleId === 'FLOW-ORPHAN')) {
        orphanFlows.push(tpl.id);
      }
      if (report.issues.some((i) => i.ruleId.startsWith('WCAG'))) {
        wcagCtaFails.push(tpl.id);
      }

      // Check screenCount metadata accuracy when specified
      if (tpl.screenCount !== undefined) {
        expect(Object.keys(proj.artboards).length).toBe(tpl.screenCount);
      }

      for (const ab of Object.values(proj.artboards)) {
        const roots = ab.rootNodeIds
          .map((id) => ab.nodes[id])
          .filter((n): n is SandboxNode =>
            Boolean(n && n.visible && n.category !== 'ux' && n.category !== 'overlays'),
          );

        for (const n of roots) {
          if (
            n.bounds.x < -1 ||
            n.bounds.y < -1 ||
            n.bounds.x + n.bounds.width > ab.width + 2 ||
            n.bounds.y + n.bounds.height > ab.height + 2
          ) {
            overflows.push(`${tpl.id}/${ab.name}/${n.componentType}`);
          }
        }

        for (let i = 0; i < roots.length; i++) {
          for (let j = i + 1; j < roots.length; j++) {
            const a = roots[i];
            const b = roots[j];
            if (CONTAINER_TYPES.has(a.componentType) || CONTAINER_TYPES.has(b.componentType)) {
              continue;
            }
            if (overlapArea(a, b) > 64) {
              overlaps.push(`${tpl.id}/${ab.name}: ${a.componentType} <-> ${b.componentType}`);
            }
          }
        }

        const counts = new Map<string, number>();
        for (const n of Object.values(ab.nodes)) {
          if (SINGLETON_TYPES.has(n.componentType)) {
            counts.set(n.componentType, (counts.get(n.componentType) ?? 0) + 1);
          }
        }
        for (const [comp, cnt] of counts.entries()) {
          if (cnt > 1) duplicates.push(`${tpl.id}/${ab.name}: ${comp} x${cnt}`);
        }

        const btabs = roots.find((n) => n.componentType === 'nav-bottom-tabs');
        if (btabs) {
          const gapBelow = ab.height - (btabs.bounds.y + btabs.bounds.height);
          if (gapBelow > 40) {
            placements.push(`${tpl.id}/${ab.name}: nav-bottom-tabs floating ${gapBelow}px`);
          }
        }
      }
    }

    expect(overlaps).toEqual([]);
    expect(overflows).toEqual([]);
    expect(duplicates).toEqual([]);
    expect(placements).toEqual([]);
    expect(orphanFlows).toEqual([]);
    expect(wcagCtaFails).toEqual([]);
    expect(belowS).toEqual([]);
  });

  it('ensures no built-in template leaks internal Modu Studio promo copy', () => {
    const bannedPatterns = [
      'Modu Studio 출시',
      '260종 이상의',
      'MODU STORE',
      'MODU BLACK',
      'Set-of-Mark',
    ];
    const leaks: string[] = [];
    for (const tpl of STARTER_TEMPLATES) {
      if (tpl.id === 'blank-sandbox') continue;
      const proj = tpl.build();
      for (const ab of Object.values(proj.artboards)) {
        for (const node of Object.values(ab.nodes)) {
          const serialized = JSON.stringify(node.props);
          for (const pat of bannedPatterns) {
            if (serialized.includes(pat)) {
              leaks.push(`${tpl.id}/${ab.name}/${node.componentType}: "${pat}"`);
            }
          }
        }
      }
    }
    expect(leaks).toEqual([]);
  });

  it('ensures every declarative template ships its own brand + copy and never renders catalogue metadata', () => {
    const missingCopy = DECLARATIVE_TEMPLATE_BLUEPRINTS.filter((bp) => !getTemplateCopy(bp.id)).map(
      (bp) => bp.id,
    );
    expect(missingCopy).toEqual([]);

    const brands = DECLARATIVE_TEMPLATE_BLUEPRINTS.map((bp) => getTemplateCopy(bp.id)?.brand);
    const dupBrands = brands.filter((b, i) => b && brands.indexOf(b) !== i);
    expect(dupBrands).toEqual([]);

    const leaks: string[] = [];
    for (const bp of DECLARATIVE_TEMPLATE_BLUEPRINTS) {
      const proj = buildProjectFromBlueprint(bp);
      for (const ab of Object.values(proj.artboards)) {
        for (const node of Object.values(ab.nodes)) {
          for (const [key, value] of Object.entries(node.props)) {
            if (typeof value !== 'string') continue;
            if (value === bp.koName || value.includes(bp.description)) {
              leaks.push(`${bp.id}/${ab.name}/${node.componentType}.${key}`);
            }
          }
        }
      }
    }
    expect(leaks).toEqual([]);
  });

  it('keeps copy that a section recipe wrote on purpose when the brand kit is applied', () => {
    const bp = DECLARATIVE_TEMPLATE_BLUEPRINTS.find((b) =>
      b.screens.some((s) => s.sectionIds.includes('sec-contact-form')),
    );
    expect(bp).toBeDefined();
    if (!bp) return;
    const proj = buildProjectFromBlueprint(bp);
    const labels = Object.values(proj.artboards)
      .flatMap((ab) => Object.values(ab.nodes))
      .filter((n) => n.componentType === 'btn-primary')
      .map((n) => n.props.label);
    expect(labels).toContain('문의 내용 보내기');
  });

  it('ensures all 160 section recipes produce zero overlaps and zero overflows across desktop, multi-col, and mobile widths', () => {
    const recipeIssues: string[] = [];
    for (const r of SECTION_RECIPES) {
      for (const testW of [1280, 980, 390]) {
        const built = r.buildNodes(testW);
        for (let i = 0; i < built.length; i++) {
          const a = built[i];
          if (a.bounds.x < -1 || a.bounds.x + a.bounds.width > testW + 2) {
            recipeIssues.push(`OVERFLOW ${r.id}@${testW}: ${a.componentType}`);
          }
          for (let j = i + 1; j < built.length; j++) {
            const b = built[j];
            if (CONTAINER_TYPES.has(a.componentType) || CONTAINER_TYPES.has(b.componentType)) {
              continue;
            }
            if (overlapArea(a, b) > 64) {
              recipeIssues.push(
                `OVERLAP ${r.id}@${testW}: ${a.componentType} <-> ${b.componentType}`,
              );
            }
          }
        }
      }
    }
    expect(recipeIssues).toEqual([]);
  });
});
