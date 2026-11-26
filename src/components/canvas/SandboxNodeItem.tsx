import { Lock, Unlink2 } from 'lucide-react';
import {
  type CSSProperties,
  type ReactNode,
  type PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import {
  findCompatibleHostsOnArtboard,
  hitTestCompositionCandidate,
} from '@/engines/composability/matrix';
import {
  applyStoredTextEdits,
  buildTextEditPropPatch,
  collectEditableTextSlots,
  type EditableTextSlot,
  findClickedTextSlot,
} from '@/engines/sandbox/directTextEdit';
import {
  computeResizedBounds,
  computeSmartSnap,
  type ResizeHandle,
  type StaticRect,
} from '@/engines/sandbox/smartGuides';
import { buildNodeOverrideStyle, resolvePrimaryTextProp } from '@/engines/sandbox/styleOverride';
import { getCatalogItem } from '@/registry/catalog';
import { BlockRenderer } from '@/registry/renderers/BlockRenderer';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { ArtboardDocument, Bounds, SandboxNode, StateSlotKey } from '@/types/studio';

const HANDLES: Array<{ id: ResizeHandle; cls: string; cursor: string }> = [
  { id: 'nw', cls: '-top-1 -left-1', cursor: 'nwse-resize' },
  { id: 'n', cls: '-top-1 left-1/2 -translate-x-1/2', cursor: 'ns-resize' },
  { id: 'ne', cls: '-top-1 -right-1', cursor: 'nesw-resize' },
  { id: 'e', cls: 'top-1/2 -right-1 -translate-y-1/2', cursor: 'ew-resize' },
  { id: 'se', cls: '-bottom-1 -right-1', cursor: 'nwse-resize' },
  { id: 's', cls: '-bottom-1 left-1/2 -translate-x-1/2', cursor: 'ns-resize' },
  { id: 'sw', cls: '-bottom-1 -left-1', cursor: 'nesw-resize' },
  { id: 'w', cls: 'top-1/2 -left-1 -translate-y-1/2', cursor: 'ew-resize' },
];

interface SandboxNodeItemProps {
  artboard: ArtboardDocument;
  node: SandboxNode;
  isNested?: boolean;
  captureMode?: 'none' | 'som' | 'clean';
  artboardElRef: React.RefObject<HTMLDivElement | null>;
}

interface ActiveInlineTextEdit {
  slotIndex: number;
  originalText: string;
  value: string;
  rect: { left: number; top: number; width: number; height: number };
  style: CSSProperties;
  multiline: boolean;
  totalSlots: number;
}

export function SandboxNodeItem({
  artboard,
  node,
  isNested = false,
  captureMode = 'none',
  artboardElRef,
}: SandboxNodeItemProps) {
  const isCapturingAny = captureMode !== 'none';
  const isCapturingClean = captureMode === 'clean';
  const isCapturingSom = captureMode === 'som';
  const [liveDims, setLiveDims] = useState<string | null>(null);
  const [isEditingName, setIsEditingName] = useState(false);
  const [activeTextEdit, setActiveTextEdit] = useState<ActiveInlineTextEdit | null>(null);
  const [playOverlayOpen, setPlayOverlayOpen] = useState(false);

  const contentRef = useRef<HTMLDivElement | null>(null);
  const hiddenHostElRef = useRef<HTMLElement | null>(null);
  const committedViaKeyRef = useRef(false);

  const selectedIds = useCanvasSessionStore((s) => s.selectedIds);
  const hoveredNodeId = useCanvasSessionStore((s) => s.hoveredNodeId);
  const mode = useCanvasSessionStore((s) => s.mode);
  const activeTool = useCanvasSessionStore((s) => s.activeTool);
  const showSoMOverlay = useCanvasSessionStore((s) => s.showSoMOverlay);
  const highlightedMarkId = useCanvasSessionStore((s) => s.highlightedMarkId);
  const compatibleHostMap = useCanvasSessionStore((s) => s.compatibleHostMap);
  const activeCompositionTarget = useCanvasSessionStore((s) => s.activeCompositionTarget);
  const connectingFromNodeId = useCanvasSessionStore((s) => s.connectingFromNodeId);
  const editingTextNodeId = useCanvasSessionStore((s) => s.editingTextNodeId);

  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const toggleSelect = useCanvasSessionStore((s) => s.toggleSelect);
  const setHoveredNodeId = useCanvasSessionStore((s) => s.setHoveredNodeId);
  const setConnectingFrom = useCanvasSessionStore((s) => s.setConnectingFrom);
  const setActiveTool = useCanvasSessionStore((s) => s.setActiveTool);
  const setContextMenu = useCanvasSessionStore((s) => s.setContextMenu);
  const setEditingTextNodeId = useCanvasSessionStore((s) => s.setEditingTextNodeId);

  const isSelected = !isCapturingAny && mode === 'edit' && selectedIds.includes(node.id);
  const isHovered = !isCapturingAny && mode === 'edit' && !isSelected && hoveredNodeId === node.id;
  const isPlayMode = mode === 'play';
  const isHighlighted = !isCapturingAny && highlightedMarkId === node.markId;
  const compatibleCandidate = !isCapturingAny ? compatibleHostMap.get(node.id) : undefined;
  const isHoveredComposeHost = !isCapturingAny && activeCompositionTarget?.hostNodeId === node.id;

  const catalogItem = getCatalogItem(node.componentType);
  const primaryTextKey = resolvePrimaryTextProp(node, catalogItem?.primaryTextProp);
  const overrideCss = buildNodeOverrideStyle(node.styleOverride);
  const overrideClasses = [
    node.styleOverride?.fontSize ? 'bs-style-font-size' : '',
    node.styleOverride?.fontWeight ? 'bs-style-font-weight' : '',
    node.styleOverride?.textColor ? 'bs-style-text-color' : '',
  ]
    .filter(Boolean)
    .join(' ');
  const hasStateLayers = Boolean(
    node.stateLayerIds.loading || node.stateLayerIds.empty || node.stateLayerIds.error,
  );
  const activeState = node.activeStatePreview ?? 'default';
  const activeStateNode =
    activeState !== 'default' && node.stateLayerIds[activeState]
      ? artboard.nodes[node.stateLayerIds[activeState]!]
      : null;

  const isComposedComponent =
    node.childIds.length > 0 ||
    Object.values(node.slots).some((a) => a.length > 0) ||
    node.boundOverlayIds.length > 0;

  const selectionColor = isComposedComponent ? '#8b63ff' : '#ff5436';

  const storedTextEdits =
    node.props.__textEdits && typeof node.props.__textEdits === 'object'
      ? (node.props.__textEdits as Record<string, string>)
      : undefined;

  // Synchronously apply any direct on-canvas text overrides before paint & SnapDOM capture
  useLayoutEffect(() => {
    if (!contentRef.current) return;
    applyStoredTextEdits(contentRef.current, storedTextEdits);
  }, [storedTextEdits, node.componentType, node.variant, node.props, activeState, activeTextEdit]);

  const restoreHiddenHost = useCallback(() => {
    if (hiddenHostElRef.current) {
      hiddenHostElRef.current.style.visibility = '';
      hiddenHostElRef.current = null;
    }
  }, []);

  useEffect(() => restoreHiddenHost, [restoreHiddenHost]);

  const openSlotEditor = useCallback(
    (slot: EditableTextSlot, totalSlots: number) => {
      const container = contentRef.current;
      if (!container) return;
      restoreHiddenHost();

      const zoom = useCanvasSessionStore.getState().camera.zoom || 1;
      const boxRect = container.getBoundingClientRect();
      const slotRect = slot.hostEl.getBoundingClientRect();
      const cs = window.getComputedStyle(slot.hostEl);
      const fontSizePx = parseFloat(cs.fontSize) || 14;

      const left = Math.max(0, (slotRect.left - boxRect.left) / zoom - 2);
      const top = Math.max(0, (slotRect.top - boxRect.top) / zoom - 1);
      const rawW = slotRect.width / zoom + 16;
      const rawH = slotRect.height / zoom + 4;
      const maxW = Math.max(64, boxRect.width / zoom - left - 2);
      const width = Math.min(maxW, Math.max(52, rawW));
      const height = Math.max(22, rawH);
      const multiline = height > fontSizePx * 2.15 || slot.text.length > 46;

      slot.hostEl.style.visibility = 'hidden';
      hiddenHostElRef.current = slot.hostEl;
      committedViaKeyRef.current = false;

      setActiveTextEdit({
        slotIndex: slot.index,
        originalText: slot.text,
        value: slot.text,
        rect: { left, top, width, height },
        style: {
          fontFamily: cs.fontFamily,
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          lineHeight: cs.lineHeight,
          letterSpacing: cs.letterSpacing,
          color: cs.color,
          textAlign: (cs.textAlign as CSSProperties['textAlign']) || 'left',
        },
        multiline,
        totalSlots,
      });
    },
    [restoreHiddenHost],
  );

  const openDirectTextEditAt = useCallback(
    (target: EventTarget | null, clientX: number, clientY: number) => {
      const container = contentRef.current;
      if (!container) return;
      const slots = collectEditableTextSlots(container);
      if (slots.length === 0) {
        setIsEditingName(true);
        return;
      }
      const clicked =
        target !== null ? findClickedTextSlot(container, target, clientX, clientY) : slots[0];
      if (clicked) {
        openSlotEditor(clicked, slots.length);
      } else {
        setIsEditingName(true);
      }
    },
    [openSlotEditor],
  );

  const cancelDirectTextEdit = useCallback(() => {
    restoreHiddenHost();
    setActiveTextEdit(null);
    if (useCanvasSessionStore.getState().editingTextNodeId === node.id) {
      setEditingTextNodeId(null);
    }
  }, [node.id, restoreHiddenHost, setEditingTextNodeId]);

  const commitDirectTextEdit = useCallback(
    (advanceDelta?: 1 | -1) => {
      if (!activeTextEdit) return;
      const curr = activeTextEdit;
      restoreHiddenHost();

      const patch = buildTextEditPropPatch(node, curr.slotIndex, curr.originalText, curr.value);
      if (Object.keys(patch).length > 0) {
        useStudioStore.getState().updateNodeProps(node.id, patch);
      }

      if (advanceDelta && curr.totalSlots > 1) {
        setActiveTextEdit(null);
        requestAnimationFrame(() => {
          const container = contentRef.current;
          if (!container) return;
          const slots = collectEditableTextSlots(container);
          if (slots.length === 0) return;
          const nextIdx = (curr.slotIndex + advanceDelta + slots.length) % slots.length;
          openSlotEditor(slots[nextIdx], slots.length);
        });
        return;
      }

      setActiveTextEdit(null);
      if (useCanvasSessionStore.getState().editingTextNodeId === node.id) {
        setEditingTextNodeId(null);
      }
    },
    [activeTextEdit, node, openSlotEditor, restoreHiddenHost, setEditingTextNodeId],
  );

  // Programmatic trigger from FloatingQuickBar "텍스트", Enter key, or empty-canvas Text tool drop
  useEffect(() => {
    if (editingTextNodeId !== node.id || isPlayMode || isCapturingAny) return;
    if (activeTextEdit) return;
    const raf = requestAnimationFrame(() => {
      openDirectTextEditAt(null, 0, 0);
    });
    return () => cancelAnimationFrame(raf);
  }, [
    editingTextNodeId,
    node.id,
    isPlayMode,
    isCapturingAny,
    activeTextEdit,
    openDirectTextEditAt,
  ]);

  const toWorldPoint = (clientX: number, clientY: number) => {
    const rect = artboardElRef.current?.getBoundingClientRect();
    const zoom = useCanvasSessionStore.getState().camera.zoom;
    if (!rect) return { x: 0, y: 0 };
    return {
      x: (clientX - rect.left) / zoom,
      y: (clientY - rect.top) / zoom,
    };
  };

  const handlePointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || isEditingName || activeTextEdit) return;

    if (isPlayMode) {
      if (node.boundOverlayIds.length > 0) {
        e.stopPropagation();
        setPlayOverlayOpen((v) => !v);
      }
      return;
    }

    if (activeTool === 'pan') return;
    e.stopPropagation();

    // Direct Text Tool (T): single-click ANY text in ANY block to edit right in place!
    if (activeTool === 'text') {
      e.preventDefault();
      selectOnly(node.id);
      openDirectTextEditAt(e.target, e.clientX, e.clientY);
      return;
    }

    // Prototype Flow Connector tool
    if (activeTool === 'connect') {
      if (!connectingFromNodeId) {
        setConnectingFrom(node.id);
      } else if (connectingFromNodeId !== node.id) {
        useStudioStore.getState().addConnector({
          fromNodeId: connectingFromNodeId,
          toNodeId: node.id,
          trigger: 'click',
          label: '클릭 인터랙션',
          style: 'dashed',
        });
        setConnectingFrom(null);
        setActiveTool('select');
      }
      return;
    }

    if (e.shiftKey) {
      toggleSelect(node.id);
    } else if (!selectedIds.includes(node.id)) {
      selectOnly(node.id);
    }

    if (isNested || node.locked) return;

    // Alt + Drag duplicates immediately (Figma / Adobe XD standard)
    let targetIds = selectedIds.includes(node.id) ? selectedIds : [node.id];
    if (e.altKey) {
      const dupes = useStudioStore.getState().duplicateNodes(targetIds);
      if (dupes.length > 0) {
        targetIds = dupes;
        useCanvasSessionStore.getState().setSelectedIds(dupes);
      }
    }

    const beforeProject = useStudioStore.getState().project;
    const currentAb = beforeProject.artboards[beforeProject.activeArtboardId];
    const startClient = { x: e.clientX, y: e.clientY };
    const zoom = useCanvasSessionStore.getState().camera.zoom;

    const initialPositions = targetIds
      .map((id) => currentAb.nodes[id])
      .filter((n): n is SandboxNode => Boolean(n && n.parentId === null && !n.locked))
      .map((n) => ({ id: n.id, bounds: { ...n.bounds } }));

    if (initialPositions.length === 0) return;

    const movingSet = new Set(initialPositions.map((p) => p.id));
    const staticRects: StaticRect[] = currentAb.rootNodeIds
      .filter((id) => !movingSet.has(id))
      .map((id) => currentAb.nodes[id])
      .filter((n): n is SandboxNode => Boolean(n && n.visible))
      .map((n) => ({ id: n.id, ...n.bounds }));

    const compatMap =
      initialPositions.length === 1 && catalogItem
        ? findCompatibleHostsOnArtboard(
            currentAb,
            catalogItem,
            getCatalogItem,
            initialPositions[0].id,
          )
        : new Map();

    if (compatMap.size > 0) {
      useCanvasSessionStore.getState().setDragComposability({
        componentType: node.componentType,
        nodeId: initialPositions[0].id,
        compatibleHostMap: compatMap,
      });
    }

    let moved = false;
    let lastCandidate = null as ReturnType<typeof hitTestCompositionCandidate>;

    const onMove = (ev: PointerEvent) => {
      const rawDx = (ev.clientX - startClient.x) / zoom;
      const rawDy = (ev.clientY - startClient.y) / zoom;
      if (!moved && Math.hypot(rawDx, rawDy) < 3) return;
      moved = true;

      let dx = rawDx;
      let dy = rawDy;
      if (ev.shiftKey) {
        if (Math.abs(dx) >= Math.abs(dy)) dy = 0;
        else dx = 0;
      }

      const session = useCanvasSessionStore.getState();
      const lead = initialPositions[0];
      const proposed: Bounds = {
        x: lead.bounds.x + dx,
        y: lead.bounds.y + dy,
        width: lead.bounds.width,
        height: lead.bounds.height,
      };

      const snapped = computeSmartSnap(
        proposed,
        staticRects,
        { width: currentAb.width, height: currentAb.height },
        {
          zoom,
          enableSnap: session.snapEnabled && !ev.ctrlKey,
          gridSize: session.gridSize,
        },
      );

      const finalDx = snapped.x - lead.bounds.x;
      const finalDy = snapped.y - lead.bounds.y;

      session.setGuides(snapped.guides, snapped.spacingGuides);
      useStudioStore.getState().moveNodes(
        initialPositions.map((p) => ({
          id: p.id,
          x: p.bounds.x + finalDx,
          y: p.bounds.y + finalDy,
        })),
        false,
      );

      if (compatMap.size > 0 && !ev.altKey) {
        const wp = toWorldPoint(ev.clientX, ev.clientY);
        const hit = hitTestCompositionCandidate(currentAb, wp, compatMap);
        lastCandidate = hit;
        session.setActiveCompositionTarget(hit);
      } else {
        lastCandidate = null;
        session.setActiveCompositionTarget(null);
      }
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      const session = useCanvasSessionStore.getState();
      session.setGuides([], []);
      session.setDragComposability({ componentType: null });

      if (moved) {
        if (lastCandidate && initialPositions.length === 1) {
          useStudioStore
            .getState()
            .composeExistingNodeOntoHost(initialPositions[0].id, lastCandidate);
          session.selectOnly(lastCandidate.hostNodeId);
        } else {
          useStudioStore.getState().commitTransientSnapshot(beforeProject, '레이어 이동');
        }
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleResizeDown = (e: ReactPointerEvent<HTMLDivElement>, handle: ResizeHandle) => {
    e.stopPropagation();
    e.preventDefault();
    if (node.locked) return;

    const beforeProject = useStudioStore.getState().project;
    const startClient = { x: e.clientX, y: e.clientY };
    const initialBounds = { ...node.bounds };
    const zoom = useCanvasSessionStore.getState().camera.zoom;
    const minW = catalogItem?.minSize.width ?? 48;
    const minH = catalogItem?.minSize.height ?? 28;
    const gridSize = useCanvasSessionStore.getState().snapEnabled
      ? useCanvasSessionStore.getState().gridSize
      : 1;

    const onMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - startClient.x) / zoom;
      const dy = (ev.clientY - startClient.y) / zoom;
      const next = computeResizedBounds(initialBounds, handle, dx, dy, {
        minWidth: minW,
        minHeight: minH,
        lockAspectRatio: ev.shiftKey,
        gridSize: ev.ctrlKey ? 1 : gridSize,
      });
      useStudioStore.getState().resizeNode(node.id, next, false);
      setLiveDims(`${next.width} × ${next.height}`);
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      setLiveDims(null);
      useStudioStore.getState().commitTransientSnapshot(beforeProject, '레이어 크기 조절');
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const renderSlot = (slotKey: string, fallback?: ReactNode): ReactNode => {
    const ids = node.slots[slotKey] ?? [];
    if (ids.length === 0) return fallback ?? null;
    return (
      <>
        {ids.map((cid) => {
          const child = artboard.nodes[cid];
          if (!child || !child.visible) return null;
          return (
            <div
              key={cid}
              style={{
                width: child.bounds.width > 0 ? `${child.bounds.width}px` : undefined,
                height: child.bounds.height > 0 ? `${child.bounds.height}px` : undefined,
                maxWidth: '100%',
              }}
              className="relative shrink-0"
            >
              <SandboxNodeItem
                artboard={artboard}
                node={child}
                isNested
                captureMode={captureMode}
                artboardElRef={artboardElRef}
              />
            </div>
          );
        })}
      </>
    );
  };

  const renderChildren = (): ReactNode => {
    if (node.childIds.length === 0) return null;
    return (
      <>
        {node.childIds.map((cid) => {
          const child = artboard.nodes[cid];
          if (!child || !child.visible) return null;
          const isFreeGroup =
            node.containerMode === 'group' || node.containerMode === 'free-container';
          return (
            <div
              key={cid}
              style={
                isFreeGroup
                  ? {
                      position: 'absolute',
                      left: child.bounds.x,
                      top: child.bounds.y,
                      width: child.bounds.width,
                      height: child.bounds.height,
                    }
                  : { flex: '1 1 0%', minWidth: 0 }
              }
            >
              <SandboxNodeItem
                artboard={artboard}
                node={child}
                isNested
                captureMode={captureMode}
                artboardElRef={artboardElRef}
              />
            </div>
          );
        })}
      </>
    );
  };

  const containerStyle: React.CSSProperties = isNested
    ? {
        position: 'relative',
        width: '100%',
        height: '100%',
        minHeight:
          node.compositionRole === 'slot-child'
            ? `${Math.min(node.bounds.height, 44)}px`
            : undefined,
        opacity: node.opacity,
      }
    : {
        position: 'absolute',
        left: node.bounds.x,
        top: node.bounds.y,
        width: node.bounds.width,
        height: node.bounds.height,
        zIndex: node.zIndex,
        opacity: node.opacity,
      };

  const somColor = node.markId.startsWith('P-')
    ? '#f59e0b'
    : node.markId.startsWith('G-')
      ? '#8b63ff'
      : '#ff5436';

  const shouldRenderSoM = (showSoMOverlay || isCapturingSom) && !isCapturingClean && !isPlayMode;

  return (
    <div
      data-node-id={node.id}
      data-mark-id={node.markId}
      style={containerStyle}
      onPointerDown={handlePointerDown}
      onPointerEnter={(e) => {
        if (isPlayMode) return;
        e.stopPropagation();
        setHoveredNodeId(node.id);
      }}
      onPointerLeave={(e) => {
        if (isPlayMode) return;
        e.stopPropagation();
        if (useCanvasSessionStore.getState().hoveredNodeId === node.id) {
          setHoveredNodeId(null);
        }
      }}
      onContextMenu={(e) => {
        if (isPlayMode) return;
        e.preventDefault();
        e.stopPropagation();
        if (!selectedIds.includes(node.id)) selectOnly(node.id);
        setContextMenu({ x: e.clientX, y: e.clientY, nodeId: node.id });
      }}
      onDoubleClick={(e) => {
        if (isPlayMode || isCapturingAny) return;
        e.stopPropagation();
        selectOnly(node.id);
        openDirectTextEditAt(e.target, e.clientX, e.clientY);
      }}
      className={`group select-none ${
        activeTool === 'text'
          ? 'cursor-text'
          : !isPlayMode && !isNested
            ? 'cursor-default'
            : isPlayMode
              ? 'cursor-default'
              : 'cursor-pointer'
      } ${compatibleCandidate ? 'bs-socket-glow' : ''}`}
    >
      {/* Main Rendered Component or Active Stacked State Preview */}
      <div
        ref={contentRef}
        className={`relative h-full w-full ${overrideClasses}`}
        style={overrideCss}
      >
        {activeStateNode ? (
          <BlockRenderer
            node={activeStateNode}
            isPlayMode={isPlayMode}
            renderSlot={() => null}
            renderChildren={() => null}
            onPropEdit={(patch) =>
              useStudioStore.getState().updateNodeProps(activeStateNode.id, patch)
            }
          />
        ) : (
          <BlockRenderer
            node={node}
            isPlayMode={isPlayMode}
            renderSlot={renderSlot}
            renderChildren={renderChildren}
            onPropEdit={(patch) => useStudioStore.getState().updateNodeProps(node.id, patch)}
          />
        )}

        {/* Pixel-Exact In-Place WYSIWYG Text Editor (Works on EVERY visible text across all 262 components!) */}
        {activeTextEdit && !isCapturingAny && (
          <div
            data-inline-text-editor="true"
            data-export-exclude="true"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={(e) => e.stopPropagation()}
            onDoubleClick={(e) => e.stopPropagation()}
            style={{
              position: 'absolute',
              left: activeTextEdit.rect.left,
              top: activeTextEdit.rect.top,
              width: activeTextEdit.rect.width,
              minHeight: activeTextEdit.rect.height,
              zIndex: 65,
            }}
            className="select-text"
          >
            {activeTextEdit.multiline ? (
              <textarea
                autoFocus
                rows={Math.max(2, Math.ceil(activeTextEdit.value.length / 26))}
                value={activeTextEdit.value}
                onFocus={(e) => e.currentTarget.select()}
                onChange={(e) =>
                  setActiveTextEdit((prev) => (prev ? { ...prev, value: e.target.value } : null))
                }
                onBlur={() => {
                  if (!committedViaKeyRef.current) commitDirectTextEdit();
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.preventDefault();
                    committedViaKeyRef.current = true;
                    cancelDirectTextEdit();
                  } else if (e.key === 'Tab') {
                    e.preventDefault();
                    committedViaKeyRef.current = true;
                    commitDirectTextEdit(e.shiftKey ? -1 : 1);
                  } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                    e.preventDefault();
                    committedViaKeyRef.current = true;
                    commitDirectTextEdit();
                  }
                }}
                style={{
                  ...activeTextEdit.style,
                  width: '100%',
                  minHeight: activeTextEdit.rect.height,
                  background: 'var(--bs-surface, rgba(255,255,255,0.96))',
                }}
                className="block resize-none rounded-[4px] border-[1.5px] border-[#ff5436] px-1 py-0.5 shadow-md outline-none"
              />
            ) : (
              <input
                autoFocus
                value={activeTextEdit.value}
                onFocus={(e) => e.currentTarget.select()}
                onChange={(e) =>
                  setActiveTextEdit((prev) => (prev ? { ...prev, value: e.target.value } : null))
                }
                onBlur={() => {
                  if (!committedViaKeyRef.current) commitDirectTextEdit();
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    e.preventDefault();
                    committedViaKeyRef.current = true;
                    cancelDirectTextEdit();
                  } else if (e.key === 'Tab') {
                    e.preventDefault();
                    committedViaKeyRef.current = true;
                    commitDirectTextEdit(e.shiftKey ? -1 : 1);
                  } else if (e.key === 'Enter') {
                    e.preventDefault();
                    committedViaKeyRef.current = true;
                    commitDirectTextEdit();
                  }
                }}
                style={{
                  ...activeTextEdit.style,
                  width: '100%',
                  height: activeTextEdit.rect.height,
                  background: 'var(--bs-surface, rgba(255,255,255,0.96))',
                }}
                className="block rounded-[4px] border-[1.5px] border-[#ff5436] px-1 shadow-md outline-none"
              />
            )}
            <div className="pointer-events-none mt-0.5 inline-flex items-center gap-1 whitespace-nowrap rounded bg-[#ff5436] px-1.5 py-0.5 font-mono text-[8.5px] font-semibold text-white shadow-sm">
              <span>
                {activeTextEdit.slotIndex + 1}/{activeTextEdit.totalSlots}
              </span>
              {activeTextEdit.totalSlots > 1 && <span>· Tab 다음</span>}
              <span>· Enter 저장</span>
            </div>
          </div>
        )}
      </div>

      {/* Surface Attachments (Badges / UX Pins pinned to host corner) */}
      {node.attachmentIds.map((attId, idx) => {
        const att = artboard.nodes[attId];
        if (!att || !att.visible) return null;
        return (
          <div
            key={attId}
            onPointerDown={(e) => {
              if (isPlayMode) return;
              e.stopPropagation();
              selectOnly(att.id);
            }}
            style={{
              position: 'absolute',
              top: -16 + idx * 28,
              right: 4,
              width: Math.min(att.bounds.width, 190),
              height: Math.min(att.bounds.height, 48),
              zIndex: 40,
            }}
            className={`${selectedIds.includes(att.id) && !isCapturingAny ? 'ring-1.5 ring-[#ff5436] rounded-md' : ''}`}
          >
            <BlockRenderer
              node={att}
              isPlayMode={isPlayMode}
              renderSlot={() => null}
              renderChildren={() => null}
              onPropEdit={(patch) => useStudioStore.getState().updateNodeProps(att.id, patch)}
            />
            {shouldRenderSoM && (
              <span
                className="pointer-events-none absolute -top-2 -left-1 whitespace-nowrap rounded-[3px] px-1 font-mono text-[8px] font-bold text-white"
                style={{ background: '#d97706' }}
              >
                {att.markId}
              </span>
            )}
          </div>
        );
      })}

      {/* Bound Overlays (Trigger-linked Modals / Drawers / Popovers / Bottom Sheets) */}
      {node.boundOverlayIds.map((ovId) => {
        const ov = artboard.nodes[ovId];
        if (!ov || !ov.visible) return null;
        const showOverlay = isPlayMode
          ? playOverlayOpen
          : isSelected || selectedIds.includes(ov.id) || showSoMOverlay || isCapturingSom;
        if (!showOverlay) return null;
        return (
          <div
            key={ovId}
            onPointerDown={(e) => {
              if (isPlayMode) return;
              e.stopPropagation();
              selectOnly(ov.id);
            }}
            style={{
              position: 'absolute',
              left: ov.bounds.x,
              top: ov.bounds.y,
              width: ov.bounds.width,
              height: ov.bounds.height,
              zIndex: 55,
            }}
            className={`rounded-lg ring-1.5 ring-dashed ${
              selectedIds.includes(ov.id) && !isCapturingAny
                ? 'ring-[#ff5436]'
                : 'ring-[#8b63ff]/80'
            }`}
          >
            <div className="pointer-events-none absolute -top-5 left-0 flex items-center gap-1 whitespace-nowrap rounded-[4px] bg-[#8b63ff] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white">
              <span>
                {ov.triggerEvent ?? 'click'} → [{ov.markId}] {ov.name}
              </span>
            </div>
            <SandboxNodeItem
              artboard={artboard}
              node={ov}
              isNested
              captureMode={captureMode}
              artboardElRef={artboardElRef}
            />
          </div>
        );
      })}

      {/* Set-of-Mark (SoM) Corner Badge (auto-insets when near top edge so y=0 never clips!) */}
      {shouldRenderSoM && (
        <div
          data-som-badge="true"
          className={`pointer-events-none absolute left-1 z-30 flex items-center gap-1 whitespace-nowrap rounded-[3px] px-1.5 py-0.5 font-mono text-[9px] font-bold text-white shadow-xs ${
            !isNested && node.bounds.y < 14 ? 'top-0.5' : '-top-2.5'
          }`}
          style={{ background: somColor }}
        >
          <span className="shrink-0">{node.markId}</span>
          {!isNested && <span className="max-w-[110px] truncate opacity-90">{node.name}</span>}
        </div>
      )}

      {/* Stacked Alternate State Quick Switcher (excluded from capture) */}
      {hasStateLayers && !isCapturingAny && (isSelected || isPlayMode) && (
        <div
          data-export-exclude="true"
          onPointerDown={(e) => e.stopPropagation()}
          style={{ boxShadow: 'var(--studio-shadow-dock)' }}
          className="absolute -top-7 right-0 z-40 flex items-center gap-0.5 rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-0.5 text-[10px] text-[var(--studio-text)]"
        >
          <button
            type="button"
            onClick={() => useStudioStore.getState().setActiveStatePreview(node.id, 'default')}
            className={`rounded-[4px] px-1.5 py-0.5 font-medium ${
              activeState === 'default'
                ? 'bg-[var(--studio-accent)] text-white'
                : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)]'
            }`}
          >
            기본
          </button>
          {(['loading', 'empty', 'error'] as StateSlotKey[]).map((sk) =>
            node.stateLayerIds[sk] ? (
              <button
                key={sk}
                type="button"
                onClick={() => useStudioStore.getState().setActiveStatePreview(node.id, sk)}
                className={`rounded-[4px] px-1.5 py-0.5 font-medium ${
                  activeState === sk
                    ? 'bg-[var(--studio-component)] text-white'
                    : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)]'
                }`}
              >
                {sk === 'loading' ? '로딩' : sk === 'empty' ? '빈상태' : '에러'}
              </button>
            ) : null,
          )}
        </div>
      )}

      {/* Quiet Figma Hover Outline (synced with canvas AND Layers panel) */}
      {isHovered && !isSelected && !isCapturingAny && (
        <div
          data-export-exclude="true"
          style={{ boxShadow: `inset 0 0 0 1px ${selectionColor}` }}
          className="pointer-events-none absolute inset-0 z-30"
        />
      )}

      {/* Precision Figma Selection Box, 8-Direction Square Handles & Blue Dimension Pill */}
      {(isSelected || isHighlighted) && !isCapturingAny && (
        <div
          data-export-exclude="true"
          style={{
            boxShadow: isHighlighted ? '0 0 0 2.5px #f5a623' : `0 0 0 1.5px ${selectionColor}`,
          }}
          className={`pointer-events-none absolute inset-0 z-30 ${
            isHighlighted ? 'bg-amber-400/10' : ''
          }`}
        >
          {isEditingName && (
            <div
              onClick={(e) => e.stopPropagation()}
              onPointerDown={(e) => e.stopPropagation()}
              style={{ boxShadow: 'var(--studio-shadow-popover)' }}
              className="pointer-events-auto absolute inset-x-1 top-1 z-50 rounded-lg border border-[var(--studio-accent)] bg-[var(--studio-surface)] p-2"
            >
              <div className="mb-1 flex items-center justify-between text-[10px] font-medium text-[var(--studio-text-secondary)]">
                <span>텍스트 편집 · Enter 저장</span>
                {primaryTextKey && (
                  <span className="font-mono text-[9.5px] text-[var(--studio-text-muted)]">
                    {primaryTextKey}
                  </span>
                )}
              </div>
              <input
                autoFocus
                defaultValue={primaryTextKey ? String(node.props[primaryTextKey] ?? '') : node.name}
                onBlur={(e) => {
                  const val = e.target.value;
                  if (primaryTextKey) {
                    useStudioStore.getState().updateNodeProps(node.id, { [primaryTextKey]: val });
                  } else {
                    useStudioStore.getState().updateNode(node.id, (n) => {
                      n.name = val.trim() || n.name;
                    });
                  }
                  setIsEditingName(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    (e.target as HTMLInputElement).blur();
                  } else if (e.key === 'Escape') {
                    setIsEditingName(false);
                  }
                }}
                className="w-full rounded-[4px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface-subtle)] px-2 py-1 text-xs text-[var(--studio-text)] outline-none focus:border-[var(--studio-accent)]"
              />
            </div>
          )}

          {isNested && isSelected && (
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                useStudioStore.getState().detachNodeToRoot(node.id);
              }}
              title="호스트에서 분리"
              className="pointer-events-auto absolute -top-6 right-0 z-50 flex items-center gap-1 rounded-[4px] bg-[var(--studio-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--studio-text)] ring-1 ring-[var(--studio-border)] hover:bg-[var(--studio-danger)] hover:text-white"
            >
              <Unlink2 className="h-3 w-3" /> 분리
            </button>
          )}

          {node.locked && (
            <span className="absolute top-1 right-1 rounded-[4px] bg-[var(--studio-surface)]/90 p-1 text-[var(--studio-warn)] ring-1 ring-[var(--studio-border)]">
              <Lock className="h-3 w-3" />
            </span>
          )}

          {/* Crisp 8×8 Figma-style white square resize handles */}
          {!isNested &&
            !node.locked &&
            isSelected &&
            HANDLES.map((h) => (
              <div
                key={h.id}
                onPointerDown={(e) => handleResizeDown(e, h.id)}
                style={{ cursor: h.cursor, borderColor: selectionColor }}
                className={`pointer-events-auto absolute z-40 h-2 w-2 rounded-[1px] border-[1.5px] bg-white shadow-xs ${h.cls}`}
              />
            ))}

          {/* Figma Signature Dimension Pill centered below selected root element */}
          {!isNested && isSelected && selectedIds.length === 1 && (
            <div
              style={{ background: selectionColor }}
              className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[3px] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold tabular-nums text-white shadow-xs"
            >
              {liveDims ?? `${node.bounds.width} × ${node.bounds.height}`}
            </div>
          )}
        </div>
      )}

      {/* Semantic Slot/Composition Hover Preview */}
      {isHoveredComposeHost && activeCompositionTarget && !isCapturingClean && (
        <div
          data-export-exclude="true"
          className="pointer-events-none absolute inset-0 z-50 flex items-center justify-center rounded-[inherit] border-[1.5px] border-[var(--studio-component)] bg-[#9747ff]/12"
        >
          <span className="rounded-[5px] bg-[var(--studio-component)] px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg">
            {activeCompositionTarget.previewLabel}
          </span>
        </div>
      )}
    </div>
  );
}
