export type CatalogSuperGroup = 'basics' | 'navigation-data' | 'domain-ai' | 'overlays-ux';

export type CatalogCategory =
  | 'typography'
  | 'frames'
  | 'inputs'
  | 'navigation'
  | 'data'
  | 'charts'
  | 'ai'
  | 'marketing'
  | 'saas'
  | 'commerce'
  | 'media'
  | 'overlays'
  | 'ux';

export interface NodeStyleOverride {
  fontSize?: number; // px (10..64)
  fontWeight?: 400 | 500 | 600 | 700 | 800;
  textAlign?: 'left' | 'center' | 'right';
  textColor?: string;
  mutedTextColor?: string;
  backgroundColor?: string;
  accentColor?: string;
  borderColor?: string;
  borderRadius?: number; // px (0..32)
  padding?: number; // px (0..40)
}

export type SocketTag =
  | 'INLINE_ACTION'
  | 'INLINE_INPUT'
  | 'NAV_ITEM'
  | 'TOOLBAR_CONTROL'
  | 'DATA_WIDGET'
  | 'FORM_FIELD'
  | 'AI_CONTROL'
  | 'DECORATOR_BADGE'
  | 'OVERLAY_PANEL'
  | 'STATE_LAYER'
  | 'UX_STICKER'
  | 'ANY_CONTENT';

export type CompositionRole =
  | 'root'
  | 'slot-child'
  | 'surface-attachment'
  | 'bound-overlay'
  | 'state-layer'
  | 'group-member';

export type ContainerMode =
  | 'none'
  | 'free-container'
  | 'group'
  | 'auto-row'
  | 'auto-col'
  | 'auto-grid';

export type AttachmentAnchor = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';

export type StateSlotKey = 'loading' | 'empty' | 'error';

export type TriggerEventType = 'click' | 'hover' | 'focus' | 'context-menu';

export type FidelityLevel = 'lofi' | 'midfi' | 'hifi';

export type TechStackPreset =
  | 'react-tailwind-shadcn'
  | 'nextjs-tailwind'
  | 'vue-tailwind'
  | 'html-css'
  | 'flutter'
  | 'swiftui';

export type PromptTarget =
  | 'coding-agent'
  | 'stitch-design-md'
  | 'v0-lovable'
  | 'compact-chat'
  | 'json-ir';

export type PromptLanguage = 'ko' | 'en';
export type PromptVerbosity = 'concise' | 'standard' | 'detailed';

export type UxStateChip =
  | 'loading-skeleton'
  | 'empty-state'
  | 'error-retry'
  | 'hover-elevate'
  | 'active-selected'
  | 'disabled'
  | 'streaming'
  | 'optimistic-ui';

export type UxGestureTag =
  | 'tap'
  | 'swipe-left'
  | 'swipe-right'
  | 'pull-to-refresh'
  | 'long-press'
  | 'pinch-zoom'
  | 'hover-reveal'
  | 'drag-reorder';

export type UxMotionTag =
  | 'none'
  | 'subtle-fade'
  | 'spring-physics'
  | 'shared-morph'
  | 'sticky-shrink'
  | 'parallax'
  | 'progressive-disclosure';

export interface UxInteractionRule {
  id: string;
  trigger: TriggerEventType | 'submit' | 'change' | 'scroll';
  action:
    | 'open-modal'
    | 'open-drawer'
    | 'open-popover'
    | 'navigate'
    | 'filter-target'
    | 'toggle-state'
    | 'api-mutate'
    | 'copy-toast';
  targetNodeId?: string;
  detail: string;
}

export interface Bounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface AutoLayoutConfig {
  gap: number;
  padding: number;
  align: 'start' | 'center' | 'end' | 'stretch';
  justify: 'start' | 'center' | 'end' | 'between';
  columns?: number;
  wrap?: boolean;
}

export interface SandboxNode {
  id: string;
  markId: string;
  componentType: string;
  category: CatalogCategory;
  name: string;

