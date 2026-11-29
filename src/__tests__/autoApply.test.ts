import { wcagContrast } from 'culori';
import { describe, expect, it } from 'vitest';
import { autoWireProjectFlows } from '@/engines/auto-apply/autoFlowWiring';
import {
  applyBrandKitToProject,
  createDefaultBrandKit,
  INDUSTRY_CONTENT_PACKS,
} from '@/engines/auto-apply/brandKit';
import { extractPaletteVariantsFromPixels } from '@/engines/auto-apply/imageToTheme';
import { synthesizeFourVariants } from '@/engines/auto-apply/instantSynthesizer';
import {
  convertDesktopToMobileArtboard,
  convertMobileToDesktopArtboard,
} from '@/engines/auto-apply/responsiveReflow';
import {
  buildLiveLayoutVariations,
  detectVisualSections,
  insertNodesAsSection,
  moveVisualSection,
  reflowArtboardSections,
} from '@/engines/auto-apply/sectionStack';
import {
  buildShuffledDesignSystem,
  COLOR_HARMONY_MODES,
  generateHarmonyPalette,
} from '@/engines/auto-apply/styleRemix';
import { ALL_CATALOG_ITEMS, getCatalogItem } from '@/registry/catalog';
import { SECTION_RECIPES } from '@/registry/sections/sectionRecipes';
import { TEXT_PAIRINGS } from '@/registry/sections/textPairings';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { createDefaultDesignSystem, THEME_PRESETS } from '@/registry/themes/presets';

