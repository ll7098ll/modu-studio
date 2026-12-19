import { applyPatches, enablePatches, type Patch, produceWithPatches } from 'immer';
import { nanoid } from 'nanoid';
import { create } from 'zustand';
import { autoWireProjectFlows } from '@/engines/auto-apply/autoFlowWiring';
import { applyBrandKitToArtboard, applyBrandKitToProject } from '@/engines/auto-apply/brandKit';
import {
  convertDesktopToMobileArtboard,
  convertMobileToDesktopArtboard,
} from '@/engines/auto-apply/responsiveReflow';
import {
  insertNodesAsSection,
  moveVisualSection,
  reflowArtboardSections,
} from '@/engines/auto-apply/sectionStack';
import { SURFACE_ARCHETYPES } from '@/engines/auto-apply/styleRemix';
import { getAbsoluteBounds, isDescendantOf } from '@/engines/composability/matrix';
import {
  collectUnreferencedBlobs,
  deletePrefabFromDb,
  deleteProjectFromDb,
  listPrefabsFromDb,
  listProjectsFromDb,
  loadProjectFromDb,
  type StoredProjectRecord,
  savePrefabToDb,
  saveProjectToDb,
} from '@/engines/persistence/db';
import {
  markSavePending,
  reportSaveFailure,
  reportSaveSuccess,
} from '@/engines/persistence/saveGuard';
import { assignHierarchicalMarkIds } from '@/engines/sandbox/markId';
import { getCatalogItem } from '@/registry/catalog';
import { getSectionRecipe } from '@/registry/sections/sectionRecipes';
import { TEXT_PAIRINGS } from '@/registry/sections/textPairings';
import {
  buildPresetScreenArtboard,
  computeAutoCanvasPosition,
  type PresetScreenKind,
} from '@/registry/templates/multiScreenTemplates';
import { createNodeFromCatalog, STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { generatePaletteFromAccent, getThemePreset } from '@/registry/themes/presets';
import type {
  ArtboardDocument,
  Bounds,
  BrandKitConfig,
  CapturedSnapshot,
  CompositionCandidate,
  CustomPrefab,
  DesignPalette,
  DesignSystemConfig,
  FidelityLevel,
  InteractionConnector,
  ReferenceImageLayer,
  SandboxNode,
  ScreenFlowEdge,
  StateSlotKey,
  StudioProject,
  SurfaceArchetype,
  TechStackPreset,
  UxGestureTag,
  UxInteractionRule,
  UxMotionTag,
  UxStateChip,
} from '@/types/studio';

enablePatches();

interface HistoryEntry {
  label: string;
  patches: Patch[];
  inversePatches: Patch[];
}

const MAX_HISTORY = 100;

/**
 * While open, recorded edits are merged into one undo step instead of one per
 * call: a drag or a number scrub fires dozens of edits but is one action.
 */
let historyGroup: HistoryEntry | null = null;

interface StudioStoreState {
  project: StudioProject;
  savedProjects: StoredProjectRecord[];
  /** True on a brand-new browser profile: nothing was saved yet, so we show the start screen. */
  isFirstRun: boolean;
  clearFirstRun: () => void;
  customPrefabs: CustomPrefab[];
  undoStack: HistoryEntry[];
  redoStack: HistoryEntry[];
  isHydrated: boolean;

  // Hydration & Project management
  hydrateFromDb: () => Promise<void>;
  loadTemplate: (templateId: string) => void;
  loadProject: (project: StudioProject) => void;
  updateProjectMeta: (
    patch: Partial<Pick<StudioProject, 'name' | 'description' | 'targetAudience' | 'techStack'>>,
  ) => void;

  // Multi-project hub (IndexedDB backed)
  refreshSavedProjects: () => Promise<void>;
  openSavedProject: (id: string) => Promise<boolean>;
  createNewProject: (options?: { name?: string; templateId?: string }) => Promise<string>;
  importProject: (project: StudioProject) => Promise<string>;
  duplicateSavedProject: (id: string) => Promise<string | null>;
  renameSavedProject: (id: string, name: string) => Promise<void>;
  deleteSavedProject: (id: string) => Promise<void>;

  // Undo / Redo (Immer Delta Patches)
  undo: () => void;
  redo: () => void;

  // Artboard & Multi-Screen Flow actions
  setActiveArtboard: (id: string) => void;
  addArtboard: (preset: 'desktop' | 'tablet' | 'mobile', name?: string) => string;
  addPresetScreen: (kind: PresetScreenKind, preset?: 'desktop' | 'mobile') => string;
  duplicateArtboard: (id: string) => string | null;
  setEntryArtboard: (id: string) => void;
  moveArtboardPosition: (id: string, x: number, y: number, commitHistory?: boolean) => void;
  updateArtboard: (
    patch: Partial<Pick<ArtboardDocument, 'name' | 'route' | 'width' | 'height' | 'foldLineY'>>,
  ) => void;
  deleteArtboard: (id: string) => void;
  addScreenFlow: (flow: Omit<ScreenFlowEdge, 'id'>) => string;
  updateScreenFlow: (flowId: string, patch: Partial<Omit<ScreenFlowEdge, 'id'>>) => void;
  removeScreenFlow: (flowId: string) => void;
  applyProjectMutation: (label: string, mutator: (draft: StudioProject) => void) => void;

  // Node CRUD & Sandbox geometry
  addBlockAt: (
    componentType: string,
    x: number,
    y: number,
    composeTarget?: CompositionCandidate | null,
    sizeOverride?: { width: number; height: number },
  ) => string;
  moveNodes: (
    updates: Array<{ id: string; x: number; y: number }>,
    commitHistory?: boolean,
  ) => void;
  nudgeNodes: (ids: string[], dx: number, dy: number) => void;
  resizeNode: (id: string, bounds: Bounds, commitHistory?: boolean) => void;
  commitTransientSnapshot: (beforeProject: StudioProject, label: string) => void;
  /** Starts merging recorded edits into one undo step (drag, scrub). */
  beginHistoryGroup: (label: string) => void;
  /** Ends the merge and adds the single undo step, if anything changed. */
  endHistoryGroup: () => void;
  updateNode: (id: string, updater: (node: SandboxNode) => void, label?: string) => void;
  updateNodeProps: (id: string, propPatch: Record<string, unknown>) => void;
  updateNodeStyle: (
    ids: string[],
    stylePatch: Partial<import('@/types/studio').NodeStyleOverride>,
  ) => void;
  resetNodeStyle: (ids: string[]) => void;
  swapNodeComponent: (
    nodeId: string,
    nextComponentType: string,
    options?: { keepSize?: boolean; nextVariant?: string },
  ) => void;
  deleteNodes: (ids: string[]) => void;
  duplicateNodes: (ids: string[]) => string[];
  reorderZIndex: (id: string, dir: 'front' | 'back' | 'forward' | 'backward') => void;
  alignNodes: (
    ids: string[],
    mode:
      | 'left'
      | 'center-x'
      | 'right'
      | 'top'
      | 'center-y'
      | 'bottom'
      | 'distribute-x'
      | 'distribute-y',
  ) => void;

  // Component Composability actions
  composeExistingNodeOntoHost: (incomingNodeId: string, candidate: CompositionCandidate) => boolean;
  detachNodeToRoot: (nodeId: string, dropWorldPos?: { x: number; y: number }) => void;
  setActiveStatePreview: (hostNodeId: string, state: 'default' | StateSlotKey) => void;
  addRecommendedAddon: (hostNodeId: string, addonComponentType: string) => string | null;

  // Grouping, Auto-Layout & Saved Components
  groupNodes: (ids: string[], mode: 'group' | 'auto-layout') => string | null;
  ungroupNode: (groupId: string) => string[];
  saveSelectionAsPrefab: (
    ids: string[],
    name: string,
    description?: string,
  ) => Promise<CustomPrefab | null>;
  instantiatePrefab: (prefabId: string, x: number, y: number) => string | null;
  deletePrefab: (prefabId: string) => Promise<void>;

  // UX Metadata & Connectors & Reference Overlays
  toggleNodeUxState: (id: string, stateChip: UxStateChip) => void;
  toggleNodeGesture: (id: string, gesture: UxGestureTag) => void;
  setNodeMotion: (id: string, motion: UxMotionTag) => void;
  addNodeInteraction: (id: string, rule: Omit<UxInteractionRule, 'id'>) => void;
  removeNodeInteraction: (id: string, ruleId: string) => void;
  addConnector: (connector: Omit<InteractionConnector, 'id'>) => void;
  updateConnector: (connectorId: string, patch: Partial<Omit<InteractionConnector, 'id'>>) => void;
  removeConnector: (connectorId: string) => void;
  addReferenceOverlay: (overlay: Omit<ReferenceImageLayer, 'id'>) => void;
  updateReferenceOverlay: (id: string, patch: Partial<ReferenceImageLayer>) => void;
  removeReferenceOverlay: (id: string) => void;

  // Design System & Dials
  setFidelity: (fidelity: FidelityLevel) => void;
  applyThemePreset: (presetId: string) => void;
  applyAccentColor: (accentHex: string, darkMode: boolean) => void;
  updatePalette: (patch: Partial<DesignPalette>) => void;
  updateDials: (patch: Partial<DesignSystemConfig['dials']>) => void;
  updateDosDonts: (customDos: string[], customDonts: string[]) => void;

  // Snapshots Strip
  addSnapshot: (snapshot: CapturedSnapshot) => void;
  removeSnapshot: (snapshotId: string) => void;

  // Canva-Style Easy Mode & Auto-Apply Engine Actions
  applyTemplateToActiveArtboard: (
    templateId: string,
    options?: { applyTheme?: boolean },
  ) => boolean;
  addTemplateAsNewPage: (templateId: string) => string | null;
  insertSectionRecipe: (recipeId: string, insertIndex?: number) => string | null;
  /** Adds a single element as its own row in the page flow (aligned, nothing overlaps). */
  insertElementInFlow: (componentType: string, insertIndex?: number) => string | null;
  insertTextPairing: (pairingId: string) => string | null;
  moveSection: (sectionIndex: number, direction: 'up' | 'down') => boolean;
  deleteSectionWithReflow: (nodeIds: string[]) => void;
  reflowActiveArtboard: () => number;
  applyBrandKit: (
    brandKit: BrandKitConfig,
    options?: { applyPalette?: boolean; overwriteManual?: boolean },
  ) => number;
  setSurfaceArchetype: (archetype: SurfaceArchetype) => void;
  setTypographyPairing: (pairing: DesignSystemConfig['typography']) => void;
  applyDesignSystemFull: (label: string, nextDs: DesignSystemConfig) => void;
  convertActiveArtboardResponsive: () => { id: string; targetPreset: 'desktop' | 'mobile' } | null;
  autoWireFlows: () => number;
}

let saveTimer: ReturnType<typeof setTimeout> | null = null;
let pendingSave: StudioProject | null = null;

function scheduleDbSave(project: StudioProject) {
  if (typeof window === 'undefined') return;
  pendingSave = project;
  markSavePending();
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    saveTimer = null;
    const toSave = pendingSave;
    pendingSave = null;
    if (!toSave) return;
    saveProjectToDb(toSave).then(reportSaveSuccess, reportSaveFailure);
  }, 400);
}