  parentId: string | null;
  compositionRole: CompositionRole;
  slotKey?: string;
  attachmentAnchor?: AttachmentAnchor;
  stateSlot?: StateSlotKey;
  triggerEvent?: TriggerEventType;
  activeStatePreview?: 'default' | StateSlotKey;

  childIds: string[];
  slots: Record<string, string[]>;
  attachmentIds: string[];
  boundOverlayIds: string[];
  stateLayerIds: Partial<Record<StateSlotKey, string>>;

  containerMode: ContainerMode;
  autoLayout?: AutoLayoutConfig;

  bounds: Bounds;
  zIndex: number;
  locked: boolean;
  visible: boolean;
  opacity: number;

  variant: string;
  props: Record<string, unknown>;
  styleOverride?: NodeStyleOverride;
  sectionRole?: string;
  userEditedProps?: string[];

  ux: {
    intentNote?: string;
    emphasis?: 'primary' | 'secondary' | 'supporting';
    states: UxStateChip[];
    interactions: UxInteractionRule[];
    gestures: UxGestureTag[];
    motion: UxMotionTag;
    responsive: {
      mobileBehavior: 'auto-adapt' | 'stack' | 'collapse-drawer' | 'horizontal-scroll' | 'hide';
      sticky?: 'none' | 'top' | 'bottom';
      customRule?: string;
    };
  };
}

export interface InteractionConnector {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  trigger: TriggerEventType;
  label: string;
  style?: 'solid' | 'dashed';
}

export interface ReferenceImageLayer {
  id: string;
  name: string;
  blobId: string;
  mode: 'side-board' | 'onion-skin';
  bounds: Bounds;
  opacity: number;
  visible: boolean;
  locked: boolean;
}

export type ScreenFlowTrigger = 'click' | 'submit' | 'swipe-left' | 'back' | 'auto-delay';

export type ScreenFlowTransition =
  | 'instant'
  | 'fade'
  | 'slide-left'
  | 'slide-right'
  | 'slide-up'
  | 'modal-overlay';

export interface ScreenFlowEdge {
  id: string;
  fromArtboardId: string;
  fromNodeId: string; // node ID or '*' for screen-level flow
  toArtboardId: string;
  trigger: ScreenFlowTrigger;
  transition: ScreenFlowTransition;
  condition?: string;
  label: string;
}

export interface ArtboardDocument {
  id: string;
  name: string;
  route: string;
  preset: 'desktop' | 'tablet' | 'mobile' | 'custom';
  width: number;
  height: number;
  foldLineY?: number;
  canvasPosition?: { x: number; y: number };
  isEntryScreen?: boolean;
  pairedArtboardId?: string;
  nodes: Record<string, SandboxNode>;
  rootNodeIds: string[];
  connectors: InteractionConnector[];
  referenceOverlays: ReferenceImageLayer[];
}

export interface DesignPalette {
  background: string;
  surface: string;
  surfaceMuted: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  accentForeground: string;
  destructive: string;
  success: string;
  warning: string;
}

export type SurfaceArchetype =
  | 'clean-hairline'
  | 'soft-card'
  | 'neo-brutal'
  | 'editorial-paper'
  | 'glass-depth';

export type BrandTone = 'friendly' | 'professional' | 'editorial' | 'bold';

export interface BrandKitConfig {
  brandName: string;
  tagline: string;
  industryId: string;
  accentColor: string;
  darkMode: boolean;
  tone: BrandTone;
  logoEmoji?: string;
}

export interface DesignSystemConfig {
  fidelity: FidelityLevel;
  presetId: string;
  surfaceArchetype?: SurfaceArchetype;
  palette: DesignPalette;
  typography: {
    headingFont: string;
    bodyFont: string;
    monoFont: string;
    scale: 'compact' | 'balanced' | 'editorial';
  };
  dials: {
    density: number; // 1..10
    roundness: number; // 0..10
    elevation: number; // 0..10
    motion: number; // 0..10
  };
  customDos: string[];
  customDonts: string[];
}

