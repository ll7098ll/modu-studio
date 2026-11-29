import type { SandboxNode } from '@/types/studio';

/**
 * "들어 있는 것" — optional pieces inside a section that Easy mode can switch on and off.
 *
 * A section stays one block (so stacking and reordering stay simple), but the pieces a
 * beginner most often wants to drop — a second button, a small label above the title, the
 * picture — are listed here. Hidden piece ids are stored on the node as `props.hiddenParts`,
 * and the matching renderer skips them with isPartHidden().
 *
 * Coverage is deliberately explicit: a component only appears here once its renderer
 * actually honours every listed id.
 */
export interface PartDef {
  id: string;
  label: string;
}

export const PART_DEFS: Record<string, PartDef[]> = {
  'nav-top-bar': [
    { id: 'links', label: '메뉴 글자들' },
    { id: 'cta', label: '오른쪽 버튼' },
  ],
  'mkt-hero-split': [
    { id: 'eyebrow', label: '작은 머리말' },
    { id: 'subcopy', label: '설명 글' },
    { id: 'ctaSecondary', label: '보조 버튼' },
    { id: 'visual', label: '오른쪽 그림' },
  ],
  'mkt-hero-centered': [
    { id: 'eyebrow', label: '작은 머리말' },
    { id: 'subcopy', label: '설명 글' },
    { id: 'ctaSecondary', label: '보조 버튼' },
  ],
  'mkt-pricing': [{ id: 'billingToggle', label: '월간 · 연간 바꾸기 버튼' }],
  'mkt-testimonials': [{ id: 'heading', label: '제목' }],
  'mkt-footer': [
    { id: 'tagline', label: '한 줄 소개' },
    { id: 'links', label: '링크 묶음' },
    { id: 'copyright', label: '저작권 표시' },
  ],
};

export function getPartDefs(node: SandboxNode): PartDef[] {
  return PART_DEFS[node.componentType] ?? [];
}

export function getHiddenParts(node: SandboxNode): string[] {
  const raw = node.props.hiddenParts;
  return Array.isArray(raw) ? raw.filter((v): v is string => typeof v === 'string') : [];
}

export function isPartHidden(node: SandboxNode, partId: string): boolean {
  return getHiddenParts(node).includes(partId);
}

/** Next `hiddenParts` value after switching one piece on or off. */
export function withPartVisibility(node: SandboxNode, partId: string, visible: boolean): string[] {
  const hidden = new Set(getHiddenParts(node));
  if (visible) hidden.delete(partId);
  else hidden.add(partId);
  return [...hidden];
}