/**
 * Writes any debounced project save immediately (before listing / switching
 * projects, and when the tab is hidden or closed).
 */
export async function flushDbSave(): Promise<void> {
  if (saveTimer) {
    clearTimeout(saveTimer);
    saveTimer = null;
  }
  const toSave = pendingSave;
  pendingSave = null;
  if (!toSave) return;
  try {
    await saveProjectToDb(toSave);
    reportSaveSuccess();
  } catch (error) {
    reportSaveFailure(error);
  }
}

function normalizeLoadedProject(project: StudioProject): StudioProject {
  if (!Array.isArray(project.screenFlows)) {
    return { ...project, screenFlows: [] };
  }
  return project;
}

/** Groups and auto layouts wrap their children; other containers own them. */
export function isUngroupable(node: SandboxNode): boolean {
  return (
    node.containerMode === 'group' ||
    node.containerMode === 'auto-row' ||
    node.containerMode === 'auto-col' ||
    node.containerMode === 'auto-grid'
  );
}

/**
 * Drops screen-to-screen links whose screens or starting block no longer
 * exist (after deleting blocks, sections or screens, or replacing a page).
 */
export function pruneDanglingFlows(draft: StudioProject): void {
  if (!Array.isArray(draft.screenFlows) || draft.screenFlows.length === 0) return;
  const kept = draft.screenFlows.filter((f) => {
    const from = draft.artboards[f.fromArtboardId];
    if (!from || !draft.artboards[f.toArtboardId]) return false;
    return f.fromNodeId === '*' || f.fromNodeId in from.nodes;
  });
  if (kept.length !== draft.screenFlows.length) draft.screenFlows = kept;
}

function newProjectId(): string {
  return `proj-${nanoid(8)}`;
}

function getActiveArtboard(draft: StudioProject): ArtboardDocument {
  return draft.artboards[draft.activeArtboardId];
}

function detachReferenceFromParent(ab: ArtboardDocument, nodeId: string) {
  const node = ab.nodes[nodeId];
  if (!node) return;
  if (node.parentId === null) {
    ab.rootNodeIds = ab.rootNodeIds.filter((id) => id !== nodeId);
    return;
  }
  const parent = ab.nodes[node.parentId];
  if (!parent) return;
  parent.childIds = parent.childIds.filter((id) => id !== nodeId);
  parent.attachmentIds = parent.attachmentIds.filter((id) => id !== nodeId);
  parent.boundOverlayIds = parent.boundOverlayIds.filter((id) => id !== nodeId);
  for (const key of Object.keys(parent.slots)) {
    parent.slots[key] = parent.slots[key].filter((id) => id !== nodeId);
  }
  if (parent.stateLayerIds.loading === nodeId) delete parent.stateLayerIds.loading;
  if (parent.stateLayerIds.empty === nodeId) delete parent.stateLayerIds.empty;
  if (parent.stateLayerIds.error === nodeId) delete parent.stateLayerIds.error;
}

function collectSubtreeIds(ab: ArtboardDocument, rootId: string): string[] {
  const result: string[] = [];
  const visit = (id: string) => {
    const node = ab.nodes[id];
    if (!node || result.includes(id)) return;
    result.push(id);
    node.childIds.forEach(visit);
    Object.values(node.slots).forEach((arr) => arr.forEach(visit));
    node.attachmentIds.forEach(visit);
    node.boundOverlayIds.forEach(visit);
    if (node.stateLayerIds.loading) visit(node.stateLayerIds.loading);
    if (node.stateLayerIds.empty) visit(node.stateLayerIds.empty);
    if (node.stateLayerIds.error) visit(node.stateLayerIds.error);
  };
  visit(rootId);
  return result;
}

function applyCompositionMutation(
  ab: ArtboardDocument,
  incomingNode: SandboxNode,
  candidate: CompositionCandidate,
) {
  const host = ab.nodes[candidate.hostNodeId];
  if (!host) return;

  detachReferenceFromParent(ab, incomingNode.id);

  if (candidate.kind === 'socket' && candidate.slotKey) {
    incomingNode.parentId = host.id;
    incomingNode.compositionRole = 'slot-child';
    incomingNode.slotKey = candidate.slotKey;
    incomingNode.bounds.x = 0;
    incomingNode.bounds.y = 0;
    if (!host.slots[candidate.slotKey]) host.slots[candidate.slotKey] = [];
    host.slots[candidate.slotKey].push(incomingNode.id);
    return;
  }

  if (candidate.kind === 'attachment') {
    incomingNode.parentId = host.id;
    incomingNode.compositionRole = 'surface-attachment';
    incomingNode.attachmentAnchor = candidate.anchor ?? 'top-right';
    incomingNode.bounds.x = 0;
    incomingNode.bounds.y = 0;
    host.attachmentIds.push(incomingNode.id);
    return;
  }

  if (candidate.kind === 'overlay') {
    incomingNode.parentId = host.id;
    incomingNode.compositionRole = 'bound-overlay';
    incomingNode.triggerEvent = candidate.triggerEvent ?? 'click';
    incomingNode.bounds.x = Math.round(host.bounds.width * 0.15);
    incomingNode.bounds.y = host.bounds.height + 12;
    host.boundOverlayIds.push(incomingNode.id);
    host.ux.interactions.push({
      id: nanoid(6),
      trigger: candidate.triggerEvent ?? 'click',
      action: incomingNode.componentType.includes('drawer')
        ? 'open-drawer'
        : incomingNode.componentType.includes('modal') ||
            incomingNode.componentType.includes('dialog')
          ? 'open-modal'
          : 'open-popover',
      targetNodeId: incomingNode.id,
      detail: `Open ${incomingNode.name} (${incomingNode.componentType})`,
    });
    return;
  }

  if (candidate.kind === 'state-layer' && candidate.stateSlot) {
    // Replace existing state layer in same slot if present
    const existingId = host.stateLayerIds[candidate.stateSlot];
    if (existingId && existingId !== incomingNode.id) {
      delete ab.nodes[existingId];
    }
    incomingNode.parentId = host.id;
    incomingNode.compositionRole = 'state-layer';
    incomingNode.stateSlot = candidate.stateSlot;
    incomingNode.bounds.x = 0;
    incomingNode.bounds.y = 0;
    host.stateLayerIds[candidate.stateSlot] = incomingNode.id;
    const chipMap: Record<StateSlotKey, UxStateChip> = {
      loading: 'loading-skeleton',
      empty: 'empty-state',
      error: 'error-retry',
    };
    const chip = chipMap[candidate.stateSlot];
    if (!host.ux.states.includes(chip)) {
      host.ux.states.push(chip);
    }
    return;
  }

  if (candidate.kind === 'fusion' && candidate.fusionRecipe) {
    const recipe = candidate.fusionRecipe;
    const wrapperId = nanoid(10);
    const maxZ = Math.max(
      host.zIndex,
      incomingNode.zIndex,
      ...ab.rootNodeIds.map((id) => ab.nodes[id]?.zIndex ?? 1),
    );
    const isRow = recipe.resultContainerMode === 'auto-row';
    const wrapperW = isRow
      ? host.bounds.width + incomingNode.bounds.width + recipe.gap + recipe.padding * 2
      : Math.max(host.bounds.width, incomingNode.bounds.width) + recipe.padding * 2;
    const wrapperH = isRow
      ? Math.max(host.bounds.height, incomingNode.bounds.height) + recipe.padding * 2
      : host.bounds.height + incomingNode.bounds.height + recipe.gap + recipe.padding * 2;

    detachReferenceFromParent(ab, host.id);

    const wrapper: SandboxNode = createNodeFromCatalog(
      isRow ? 'frame-auto-row' : 'frame-auto-col',
      {
        id: wrapperId,
        name: recipe.resultName,
        parentId: null,
        compositionRole: 'root',
        containerMode: recipe.resultContainerMode,
        autoLayout: {
          gap: recipe.gap,
          padding: recipe.padding,
          align: 'stretch',
          justify: 'start',
        },
        bounds: {
          x: host.bounds.x,
          y: host.bounds.y,
          width: Math.min(ab.width - host.bounds.x, wrapperW),
          height: wrapperH,
        },
        zIndex: maxZ + 1,
        childIds: [host.id, incomingNode.id],
        ux: {
          intentNote: recipe.interactionNote,
          emphasis: 'primary',
          states: [],
          interactions: [],
          gestures: [],
          motion: 'none',
          responsive: { mobileBehavior: 'stack', sticky: 'none' },
        },
      },
    );

    host.parentId = wrapperId;
    host.compositionRole = 'group-member';
    host.bounds.x = 0;
    host.bounds.y = 0;

    incomingNode.parentId = wrapperId;
    incomingNode.compositionRole = 'group-member';
    incomingNode.bounds.x = 0;
    incomingNode.bounds.y = 0;

    ab.nodes[wrapperId] = wrapper;
    ab.rootNodeIds.push(wrapperId);
    return;
  }

  // Fallback: free-nest inside container
  const hostAbs = getAbsoluteBounds(ab.nodes, host.id);
  incomingNode.parentId = host.id;
  incomingNode.compositionRole = 'group-member';
  if (host.containerMode === 'free-container') {
    incomingNode.bounds.x = Math.max(12, incomingNode.bounds.x - hostAbs.x);
    incomingNode.bounds.y = Math.max(36, incomingNode.bounds.y - hostAbs.y);
  } else {
    incomingNode.bounds.x = 0;
    incomingNode.bounds.y = 0;
  }
  host.childIds.push(incomingNode.id);
}