export interface CapturedSnapshot {
  id: string;
  label: string;
  artboardId: string;
  createdAt: string;
  width: number;
  height: number;
  mode: 'clean' | 'som' | 'spec-sheet';
  blobId: string;
  sliceBlobIds?: string[];
  markIds: string[];
}

export interface StudioProject {
  schemaVersion: '2.0.0';
  id: string;
  name: string;
  description: string;
  targetAudience: string;
  techStack: TechStackPreset;
  activeArtboardId: string;
  artboards: Record<string, ArtboardDocument>;
  screenFlows?: ScreenFlowEdge[];
  designSystem: DesignSystemConfig;
  brandKit?: BrandKitConfig;
  snapshots: CapturedSnapshot[];
  updatedAt: string;
}

export interface SocketDefinition {
  key: string;
  label: string;
  acceptsTags: SocketTag[];
  excludedTags?: SocketTag[];
  maxItems?: number;
  flow: 'row' | 'col' | 'grid' | 'free';
}

export interface ComposabilityContract {
  providesTags: SocketTag[];
  sockets?: SocketDefinition[];
  acceptsAttachments?: boolean;
  acceptsOverlays?: boolean;
  acceptsStateLayers?: boolean;
  recommendedAddons?: string[];
}

export interface InspectorFieldSchema {
  key: string;
  label: string;
  type: 'text' | 'textarea' | 'number' | 'boolean' | 'select' | 'list';
  options?: Array<{ label: string; value: string }>;
  min?: number;
  max?: number;
}

export interface CatalogItem {
  type: string;
  name: string;
  koName: string;
  category: CatalogCategory;
  description: string;
  tags: string[];
  defaultSize: { width: number; height: number };
  minSize: { width: number; height: number };
  isContainer?: boolean;
  defaultContainerMode?: ContainerMode;
  variants: Array<{ id: string; label: string }>;
  defaultVariant: string;
  defaultProps: Record<string, unknown>;
  primaryTextProp?: string;
  inspectorFields?: InspectorFieldSchema[];
  composability: ComposabilityContract;
  rendererFamily: string;
  semanticSummary: (node: SandboxNode, lang: PromptLanguage) => string;
}

export interface CustomPrefab {
  id: string;
  name: string;
  description: string;
  createdAt: string;
  rootNodeId: string;
  nodes: Record<string, SandboxNode>;
  bounds: { width: number; height: number };
}

export interface FusionRecipe {
  id: string;
  hostTypes: string[];
  incomingTypes: string[];
  label: string;
  resultName: string;
  resultContainerMode: 'auto-row' | 'auto-col';
  gap: number;
  padding: number;
  interactionNote: string;
}

export interface CompositionCandidate {
  kind: 'socket' | 'attachment' | 'overlay' | 'state-layer' | 'fusion' | 'free-nest';
  hostNodeId: string;
  hostMarkId: string;
  hostName: string;
  slotKey?: string;
  slotLabel?: string;
  anchor?: AttachmentAnchor;
  stateSlot?: StateSlotKey;
  triggerEvent?: TriggerEventType;
  fusionRecipe?: FusionRecipe;
  previewLabel: string;
}

export interface SmartGuideLine {
  axis: 'x' | 'y';
  position: number;
  start: number;
  end: number;
  kind: 'align' | 'dock';
}

export interface SpacingGuide {
  axis: 'x' | 'y';
  gap: number;
  segments: Array<{ x1: number; y1: number; x2: number; y2: number; midX: number; midY: number }>;
}

export interface UxLintIssue {
  id: string;
  severity: 'error' | 'warning' | 'info';
  ruleId: string;
  nodeId?: string;
  markId?: string;
  title: string;
  message: string;
  suggestion: string;
}

export interface CaptureSliceManifest {
  index: number;
  filename: string;
  yStart: number;
  yEnd: number;
  markIds: string[];
}