describe('Auto-Apply & Canva-Style Composition Engines', () => {
  it('provides 330+ components, 210+ starter templates, 160+ section recipes, 36 themes, and 28 industry packs', () => {
    expect(ALL_CATALOG_ITEMS.length).toBeGreaterThanOrEqual(330);
    expect(STARTER_TEMPLATES.length).toBeGreaterThanOrEqual(216);
    expect(SECTION_RECIPES.length).toBeGreaterThanOrEqual(160);
    expect(TEXT_PAIRINGS.length).toBeGreaterThanOrEqual(10);
    expect(THEME_PRESETS.length).toBeGreaterThanOrEqual(36);
    expect(INDUSTRY_CONTENT_PACKS.length).toBeGreaterThanOrEqual(28);
  });

  it('builds every starter template cleanly with valid artboards, nodes, and registered catalog types', () => {
    const missingTypes = new Set<string>();
    for (const tpl of STARTER_TEMPLATES) {
      const proj = tpl.build();
      expect(proj.activeArtboardId).toBeTruthy();
      const active = proj.artboards[proj.activeArtboardId];
      expect(active).toBeDefined();
      if (tpl.id !== 'blank-sandbox') {
        expect(active.rootNodeIds.length).toBeGreaterThan(0);
      }
      for (const ab of Object.values(proj.artboards)) {
        for (const node of Object.values(ab.nodes)) {
          if (!getCatalogItem(node.componentType)) {
            missingTypes.add(`${tpl.id}:${node.componentType}`);
          }
        }
      }
    }
    expect([...missingTypes]).toEqual([]);
  });

  it('applies Brand Kit and Industry Content Pack while protecting manually edited props', () => {
    const tpl = STARTER_TEMPLATES.find((t) => t.id === 'tpl-saas-bento-launch');
    expect(tpl).toBeDefined();
    if (!tpl) return;

    const landing = tpl.build();
    const ab = landing.artboards[landing.activeArtboardId];
    const navNode = Object.values(ab.nodes).find((n) => n.componentType === 'nav-top-bar');
    expect(navNode).toBeDefined();
    if (!navNode) return;

    navNode.props.brand = '직접수정한이름';
    navNode.userEditedProps = ['brand'];

    const cafeKit = {
      ...createDefaultBrandKit('cafe'),
      brandName: '성수 브루잉',
      accentColor: '#8b4513',
    };

    const updated = applyBrandKitToProject(landing, cafeKit, {
      applyPalette: true,
      overwriteManual: false,
    });

    expect(updated).toBeGreaterThan(0);
    expect(navNode.props.brand).toBe('직접수정한이름');
    const footer = Object.values(ab.nodes).find((n) => n.componentType === 'mkt-footer');
    expect(footer?.props.brand).toBe('성수 브루잉');
    expect(landing.designSystem.palette.accent.toLowerCase()).toBe('#8b4513');
  });

  it('generates WCAG AA accessible palettes across all harmony modes and shuffles', () => {
    for (const mode of COLOR_HARMONY_MODES) {
      for (const darkMode of [false, true]) {
        const pal = generateHarmonyPalette('#ff5436', mode.id, darkMode, 1);
        expect(wcagContrast(pal.textPrimary, pal.background)).toBeGreaterThanOrEqual(4.5);
        expect(wcagContrast(pal.textSecondary, pal.surface)).toBeGreaterThanOrEqual(4.5);
        expect(wcagContrast(pal.accentForeground, pal.accent)).toBeGreaterThanOrEqual(3.5);
      }
    }

    const baseDs = createDefaultDesignSystem('clean-saas');
    const remixed = buildShuffledDesignSystem(baseDs, 3);
    expect(remixed.designSystem.surfaceArchetype).toBeDefined();
    expect(remixed.label.length).toBeGreaterThan(4);
  });

  it('extracts dominant color & 4 WCAG-safe theme variants from raw RGBA image pixels', () => {
    const w = 20;
    const h = 20;
    const rgba = new Uint8ClampedArray(w * h * 4);
    for (let i = 0; i < w * h; i++) {
      const isAccent = i < 90;
      rgba[i * 4] = isAccent ? 235 : 18;
      rgba[i * 4 + 1] = isAccent ? 84 : 26;
      rgba[i * 4 + 2] = isAccent ? 54 : 38;
      rgba[i * 4 + 3] = 255;
    }

    const extracted = extractPaletteVariantsFromPixels(rgba, w, h);
    expect(extracted.sourceIsDark).toBe(true);
    expect(extracted.swatches.length).toBeGreaterThan(0);
    expect(extracted.variants).toHaveLength(4);
    for (const v of extracted.variants) {
      expect(wcagContrast(v.palette.textPrimary, v.palette.background)).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('inserts sections without overlap, moves sections up/down, and builds live layout variations', () => {
    const tpl = STARTER_TEMPLATES.find((t) => t.id === 'tpl-saas-bento-launch');
    expect(tpl).toBeDefined();
    if (!tpl) return;

    const proj = tpl.build();
    const ab = proj.artboards[proj.activeArtboardId];
    const beforeSections = detectVisualSections(ab);
    expect(beforeSections.length).toBeGreaterThanOrEqual(4);

    const ctaRecipe = SECTION_RECIPES.find((r) => r.id === 'sec-cta-banner');
    expect(ctaRecipe).toBeDefined();
    if (!ctaRecipe) return;

    const inserted = insertNodesAsSection(ab, ctaRecipe.buildNodes(ab.width), { insertIndex: 2 });
    expect(inserted.length).toBe(1);

    const afterInsert = detectVisualSections(ab);
    expect(afterInsert.length).toBe(beforeSections.length + 1);

    for (let i = 1; i < afterInsert.length; i++) {
      expect(afterInsert[i].yStart).toBeGreaterThanOrEqual(afterInsert[i - 1].yEnd);
    }

    const firstId = afterInsert[1].primaryNodeId;
    const moved = moveVisualSection(ab, 1, 'down');
    expect(moved).toBe(true);
    const afterMove = detectVisualSections(ab);
    expect(afterMove[2].primaryNodeId).toBe(firstId);

    reflowArtboardSections(ab);
    const heroNode = Object.values(ab.nodes).find((n) => n.componentType === 'mkt-hero-centered');
    expect(heroNode).toBeDefined();
    if (!heroNode) return;

    const vars = buildLiveLayoutVariations(heroNode, 6);
    expect(vars.length).toBeGreaterThan(0);
    expect(vars[0].previewNode.props).toBeDefined();
  });

  it('auto-converts Desktop artboard to 390px Mobile artboard and back with pairing', () => {
    const tpl = STARTER_TEMPLATES.find((t) => t.id === 'saas-dashboard');
    expect(tpl).toBeDefined();
    if (!tpl) return;

    const saas = tpl.build();
    const desktop = saas.artboards[saas.activeArtboardId];
    const mobile = convertDesktopToMobileArtboard(desktop, [desktop]);

    expect(mobile.preset).toBe('mobile');
    expect(mobile.width).toBe(390);
    expect(mobile.pairedArtboardId).toBe(desktop.id);
    const hasMobileHeader = Object.values(mobile.nodes).some(
      (n) => n.componentType === 'nav-mobile-header',
    );
    const hasBottomTabs = Object.values(mobile.nodes).some(
      (n) => n.componentType === 'nav-bottom-tabs',
    );
    expect(hasMobileHeader).toBe(true);
    expect(hasBottomTabs).toBe(true);

    const backDesktop = convertMobileToDesktopArtboard(mobile, [desktop, mobile]);
    expect(backDesktop.preset).toBe('desktop');
    expect(backDesktop.width).toBe(1280);
  });

  it('auto-wires semantic multi-screen flows and synthesizes 4 distinct variants from 1 Korean sentence', () => {
    const variants = synthesizeFourVariants(
      '성수동 스페셜티 카페 원두 구독 및 테이블 예약 모바일 앱',
    );
    expect(variants).toHaveLength(4);
    const themeNames = new Set(variants.map((v) => v.themeName));
    expect(themeNames.size).toBeGreaterThanOrEqual(3);
    expect(variants[0].device).toBe('mobile');

    const proj = variants[0].project;
    proj.screenFlows = [];
    const added = autoWireProjectFlows(proj);
    expect(added.length).toBeGreaterThan(0);
  });

  it('synthesizes 4 valid variants with registered catalog types across all 25 industries, tablet kiosk & docs TOC shells', () => {
    const missingTypes = new Set<string>();
    const probes: Array<{ prompt: string; device?: 'auto' | 'desktop' | 'tablet' | 'mobile' }> = [
      ...INDUSTRY_CONTENT_PACKS.map((p) => ({
        prompt: `${p.label} ${p.keywords[0] ?? ''} 서비스`,
        device: 'auto' as const,
      })),
      { prompt: '성수 카페 무인 주문 키오스크 포스', device: 'tablet' },
      { prompt: '개발자 API 문서 위키 가이드', device: 'desktop' },
      { prompt: 'B2B 쇼핑몰 카탈로그 어드민 대시보드', device: 'desktop' },
      { prompt: '바이브코딩 AI 앱 빌더 웹앱', device: 'desktop' },
      { prompt: '슬랙 스타일 팀 채팅 협업 웹앱', device: 'desktop' },
      { prompt: '노코드 폼 빌더 화이트보드 에디터 웹앱', device: 'desktop' },
    ];

    for (const probe of probes) {
      const variants = synthesizeFourVariants(probe.prompt, { device: probe.device });
      expect(variants).toHaveLength(4);
      for (const v of variants) {
        for (const ab of Object.values(v.project.artboards)) {
          expect(ab.rootNodeIds.length).toBeGreaterThan(0);
          for (const node of Object.values(ab.nodes)) {
            if (!getCatalogItem(node.componentType)) {
              missingTypes.add(`${probe.prompt}:${node.componentType}`);
            }
          }
        }
      }
    }

    expect([...missingTypes]).toEqual([]);
  });
});
