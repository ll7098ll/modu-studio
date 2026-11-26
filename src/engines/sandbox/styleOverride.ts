import { wcagContrast } from 'culori';
import type { CSSProperties } from 'react';
import type { NodeStyleOverride, SandboxNode } from '@/types/studio';

/**
 * Resolves the primary visible text prop key for true inline double-click editing on canvas.
 */
export function resolvePrimaryTextProp(node: SandboxNode, explicitKey?: string): string | null {
  if (explicitKey && typeof node.props[explicitKey] === 'string') return explicitKey;
  const candidates = [
    'text',
    'headline',
    'title',
    'label',
    'heading',
    'body',
    'note',
    'placeholder',
    'brand',
    'caption',
    'amount',
    'name',
  ];
  for (const key of candidates) {
    if (typeof node.props[key] === 'string') return key;
  }
  return null;
}

/**
 * Builds block-scoped CSS custom properties & typography styles from NodeStyleOverride.
 * Works seamlessly across all 205+ components without per-component boilerplate.
 */
export function buildNodeOverrideStyle(override?: NodeStyleOverride): CSSProperties {
  if (!override) return {};
  const style: Record<string, string | number> = {};

  if (override.textColor) {
    style['--bs-text'] = override.textColor;
    style.color = override.textColor;
  }
  if (override.mutedTextColor) {
    style['--bs-text-muted'] = override.mutedTextColor;
  }
  if (override.backgroundColor) {
    style['--bs-surface'] = override.backgroundColor;
    style.backgroundColor = override.backgroundColor;
    style.borderRadius =
      override.borderRadius !== undefined ? `${override.borderRadius}px` : 'var(--bs-radius-sm)';
  }
  if (override.borderColor) {
    style['--bs-border'] = override.borderColor;
  }
  if (override.accentColor) {
    style['--bs-accent'] = override.accentColor;
    if (!override.textColor) {
      const cw = wcagContrast(override.accentColor, '#ffffff');
      style['--bs-accent-fg'] = cw >= 4.2 ? '#ffffff' : '#0f172a';
    } else {
      style['--bs-accent-fg'] = override.textColor;
    }
  }
  if (override.borderRadius !== undefined) {
    style['--bs-radius-sm'] = `${Math.max(0, Math.round(override.borderRadius * 0.65))}px`;
    style['--bs-radius-md'] = `${override.borderRadius}px`;
    style['--bs-radius-lg'] = `${Math.round(override.borderRadius * 1.4)}px`;
  }
  if (override.padding !== undefined) {
    style['--bs-pad-unit'] = `${override.padding}px`;
  }
  if (override.fontSize !== undefined) {
    style['--bs-node-font-size'] = `${override.fontSize}px`;
    style.fontSize = `${override.fontSize}px`;
  }
  if (override.fontWeight !== undefined) {
    style['--bs-node-font-weight'] = String(override.fontWeight);
    style.fontWeight = override.fontWeight;
  }
  if (override.textAlign) {
    style.textAlign = override.textAlign;
  }

  return style as CSSProperties;
}

export const QUICK_COLOR_SWATCHES = [
  '#0f172a',
  '#334155',
  '#64748b',
  '#ffffff',
  '#f8fafc',
  '#f1f5f9',
  '#2563eb',
  '#0ea5e9',
  '#059669',
  '#16a34a',
  '#d97706',
  '#facc15',
  '#ea580c',
  '#dc2626',
  '#e11d48',
  '#7c3aed',
];
