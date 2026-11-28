import { z } from 'zod';

export const boundsSchema = z.object({
  x: z.number(),
  y: z.number(),
  width: z.number().min(12),
  height: z.number().min(12),
});

export const uxInteractionRuleSchema = z.object({
  id: z.string(),
  trigger: z.enum(['click', 'hover', 'focus', 'context-menu', 'submit', 'change', 'scroll']),
  action: z.enum([
    'open-modal',
    'open-drawer',
    'open-popover',
    'navigate',
    'filter-target',
    'toggle-state',
    'api-mutate',
    'copy-toast',
  ]),
  targetNodeId: z.string().optional(),
  detail: z.string(),
});

export const nodeStyleOverrideSchema = z
  .object({
    fontSize: z.number().min(10).max(72).optional(),
    fontWeight: z
      .union([z.literal(400), z.literal(500), z.literal(600), z.literal(700), z.literal(800)])
      .optional(),
    textAlign: z.enum(['left', 'center', 'right']).optional(),
    textColor: z.string().optional(),
    mutedTextColor: z.string().optional(),
    backgroundColor: z.string().optional(),
    accentColor: z.string().optional(),
    borderColor: z.string().optional(),
    borderRadius: z.number().min(0).max(40).optional(),
    padding: z.number().min(0).max(48).optional(),
  })
  .optional();

export const sandboxNodeSchema = z.object({
  id: z.string(),
  markId: z.string(),
  componentType: z.string(),
  category: z.enum([
    'typography',
    'frames',
    'inputs',
    'navigation',
    'data',
    'charts',
    'ai',
    'marketing',
    'saas',
    'commerce',
    'media',
    'overlays',
    'ux',
  ]),
  name: z.string(),
  parentId: z.string().nullable(),
  compositionRole: z.enum([
    'root',
    'slot-child',
    'surface-attachment',
    'bound-overlay',
    'state-layer',
    'group-member',
  ]),
  slotKey: z.string().optional(),
  attachmentAnchor: z
    .enum(['top-left', 'top-right', 'bottom-left', 'bottom-right', 'center'])
    .optional(),
  stateSlot: z.enum(['loading', 'empty', 'error']).optional(),
  triggerEvent: z.enum(['click', 'hover', 'focus', 'context-menu']).optional(),
  activeStatePreview: z.enum(['default', 'loading', 'empty', 'error']).optional(),
  childIds: z.array(z.string()),
  slots: z.record(z.string(), z.array(z.string())),
  attachmentIds: z.array(z.string()),
  boundOverlayIds: z.array(z.string()),
  stateLayerIds: z.object({
    loading: z.string().optional(),
    empty: z.string().optional(),
    error: z.string().optional(),
  }),
  containerMode: z.enum(['none', 'free-container', 'group', 'auto-row', 'auto-col', 'auto-grid']),
  autoLayout: z
    .object({
      gap: z.number(),
      padding: z.number(),
      align: z.enum(['start', 'center', 'end', 'stretch']),
      justify: z.enum(['start', 'center', 'end', 'between']),
      columns: z.number().optional(),
      wrap: z.boolean().optional(),
    })
    .optional(),
  bounds: boundsSchema,
  zIndex: z.number(),
  locked: z.boolean(),
  visible: z.boolean(),
  opacity: z.number().min(0).max(1),
  variant: z.string(),
  props: z.record(z.string(), z.unknown()),
  styleOverride: nodeStyleOverrideSchema,
  sectionRole: z.string().optional(),
  userEditedProps: z.array(z.string()).optional(),
  ux: z.object({
    intentNote: z.string().optional(),
    emphasis: z.enum(['primary', 'secondary', 'supporting']).optional(),
    states: z.array(
      z.enum([
        'loading-skeleton',
        'empty-state',
        'error-retry',
        'hover-elevate',
        'active-selected',
        'disabled',
        'streaming',
        'optimistic-ui',
      ]),
    ),
    interactions: z.array(uxInteractionRuleSchema),
    gestures: z.array(
      z.enum([
        'tap',
        'swipe-left',
        'swipe-right',
        'pull-to-refresh',
        'long-press',
        'pinch-zoom',
        'hover-reveal',
        'drag-reorder',
      ]),
    ),
    motion: z.enum([
      'none',
      'subtle-fade',
      'spring-physics',
      'shared-morph',
      'sticky-shrink',
      'parallax',
      'progressive-disclosure',
    ]),
    responsive: z.object({
      mobileBehavior: z.enum([
        'auto-adapt',
        'stack',
        'collapse-drawer',
        'horizontal-scroll',
        'hide',
      ]),
      sticky: z.enum(['none', 'top', 'bottom']).optional(),
      customRule: z.string().optional(),
    }),
  }),
});

