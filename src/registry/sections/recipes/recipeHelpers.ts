import { nanoid } from 'nanoid';
import { getCatalogItem } from '@/registry/catalog';
import type { SandboxNode } from '@/types/studio';

export function makeSectionNode(
  componentType: string,
  bounds: { x: number; y: number; width: number; height: number },
  overrides: Partial<SandboxNode> = {},
): SandboxNode {
  const item = getCatalogItem(componentType);
  return {
    id: overrides.id ?? nanoid(10),
    markId: overrides.markId ?? 'B-00',
    componentType,
    category: item?.category ?? 'frames',
    name: overrides.name ?? item?.koName ?? componentType,
    parentId: null,
    compositionRole: 'root',
    activeStatePreview: 'default',
    childIds: [],
    slots: {},
    attachmentIds: [],
    boundOverlayIds: [],
    stateLayerIds: {},
    containerMode: overrides.containerMode ?? item?.defaultContainerMode ?? 'none',
    bounds,
    zIndex: overrides.zIndex ?? 1,
    locked: false,
    visible: true,
    opacity: 1,
    variant: overrides.variant ?? item?.defaultVariant ?? 'default',
    props: { ...(item?.defaultProps ?? {}), ...(overrides.props ?? {}) },
    styleOverride: overrides.styleOverride,
    sectionRole: overrides.sectionRole,
    ux: {
      emphasis: overrides.ux?.emphasis ?? 'secondary',
      states: overrides.ux?.states ?? [],
      interactions: overrides.ux?.interactions ?? [],
      gestures: overrides.ux?.gestures ?? [],
      motion: overrides.ux?.motion ?? 'none',
      responsive: overrides.ux?.responsive ?? { mobileBehavior: 'auto-adapt', sticky: 'none' },
    },
  };
}

export function contentSpan(w: number): { x: number; w: number; isMobile: boolean } {
  const isMobile = w <= 520;
  const pad = isMobile ? 16 : w <= 900 ? 24 : Math.min(64, Math.round(w * 0.05));
  return { x: pad, w: Math.max(240, w - pad * 2), isMobile };
}

export function twoCol(w: number, gap = 20): { x1: number; x2: number; cw: number; isMobile: boolean } {
  const s = contentSpan(w);
  if (s.isMobile) return { x1: s.x, x2: s.x, cw: s.w, isMobile: true };
  const cw = Math.floor((s.w - gap) / 2);
  return { x1: s.x, x2: s.x + cw + gap, cw, isMobile: false };
}

export function threeCol(
  w: number,
  gap = 18,
): { xs: [number, number, number]; cw: number; isMobile: boolean } {
  const s = contentSpan(w);
  if (s.isMobile) return { xs: [s.x, s.x, s.x], cw: s.w, isMobile: true };
  const cw = Math.floor((s.w - gap * 2) / 3);
  return { xs: [s.x, s.x + cw + gap, s.x + (cw + gap) * 2], cw, isMobile: false };
}
