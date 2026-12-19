import {
  Frame,
  Grid3X3,
  ImagePlus,
  Magnet,
  Plus,
  Ruler,
  SplitSquareVertical,
  Trash2,
} from 'lucide-react';
import {
  type DragEvent as ReactDragEvent,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { toast } from 'sonner';
import { CanvasContextMenu } from '@/components/canvas/CanvasContextMenu';
import { CanvasRedlines } from '@/components/canvas/CanvasRedlines';
import { CanvasRulers } from '@/components/canvas/CanvasRulers';
import { FloatingQuickBar } from '@/components/canvas/FloatingQuickBar';
import { detectVisualSections } from '@/engines/auto-apply/sectionStack';
import {
  findCompatibleHostsOnArtboard,
  getAbsoluteBounds,
  hitTestCompositionCandidate,
} from '@/engines/composability/matrix';
import { getBlobObjectUrl, saveBlob } from '@/engines/persistence/db';
import { rectsIntersect } from '@/engines/sandbox/smartGuides';
import { getCatalogItem } from '@/registry/catalog';
import { buildDesignTokenCssVars } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { Bounds } from '@/types/studio';
import { SandboxNodeItem } from './SandboxNodeItem';
import { useBlockBrowserZoom } from './useBlockBrowserZoom';

interface InfiniteSandboxCanvasProps {
  artboardElRef: React.RefObject<HTMLDivElement | null>;
  captureMode: 'none' | 'som' | 'clean';
}

export function InfiniteSandboxCanvas({ artboardElRef, captureMode }: InfiniteSandboxCanvasProps) {
  const isCapturingAny = captureMode !== 'none';
  const isCapturingClean = captureMode === 'clean';
  const viewportRef = useRef<HTMLDivElement | null>(null);
  useBlockBrowserZoom(viewportRef);
  const cursorClientRef = useRef<{ x: number; y: number } | null>(null);
  const [viewportSize, setViewportSize] = useState({ width: 900, height: 680 });
  const [spacePressed, setSpacePressed] = useState(false);
  const [altPressed, setAltPressed] = useState(false);
  const [drawPreviewRect, setDrawPreviewRect] = useState<Bounds | null>(null);
  const [refUrls, setRefUrls] = useState<Record<string, string>>({});

  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];
  const designSystem = project.designSystem;

  const studioTheme = useCanvasSessionStore((s) => s.studioTheme);
  const editorMode = useCanvasSessionStore((s) => s.editorMode);
  const setLeftTab = useCanvasSessionStore((s) => s.setLeftTab);
  const leftTab = useCanvasSessionStore((s) => s.leftTab);
  const pendingSectionInsertIndex = useCanvasSessionStore((s) => s.pendingSectionInsertIndex);
  const leftPanelOpen = useCanvasSessionStore((s) => s.leftPanelOpen);
  const showInsertSlots = leftPanelOpen && (leftTab === 'sections' || leftTab === 'elements');
  const toggleLeftPanel = useCanvasSessionStore((s) => s.toggleLeftPanel);
  const setPendingSectionInsertIndex = useCanvasSessionStore((s) => s.setPendingSectionInsertIndex);
  const rightTab = useCanvasSessionStore((s) => s.rightTab);
  const showSoMOverlay = useCanvasSessionStore((s) => s.showSoMOverlay);
  const camera = useCanvasSessionStore((s) => s.camera);
  const mode = useCanvasSessionStore((s) => s.mode);
  const activeTool = useCanvasSessionStore((s) => s.activeTool);
  const showGrid = useCanvasSessionStore((s) => s.showGrid);
  const showRulers = useCanvasSessionStore((s) => s.showRulers);
  const showFoldLine = useCanvasSessionStore((s) => s.showFoldLine);
  const snapEnabled = useCanvasSessionStore((s) => s.snapEnabled);
  const smartGuides = useCanvasSessionStore((s) => s.smartGuides);
  const spacingGuides = useCanvasSessionStore((s) => s.spacingGuides);
  const marqueeRect = useCanvasSessionStore((s) => s.marqueeRect);
  const connectingFromNodeId = useCanvasSessionStore((s) => s.connectingFromNodeId);
  const selectedIds = useCanvasSessionStore((s) => s.selectedIds);
  const hoveredNodeId = useCanvasSessionStore((s) => s.hoveredNodeId);
  const fitViewportTrigger = useCanvasSessionStore((s) => s.fitViewportTrigger);

  const setCamera = useCanvasSessionStore((s) => s.setCamera);
  const setActiveTool = useCanvasSessionStore((s) => s.setActiveTool);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setSelectedIds = useCanvasSessionStore((s) => s.setSelectedIds);
  const setMarqueeRect = useCanvasSessionStore((s) => s.setMarqueeRect);
  const toggleGrid = useCanvasSessionStore((s) => s.toggleGrid);
  const toggleRulers = useCanvasSessionStore((s) => s.toggleRulers);
  const toggleSnap = useCanvasSessionStore((s) => s.toggleSnap);
  const toggleFoldLine = useCanvasSessionStore((s) => s.toggleFoldLine);
  const setCommandPaletteOpen = useCanvasSessionStore((s) => s.setCommandPaletteOpen);

  // Measure viewport size for DPR pixel rulers
  useEffect(() => {
    const vp = viewportRef.current;
    if (!vp) return;
    const update = () => {
      const rect = vp.getBoundingClientRect();
      setViewportSize({ width: rect.width, height: rect.height });
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(vp);
    return () => ro.disconnect();
  }, []);

  // Load reference image blob URLs
  useEffect(() => {
    let active = true;
    (async () => {
      const next: Record<string, string> = {};
      for (const overlay of artboard?.referenceOverlays ?? []) {
        const url = await getBlobObjectUrl(overlay.blobId);
        if (url) next[overlay.id] = url;
      }
      if (active) setRefUrls(next);
    })();
    return () => {
      active = false;
    };
  }, [artboard?.referenceOverlays]);

  const fitArtboardToViewport = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp || !artboard) return;
    const rect = vp.getBoundingClientRect();
    if (rect.width < 100 || rect.height < 100) return;
    const rulerPad = showRulers ? 20 : 0;
    const availW = rect.width - rulerPad - 72;
    const availH = rect.height - rulerPad - 110;
    const scaleX = availW / artboard.width;
    const scaleY = availH / Math.min(artboard.height, 960);
    const fitZoom = Math.max(0.32, Math.min(0.95, Number(Math.min(scaleX, scaleY).toFixed(2))));
    const offsetX = Math.max(
      rulerPad + 24,
      Math.round(rulerPad + (rect.width - rulerPad - artboard.width * fitZoom) / 2),
    );
    setCamera({ zoom: fitZoom, x: offsetX, y: rulerPad + 24 });
  }, [artboard, setCamera, showRulers]);

  // Auto-fit artboard nicely whenever artboard changes or Shift+1 triggered
  useEffect(() => {
    const raf = requestAnimationFrame(fitArtboardToViewport);
    return () => cancelAnimationFrame(raf);
  }, [artboard?.id, artboard?.width, fitViewportTrigger, fitArtboardToViewport]);

  // Spacebar temporary pan mode & Alt live distance measurement mode
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'Alt') {
        setAltPressed(true);
      }
      if (
        e.code === 'Space' &&
        !(
          e.target instanceof HTMLInputElement ||
          e.target instanceof HTMLTextAreaElement ||
          e.target instanceof HTMLSelectElement ||
          (e.target instanceof HTMLElement && e.target.isContentEditable)
        )
      ) {
        setSpacePressed(true);
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.key === 'Alt') setAltPressed(false);
      if (e.code === 'Space') setSpacePressed(false);
    };
    const resetModifiers = () => {
      setSpacePressed(false);
      setAltPressed(false);
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    window.addEventListener('blur', resetModifiers);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
      window.removeEventListener('blur', resetModifiers);
    };
  }, []);

  // Compute combined selection bounds for ruler highlight band
  const selectionBounds = useMemo<Bounds | null>(() => {
    if (!artboard || selectedIds.length === 0) return null;
    const rects = selectedIds
      .map((id) => (artboard.nodes[id] ? getAbsoluteBounds(artboard.nodes, id) : null))
      .filter((r): r is Bounds => Boolean(r && r.width > 0));
    if (rects.length === 0) return null;
    const minX = Math.min(...rects.map((r) => r.x));
    const minY = Math.min(...rects.map((r) => r.y));
    const maxR = Math.max(...rects.map((r) => r.x + r.width));
    const maxB = Math.max(...rects.map((r) => r.y + r.height));
    return { x: minX, y: minY, width: maxR - minX, height: maxB - minY };
  }, [artboard, selectedIds]);

  if (!artboard) return null;

  const toWorldPoint = (clientX: number, clientY: number) => {
    const rect = artboardElRef.current?.getBoundingClientRect();
    if (!rect) return { x: 40, y: 40 };
    return {
      x: (clientX - rect.left) / camera.zoom,
      y: (clientY - rect.top) / camera.zoom,
    };
  };

  const handleWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      const vp = viewportRef.current?.getBoundingClientRect();
      if (!vp) return;
      const factor = e.deltaY < 0 ? 1.09 : 0.92;
      const nextZoom = Math.max(0.25, Math.min(2.2, Number((camera.zoom * factor).toFixed(3))));
      const mx = e.clientX - vp.left;
      const my = e.clientY - vp.top;
      const wx = (mx - camera.x) / camera.zoom;
      const wy = (my - camera.y) / camera.zoom;
      setCamera({
        zoom: nextZoom,
        x: mx - wx * nextZoom,
        y: my - wy * nextZoom,
      });
    } else {
      setCamera({
        x: camera.x - e.deltaX * 0.85,
        y: camera.y - e.deltaY * 0.85,
      });
    }
  };

  const handleViewportPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    const isPanning = e.button === 1 || spacePressed || activeTool === 'pan';

    if (isPanning) {
      e.preventDefault();
      const start = { x: e.clientX - camera.x, y: e.clientY - camera.y };
      const onMove = (ev: PointerEvent) => {
        setCamera({ x: ev.clientX - start.x, y: ev.clientY - start.y });
      };
      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      return;
    }

    if (mode === 'play') return;

    // Direct Canvas Creation Tools: Frame (F) & Card/Box (R)
    if (activeTool === 'frame' || activeTool === 'box') {
      e.preventDefault();
      const rawOrigin = toWorldPoint(e.clientX, e.clientY);
      const snap = (v: number) => (snapEnabled ? Math.round(v / 8) * 8 : Math.round(v));
      const ox = Math.max(0, Math.min(artboard.width - 16, snap(rawOrigin.x)));
      const oy = Math.max(0, snap(rawOrigin.y));
      let latestRect: Bounds = { x: ox, y: oy, width: 0, height: 0 };
      setDrawPreviewRect(latestRect);

      const onMove = (ev: PointerEvent) => {
        const curr = toWorldPoint(ev.clientX, ev.clientY);
        const cx = Math.max(0, Math.min(artboard.width, snap(curr.x)));
        const cy = Math.max(0, snap(curr.y));
        latestRect = {
          x: Math.min(ox, cx),
          y: Math.min(oy, cy),
          width: Math.abs(cx - ox),
          height: Math.abs(cy - oy),
        };
        setDrawPreviewRect(latestRect);
      };

      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        setDrawPreviewRect(null);

        const isFrame = activeTool === 'frame';
        const compType = isFrame ? 'frame-auto-col' : 'frame-card';
        const dragged = latestRect.width >= 16 && latestRect.height >= 16;
        const finalWidth = dragged ? latestRect.width : isFrame ? 420 : 320;
        const finalHeight = dragged ? latestRect.height : isFrame ? 260 : 180;
        const finalX = dragged ? latestRect.x : Math.max(0, ox - Math.round(finalWidth / 2));
        const finalY = dragged ? latestRect.y : Math.max(0, oy - Math.round(finalHeight / 2));

        const id = useStudioStore
          .getState()
          .addBlockAt(compType, finalX, finalY, null, { width: finalWidth, height: finalHeight });
        selectOnly(id);
        setActiveTool('select');
        toast.success(`${isFrame ? '프레임' : '카드 박스'} 생성됨 (${finalWidth}×${finalHeight})`);
      };

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      return;
    }

    // Direct Text Tool (T): click empty canvas to drop & immediately type text in-place
    if (activeTool === 'text') {
      const wp = toWorldPoint(e.clientX, e.clientY);
      const id = useStudioStore
        .getState()
        .addBlockAt('typo-h2', Math.max(8, wp.x - 16), Math.max(8, wp.y - 16));
      selectOnly(id);
      useCanvasSessionStore.getState().setEditingTextNodeId(id);
      setActiveTool('select');
      return;
    }

    // UX Pin annotation tool
    if (activeTool === 'pin') {
      const wp = toWorldPoint(e.clientX, e.clientY);
      const pinItem = getCatalogItem('ux-pin');
      const compat = pinItem
        ? findCompatibleHostsOnArtboard(artboard, pinItem, getCatalogItem)
        : new Map();
      const hostHit = hitTestCompositionCandidate(artboard, wp, compat);
      const id = useStudioStore.getState().addBlockAt('ux-pin', wp.x - 100, wp.y - 36, hostHit);
      selectOnly(id);
      setActiveTool('select');
      return;
    }

    // Marquee rubber-band multi-select
    selectOnly(null);
    const origin = toWorldPoint(e.clientX, e.clientY);
    let draggingMarquee = false;

    const onMove = (ev: PointerEvent) => {
      const curr = toWorldPoint(ev.clientX, ev.clientY);
      if (!draggingMarquee && Math.hypot(curr.x - origin.x, curr.y - origin.y) < 4) return;
      draggingMarquee = true;
      const rect = {
        x: Math.min(origin.x, curr.x),
        y: Math.min(origin.y, curr.y),
        width: Math.abs(curr.x - origin.x),
        height: Math.abs(curr.y - origin.y),
      };
      setMarqueeRect(rect);

      const hits = artboard.rootNodeIds.filter((id) => {
        const n = artboard.nodes[id];
        return n && n.visible && !n.locked && rectsIntersect(rect, n.bounds);
      });
      setSelectedIds(hits);
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      setMarqueeRect(null);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // Drag & Drop from Assets sidebar with live semantic slot compatibility glow
  const handleDragOver = (e: ReactDragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';

    const session = useCanvasSessionStore.getState();
    const compType = session.draggingComponentType;
    if (!compType) return;

    if (e.altKey) {
      session.setActiveCompositionTarget(null);
      return;
    }

    const wp = toWorldPoint(e.clientX, e.clientY);
    const hit = hitTestCompositionCandidate(artboard, wp, session.compatibleHostMap);
    if (hit?.hostNodeId !== session.activeCompositionTarget?.hostNodeId) {
      session.setActiveCompositionTarget(hit);
    }
  };

  const handleDrop = (e: ReactDragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const session = useCanvasSessionStore.getState();
    const wp = toWorldPoint(e.clientX, e.clientY);
    const prefabId =
      e.dataTransfer.getData('application/x-modu-prefab') ||
      e.dataTransfer.getData('application/x-forma-prefab') ||
      e.dataTransfer.getData('application/x-blockspec-prefab');
    const compType =
      e.dataTransfer.getData('application/x-modu-component') ||
      e.dataTransfer.getData('application/x-forma-component') ||
      e.dataTransfer.getData('application/x-blockspec-component') ||
      session.draggingComponentType;

    if (prefabId) {
      const createdId = useStudioStore
        .getState()
        .instantiatePrefab(prefabId, wp.x - 140, wp.y - 60);
      if (createdId) {
        selectOnly(createdId);
        toast.success('저장된 컴포넌트를 캔버스에 배치했습니다.');
      }
      session.setDragComposability({ componentType: null });
      return;
    }

    if (compType) {
      const item = getCatalogItem(compType);
      const target = e.altKey ? null : session.activeCompositionTarget;
      const offsetW = (item?.defaultSize.width ?? 240) / 2;
      const offsetH = (item?.defaultSize.height ?? 120) / 2;
      const createdId = useStudioStore
        .getState()
        .addBlockAt(compType, wp.x - offsetW, wp.y - offsetH, target);

      if (target) {
        selectOnly(target.hostNodeId);
        toast.success(target.previewLabel);
      } else {
        selectOnly(createdId);
      }
    }

    session.setDragComposability({ componentType: null });
  };

  const handleUploadReferenceImage = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      const blobId = `ref-${Date.now()}`;
      await saveBlob(blobId, file);
      useStudioStore.getState().addReferenceOverlay({
        name: file.name,
        blobId,
        mode: 'onion-skin',
        bounds: { x: 0, y: 0, width: artboard.width, height: Math.min(artboard.height, 840) },
        opacity: 0.25,
        visible: true,
        locked: false,
      });
      toast.success('레퍼런스 트레이싱 레이어를 추가했습니다 (스펙 캡처 시 자동 제외).');
    };
    input.click();
  };

  const tokenStyle = buildDesignTokenCssVars(designSystem);
  const rootNodes = artboard.rootNodeIds
    .map((id) => artboard.nodes[id])
    .filter((n) => Boolean(n && n.visible));

  return (
    <div
      ref={viewportRef}
      onWheel={handleWheel}
      onPointerDown={handleViewportPointerDown}
      onPointerMove={(e) => {
        cursorClientRef.current = { x: e.clientX, y: e.clientY };
      }}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className={`relative h-full w-full overflow-hidden bg-[var(--studio-canvas)] ${
        showGrid ? 'modu-canvas-grid' : ''
      } ${
        spacePressed || activeTool === 'pan'
          ? 'cursor-grab'
          : activeTool === 'frame' ||
              activeTool === 'box' ||
              activeTool === 'pin' ||
              activeTool === 'connect'
            ? 'cursor-crosshair'
            : activeTool === 'text'
              ? 'cursor-text'
              : ''
      }`}
      style={{
        backgroundSize: `${24 * camera.zoom}px ${24 * camera.zoom}px`,
        backgroundPosition: `${camera.x}px ${camera.y}px`,
      }}
    >
      {/* Live DPR Pixel Rulers (Figma / Adobe XD signature) */}
      {showRulers && !isCapturingAny && (
        <CanvasRulers
          width={viewportSize.width}
          height={viewportSize.height}
          camera={camera}
          selectionBounds={selectionBounds}
          artboardSize={{ width: artboard.width, height: artboard.height }}
          studioTheme={studioTheme}
          cursorClientRef={cursorClientRef}
        />
      )}

      {/* Transformed Infinite Drafting Plane */}
      <div
        style={{
          transform: `translate3d(${camera.x}px, ${camera.y}px, 0) scale(${camera.zoom})`,
          transformOrigin: '0 0',
        }}
        className="relative"
      >
        {/* Quiet Figma Frame Header above Artboard */}
        <div
          data-export-exclude="true"
          onPointerDown={(e) => {
            e.stopPropagation();
            selectOnly(null);
          }}
          className="mb-1.5 flex h-5 cursor-pointer items-center justify-between text-ui-xs text-[var(--studio-text-muted)] select-none"
          style={{ width: artboard.width }}
        >
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1 font-medium text-[var(--studio-text-secondary)] hover:text-[var(--studio-accent)]">
              <Frame className="h-3 w-3" />
              {artboard.name}
            </span>
            <span className="font-mono text-ui-xs opacity-75">{artboard.route}</span>
            <span className="font-mono text-ui-xs tabular-nums opacity-65">
              {artboard.width} × {artboard.height}
            </span>
            {artboard.height > 1800 && (
              <span className="rounded-[3px] bg-[var(--studio-accent-soft)] px-1.5 py-0.5 font-mono text-[9.5px] font-medium text-[var(--studio-accent)]">
                Smart Slicing
              </span>
            )}
          </div>
          {connectingFromNodeId && (
            <span className="rounded-[4px] bg-[var(--studio-accent)] px-2 py-0.5 text-[10.5px] font-medium text-white">
              연결할 대상 레이어를 클릭하세요 (Esc 취소)
            </span>
          )}
        </div>

        {/* Side-Board Reference Overlays outside Artboard */}
        {artboard.referenceOverlays
          .filter((r) => r.visible && r.mode === 'side-board')
          .map((ref) => (
            <div
              key={ref.id}
              data-export-exclude="true"
              style={{
                position: 'absolute',
                left: artboard.width + 44,
                top: 26,
                width: 420,
                boxShadow: 'var(--studio-shadow-popover)',
              }}
              className="rounded-lg border border-[var(--studio-border)] bg-[var(--studio-surface)] p-2"
            >
              <div className="mb-1.5 flex items-center justify-between text-ui-xs text-[var(--studio-text-secondary)]">
                <span className="truncate font-medium">레퍼런스 · {ref.name}</span>
                <button
                  type="button"
                  onClick={() => useStudioStore.getState().removeReferenceOverlay(ref.id)}
                  aria-label="레퍼런스 삭제"
                  className="rounded p-0.5 text-[var(--studio-text-muted)] hover:text-[var(--studio-danger)]"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              {refUrls[ref.id] && (
                <img src={refUrls[ref.id]} alt={ref.name} className="w-full rounded-[4px]" />
              )}
            </div>
          ))}

        {/* === CAPTURE TARGET ARTBOARD FRAME === */}
        <div
          ref={artboardElRef}
          data-fidelity={designSystem.fidelity}
          data-surface-archetype={designSystem.surfaceArchetype ?? 'clean-hairline'}
          onDoubleClick={(e) => {
            if (mode === 'play' || isCapturingAny) return;
            // Double-clicking empty space on the artboard creates an instant editable text block (like FigJam/Figma)
            if (e.target !== artboardElRef.current) return;
            const wp = toWorldPoint(e.clientX, e.clientY);
            const id = useStudioStore
              .getState()
              .addBlockAt('typo-h2', Math.max(8, wp.x - 16), Math.max(8, wp.y - 16));
            selectOnly(id);
            useCanvasSessionStore.getState().setEditingTextNodeId(id);
          }}
          style={{
            ...tokenStyle,
            width: artboard.width,
            height: artboard.height,
            boxShadow: isCapturingAny ? 'none' : 'var(--studio-shadow-artboard)',
          }}
          className={`bs-artboard-scope relative overflow-hidden ${activeTool === 'text' ? 'cursor-text' : ''}`}
        >
          {/* Onion-Skin Reference Layer (auto-excluded on capture) */}
          {!isCapturingAny &&
            artboard.referenceOverlays
              .filter((r) => r.visible && r.mode === 'onion-skin')
              .map((ref) => (
                <div
                  key={ref.id}
                  data-export-exclude="true"
                  className="pointer-events-none absolute inset-0 z-0"
                  style={{ opacity: ref.opacity }}
                >
                  {refUrls[ref.id] && (
                    <img
                      src={refUrls[ref.id]}
                      alt={ref.name}
                      className="h-full w-full object-cover object-top"
                    />
                  )}
                </div>
              ))}

          {/* Above-the-Fold Guide Line */}
          {showFoldLine && artboard.foldLineY && !isCapturingAny && (
            <div
              data-export-exclude="true"
              style={{ top: artboard.foldLineY }}
              className="pointer-events-none absolute inset-x-0 z-10 flex items-center"
            >
              <div className="h-px flex-1 border-t border-dashed border-[#ff5436]/80" />
              <span className="rounded-l-[3px] bg-[#ff5436] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-white">
                Fold {artboard.foldLineY}px
              </span>
            </div>
          )}

          {/* Rendered Root Nodes */}
          {rootNodes.map((node) => (
            <SandboxNodeItem
              key={node.id}
              artboard={artboard}
              node={node}
              captureMode={captureMode}
              artboardElRef={artboardElRef}
            />
          ))}

          {/* Clean Empty Artboard Onboarding State */}
          {rootNodes.length === 0 && !isCapturingAny && (
            <div
              data-export-exclude="true"
              onPointerDown={(e) => e.stopPropagation()}
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center"
            >
              {editorMode === 'easy' ? (
                <>
                  <div className="text-[26px] font-bold tracking-[-0.02em] text-slate-800">
                    무엇부터 넣을까요?
                  </div>
                  <div className="max-w-[520px] text-[17px] leading-relaxed text-slate-500">
                    완성된 화면에서 시작하거나, 섹션을 하나씩 쌓아 직접 만들 수 있어요.
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setLeftTab('templates');
                        if (!leftPanelOpen) toggleLeftPanel();
                      }}
                      className="flex h-[52px] items-center gap-2 rounded-full bg-[var(--studio-accent)] px-7 text-[17px] font-semibold text-white shadow-sm transition hover:bg-[var(--studio-accent-hover)]"
                    >
                      템플릿에서 고르기
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPendingSectionInsertIndex(null);
                        setLeftTab('sections');
                        if (!leftPanelOpen) toggleLeftPanel();
                      }}
                      className="flex h-[52px] items-center gap-2 rounded-full border-[1.5px] border-slate-300 bg-white px-7 text-[17px] font-semibold text-slate-700 transition hover:border-slate-400"
                    >
                      <Plus className="h-5 w-5" /> 섹션부터 쌓기
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex h-10 w-10 items-center justify-center rounded-ui border border-dashed border-slate-300 text-slate-400">
                    <Frame className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-700">
                      빈 화면 — 모듈을 조립하거나 바로 그려보세요
                    </div>
                    <div className="mt-1 text-ui-sm text-slate-500">
                      좌측 서랍에서 모듈을 드래그하거나{' '}
                      <kbd className="rounded-[6px] border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-ui-xs">
                        F
                      </kbd>{' '}
                      프레임 그리기 ·{' '}
                      <kbd className="rounded-[6px] border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-ui-xs">
                        /
                      </kbd>{' '}
                      빠른 삽입
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCommandPaletteOpen(true)}
                    className="flex items-center gap-1.5 rounded-[8px] bg-[var(--studio-accent)] px-3 py-1.5 text-ui-sm font-semibold text-white shadow-xs transition hover:bg-[var(--studio-accent-hover)]"
                  >
                    <Plus className="h-3.5 w-3.5" /> 모듈 삽입
                  </button>
                </>
              )}
            </div>
          )}

          {/* SVG Prototype Flow Connectors (visible in Prototype tab, Connect tool, SoM overlay, or SoM capture — clean Figma behavior) */}
          {!isCapturingClean &&
            artboard.connectors.length > 0 &&
            (captureMode === 'som' ||
              rightTab === 'prototype' ||
              activeTool === 'connect' ||
              showSoMOverlay) && (
              <svg
                className="pointer-events-none absolute inset-0 z-40 h-full w-full overflow-visible"
                width={artboard.width}
                height={artboard.height}
              >
                <defs>
                  <marker
                    id="modu-arrow"
                    markerWidth="8"
                    markerHeight="8"
                    refX="7"
                    refY="4"
                    orient="auto"
                  >
                    <path d="M0,0 L8,4 L0,8 Z" fill="#ff5436" />
                  </marker>
                </defs>
                {artboard.connectors.map((c) => {
                  const from = getAbsoluteBounds(artboard.nodes, c.fromNodeId);
                  const to = getAbsoluteBounds(artboard.nodes, c.toNodeId);
                  if (!from.width || !to.width) return null;
                  const x1 = from.x + from.width / 2;
                  const y1 = from.y + from.height;
                  const x2 = to.x + to.width / 2;
                  const y2 = to.y;
                  const midY = (y1 + y2) / 2;
                  const d = `M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`;
                  return (
                    <g key={c.id}>
                      <circle
                        cx={x1}
                        cy={y1}
                        r="3.5"
                        fill="#ffffff"
                        stroke="#ff5436"
                        strokeWidth="1.5"
                      />
                      <path
                        d={d}
                        fill="none"
                        stroke="#ff5436"
                        strokeWidth="1.75"
                        strokeDasharray={c.style === 'dashed' ? '5 4' : undefined}
                        markerEnd="url(#modu-arrow)"
                      />
                      <g transform={`translate(${(x1 + x2) / 2}, ${midY})`}>
                        <rect
                          x="-74"
                          y="-10"
                          width="148"
                          height="20"
                          rx="10"
                          fill="#1a1b1e"
                          stroke="#ff5436"
                          strokeWidth="1"
                        />
                        <text
                          textAnchor="middle"
                          y="3.5"
                          fill="#f5f5f4"
                          fontSize="10"
                          fontFamily="Pretendard, sans-serif"
                          fontWeight="500"
                        >
                          {c.label.slice(0, 22)}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            )}

          {/* Modu Smart Guides & Equal Spacing Overlay (Snap Mint #14B88A / Signal Coral #FF5436) */}
          {!isCapturingAny && (smartGuides.length > 0 || spacingGuides.length > 0) && (
            <svg
              data-export-exclude="true"
              className="pointer-events-none absolute inset-0 z-50 h-full w-full overflow-visible"
            >
              {smartGuides.map((g, i) =>
                g.axis === 'x' ? (
                  <line
                    key={i}
                    x1={g.position}
                    y1={g.start}
                    x2={g.position}
                    y2={g.end}
                    stroke={g.kind === 'dock' ? '#14b88a' : '#ff5436'}
                    strokeWidth={1.25 / camera.zoom}
                    strokeDasharray={g.kind === 'dock' ? '4 2' : undefined}
                  />
                ) : (
                  <line
                    key={i}
                    x1={g.start}
                    y1={g.position}
                    x2={g.end}
                    y2={g.position}
                    stroke={g.kind === 'dock' ? '#14b88a' : '#ff5436'}
                    strokeWidth={1.25 / camera.zoom}
                    strokeDasharray={g.kind === 'dock' ? '4 2' : undefined}
                  />
                ),
              )}
              {spacingGuides.map((sg, i) => (
                <g key={`sp-${i}`}>
                  {sg.segments.map((seg, si) => (
                    <g key={si}>
                      <line
                        x1={seg.x1}
                        y1={seg.y1}
                        x2={seg.x2}
                        y2={seg.y2}
                        stroke="#ff5436"
                        strokeWidth={1.25 / camera.zoom}
                      />
                      <rect
                        x={seg.midX - 17}
                        y={seg.midY - 8}
                        width="34"
                        height="16"
                        rx="3"
                        fill="#ff5436"
                      />
                      <text
                        x={seg.midX}
                        y={seg.midY + 3}
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="9.5"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {sg.gap}
                      </text>
                    </g>
                  ))}
                </g>
              ))}
            </svg>
          )}

          {/* Alt + Hover Live Redline Distance Measurement */}
          {altPressed && !isCapturingAny && mode === 'edit' && selectedIds.length === 1 && (
            <CanvasRedlines
              artboard={artboard}
              selectedNodeId={selectedIds[0]}
              hoveredNodeId={hoveredNodeId}
              zoom={camera.zoom}
            />
          )}

          {/* Live Drag-to-Draw Preview (Frame F / Card Box R) */}
          {drawPreviewRect && !isCapturingAny && (
            <div
              data-export-exclude="true"
              style={{
                left: drawPreviewRect.x,
                top: drawPreviewRect.y,
                width: Math.max(2, drawPreviewRect.width),
                height: Math.max(2, drawPreviewRect.height),
              }}
              className="pointer-events-none absolute z-50 rounded-[4px] border-[1.5px] border-dashed border-[#ff5436] bg-[#ff5436]/10"
            >
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[3px] bg-[#ff5436] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white">
                {Math.round(drawPreviewRect.width)} × {Math.round(drawPreviewRect.height)}
              </span>
            </div>
          )}

          {/* Marquee Multi-Select Box */}
          {marqueeRect && !isCapturingAny && (
            <div
              data-export-exclude="true"
              style={{
                left: marqueeRect.x,
                top: marqueeRect.y,
                width: marqueeRect.width,
                height: marqueeRect.height,
              }}
              className="pointer-events-none absolute z-50 border border-[#ff5436] bg-[#ff5436]/10"
            />
          )}

          {/* Easy Mode Guardrailed Section Insertion Slots ("+ 여기에 섹션 추가") */}
          {editorMode === 'easy' && !isCapturingAny && mode === 'edit' && (
            <>
              {detectVisualSections(artboard).map((sec, idx, arr) => {
                const nextSec = arr[idx + 1];
                const midY = nextSec
                  ? Math.round((sec.yEnd + nextSec.yStart) / 2)
                  : Math.min(artboard.height - 22, sec.yEnd + 16);
                // While the 섹션/요소 list is open, every place something can go stays visible;
                // the place the user marked is filled in until they pick what goes there.
                const armed = pendingSectionInsertIndex === idx + 1;
                const lineClass = armed
                  ? 'bg-[var(--studio-accent)]'
                  : showInsertSlots
                    ? 'bg-[var(--studio-accent)]/35'
                    : 'bg-transparent group-hover/ins:bg-[var(--studio-accent)]/60';
                return (
                  <div
                    key={`ins-${sec.id}`}
                    data-export-exclude="true"
                    data-insert-slot={armed ? 'armed' : 'open'}
                    style={{ top: midY - 18 }}
                    className="group/ins absolute inset-x-4 z-30 flex h-9 items-center justify-center"
                    onPointerDown={(e) => e.stopPropagation()}
                  >
                    <div className={`h-[2px] flex-1 transition ${lineClass}`} />
                    <button
                      type="button"
                      aria-pressed={armed}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (armed) {
                          setPendingSectionInsertIndex(null);
                          return;
                        }
                        setPendingSectionInsertIndex(idx + 1);
                        if (leftTab !== 'elements') setLeftTab('sections');
                        if (!leftPanelOpen) toggleLeftPanel();
                        toast.info('왼쪽에서 고르면 이 자리에 들어가요.');
                      }}
                      className={`flex h-9 items-center gap-1.5 rounded-full border-[1.5px] border-[var(--studio-accent)] px-4 text-[15px] font-bold shadow-sm transition group-hover/ins:opacity-100 ${
                        armed
                          ? 'bg-[var(--studio-accent)] text-white opacity-100'
                          : `bg-[var(--studio-surface)] text-[var(--studio-accent)] hover:bg-[var(--studio-accent)] hover:text-white ${
                              showInsertSlots ? 'opacity-100' : 'opacity-0'
                            }`
                      }`}
                    >
                      <Plus className="h-4 w-4" strokeWidth={2.6} />
                      <span>{armed ? '이 자리에 들어가요' : '여기에 넣기'}</span>
                    </button>
                    <div className={`h-[2px] flex-1 transition ${lineClass}`} />
                  </div>
                );
              })}
            </>
          )}
        </div>

        {/* Easy Mode Bottom "+ 새 섹션 추가" CTA right below the Artboard */}
        {editorMode === 'easy' && !isCapturingAny && mode === 'edit' && (
          <div
            data-export-exclude="true"
            onPointerDown={(e) => e.stopPropagation()}
            className="mt-5 flex justify-center"
          >
            <button
              type="button"
              onClick={() => {
                setPendingSectionInsertIndex(null);
                setLeftTab('sections');
                if (!leftPanelOpen) toggleLeftPanel();
              }}
              className="flex h-12 items-center gap-2 rounded-full border-[1.5px] border-dashed border-[var(--studio-border-strong)] bg-[var(--studio-surface)] px-6 text-[16px] font-semibold text-[var(--studio-text-secondary)] shadow-xs transition hover:border-[var(--studio-accent)] hover:text-[var(--studio-accent)]"
            >
              <Plus className="h-5 w-5" strokeWidth={2.4} />
              <span>아래에 섹션 더 쌓기</span>
            </button>
          </div>
        )}
      </div>

      {/* Right-Click Context Menu */}
      <CanvasContextMenu />

      {/* =================================================================
          Clean Bottom Canvas Drafting Aids HUD (Pro Mode only; Easy Mode stays clutter-free)
         ================================================================= */}
      {!isCapturingAny && editorMode === 'pro' && (
        <div
          data-export-exclude="true"
          onPointerDown={(e) => e.stopPropagation()}
          style={{ boxShadow: 'var(--studio-shadow-dock)' }}
          className="absolute bottom-3.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1 rounded-card border border-[var(--studio-border)] bg-[var(--studio-surface)]/95 p-1.5 backdrop-blur-sm select-none"
        >
          {(activeTool === 'frame' ||
            activeTool === 'box' ||
            activeTool === 'text' ||
            activeTool === 'connect' ||
            activeTool === 'pin') && (
            <>
              <span className="flex items-center gap-1.5 whitespace-nowrap rounded-[8px] bg-[var(--studio-accent-soft)] px-2 py-1 text-ui-xs font-semibold text-[var(--studio-accent-text)]">
                {activeTool === 'frame' && '드래그하여 프레임 그리기 · Esc 취소'}
                {activeTool === 'box' && '드래그하여 카드 박스 그리기 · Esc 취소'}
                {activeTool === 'text' && '글자를 클릭해 수정하거나 빈 곳을 클릭 · Esc 취소'}
                {activeTool === 'connect' && '출발 모듈 클릭 후 도착 모듈 연결 · Esc 취소'}
                {activeTool === 'pin' && '캔버스를 클릭해 UX 핀 추가 · Esc 취소'}
              </span>
              <div className="mx-1 h-4 w-px bg-[var(--studio-border)]" />
            </>
          )}

          <button
            type="button"
            onClick={() => setCommandPaletteOpen(true)}
            title="빠른 모듈 삽입 (/ 또는 ⌘K)"
            aria-label="빠른 모듈 삽입"
            className="flex h-8 shrink-0 items-center gap-1 whitespace-nowrap rounded-[8px] px-2 text-ui-sm font-medium text-[var(--studio-text-secondary)] transition hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
          >
            <Plus className="h-4 w-4 shrink-0 text-[var(--studio-accent)]" />
            <span>빠른 삽입</span>
            <kbd className="rounded-[6px] bg-[var(--studio-elevated)] px-1 font-mono text-ui-xs text-[var(--studio-text-muted)]">
              /
            </kbd>
          </button>

          <div className="mx-0.5 h-4 w-px bg-[var(--studio-border)]" />

          <button
            type="button"
            onClick={toggleSnap}
            title="스마트 스냅 토글"
            aria-label="스마트 스냅"
            aria-pressed={snapEnabled}
            className={`flex h-8 w-7 items-center justify-center rounded-[8px] transition ${
              snapEnabled
                ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]'
                : 'text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
            }`}
          >
            <Magnet className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleRulers}
            title="픽셀 눈금자 토글 (⇧R)"
            aria-label="픽셀 눈금자"
            aria-pressed={showRulers}
            className={`flex h-8 w-7 items-center justify-center rounded-[8px] transition ${
              showRulers
                ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]'
                : 'text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
            }`}
          >
            <Ruler className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleGrid}
            title="도트 그리드 토글"
            aria-label="도트 그리드"
            aria-pressed={showGrid}
            className={`flex h-8 w-7 items-center justify-center rounded-[8px] transition ${
              showGrid
                ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]'
                : 'text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
            }`}
          >
            <Grid3X3 className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleFoldLine}
            title="Above-the-Fold 기준선 토글"
            aria-label="폴드 기준선"
            aria-pressed={showFoldLine}
            className={`flex h-8 w-7 items-center justify-center rounded-[8px] transition ${
              showFoldLine
                ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]'
                : 'text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
            }`}
          >
            <SplitSquareVertical className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleUploadReferenceImage}
            title="레퍼런스 트레이싱 이미지 추가 (Ctrl+V 가능)"
            aria-label="레퍼런스 이미지 추가"
            className="flex h-8 w-7 items-center justify-center rounded-[8px] text-[var(--studio-text-muted)] transition hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
          >
            <ImagePlus className="h-4 w-4" />
          </button>

          <div className="mx-0.5 hidden h-4 w-px bg-[var(--studio-border)] md:block" />

          <span
            title="요소 선택 후 Alt 키를 누른 채 다른 요소에 마우스를 올리면 정확한 픽셀 간격이 표시됩니다"
            className="hidden whitespace-nowrap px-1.5 text-ui-xs text-[var(--studio-text-muted)] md:inline"
          >
            Alt 누르면 간격 표시
          </span>
        </div>
      )}

      {/* Floating Contextual Quick-Bar (Pro mode; Easy mode uses TopContextActionBar) */}
      {editorMode === 'pro' && (
        <FloatingQuickBar
          viewportRef={viewportRef}
          artboardElRef={artboardElRef}
          captureMode={captureMode}
        />
      )}
    </div>
  );
}