export const screenFlowEdgeSchema = z.object({
  id: z.string(),
  fromArtboardId: z.string(),
  fromNodeId: z.string(),
  toArtboardId: z.string(),
  trigger: z.enum(['click', 'submit', 'swipe-left', 'back', 'auto-delay']),
  transition: z.enum(['instant', 'fade', 'slide-left', 'slide-right', 'slide-up', 'modal-overlay']),
  condition: z.string().optional(),
  label: z.string(),
});

export const artboardDocumentSchema = z.object({
  id: z.string(),
  name: z.string(),
  route: z.string(),
  preset: z.enum(['desktop', 'tablet', 'mobile', 'custom']),
  width: z.number().min(280),
  height: z.number().min(320),
  foldLineY: z.number().optional(),
  canvasPosition: z
    .object({
      x: z.number(),
      y: z.number(),
    })
    .optional(),
  isEntryScreen: z.boolean().optional(),
  pairedArtboardId: z.string().optional(),
  nodes: z.record(z.string(), sandboxNodeSchema),
  rootNodeIds: z.array(z.string()),
  connectors: z.array(
    z.object({
      id: z.string(),
      fromNodeId: z.string(),
      toNodeId: z.string(),
      trigger: z.enum(['click', 'hover', 'focus', 'context-menu']),
      label: z.string(),
      style: z.enum(['solid', 'dashed']).optional(),
    }),
  ),
  referenceOverlays: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      blobId: z.string(),
      mode: z.enum(['side-board', 'onion-skin']),
      bounds: boundsSchema,
      opacity: z.number().min(0).max(1),
      visible: z.boolean(),
      locked: z.boolean(),
    }),
  ),
});

export const designSystemSchema = z.object({
  fidelity: z.enum(['lofi', 'midfi', 'hifi']),
  presetId: z.string(),
  surfaceArchetype: z
    .enum(['clean-hairline', 'soft-card', 'neo-brutal', 'editorial-paper', 'glass-depth'])
    .optional(),
  palette: z.object({
    background: z.string(),
    surface: z.string(),
    surfaceMuted: z.string(),
    border: z.string(),
    textPrimary: z.string(),
    textSecondary: z.string(),
    accent: z.string(),
    accentForeground: z.string(),
    destructive: z.string(),
    success: z.string(),
    warning: z.string(),
  }),
  typography: z.object({
    headingFont: z.string(),
    bodyFont: z.string(),
    monoFont: z.string(),
    scale: z.enum(['compact', 'balanced', 'editorial']),
  }),
  dials: z.object({
    density: z.number().min(1).max(10),
    roundness: z.number().min(0).max(10),
    elevation: z.number().min(0).max(10),
    motion: z.number().min(0).max(10),
  }),
  customDos: z.array(z.string()),
  customDonts: z.array(z.string()),
});

export const brandKitSchema = z
  .object({
    brandName: z.string(),
    tagline: z.string(),
    industryId: z.string(),
    accentColor: z.string(),
    darkMode: z.boolean(),
    tone: z.enum(['friendly', 'professional', 'editorial', 'bold']),
    logoEmoji: z.string().optional(),
  })
  .optional();

export const studioProjectSchema = z.object({
  schemaVersion: z.literal('2.0.0'),
  id: z.string(),
  name: z.string(),
  description: z.string(),
  targetAudience: z.string(),
  techStack: z.enum([
    'react-tailwind-shadcn',
    'nextjs-tailwind',
    'vue-tailwind',
    'html-css',
    'flutter',
    'swiftui',
  ]),
  activeArtboardId: z.string(),
  artboards: z.record(z.string(), artboardDocumentSchema),
  screenFlows: z.array(screenFlowEdgeSchema).optional(),
  designSystem: designSystemSchema,
  brandKit: brandKitSchema,
  snapshots: z.array(
    z.object({
      id: z.string(),
      label: z.string(),
      artboardId: z.string(),
      createdAt: z.string(),
      width: z.number(),
      height: z.number(),
      mode: z.enum(['clean', 'som', 'spec-sheet']),
      blobId: z.string(),
      sliceBlobIds: z.array(z.string()).optional(),
      markIds: z.array(z.string()),
    }),
  ),
  updatedAt: z.string(),
});

export function exportProjectJsonSchema(): Record<string, unknown> {
  return z.toJSONSchema(studioProjectSchema) as Record<string, unknown>;
}
