import { STARTER_TEMPLATES, type StarterTemplate } from '@/registry/templates/starterTemplates';
import type { ArtboardDocument, StudioProject } from '@/types/studio';

const previewCache = new Map<string, StudioProject>();

/** Builds a template once and caches it for read-only previews (never mutated). */
export function getTemplatePreviewProject(templateId: string): StudioProject | null {
  const cached = previewCache.get(templateId);
  if (cached) return cached;
  const tpl = STARTER_TEMPLATES.find((t) => t.id === templateId);
  if (!tpl) return null;
  const built = tpl.build();
  previewCache.set(templateId, built);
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

export type TemplateFacet = 'all' | 'flow' | 'desktop' | 'mobile' | 'ai-dev' | 'industry';

const AI_DEV = new Set(['ai-workspace', 'devops-console', 'ai-launch-flow', 'linear-kanban']);
const INDUSTRY = new Set([
  'healthcare-portal',
  'travel-booking-app',
  'food-commerce-app',
  'healthcare-booking-flow',
  'mobile-commerce-flow',
  'mobile-fintech',
]);

export function templateMatchesFacet(tpl: StarterTemplate, facet: TemplateFacet): boolean {
  if (facet === 'all') return true;
  const project = getTemplatePreviewProject(tpl.id);
  if (!project) return false;
  const screens = Object.keys(project.artboards).length;
  const entry = getEntryArtboard(project);
  switch (facet) {
    case 'flow':
      return screens > 1;
    case 'desktop':
      return entry?.preset !== 'mobile';
    case 'mobile':
      return entry?.preset === 'mobile';
    case 'ai-dev':
      return AI_DEV.has(tpl.id);
    case 'industry':
      return INDUSTRY.has(tpl.id);
    default:
      return true;
  }
}
