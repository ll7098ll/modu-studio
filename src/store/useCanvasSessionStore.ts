import { create } from 'zustand';
import type {
  Bounds,
  CompositionCandidate,
  NodeStyleOverride,
  PromptLanguage,
  PromptTarget,
  PromptVerbosity,
  SmartGuideLine,
  SpacingGuide,
  StudioProject,
} from '@/types/studio';

export type ActiveTool = 'select' | 'frame' | 'box' | 'text' | 'pan' | 'connect' | 'pin';
export type StudioTheme = 'dark' | 'light';
export type EditorMode = 'easy' | 'pro';
export type LeftSidebarTab =
  | 'guide'
  | 'templates'
  | 'sections'
  | 'elements'
  | 'text'
  | 'styles'
  | 'brand'
  | 'assets'
  | 'layers';
export type RightInspectorTab = 'design' | 'prototype' | 'system';
export type CanvasViewMode = 'focus' | 'flow-map';

export interface CanvasCamera {
  x: number;
  y: number;
  zoom: number;
}

/** The user's explicit light/dark choice, if they ever toggled it. */
function readSavedStudioTheme(): StudioTheme | null {
  if (typeof window === 'undefined') return null;
  try {
    const saved =
      window.localStorage.getItem('modu-studio-theme') ??
      window.localStorage.getItem('forma-studio-theme');
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return null;
}

/**
 * Easy mode is bright and roomy by default; Pro mode keeps the dark, dense workbench.
 * An explicit choice (the theme toggle) always wins over this default.
 */
function defaultThemeForMode(mode: EditorMode): StudioTheme {
  return mode === 'pro' ? 'dark' : 'light';
}

function resolveThemeForMode(mode: EditorMode): StudioTheme {
  const theme = readSavedStudioTheme() ?? defaultThemeForMode(mode);
  if (typeof document !== 'undefined') document.documentElement.dataset.studioTheme = theme;
  return theme;
}

function getInitialEditorMode(): EditorMode {
  if (typeof window === 'undefined') return 'easy';
  try {
    const saved = window.localStorage.getItem('modu-editor-mode');
    if (saved === 'easy' || saved === 'pro') return saved;
  } catch {
    // ignore
  }
  return 'easy';
}

export interface CanvasSessionState {
  studioTheme: StudioTheme;
  editorMode: EditorMode;
  leftPanelOpen: boolean;
  rightPanelOpen: boolean;
  leftTab: LeftSidebarTab;
  rightTab: RightInspectorTab;
  showRulers: boolean;
  fitViewportTrigger: number;

  selectedIds: string[];
  hoveredNodeId: string | null;
  highlightedMarkId: string | null;
  camera: CanvasCamera;
  mode: 'edit' | 'play';
  canvasViewMode: CanvasViewMode;
  activeTool: ActiveTool;
  showSoMOverlay: boolean;
  showGrid: boolean;
  showFoldLine: boolean;
  showStageBar: boolean;
  snapEnabled: boolean;
  gridSize: number;

  // Live drag / composability visual feedback (transient, never in undo history)
  draggingComponentType: string | null;
  draggingNodeId: string | null;
  compatibleHostMap: Map<string, CompositionCandidate>;
  activeCompositionTarget: CompositionCandidate | null;
  smartGuides: SmartGuideLine[];
  spacingGuides: SpacingGuide[];
  marqueeRect: Bounds | null;
  connectingFromNodeId: string | null;
  connectingFlowFrom: { artboardId: string; nodeId: string } | null;

  // Easy Mode / Auto-Apply Transient Controls
  pendingSectionInsertIndex: number | null;
  instantDesignModalOpen: boolean;

  // Output & Prompt studio preferences
  promptTarget: PromptTarget;
  promptLanguage: PromptLanguage;
  promptVerbosity: PromptVerbosity;
  outputDrawerOpen: boolean;
  commandPaletteOpen: boolean;
  shortcutsModalOpen: boolean;
  galleryModalOpen: boolean;
  kickoffWizardOpen: boolean;
  copiedStyle: NodeStyleOverride | null;
  contextMenu: { x: number; y: number; nodeId: string } | null;
  editingTextNodeId: string | null;

  // Studio Chrome Actions
  setStudioTheme: (theme: StudioTheme) => void;
  toggleStudioTheme: () => void;
  setEditorMode: (mode: EditorMode) => void;
  toggleEditorMode: () => void;
  toggleLeftPanel: () => void;
  toggleRightPanel: () => void;
  toggleBothPanels: () => void;
  setLeftTab: (tab: LeftSidebarTab) => void;
  setRightTab: (tab: RightInspectorTab) => void;
  toggleRulers: () => void;
  toggleStageBar: () => void;
  triggerFitViewport: () => void;

  // Canvas & Selection Actions
  selectOnly: (id: string | null) => void;
  toggleSelect: (id: string) => void;
  setSelectedIds: (ids: string[]) => void;
  setHoveredNodeId: (id: string | null) => void;
  flashMarkId: (markId: string | null) => void;
  setCamera: (patch: Partial<CanvasCamera>) => void;
  resetCamera: () => void;
  setMode: (mode: 'edit' | 'play') => void;
  setCanvasViewMode: (view: CanvasViewMode) => void;
  toggleCanvasViewMode: () => void;
  setActiveTool: (tool: ActiveTool) => void;
  toggleSoMOverlay: () => void;
  toggleGrid: () => void;
  toggleFoldLine: () => void;
  toggleSnap: () => void;
  setGridSize: (size: number) => void;

  setDragComposability: (payload: {
    componentType: string | null;
    nodeId?: string | null;
    compatibleHostMap?: Map<string, CompositionCandidate>;
    activeTarget?: CompositionCandidate | null;
  }) => void;
  setActiveCompositionTarget: (target: CompositionCandidate | null) => void;
  setGuides: (smart: SmartGuideLine[], spacing: SpacingGuide[]) => void;
  setMarqueeRect: (rect: Bounds | null) => void;
  setConnectingFrom: (nodeId: string | null) => void;
  setConnectingFlowFrom: (from: { artboardId: string; nodeId: string } | null) => void;

  setPendingSectionInsertIndex: (idx: number | null) => void;
  setInstantDesignModalOpen: (open: boolean) => void;

  setPromptTarget: (target: PromptTarget) => void;
  setPromptLanguage: (lang: PromptLanguage) => void;
  setPromptVerbosity: (verbosity: PromptVerbosity) => void;
  setOutputDrawerOpen: (open: boolean) => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setShortcutsModalOpen: (open: boolean) => void;
  setGalleryModalOpen: (open: boolean) => void;
  setKickoffWizardOpen: (open: boolean) => void;
  setCopiedStyle: (style: NodeStyleOverride | null) => void;
  setContextMenu: (menu: { x: number; y: number; nodeId: string } | null) => void;
  setEditingTextNodeId: (nodeId: string | null) => void;
  focusNodeByMarkId: (project: StudioProject, markId: string) => void;
}

const initialEditorMode = getInitialEditorMode();
const initialStudioTheme = resolveThemeForMode(initialEditorMode);

export const useCanvasSessionStore = create<CanvasSessionState>((set) => ({
  studioTheme: initialStudioTheme,
  editorMode: initialEditorMode,
  leftPanelOpen: true,
  rightPanelOpen: initialEditorMode === 'pro',
  leftTab: initialEditorMode === 'easy' ? 'guide' : 'assets',
  rightTab: 'design',
  showRulers: initialEditorMode === 'pro',
  fitViewportTrigger: 0,

  selectedIds: [],
  hoveredNodeId: null,
  highlightedMarkId: null,
  camera: { x: 48, y: 36, zoom: 0.78 },
  mode: 'edit',
  canvasViewMode: 'focus',
  activeTool: 'select',
  showSoMOverlay: false,
  showGrid: initialEditorMode === 'pro',
  showFoldLine: false,
  showStageBar: initialEditorMode === 'pro',
  snapEnabled: true,
  gridSize: 8,

  draggingComponentType: null,
  draggingNodeId: null,
  compatibleHostMap: new Map(),
  activeCompositionTarget: null,
  smartGuides: [],
  spacingGuides: [],
  marqueeRect: null,
  connectingFromNodeId: null,
  connectingFlowFrom: null,

  pendingSectionInsertIndex: null,
  instantDesignModalOpen: false,

  promptTarget: 'coding-agent',
  promptLanguage: 'ko',
  promptVerbosity: 'standard',
  outputDrawerOpen: false,
  commandPaletteOpen: false,
  shortcutsModalOpen: false,
  galleryModalOpen: false,
  kickoffWizardOpen: false,
  copiedStyle: null,
  contextMenu: null,
  editingTextNodeId: null,

  setStudioTheme: (theme) => {
    if (typeof document !== 'undefined') {
      document.documentElement.dataset.studioTheme = theme;
      try {
        window.localStorage.setItem('modu-studio-theme', theme);
      } catch {
        // ignore
      }
    }
    set({ studioTheme: theme });
  },
  toggleStudioTheme: () =>
    set((s) => {
      const next: StudioTheme = s.studioTheme === 'dark' ? 'light' : 'dark';
      if (typeof document !== 'undefined') {
        document.documentElement.dataset.studioTheme = next;
        try {
          window.localStorage.setItem('modu-studio-theme', next);
        } catch {
          // ignore
        }
      }
      return { studioTheme: next };
    }),

  setEditorMode: (editorMode) => {
    try {
      window.localStorage.setItem('modu-editor-mode', editorMode);
    } catch {
      // ignore
    }
    set((s) => ({
      editorMode,
      studioTheme: resolveThemeForMode(editorMode),
      rightPanelOpen: editorMode === 'pro',
      showRulers: editorMode === 'pro',
      showGrid: editorMode === 'pro',
      showStageBar: editorMode === 'pro',
      leftPanelOpen: true,
      leftTab:
        editorMode === 'easy'
          ? s.leftTab === 'assets' || s.leftTab === 'layers'
            ? 'guide'
            : s.leftTab
          : s.leftTab === 'assets' || s.leftTab === 'layers'
            ? s.leftTab
            : 'assets',
      fitViewportTrigger: s.fitViewportTrigger + 1,
    }));
  },
  toggleEditorMode: () =>
    set((s) => {
      const next: EditorMode = s.editorMode === 'easy' ? 'pro' : 'easy';
      try {
        window.localStorage.setItem('modu-editor-mode', next);
      } catch {
        // ignore
      }
      return {
        editorMode: next,
        studioTheme: resolveThemeForMode(next),
        rightPanelOpen: next === 'pro',
        showRulers: next === 'pro',
        showGrid: next === 'pro',
        showStageBar: next === 'pro',
        leftPanelOpen: true,
        leftTab: next === 'easy' ? 'guide' : 'assets',
        fitViewportTrigger: s.fitViewportTrigger + 1,
      };
    }),

  toggleLeftPanel: () => set((s) => ({ leftPanelOpen: !s.leftPanelOpen })),
  toggleRightPanel: () => set((s) => ({ rightPanelOpen: !s.rightPanelOpen })),
  toggleBothPanels: () =>
    set((s) => {
      const anyOpen = s.leftPanelOpen || s.rightPanelOpen;
      return { leftPanelOpen: !anyOpen, rightPanelOpen: !anyOpen };
    }),
  setLeftTab: (leftTab) => set({ leftTab }),
  setRightTab: (rightTab) => set({ rightTab }),
  toggleRulers: () => set((s) => ({ showRulers: !s.showRulers })),
  toggleStageBar: () => set((s) => ({ showStageBar: !s.showStageBar })),
  triggerFitViewport: () => set((s) => ({ fitViewportTrigger: s.fitViewportTrigger + 1 })),

  selectOnly: (id) => set({ selectedIds: id ? [id] : [], contextMenu: null }),
  toggleSelect: (id) =>
    set((s) => ({
      selectedIds: s.selectedIds.includes(id)
        ? s.selectedIds.filter((x) => x !== id)
        : [...s.selectedIds, id],
      contextMenu: null,
    })),
  setSelectedIds: (ids) => set({ selectedIds: ids, contextMenu: null }),
  setHoveredNodeId: (id) => set({ hoveredNodeId: id }),
  flashMarkId: (markId) => set({ highlightedMarkId: markId }),
  setCamera: (patch) => set((s) => ({ camera: { ...s.camera, ...patch } })),
  resetCamera: () => set({ camera: { x: 48, y: 36, zoom: 1 } }),
  setMode: (mode) =>
    set((s) => ({
      mode,
      selectedIds: mode === 'play' ? [] : s.selectedIds,
      activeTool: 'select',
      contextMenu: null,
    })),
  setCanvasViewMode: (canvasViewMode) => set({ canvasViewMode, connectingFlowFrom: null }),
  toggleCanvasViewMode: () =>
    set((s) => ({
      canvasViewMode: s.canvasViewMode === 'focus' ? 'flow-map' : 'focus',
      connectingFlowFrom: null,
    })),
  setActiveTool: (tool) => set({ activeTool: tool, connectingFromNodeId: null }),
  toggleSoMOverlay: () => set((s) => ({ showSoMOverlay: !s.showSoMOverlay })),
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),
  toggleFoldLine: () => set((s) => ({ showFoldLine: !s.showFoldLine })),
  toggleSnap: () => set((s) => ({ snapEnabled: !s.snapEnabled })),
  setGridSize: (gridSize) => set({ gridSize }),

  setDragComposability: ({
    componentType,
    nodeId = null,
    compatibleHostMap,
    activeTarget = null,
  }) =>
    set({
      draggingComponentType: componentType,
      draggingNodeId: nodeId,
      compatibleHostMap: compatibleHostMap ?? new Map(),
      activeCompositionTarget: activeTarget,
    }),
  setActiveCompositionTarget: (target) => set({ activeCompositionTarget: target }),
  setGuides: (smartGuides, spacingGuides) => set({ smartGuides, spacingGuides }),
  setMarqueeRect: (marqueeRect) => set({ marqueeRect }),
  setConnectingFrom: (connectingFromNodeId) => set({ connectingFromNodeId }),
  setConnectingFlowFrom: (connectingFlowFrom) => set({ connectingFlowFrom }),

  setPendingSectionInsertIndex: (pendingSectionInsertIndex) => set({ pendingSectionInsertIndex }),
  setInstantDesignModalOpen: (instantDesignModalOpen) => set({ instantDesignModalOpen }),

  setPromptTarget: (promptTarget) => set({ promptTarget }),
  setPromptLanguage: (promptLanguage) => set({ promptLanguage }),
  setPromptVerbosity: (promptVerbosity) => set({ promptVerbosity }),
  setOutputDrawerOpen: (outputDrawerOpen) => set({ outputDrawerOpen }),
  setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),
  setShortcutsModalOpen: (shortcutsModalOpen) => set({ shortcutsModalOpen }),
  setGalleryModalOpen: (galleryModalOpen) => set({ galleryModalOpen }),
  setKickoffWizardOpen: (kickoffWizardOpen) => set({ kickoffWizardOpen }),
  setCopiedStyle: (copiedStyle) => set({ copiedStyle }),
  setContextMenu: (contextMenu) => set({ contextMenu }),
  setEditingTextNodeId: (editingTextNodeId) => set({ editingTextNodeId }),

  focusNodeByMarkId: (project, markId) => {
    const ab = project.artboards[project.activeArtboardId];
    if (!ab) return;
    const match = Object.values(ab.nodes).find((n) => n.markId === markId);
    if (!match) return;
    set({ selectedIds: [match.id], highlightedMarkId: markId });
    window.setTimeout(() => {
      set((curr) => (curr.highlightedMarkId === markId ? { highlightedMarkId: null } : curr));
    }, 1800);
  },
}));