const initialProject = STARTER_TEMPLATES[0].build();

export const useStudioStore = create<StudioStoreState>((set, get) => {
  const mutateProject = (
    label: string,
    recipe: (draft: StudioProject) => void,
    recordHistory = true,
  ) => {
    const current = get().project;
    const [nextProject, patches, inversePatches] = produceWithPatches(current, (draft) => {
      recipe(draft);
      pruneDanglingFlows(draft);
      const ab = draft.artboards[draft.activeArtboardId];
      if (ab) assignHierarchicalMarkIds(ab);
      draft.updatedAt = new Date().toISOString();
    });

    // `updatedAt` always changes; an action that changed nothing else is a no-op
    // and must not add an undo step or clear the redo stack.
    if (!patches.some((p) => !(p.path.length === 1 && p.path[0] === 'updatedAt'))) return;

    if (recordHistory && historyGroup) {
      historyGroup.patches.push(...patches);
      // Undo runs the inverse patches newest-first.
      historyGroup.inversePatches = [...inversePatches, ...historyGroup.inversePatches];
      set({ project: nextProject, redoStack: [] });
      scheduleDbSave(nextProject);
      return;
    }

    set((state) => ({
      project: nextProject,
      undoStack: recordHistory
        ? [...state.undoStack.slice(-(MAX_HISTORY - 1)), { label, patches, inversePatches }]
        : state.undoStack,
      redoStack: recordHistory ? [] : state.redoStack,
    }));

    scheduleDbSave(nextProject);
  };

  return {
    project: initialProject,
    savedProjects: [],
    isFirstRun: false,
    clearFirstRun: () => set({ isFirstRun: false }),
    customPrefabs: [],
    undoStack: [],
    redoStack: [],
    isHydrated: false,

    hydrateFromDb: async () => {
      try {
        const [projects, prefabs] = await Promise.all([listProjectsFromDb(), listPrefabsFromDb()]);
        if (projects.length > 0) {
          const loaded = projects[0].data;
          if (!Array.isArray(loaded.screenFlows)) {
            loaded.screenFlows = [];
          }
          set({
            project: loaded,
            savedProjects: projects,
            customPrefabs: prefabs,
            isHydrated: true,
          });
        } else {
          await saveProjectToDb(get().project);
          const refreshed = await listProjectsFromDb();
          set({
            savedProjects: refreshed,
            customPrefabs: prefabs,
            isHydrated: true,
            isFirstRun: true,
          });
        }
      } catch (error) {
        reportSaveFailure(error);
        set({ isHydrated: true });
        return;
      }
      // Free images that deleted projects, snapshots and overlays left behind.
      collectUnreferencedBlobs().catch(() => {});
    },

    loadTemplate: (templateId) => {
      void flushDbSave();
      const tpl = STARTER_TEMPLATES.find((t) => t.id === templateId) ?? STARTER_TEMPLATES[0];
      const next = tpl.build();
      set({ project: next, undoStack: [], redoStack: [] });
      scheduleDbSave(next);
    },

    loadProject: (next) => {
      void flushDbSave();
      set({ project: next, undoStack: [], redoStack: [] });
      scheduleDbSave(next);
    },

    updateProjectMeta: (patch) => {
      mutateProject('프로젝트 정보 수정', (draft) => {
        Object.assign(draft, patch);
      });
    },

    refreshSavedProjects: async () => {
      await flushDbSave();
      try {
        const [projects, prefabs] = await Promise.all([listProjectsFromDb(), listPrefabsFromDb()]);
        set({ savedProjects: projects, customPrefabs: prefabs });
      } catch {
        // IndexedDB unavailable
      }
    },

    openSavedProject: async (id) => {
      if (get().project.id === id) return true;
      await flushDbSave();
      try {
        const loaded = await loadProjectFromDb(id);
        if (!loaded) return false;
        set({ project: normalizeLoadedProject(loaded), undoStack: [], redoStack: [] });
        return true;
      } catch {
        return false;
      }
    },

    createNewProject: async (options) => {
      await flushDbSave();
      const tpl =
        STARTER_TEMPLATES.find((t) => t.id === (options?.templateId ?? 'blank-sandbox')) ??
        STARTER_TEMPLATES[STARTER_TEMPLATES.length - 1];
      const built = tpl.build();
      const next: StudioProject = {
        ...built,
        id: newProjectId(),
        name: options?.name?.trim() || (tpl.id === 'blank-sandbox' ? '새 프로젝트' : built.name),
        updatedAt: new Date().toISOString(),
      };
      set({ project: next, undoStack: [], redoStack: [] });
      try {
        await saveProjectToDb(next);
      } catch (error) {
        reportSaveFailure(error);
      }
      await get().refreshSavedProjects();
      return next.id;
    },

    importProject: async (imported) => {
      await flushDbSave();
      const collides = get().savedProjects.some((p) => p.id === imported.id);
      const next = normalizeLoadedProject({
        ...imported,
        id: collides ? newProjectId() : imported.id,
        updatedAt: new Date().toISOString(),
      });
      set({ project: next, undoStack: [], redoStack: [] });
      try {
        await saveProjectToDb(next);
      } catch (error) {
        reportSaveFailure(error);
      }
      await get().refreshSavedProjects();
      return next.id;
    },

    duplicateSavedProject: async (id) => {
      await flushDbSave();
      const source =
        get().project.id === id
          ? get().project
          : await loadProjectFromDb(id).catch(() => undefined);
      if (!source) return null;
      const copy: StudioProject = {
        ...structuredClone(source),
        id: newProjectId(),
        name: `${source.name} 사본`,
        updatedAt: new Date().toISOString(),
      };
      try {
        await saveProjectToDb(copy);
      } catch (error) {
        reportSaveFailure(error);
        return null;
      }
      await get().refreshSavedProjects();
      return copy.id;
    },

    renameSavedProject: async (id, name) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      if (get().project.id === id) {
        get().updateProjectMeta({ name: trimmed });
      } else {
        const stored = await loadProjectFromDb(id).catch(() => undefined);
        if (stored) {
          await saveProjectToDb({ ...stored, name: trimmed, updatedAt: new Date().toISOString() });
        }
      }
      await get().refreshSavedProjects();
    },

    deleteSavedProject: async (id) => {
      const wasActive = get().project.id === id;
      if (wasActive) {
        // Drop any queued autosave of the project being removed
        if (saveTimer) clearTimeout(saveTimer);
        saveTimer = null;
        pendingSave = null;
      } else {
        await flushDbSave();
      }
      try {
        await deleteProjectFromDb(id);
      } catch (error) {
        reportSaveFailure(error);
      }
      const remaining = await listProjectsFromDb().catch(() => [] as StoredProjectRecord[]);
      if (wasActive) {
        if (remaining.length > 0) {
          set({
            project: normalizeLoadedProject(remaining[0].data),
            undoStack: [],
            redoStack: [],
          });
        } else {
          await get().createNewProject();
          return;
        }
      }
      set({ savedProjects: remaining });
    },

    undo: () => {
      const { undoStack, project } = get();
      if (undoStack.length === 0) return;
      const last = undoStack[undoStack.length - 1];
      const restored = applyPatches(project, last.inversePatches);
      set((s) => ({
        project: restored,
        undoStack: s.undoStack.slice(0, -1),
        redoStack: [...s.redoStack, last],
      }));
      scheduleDbSave(restored);
    },

    redo: () => {
      const { redoStack, project } = get();
      if (redoStack.length === 0) return;
      const entry = redoStack[redoStack.length - 1];
      const reapplied = applyPatches(project, entry.patches);
      set((s) => ({
        project: reapplied,
        redoStack: s.redoStack.slice(0, -1),
        undoStack: [...s.undoStack, entry],
      }));
      scheduleDbSave(reapplied);
    },

    setActiveArtboard: (id) => {
      if (!get().project.artboards[id]) return;
      set((s) => ({ project: { ...s.project, activeArtboardId: id } }));
    },

    addArtboard: (preset, name) => {
      const id = `ab-${nanoid(6)}`;
      const dims =
        preset === 'mobile'
          ? { width: 390, height: 844, label: '모바일 화면' }
          : preset === 'tablet'
            ? { width: 768, height: 960, label: '태블릿 화면' }
            : { width: 1280, height: 860, label: '데스크톱 화면' };

      mutateProject('새 아트보드 추가', (draft) => {
        const existing = Object.values(draft.artboards);
        const count = existing.length + 1;
        const pos = computeAutoCanvasPosition(existing, dims.width);
        draft.artboards[id] = {
          id,
          name: name ?? `${dims.label} ${count}`,
          route: `/screen-${count}`,
          preset,
          width: dims.width,
          height: dims.height,
          foldLineY: preset === 'desktop' ? 780 : undefined,
          canvasPosition: pos,
          nodes: {},
          rootNodeIds: [],
          connectors: [],
          referenceOverlays: [],
        };
        draft.activeArtboardId = id;
      });
      return id;
    },

    addPresetScreen: (kind, preset) => {
      let createdId = '';
      mutateProject(`프리셋 화면 추가 (${kind})`, (draft) => {
        const existing = Object.values(draft.artboards);
        const activeAb = draft.artboards[draft.activeArtboardId];
        const targetPreset =
          preset ??
          (kind === 'mobile-pair'
            ? 'mobile'
            : activeAb?.preset === 'mobile'
              ? 'mobile'
              : 'desktop');
        const nextAb = buildPresetScreenArtboard(kind, existing, createNodeFromCatalog, {
          preset: targetPreset,
          brand: draft.name,
        });
        if (kind === 'mobile-pair' && activeAb) {
          nextAb.pairedArtboardId = activeAb.id;
        }
        draft.artboards[nextAb.id] = nextAb;
        draft.activeArtboardId = nextAb.id;
        createdId = nextAb.id;
      });
      return createdId;
    },

    duplicateArtboard: (id) => {
      const source = get().project.artboards[id];
      if (!source) return null;
      const newId = `ab-${nanoid(6)}`;
      mutateProject('화면 복제', (draft) => {
        const orig = draft.artboards[id];
        if (!orig) return;
        const cloned = JSON.parse(JSON.stringify(orig)) as ArtboardDocument;
        const existing = Object.values(draft.artboards);
        cloned.id = newId;
        cloned.name = `${orig.name} 복제`;
        cloned.route = `${orig.route === '/' ? '/page' : orig.route}-copy`;
        cloned.isEntryScreen = false;
        cloned.canvasPosition = computeAutoCanvasPosition(existing, orig.width);
        draft.artboards[newId] = cloned;
        draft.activeArtboardId = newId;
      });
      return newId;
    },

    setEntryArtboard: (id) => {
      mutateProject('시작 화면 지정', (draft) => {
        if (!draft.artboards[id]) return;
        for (const ab of Object.values(draft.artboards)) {
          ab.isEntryScreen = ab.id === id;
        }
      });
    },

    moveArtboardPosition: (id, x, y, commitHistory = false) => {
      mutateProject(
        '화면 위치 이동',
        (draft) => {
          const ab = draft.artboards[id];
          if (!ab) return;
          ab.canvasPosition = { x: Math.round(x), y: Math.round(y) };
        },
        commitHistory,
      );
    },

    updateArtboard: (patch) => {
      mutateProject('아트보드 설정 변경', (draft) => {
        const ab = getActiveArtboard(draft);
        Object.assign(ab, patch);
      });
    },

    deleteArtboard: (id) => {
      const ids = Object.keys(get().project.artboards);
      if (ids.length <= 1) return;
      mutateProject('아트보드 삭제', (draft) => {
        delete draft.artboards[id];
        draft.screenFlows = (draft.screenFlows ?? []).filter(
          (f) => f.fromArtboardId !== id && f.toArtboardId !== id,
        );
        if (draft.activeArtboardId === id) {
          draft.activeArtboardId = Object.keys(draft.artboards)[0];
        }
      });
    },

    addScreenFlow: (flow) => {
      const id = `sf-${nanoid(7)}`;
      mutateProject('화면 플로우 연결', (draft) => {
        if (!draft.screenFlows) draft.screenFlows = [];
        // Avoid exact duplicate fromNode -> toArtboard
        const exists = draft.screenFlows.find(
          (f) =>
            f.fromArtboardId === flow.fromArtboardId &&
            f.fromNodeId === flow.fromNodeId &&
            f.toArtboardId === flow.toArtboardId,
        );
        if (exists) {
          Object.assign(exists, flow);
        } else {
          draft.screenFlows.push({ ...flow, id });
        }
      });
      return id;
    },

    updateScreenFlow: (flowId, patch) => {
      mutateProject('화면 플로우 수정', (draft) => {
        const edge = (draft.screenFlows ?? []).find((f) => f.id === flowId);
        if (edge) Object.assign(edge, patch);
      });
    },

    removeScreenFlow: (flowId) => {
      mutateProject('화면 플로우 삭제', (draft) => {
        draft.screenFlows = (draft.screenFlows ?? []).filter((f) => f.id !== flowId);
      });
    },

    applyProjectMutation: (label, mutator) => {
      mutateProject(label, mutator, true);
    },

    addBlockAt: (componentType, x, y, composeTarget, sizeOverride) => {
      const id = nanoid(10);
      mutateProject('모듈 추가', (draft) => {
        const ab = getActiveArtboard(draft);
        const item = getCatalogItem(componentType);
        const maxZ = Math.max(1, ...Object.values(ab.nodes).map((n) => n.zIndex));
        const width = sizeOverride
          ? Math.max(item?.minSize.width ?? 48, Math.min(sizeOverride.width, ab.width))
          : Math.min(item?.defaultSize.width ?? 320, ab.width - 16);
        const height = sizeOverride
          ? Math.max(item?.minSize.height ?? 32, sizeOverride.height)
          : (item?.defaultSize.height ?? 160);
        const clampedX = Math.max(0, Math.min(ab.width - width, Math.round(x)));
        const clampedY = Math.max(0, Math.round(y));

        const node = createNodeFromCatalog(componentType, {
          id,
          bounds: { x: clampedX, y: clampedY, width, height },
          zIndex: maxZ + 1,
        });

        ab.nodes[id] = node;
        if (composeTarget && ab.nodes[composeTarget.hostNodeId]) {
          applyCompositionMutation(ab, node, composeTarget);
        } else {
          ab.rootNodeIds.push(id);
        }
      });
      return id;
    },

    moveNodes: (updates, commitHistory = false) => {
      mutateProject(
        '레이어 이동',
        (draft) => {
          const ab = getActiveArtboard(draft);
          for (const u of updates) {
            const node = ab.nodes[u.id];
            if (!node || node.locked) continue;
            node.bounds.x = Math.round(u.x);
            node.bounds.y = Math.round(u.y);
          }
        },
        commitHistory,
      );
    },

    nudgeNodes: (ids, dx, dy) => {
      if (ids.length === 0) return;
      mutateProject('미세 이동', (draft) => {
        const ab = getActiveArtboard(draft);
        for (const id of ids) {
          const node = ab.nodes[id];
          if (!node || node.locked || node.parentId !== null) continue;
          node.bounds.x = Math.round(node.bounds.x + dx);
          node.bounds.y = Math.round(node.bounds.y + dy);
        }
      });
    },

    resizeNode: (id, bounds, commitHistory = false) => {
      mutateProject(
        '블록 리사이즈',
        (draft) => {
          const ab = getActiveArtboard(draft);
          const node = ab.nodes[id];
          if (!node || node.locked) return;
          node.bounds = {
            x: Math.round(bounds.x),
            y: Math.round(bounds.y),
            width: Math.max(24, Math.round(bounds.width)),
            height: Math.max(20, Math.round(bounds.height)),
          };
        },
        commitHistory,
      );
    },

    beginHistoryGroup: (label) => {
      if (!historyGroup) historyGroup = { label, patches: [], inversePatches: [] };
    },

    endHistoryGroup: () => {
      const group = historyGroup;
      historyGroup = null;
      if (!group || group.patches.length === 0) return;
      set((state) => ({
        undoStack: [...state.undoStack.slice(-(MAX_HISTORY - 1)), group],
        redoStack: [],
      }));
    },

    commitTransientSnapshot: (beforeProject, label) => {
      const afterProject = get().project;
      const [, patches, inversePatches] = produceWithPatches(beforeProject, () => afterProject);
      if (patches.length === 0) return;
      set((state) => ({
        undoStack: [
          ...state.undoStack.slice(-(MAX_HISTORY - 1)),
          { label, patches, inversePatches },
        ],
        redoStack: [],
      }));
      scheduleDbSave(afterProject);
    },

    updateNode: (id, updater, label = '블록 속성 변경') => {
      mutateProject(label, (draft) => {
        const ab = getActiveArtboard(draft);
        const node = ab.nodes[id];
        if (!node) return;
        updater(node);
      });
    },

    updateNodeProps: (id, propPatch) => {
      mutateProject('컴포넌트 내용 수정', (draft) => {
        const ab = getActiveArtboard(draft);
        const node = ab.nodes[id];
        if (!node) return;
        Object.assign(node.props, propPatch);
        const edited = new Set(node.userEditedProps ?? []);
        for (const k of Object.keys(propPatch)) edited.add(k);
        node.userEditedProps = [...edited];
      });
    },

    updateNodeStyle: (ids, stylePatch) => {
      if (ids.length === 0) return;
      mutateProject('글자 크기/색상/스타일 수정', (draft) => {
        const ab = getActiveArtboard(draft);
        for (const id of ids) {
          const node = ab.nodes[id];
          if (!node) continue;
          node.styleOverride = { ...(node.styleOverride ?? {}), ...stylePatch };
          // Clean undefined keys
          for (const [k, v] of Object.entries(node.styleOverride)) {
            if (v === undefined || v === '') {
              delete (node.styleOverride as Record<string, unknown>)[k];
            }
          }
          if (Object.keys(node.styleOverride).length === 0) {
            node.styleOverride = undefined;
          }
        }
      });
    },

    resetNodeStyle: (ids) => {
      if (ids.length === 0) return;
      mutateProject('블록 스타일 초기화', (draft) => {
        const ab = getActiveArtboard(draft);
        for (const id of ids) {
          const node = ab.nodes[id];
          if (node) node.styleOverride = undefined;
        }
      });
    },

    swapNodeComponent: (nodeId, nextComponentType, options) => {
      const targetCatalog = getCatalogItem(nextComponentType);
      if (!targetCatalog) return;
      const keepSize = options?.keepSize ?? true;
      mutateProject(`UI/UX 교체 (${targetCatalog.koName})`, (draft) => {
        const ab = getActiveArtboard(draft);
        const node = ab.nodes[nodeId];
        if (!node || node.locked) return;

        // Carry over user's customized primary text/title/label if keys overlap cleanly
        const prevProps = node.props;
        const nextProps: Record<string, unknown> = structuredClone(targetCatalog.defaultProps);
        const carryKeys = ['title', 'headline', 'text', 'label', 'subtitle', 'brand'];
        const prevPrimaryText =
          typeof prevProps.title === 'string'
            ? prevProps.title
            : typeof prevProps.headline === 'string'
              ? prevProps.headline
              : typeof prevProps.text === 'string'
                ? prevProps.text
                : typeof prevProps.label === 'string'
                  ? prevProps.label
                  : undefined;

        for (const k of carryKeys) {
          if (typeof prevProps[k] === 'string' && typeof nextProps[k] === 'string') {
            nextProps[k] = prevProps[k];
          }
        }
        if (
          prevPrimaryText &&
          targetCatalog.primaryTextProp &&
          typeof nextProps[targetCatalog.primaryTextProp] === 'string' &&
          nextProps[targetCatalog.primaryTextProp] ===
            targetCatalog.defaultProps[targetCatalog.primaryTextProp]
        ) {
          // Only carry over when swapping within closely related text/heading/button/card roles
          const prevCat = getCatalogItem(node.componentType)?.category;
          if (prevCat === targetCatalog.category) {
            nextProps[targetCatalog.primaryTextProp] = prevPrimaryText;
          }
        }

        node.componentType = targetCatalog.type;
        node.category = targetCatalog.category;
        node.name = targetCatalog.koName;
        node.variant = options?.nextVariant ?? targetCatalog.defaultVariant;
        node.props = nextProps;
        node.containerMode = targetCatalog.defaultContainerMode ?? 'none';

        if (keepSize) {
          node.bounds.width = Math.max(
            targetCatalog.minSize.width,
            Math.min(ab.width - node.bounds.x, node.bounds.width),
          );
          node.bounds.height = Math.max(targetCatalog.minSize.height, node.bounds.height);
        } else {
          node.bounds.width = Math.min(targetCatalog.defaultSize.width, ab.width - 16);
          node.bounds.height = targetCatalog.defaultSize.height;
          node.bounds.x = Math.max(0, Math.min(ab.width - node.bounds.width, node.bounds.x));
        }
      });
    },

    deleteNodes: (ids) => {
      if (ids.length === 0) return;
      mutateProject('블록 삭제', (draft) => {
        const ab = getActiveArtboard(draft);
        // Locked blocks are protected from deletion (unlock first).
        const targets = ids.filter((id) => ab.nodes[id] && !ab.nodes[id].locked);
        const allToRemove = new Set<string>();
        for (const id of targets) {
          for (const subId of collectSubtreeIds(ab, id)) {
            allToRemove.add(subId);
          }
        }
        for (const id of targets) {
          detachReferenceFromParent(ab, id);
        }
        for (const id of allToRemove) {
          delete ab.nodes[id];
        }
        ab.connectors = ab.connectors.filter(
          (c) => !allToRemove.has(c.fromNodeId) && !allToRemove.has(c.toNodeId),
        );
      });
    },

    duplicateNodes: (ids) => {
      const created: string[] = [];
      if (ids.length === 0) return created;
      mutateProject('블록 복제', (draft) => {
        const ab = getActiveArtboard(draft);
        let maxZ = Math.max(1, ...Object.values(ab.nodes).map((n) => n.zIndex));

        for (const srcId of ids) {
          const src = ab.nodes[srcId];
          if (!src) continue;
          const subtreeIds = collectSubtreeIds(ab, srcId);
          const idMap = new Map<string, string>();
          for (const oldId of subtreeIds) idMap.set(oldId, nanoid(10));

          for (const oldId of subtreeIds) {
            const orig = ab.nodes[oldId];
            if (!orig) continue;
            const newId = idMap.get(oldId)!;
            const cloned: SandboxNode = JSON.parse(JSON.stringify(orig));
            cloned.id = newId;
            if (oldId === srcId) {
              cloned.parentId = null;
              cloned.compositionRole = 'root';
              cloned.slotKey = undefined;
              const abs = getAbsoluteBounds(ab.nodes, srcId);
              cloned.bounds.x = Math.min(ab.width - cloned.bounds.width, abs.x + 24);
              cloned.bounds.y = abs.y + 24;
              maxZ += 1;
              cloned.zIndex = maxZ;
              ab.rootNodeIds.push(newId);
              created.push(newId);
            } else if (orig.parentId && idMap.has(orig.parentId)) {
              cloned.parentId = idMap.get(orig.parentId)!;
            }
            cloned.childIds = cloned.childIds.map((c) => idMap.get(c) ?? c);
            cloned.attachmentIds = cloned.attachmentIds.map((c) => idMap.get(c) ?? c);
            cloned.boundOverlayIds = cloned.boundOverlayIds.map((c) => idMap.get(c) ?? c);
            for (const key of Object.keys(cloned.slots)) {
              cloned.slots[key] = cloned.slots[key].map((c) => idMap.get(c) ?? c);
            }
            if (cloned.stateLayerIds.loading)
              cloned.stateLayerIds.loading = idMap.get(cloned.stateLayerIds.loading);
            if (cloned.stateLayerIds.empty)
              cloned.stateLayerIds.empty = idMap.get(cloned.stateLayerIds.empty);
            if (cloned.stateLayerIds.error)
              cloned.stateLayerIds.error = idMap.get(cloned.stateLayerIds.error);
            ab.nodes[newId] = cloned;
          }
        }
      });
      return created;
    },

    reorderZIndex: (id, dir) => {
      mutateProject('레이어 순서 변경', (draft) => {
        const ab = getActiveArtboard(draft);
        const node = ab.nodes[id];
        if (!node) return;
        const allZ = Object.values(ab.nodes).map((n) => n.zIndex);
        if (dir === 'front') node.zIndex = Math.max(...allZ, 1) + 1;
        else if (dir === 'back') node.zIndex = Math.max(1, Math.min(...allZ, 1) - 1);
        else if (dir === 'forward') node.zIndex += 1;
        else node.zIndex = Math.max(1, node.zIndex - 1);
      });
    },

    alignNodes: (ids, mode) => {
      if (ids.length === 0) return;
      mutateProject('레이어 정렬', (draft) => {
        const ab = getActiveArtboard(draft);
        const items = ids
          .map((id) => ab.nodes[id])
          .filter((n): n is SandboxNode => Boolean(n && n.parentId === null && !n.locked));
        if (items.length === 0) return;

        // Single-node alignment aligns relative to the Artboard frame (Figma / XD behavior)
        if (items.length === 1) {
          const n = items[0];
          if (mode === 'left') n.bounds.x = 0;
          else if (mode === 'right') n.bounds.x = Math.max(0, ab.width - n.bounds.width);
          else if (mode === 'center-x') n.bounds.x = Math.round((ab.width - n.bounds.width) / 2);
          else if (mode === 'top') n.bounds.y = 0;
          else if (mode === 'bottom') n.bounds.y = Math.max(0, ab.height - n.bounds.height);
          else if (mode === 'center-y') n.bounds.y = Math.round((ab.height - n.bounds.height) / 2);
          return;
        }

        const minX = Math.min(...items.map((n) => n.bounds.x));
        const maxR = Math.max(...items.map((n) => n.bounds.x + n.bounds.width));
        const minY = Math.min(...items.map((n) => n.bounds.y));
        const maxB = Math.max(...items.map((n) => n.bounds.y + n.bounds.height));
        const midX = (minX + maxR) / 2;
        const midY = (minY + maxB) / 2;

        if (mode === 'left')
          items.forEach((n) => {
            n.bounds.x = minX;
          });
        else if (mode === 'right')
          items.forEach((n) => {
            n.bounds.x = maxR - n.bounds.width;
          });
        else if (mode === 'center-x')
          items.forEach((n) => {
            n.bounds.x = Math.round(midX - n.bounds.width / 2);
          });
        else if (mode === 'top')
          items.forEach((n) => {
            n.bounds.y = minY;
          });
        else if (mode === 'bottom')
          items.forEach((n) => {
            n.bounds.y = maxB - n.bounds.height;
          });
        else if (mode === 'center-y')
          items.forEach((n) => {
            n.bounds.y = Math.round(midY - n.bounds.height / 2);
          });
        else if (mode === 'distribute-x' && items.length >= 3) {
          const sorted = [...items].sort((a, b) => a.bounds.x - b.bounds.x);
          const totalW = sorted.reduce((acc, n) => acc + n.bounds.width, 0);
          const span =
            sorted[sorted.length - 1].bounds.x +
            sorted[sorted.length - 1].bounds.width -
            sorted[0].bounds.x;
          const gap = Math.max(8, Math.round((span - totalW) / (sorted.length - 1)));
          let cursor = sorted[0].bounds.x;
          for (const n of sorted) {
            n.bounds.x = cursor;
            cursor += n.bounds.width + gap;
          }
        } else if (mode === 'distribute-y' && items.length >= 3) {
          const sorted = [...items].sort((a, b) => a.bounds.y - b.bounds.y);
          const totalH = sorted.reduce((acc, n) => acc + n.bounds.height, 0);
          const span =
            sorted[sorted.length - 1].bounds.y +
            sorted[sorted.length - 1].bounds.height -
            sorted[0].bounds.y;
          const gap = Math.max(8, Math.round((span - totalH) / (sorted.length - 1)));
          let cursor = sorted[0].bounds.y;
          for (const n of sorted) {
            n.bounds.y = cursor;
            cursor += n.bounds.height + gap;
          }
        }
      });
    },

    composeExistingNodeOntoHost: (incomingNodeId, candidate) => {
      const abNow = get().project.artboards[get().project.activeArtboardId];
      if (!abNow) return false;
      if (incomingNodeId === candidate.hostNodeId) return false;
      if (isDescendantOf(abNow.nodes, candidate.hostNodeId, incomingNodeId)) return false;

      mutateProject(`블록 결합 (${candidate.kind})`, (draft) => {
        const ab = getActiveArtboard(draft);
        const incoming = ab.nodes[incomingNodeId];
        if (!incoming) return;
        applyCompositionMutation(ab, incoming, candidate);
      });
      return true;
    },

    detachNodeToRoot: (nodeId, dropWorldPos) => {
      mutateProject('블록 분리 (Pull-to-Detach)', (draft) => {
        const ab = getActiveArtboard(draft);
        const node = ab.nodes[nodeId];
        if (!node || node.parentId === null) return;

        const abs = getAbsoluteBounds(ab.nodes, nodeId);
        const item = getCatalogItem(node.componentType);
        detachReferenceFromParent(ab, nodeId);

        node.parentId = null;
        node.compositionRole = 'root';
        node.slotKey = undefined;
        node.attachmentAnchor = undefined;
        node.stateSlot = undefined;
        node.triggerEvent = undefined;
        node.bounds.x = Math.max(8, Math.round(dropWorldPos?.x ?? abs.x + 28));
        node.bounds.y = Math.max(8, Math.round(dropWorldPos?.y ?? abs.y + 28));
        if (item) {
          node.bounds.width = Math.max(node.bounds.width, item.minSize.width);
          node.bounds.height = Math.max(node.bounds.height, item.minSize.height);
        }
        const maxZ = Math.max(1, ...Object.values(ab.nodes).map((n) => n.zIndex));
        node.zIndex = maxZ + 1;
        ab.rootNodeIds.push(nodeId);
      });
    },

    setActiveStatePreview: (hostNodeId, state) => {
      mutateProject(
        '상태 레이어 미리보기 전환',
        (draft) => {
          const ab = getActiveArtboard(draft);
          const host = ab.nodes[hostNodeId];
          if (!host) return;
          host.activeStatePreview = state;
        },
        false,
      );
    },

    addRecommendedAddon: (hostNodeId, addonComponentType) => {
      const abNow = get().project.artboards[get().project.activeArtboardId];
      const host = abNow?.nodes[hostNodeId];
      const hostItem = host ? getCatalogItem(host.componentType) : undefined;
      const addonItem = getCatalogItem(addonComponentType);
      if (!host || !hostItem || !addonItem) return null;

      // Pick best slot/attachment/overlay/state automatically
      const tags = addonItem.composability.providesTags;
      let candidate: CompositionCandidate | null = null;

      if (hostItem.composability.acceptsStateLayers && tags.includes('STATE_LAYER')) {
        const stateSlot: StateSlotKey = addonComponentType.includes('skeleton')
          ? 'loading'
          : addonComponentType.includes('alert')
            ? 'error'
            : 'empty';
        candidate = {
          kind: 'state-layer',
          hostNodeId: host.id,
          hostMarkId: host.markId,
          hostName: host.name,
          stateSlot,
          previewLabel: '상태 레이어 추가',
        };
      } else if (hostItem.composability.acceptsOverlays && tags.includes('OVERLAY_PANEL')) {
        candidate = {
          kind: 'overlay',
          hostNodeId: host.id,
          hostMarkId: host.markId,
          hostName: host.name,
          triggerEvent: addonComponentType === 'overlay-tooltip' ? 'hover' : 'click',
          previewLabel: '오버레이 결합',
        };
      } else if (
        hostItem.composability.acceptsAttachments &&
        (tags.includes('DECORATOR_BADGE') || tags.includes('UX_STICKER'))
      ) {
        candidate = {
          kind: 'attachment',
          hostNodeId: host.id,
          hostMarkId: host.markId,
          hostName: host.name,
          anchor: 'top-right',
          previewLabel: '겉면 부착',
        };
      } else if (hostItem.composability.sockets) {
        const matchingSocket = hostItem.composability.sockets.find(
          (s) =>
            (s.maxItems === undefined || (host.slots[s.key]?.length ?? 0) < s.maxItems) &&
            (s.acceptsTags.includes('ANY_CONTENT') || s.acceptsTags.some((t) => tags.includes(t))),
        );
        if (matchingSocket) {
          candidate = {
            kind: 'socket',
            hostNodeId: host.id,
            hostMarkId: host.markId,
            hostName: host.name,
            slotKey: matchingSocket.key,
            slotLabel: matchingSocket.label,
            previewLabel: matchingSocket.label,
          };
        }
      }

      return get().addBlockAt(
        addonComponentType,
        host.bounds.x + 24,
        host.bounds.y + 24,
        candidate,
      );
    },

    groupNodes: (ids, mode) => {
      const abNow = get().project.artboards[get().project.activeArtboardId];
      if (!abNow) return null;
      const validIds = ids.filter((id) => abNow.nodes[id] && abNow.nodes[id].parentId === null);
      if (validIds.length < 2) return null;

      const groupId = nanoid(10);
      mutateProject(mode === 'auto-layout' ? 'Auto-Layout 합치기' : '그룹 묶기', (draft) => {
        const ab = getActiveArtboard(draft);
        const targets = validIds.map((id) => ab.nodes[id]).filter(Boolean);
        const minX = Math.min(...targets.map((n) => n.bounds.x));
        const minY = Math.min(...targets.map((n) => n.bounds.y));
        const maxR = Math.max(...targets.map((n) => n.bounds.x + n.bounds.width));
        const maxB = Math.max(...targets.map((n) => n.bounds.y + n.bounds.height));
        const maxZ = Math.max(...targets.map((n) => n.zIndex), 1);

        // Auto-detect horizontal vs vertical orientation for Auto-Layout Merge (Shift+A)
        const xSpread = Math.max(...targets.map((n) => n.bounds.x)) - minX;
        const ySpread = Math.max(...targets.map((n) => n.bounds.y)) - minY;
        const isRow = xSpread >= ySpread;
        const sorted = [...targets].sort((a, b) =>
          isRow ? a.bounds.x - b.bounds.x : a.bounds.y - b.bounds.y,
        );

        const pad = mode === 'auto-layout' ? 12 : 0;
        const containerMode = mode === 'group' ? 'group' : isRow ? 'auto-row' : 'auto-col';

        const groupNode = createNodeFromCatalog(isRow ? 'frame-auto-row' : 'frame-auto-col', {
          id: groupId,
          name:
            mode === 'auto-layout'
              ? isRow
                ? '합쳐진 가로 조합'
                : '합쳐진 세로 조합'
              : '자유 그룹',
          parentId: null,
          compositionRole: 'root',
          containerMode,
          autoLayout:
            mode === 'auto-layout'
              ? { gap: 12, padding: pad, align: 'stretch', justify: 'start' }
              : undefined,
          bounds: {
            x: Math.max(0, minX - pad),
            y: Math.max(0, minY - pad),
            width: maxR - minX + pad * 2,
            height: maxB - minY + pad * 2,
          },
          zIndex: maxZ + 1,
          childIds: sorted.map((n) => n.id),
        });

        for (const child of sorted) {
          detachReferenceFromParent(ab, child.id);
          child.parentId = groupId;
          child.compositionRole = 'group-member';
          child.bounds.x = child.bounds.x - minX;
          child.bounds.y = child.bounds.y - minY;
        }

        ab.nodes[groupId] = groupNode;
        ab.rootNodeIds.push(groupId);
      });

      return groupId;
    },

    ungroupNode: (groupId) => {
      const released: string[] = [];
      const target = get().project.artboards[get().project.activeArtboardId]?.nodes[groupId];
      if (!target || target.childIds.length === 0 || !isUngroupable(target)) return released;
      mutateProject('그룹 해제', (draft) => {
        const ab = getActiveArtboard(draft);
        const grp = ab.nodes[groupId];
        if (!grp || grp.childIds.length === 0 || !isUngroupable(grp)) return;

        const baseAbs = getAbsoluteBounds(ab.nodes, groupId);
        const children = [...grp.childIds];
        detachReferenceFromParent(ab, groupId);

        let offset = 0;
        for (const cid of children) {
          const child = ab.nodes[cid];
          if (!child) continue;
          child.parentId = null;
          child.compositionRole = 'root';
          if (grp.containerMode === 'auto-row') {
            child.bounds.x = baseAbs.x + offset;
            child.bounds.y = baseAbs.y;
            offset += child.bounds.width + (grp.autoLayout?.gap ?? 12);
          } else if (grp.containerMode === 'auto-col') {
            child.bounds.x = baseAbs.x;
            child.bounds.y = baseAbs.y + offset;
            offset += child.bounds.height + (grp.autoLayout?.gap ?? 12);
          } else {
            child.bounds.x = baseAbs.x + child.bounds.x;
            child.bounds.y = baseAbs.y + child.bounds.y;
          }
          ab.rootNodeIds.push(cid);
          released.push(cid);
        }

        delete ab.nodes[groupId];
      });
      return released;
    },

    saveSelectionAsPrefab: async (ids, name, description = '') => {
      if (ids.length === 0) return null;
      let targetRootId = ids[0];

      // If multiple root nodes selected, group them temporarily in clone
      const ab = get().project.artboards[get().project.activeArtboardId];
      if (!ab) return null;

      const prefabNodes: Record<string, SandboxNode> = {};
      let rootW = 360;
      let rootH = 220;

      if (ids.length === 1 && ab.nodes[targetRootId]) {
        const subIds = collectSubtreeIds(ab, targetRootId);
        for (const sid of subIds) {
          prefabNodes[sid] = JSON.parse(JSON.stringify(ab.nodes[sid]));
        }
        prefabNodes[targetRootId].parentId = null;
        prefabNodes[targetRootId].compositionRole = 'root';
        prefabNodes[targetRootId].bounds.x = 0;
        prefabNodes[targetRootId].bounds.y = 0;
        rootW = prefabNodes[targetRootId].bounds.width;
        rootH = prefabNodes[targetRootId].bounds.height;
      } else {
        const roots = ids.map((id) => ab.nodes[id]).filter((n): n is SandboxNode => Boolean(n));
        if (roots.length === 0) return null;
        const minX = Math.min(...roots.map((n) => n.bounds.x));
        const minY = Math.min(...roots.map((n) => n.bounds.y));
        const maxR = Math.max(...roots.map((n) => n.bounds.x + n.bounds.width));
        const maxB = Math.max(...roots.map((n) => n.bounds.y + n.bounds.height));
        const wrapperId = nanoid(10);
        targetRootId = wrapperId;
        rootW = maxR - minX;
        rootH = maxB - minY;
        const wrapper = createNodeFromCatalog('frame-auto-col', {
          id: wrapperId,
          name,
          containerMode: 'group',
          bounds: { x: 0, y: 0, width: rootW, height: rootH },
          childIds: roots.map((r) => r.id),
        });
        prefabNodes[wrapperId] = wrapper;
        for (const r of roots) {
          for (const sid of collectSubtreeIds(ab, r.id)) {
            prefabNodes[sid] = JSON.parse(JSON.stringify(ab.nodes[sid]));
          }
          prefabNodes[r.id].parentId = wrapperId;
          prefabNodes[r.id].compositionRole = 'group-member';
          prefabNodes[r.id].bounds.x -= minX;
          prefabNodes[r.id].bounds.y -= minY;
        }
      }

      const prefab: CustomPrefab = {
        id: `prefab-${nanoid(8)}`,
        name: name.trim() || '내 조합 블록',
        description,
        createdAt: new Date().toISOString(),
        rootNodeId: targetRootId,
        nodes: prefabNodes,
        bounds: { width: rootW, height: rootH },
      };

      await savePrefabToDb(prefab);
      set((s) => ({ customPrefabs: [prefab, ...s.customPrefabs] }));
      return prefab;
    },

    instantiatePrefab: (prefabId, x, y) => {
      const prefab = get().customPrefabs.find((p) => p.id === prefabId);
      if (!prefab) return null;

      let newRootId = '';
      mutateProject(`내 조합 삽입 (${prefab.name})`, (draft) => {
        const ab = getActiveArtboard(draft);
        const idMap = new Map<string, string>();
        for (const oldId of Object.keys(prefab.nodes)) {
          idMap.set(oldId, nanoid(10));
        }
        const maxZ = Math.max(1, ...Object.values(ab.nodes).map((n) => n.zIndex));
        newRootId = idMap.get(prefab.rootNodeId)!;

        for (const [oldId, orig] of Object.entries(prefab.nodes)) {
          const newId = idMap.get(oldId)!;
          const cloned: SandboxNode = JSON.parse(JSON.stringify(orig));
          cloned.id = newId;
          cloned.parentId = orig.parentId ? (idMap.get(orig.parentId) ?? null) : null;
          cloned.childIds = cloned.childIds.map((c) => idMap.get(c) ?? c);
          cloned.attachmentIds = cloned.attachmentIds.map((c) => idMap.get(c) ?? c);
          cloned.boundOverlayIds = cloned.boundOverlayIds.map((c) => idMap.get(c) ?? c);
          for (const key of Object.keys(cloned.slots)) {
            cloned.slots[key] = cloned.slots[key].map((c) => idMap.get(c) ?? c);
          }
          if (cloned.stateLayerIds.loading)
            cloned.stateLayerIds.loading = idMap.get(cloned.stateLayerIds.loading);
          if (cloned.stateLayerIds.empty)
            cloned.stateLayerIds.empty = idMap.get(cloned.stateLayerIds.empty);
          if (cloned.stateLayerIds.error)
            cloned.stateLayerIds.error = idMap.get(cloned.stateLayerIds.error);

          if (oldId === prefab.rootNodeId) {
            cloned.bounds.x = Math.max(0, Math.round(x));
            cloned.bounds.y = Math.max(0, Math.round(y));
            cloned.zIndex = maxZ + 1;
            ab.rootNodeIds.push(newId);
          }
          ab.nodes[newId] = cloned;
        }
      });

      return newRootId || null;
    },

    deletePrefab: async (prefabId) => {
      await deletePrefabFromDb(prefabId);
      set((s) => ({ customPrefabs: s.customPrefabs.filter((p) => p.id !== prefabId) }));
    },

    toggleNodeUxState: (id, stateChip) => {
      mutateProject('UX 상태 칩 변경', (draft) => {
        const node = getActiveArtboard(draft).nodes[id];
        if (!node) return;
        const idx = node.ux.states.indexOf(stateChip);
        if (idx >= 0) node.ux.states.splice(idx, 1);
        else node.ux.states.push(stateChip);
      });
    },

    toggleNodeGesture: (id, gesture) => {
      mutateProject('UX 제스처 변경', (draft) => {
        const node = getActiveArtboard(draft).nodes[id];
        if (!node) return;
        const idx = node.ux.gestures.indexOf(gesture);
        if (idx >= 0) node.ux.gestures.splice(idx, 1);
        else node.ux.gestures.push(gesture);
      });
    },

    setNodeMotion: (id, motion) => {
      mutateProject('UX 모션 설정', (draft) => {
        const node = getActiveArtboard(draft).nodes[id];
        if (!node) return;
        node.ux.motion = motion;
      });
    },

    addNodeInteraction: (id, rule) => {
      mutateProject('인터랙션 규칙 추가', (draft) => {
        const node = getActiveArtboard(draft).nodes[id];
        if (!node) return;
        node.ux.interactions.push({ ...rule, id: nanoid(6) });
      });
    },

    removeNodeInteraction: (id, ruleId) => {
      mutateProject('인터랙션 규칙 제거', (draft) => {
        const node = getActiveArtboard(draft).nodes[id];
        if (!node) return;
        node.ux.interactions = node.ux.interactions.filter((r) => r.id !== ruleId);
      });
    },

    addConnector: (connector) => {
      mutateProject('프로토타입 플로우 연결', (draft) => {
        const ab = getActiveArtboard(draft);
        ab.connectors.push({ ...connector, id: nanoid(8) });
      });
    },

    updateConnector: (connectorId, patch) => {
      mutateProject('플로우 속성 수정', (draft) => {
        const ab = getActiveArtboard(draft);
        const conn = ab.connectors.find((c) => c.id === connectorId);
        if (conn) Object.assign(conn, patch);
      });
    },

    removeConnector: (connectorId) => {
      mutateProject('플로우 삭제', (draft) => {
        const ab = getActiveArtboard(draft);
        ab.connectors = ab.connectors.filter((c) => c.id !== connectorId);
      });
    },

    addReferenceOverlay: (overlay) => {
      mutateProject('레퍼런스 이미지 추가', (draft) => {
        const ab = getActiveArtboard(draft);
        ab.referenceOverlays.push({ ...overlay, id: nanoid(8) });
      });
    },

    updateReferenceOverlay: (id, patch) => {
      mutateProject('레퍼런스 레이어 설정', (draft) => {
        const ab = getActiveArtboard(draft);
        const ref = ab.referenceOverlays.find((r) => r.id === id);
        if (ref) Object.assign(ref, patch);
      });
    },

    removeReferenceOverlay: (id) => {
      mutateProject('레퍼런스 이미지 제거', (draft) => {
        const ab = getActiveArtboard(draft);
        ab.referenceOverlays = ab.referenceOverlays.filter((r) => r.id !== id);
      });
    },

    setFidelity: (fidelity) => {
      mutateProject('충실도(Fidelity) 전환', (draft) => {
        draft.designSystem.fidelity = fidelity;
      });
    },

    applyThemePreset: (presetId) => {
      const preset = getThemePreset(presetId);
      mutateProject(`테마 적용 (${preset.koName})`, (draft) => {
        draft.designSystem.presetId = preset.id;
        draft.designSystem.palette = { ...preset.palette };
        draft.designSystem.dials = { ...preset.defaultDials };
        draft.designSystem.customDos = [...preset.dos];
        draft.designSystem.customDonts = [...preset.donts];
      });
    },

    applyAccentColor: (accentHex, darkMode) => {
      mutateProject('브랜드 컬러 자동 팔레트 생성', (draft) => {
        draft.designSystem.presetId = 'custom';
        draft.designSystem.palette = generatePaletteFromAccent(accentHex, darkMode);
      });
    },

    updatePalette: (patch) => {
      mutateProject('팔레트 색상 변경', (draft) => {
        Object.assign(draft.designSystem.palette, patch);
      });
    },

    updateDials: (patch) => {
      mutateProject('Design Dials 조절', (draft) => {
        Object.assign(draft.designSystem.dials, patch);
      });
    },

    updateDosDonts: (customDos, customDonts) => {
      mutateProject("Do/Don't 가이드라인 수정", (draft) => {
        draft.designSystem.customDos = customDos;
        draft.designSystem.customDonts = customDonts;
      });
    },

    addSnapshot: (snapshot) => {
      mutateProject(
        '스냅샷 추가',
        (draft) => {
          draft.snapshots.push(snapshot);
        },
        false,
      );
    },

    removeSnapshot: (snapshotId) => {
      mutateProject(
        '스냅샷 삭제',
        (draft) => {
          draft.snapshots = draft.snapshots.filter((s) => s.id !== snapshotId);
        },
        false,
      );
    },

    applyTemplateToActiveArtboard: (templateId, options) => {
      const tpl = STARTER_TEMPLATES.find((t) => t.id === templateId);
      if (!tpl) return false;
      const currentBrand = get().project.brandKit;
      const built = tpl.build(currentBrand);
      const sourceAb =
        Object.values(built.artboards).find((a) => a.isEntryScreen) ??
        built.artboards[built.activeArtboardId] ??
        Object.values(built.artboards)[0];
      if (!sourceAb) return false;

      mutateProject(`현재 페이지에 템플릿 적용 (${tpl.koName})`, (draft) => {
        const active = getActiveArtboard(draft);
        if (!active) return;
        const clonedAb: ArtboardDocument = JSON.parse(JSON.stringify(sourceAb));
        active.preset = clonedAb.preset;
        active.width = clonedAb.width;
        active.height = clonedAb.height;
        active.foldLineY = clonedAb.foldLineY;
        active.nodes = clonedAb.nodes;
        active.rootNodeIds = clonedAb.rootNodeIds;
        active.connectors = clonedAb.connectors;
        if (options?.applyTheme) {
          draft.designSystem = JSON.parse(JSON.stringify(built.designSystem));
        }
        if (draft.brandKit) {
          applyBrandKitToArtboard(active, draft.brandKit, { overwriteManual: false });
        }
        assignHierarchicalMarkIds(active);
      });
      return true;
    },

    addTemplateAsNewPage: (templateId) => {
      const tpl = STARTER_TEMPLATES.find((t) => t.id === templateId);
      if (!tpl) return null;
      const currentBrand = get().project.brandKit;
      const built = tpl.build(currentBrand);
      const sourceAb =
        Object.values(built.artboards).find((a) => a.isEntryScreen) ??
        built.artboards[built.activeArtboardId] ??
        Object.values(built.artboards)[0];
      if (!sourceAb) return null;

      let createdId = '';
      mutateProject(`템플릿 페이지 추가 (${tpl.koName})`, (draft) => {
        const existing = Object.values(draft.artboards);
        const clonedAb: ArtboardDocument = JSON.parse(JSON.stringify(sourceAb));
        createdId = `ab-tpl-${nanoid(6)}`;
        clonedAb.id = createdId;
        clonedAb.name = tpl.koName.slice(0, 24);
        clonedAb.route = `/${tpl.id.replace(/^tpl-/, '').slice(0, 18)}`;
        clonedAb.isEntryScreen = false;
        clonedAb.canvasPosition = computeAutoCanvasPosition(existing, clonedAb.width);
        if (draft.brandKit) {
          applyBrandKitToArtboard(clonedAb, draft.brandKit, { overwriteManual: false });
        }
        assignHierarchicalMarkIds(clonedAb);
        draft.artboards[createdId] = clonedAb;
        draft.activeArtboardId = createdId;
      });
      return createdId || null;
    },

    insertSectionRecipe: (recipeId, insertIndex) => {
      const recipe = getSectionRecipe(recipeId);
      if (!recipe) return null;
      let primaryId = '';
      mutateProject(`섹션 추가 (${recipe.koName})`, (draft) => {
        const ab = getActiveArtboard(draft);
        if (!ab) return;
        const nodes = recipe.buildNodes(ab.width);
        const insertedIds = insertNodesAsSection(ab, nodes, { insertIndex });
        if (draft.brandKit) {
          applyBrandKitToArtboard(ab, draft.brandKit, { overwriteManual: false });
        }
        primaryId = insertedIds[0] ?? '';
      });
      return primaryId || null;
    },

    insertElementInFlow: (componentType, insertIndex) => {
      const item = getCatalogItem(componentType);
      if (!item) return null;
      let newId = '';
      mutateProject(`요소 추가 (${item.koName})`, (draft) => {
        const ab = getActiveArtboard(draft);
        if (!ab) return;
        const isNarrow = ab.preset === 'mobile' || ab.width <= 520;
        const fallbackPad = isNarrow ? 16 : Math.min(80, Math.round(ab.width * 0.0625));
        // Line the new element up with the left edge the page content already uses
        const leftEdges = ab.rootNodeIds
          .map((id) => ab.nodes[id]?.bounds.x ?? 0)
          .filter((x) => x > 0 && x < ab.width / 3);
        const tally = new Map<number, number>();
        for (const x of leftEdges) tally.set(x, (tally.get(x) ?? 0) + 1);
        const pad =
          [...tally.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0]?.[0] ?? fallbackPad;
        const width = Math.max(
          item.minSize.width,
          Math.min(item.defaultSize.width, ab.width - pad * 2),
        );
        const node = createNodeFromCatalog(componentType, {
          id: nanoid(10),
          bounds: { x: pad, y: 0, width, height: item.defaultSize.height },
        });
        const insertedIds = insertNodesAsSection(ab, [node], { insertIndex });
        newId = insertedIds[0] ?? '';
      });
      return newId || null;
    },

    insertTextPairing: (pairingId) => {
      const pairing = TEXT_PAIRINGS.find((p) => p.id === pairingId);
      if (!pairing) return null;
      let primaryId = '';
      mutateProject(`텍스트 조합 추가 (${pairing.koName})`, (draft) => {
        const ab = getActiveArtboard(draft);
        if (!ab) return;
        const nodes = pairing.buildNodes(ab.width);
        const insertedIds = insertNodesAsSection(ab, nodes);
        primaryId = insertedIds[0] ?? '';
      });
      return primaryId || null;
    },

    moveSection: (sectionIndex, direction) => {
      let moved = false;
      mutateProject(`섹션 ${direction === 'up' ? '위로' : '아래로'} 이동`, (draft) => {
        const ab = getActiveArtboard(draft);
        if (!ab) return;
        moved = moveVisualSection(ab, sectionIndex, direction);
      });
      return moved;
    },

    deleteSectionWithReflow: (nodeIds) => {
      if (nodeIds.length === 0) return;
      mutateProject('섹션 삭제 및 자동 정돈', (draft) => {
        const ab = getActiveArtboard(draft);
        if (!ab) return;
        const toDelete = new Set<string>();
        for (const id of nodeIds) {
          if (ab.nodes[id]?.locked) continue;
          for (const sid of collectSubtreeIds(ab, id)) toDelete.add(sid);
        }
        for (const id of toDelete) {
          detachReferenceFromParent(ab, id);
          delete ab.nodes[id];
        }
        ab.connectors = ab.connectors.filter(
          (c) => !toDelete.has(c.fromNodeId) && !toDelete.has(c.toNodeId),
        );
        reflowArtboardSections(ab);
      });
    },

    reflowActiveArtboard: () => {
      let movedCount = 0;
      mutateProject('섹션 간격 자동 정돈', (draft) => {
        const ab = getActiveArtboard(draft);
        if (!ab) return;
        movedCount = reflowArtboardSections(ab);
      });
      return movedCount;
    },

    applyBrandKit: (brandKit, options) => {
      let updated = 0;
      mutateProject(`브랜드 키트 자동 적용 (${brandKit.brandName || '내 브랜드'})`, (draft) => {
        updated = applyBrandKitToProject(draft, brandKit, {
          applyPalette: options?.applyPalette ?? true,
          overwriteManual: options?.overwriteManual ?? false,
          updateMeta: true,
        });
      });
      return updated;
    },

    setSurfaceArchetype: (archetype) => {
      const opt = SURFACE_ARCHETYPES.find((s) => s.id === archetype);
      mutateProject(`표면 질감 변경 (${opt?.koName ?? archetype})`, (draft) => {
        draft.designSystem.surfaceArchetype = archetype;
        if (opt?.dials) {
          Object.assign(draft.designSystem.dials, opt.dials);
        }
      });
    },

    setTypographyPairing: (pairing) => {
      mutateProject('타이포그래피 조합 변경', (draft) => {
        draft.designSystem.typography = { ...pairing };
      });
    },

    applyDesignSystemFull: (label, nextDs) => {
      mutateProject(label, (draft) => {
        draft.designSystem = JSON.parse(JSON.stringify(nextDs));
      });
    },

    convertActiveArtboardResponsive: () => {
      const curr = get().project;
      const source = curr.artboards[curr.activeArtboardId];
      if (!source) return null;
      const targetPreset: 'desktop' | 'mobile' = source.preset === 'mobile' ? 'desktop' : 'mobile';

      let createdId = '';
      mutateProject(
        targetPreset === 'mobile'
          ? '모바일 화면 자동 변환 (390px)'
          : '데스크톱 화면 자동 변환 (1280px)',
        (draft) => {
          const src = getActiveArtboard(draft);
          if (!src) return;
          const existing = Object.values(draft.artboards);
          const converted =
            targetPreset === 'mobile'
              ? convertDesktopToMobileArtboard(src, existing)
              : convertMobileToDesktopArtboard(src, existing);
          createdId = converted.id;
          src.pairedArtboardId = converted.id;
          draft.artboards[converted.id] = converted;
          draft.activeArtboardId = converted.id;
        },
      );
      return createdId ? { id: createdId, targetPreset } : null;
    },

    autoWireFlows: () => {
      let addedCount = 0;
      mutateProject('화면 간 플로우 자동 연결', (draft) => {
        const added = autoWireProjectFlows(draft);
        addedCount = added.length;
        if (!Array.isArray(draft.screenFlows)) draft.screenFlows = [];
        draft.screenFlows.push(...added);
      });
      return addedCount;
    },
  };
});

export type { TechStackPreset };
