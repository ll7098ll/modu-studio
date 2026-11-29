import { applyBrandKitToProject } from '@/engines/auto-apply/brandKit';
import { STARTER_TEMPLATES, type StarterTemplate } from '@/registry/templates/starterTemplates';
import type { ArtboardDocument, BrandKitConfig, StudioProject } from '@/types/studio';

const MAX_PREVIEW_CACHE = 80;
const previewCache = new Map<string, StudioProject>();

/** Builds a template once and caches it with LRU eviction for smooth 160+ template previews. */
export function getTemplatePreviewProject(
  templateId: string,
  brandKit?: BrandKitConfig | null,
): StudioProject | null {
  const cacheKey = brandKit
    ? `${templateId}::${brandKit.brandName}::${brandKit.industryId}::${brandKit.accentColor}::${brandKit.darkMode ? 'd' : 'l'}`
    : templateId;

  const cached = previewCache.get(cacheKey);
  if (cached) {
    // Refresh LRU order
    previewCache.delete(cacheKey);
    previewCache.set(cacheKey, cached);
    return cached;
  }

  const tpl = STARTER_TEMPLATES.find((t) => t.id === templateId);
  if (!tpl) return null;

  const built = tpl.build(brandKit ?? undefined);
  // Hand-crafted templates ignore build(override), so apply BrandKit post-build if requested
  if (brandKit && !templateId.startsWith('tpl-')) {
    applyBrandKitToProject(built, brandKit, {
      applyPalette: true,
      overwriteManual: true,
      updateMeta: true,
    });
  }

  if (previewCache.size >= MAX_PREVIEW_CACHE) {
    const oldestKey = previewCache.keys().next().value;
    if (oldestKey) previewCache.delete(oldestKey);
  }
  previewCache.set(cacheKey, built);
  return built;
}

export function getEntryArtboard(project: StudioProject): ArtboardDocument | undefined {
  const list = Object.values(project.artboards);
  return (
    list.find((a) => a.isEntryScreen) ?? project.artboards[project.activeArtboardId] ?? list[0]
  );
}

/** Ordered list of screens, entry screen first. */
export function getOrderedArtboards(project: StudioProject): ArtboardDocument[] {
  const entry = getEntryArtboard(project);
  const rest = Object.values(project.artboards).filter((a) => a.id !== entry?.id);
  return entry ? [entry, ...rest] : rest;
}

export function countBlocks(project: StudioProject): number {
  return Object.values(project.artboards).reduce(
    (acc, ab) => acc + Object.keys(ab.nodes).length,
    0,
  );
}

export type TemplateFacet =
  | 'all'
  | 'flow'
  | 'webapp-productivity'
  | 'webapp-studio'
  | 'landing'
  | 'dashboard'
  | 'commerce'
  | 'mobile'
  | 'tablet-kiosk'
  | 'auth-system'
  | 'portfolio'
  | 'local-booking'
  | 'ai-dev'
  | 'event-community'
  | 'desktop'
  | 'tablet'
  | 'industry';

const AI_DEV = new Set(['ai-workspace', 'devops-console', 'ai-launch-flow', 'linear-kanban']);
const INDUSTRY = new Set([
  'healthcare-portal',
  'travel-booking-app',
  'food-commerce-app',
  'healthcare-booking-flow',
  'mobile-commerce-flow',
  'mobile-fintech',
]);
const FLOW_LEGACY = new Set([
  'saas-multipage-flow',
  'mobile-commerce-flow',
  'healthcare-booking-flow',
  'ai-launch-flow',
]);
const MOBILE_LEGACY = new Set(['mobile-fintech', 'mobile-commerce-flow']);

export function templateMatchesFacet(tpl: StarterTemplate, facet: TemplateFacet): boolean {
  if (facet === 'all') return true;

  // Fast metadata path (avoids building all 160+ templates on filter count!)
  if (tpl.category) {
    if (facet === 'desktop') return tpl.device === 'desktop' || !tpl.device;
    if (facet === 'tablet') return tpl.device === 'tablet' || tpl.category === 'tablet-kiosk';
    if (facet === 'mobile') return tpl.device === 'mobile' || tpl.category === 'mobile';
    if (facet === 'flow') return tpl.category === 'flow' || (tpl.screenCount ?? 1) > 1;
    if (facet === 'industry') {
      return tpl.category === 'commerce' || tpl.category === 'local-booking';
    }
    return tpl.category === facet;
  }

  // Legacy 14 templates metadata matching
  switch (facet) {
    case 'flow':
      return FLOW_LEGACY.has(tpl.id);
    case 'desktop':
      return !MOBILE_LEGACY.has(tpl.id);
    case 'mobile':
      return MOBILE_LEGACY.has(tpl.id);
    case 'ai-dev':
      return AI_DEV.has(tpl.id);
    case 'industry':
      return INDUSTRY.has(tpl.id);
    case 'landing':
      return tpl.id === 'landing-page' || tpl.id === 'ai-launch-flow';
    case 'dashboard':
      return (
        tpl.id === 'saas-dashboard' ||
        tpl.id === 'linear-kanban' ||
        tpl.id === 'devops-console' ||
        tpl.id === 'saas-multipage-flow'
      );
    case 'commerce':
      return tpl.id === 'food-commerce-app' || tpl.id === 'mobile-commerce-flow';
    case 'local-booking':
      return (
        tpl.id === 'healthcare-portal' ||
        tpl.id === 'travel-booking-app' ||
        tpl.id === 'healthcare-booking-flow'
      );
    default:
      return false;
  }
}
