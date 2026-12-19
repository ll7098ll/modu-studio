import { nanoid } from 'nanoid';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Group, Panel, Separator } from 'react-resizable-panels';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { tinykeys } from 'tinykeys';
import { ModuLogoMark } from '@/components/brand/ModuLogo';
import { InfiniteSandboxCanvas } from '@/components/canvas/InfiniteSandboxCanvas';
import { MultiScreenFlowCanvas } from '@/components/canvas/MultiScreenFlowCanvas';
import { PrototypePlayerModal } from '@/components/canvas/PrototypePlayerModal';
import { AiOutputStudioModal } from '@/components/output/AiOutputStudioModal';
import { BottomPageStrip } from '@/components/workbench/BottomPageStrip';
import { CanvaAssetDrawer } from '@/components/workbench/CanvaAssetDrawer';
import { CanvaLeftRail } from '@/components/workbench/CanvaLeftRail';
import { EasyRefinePanel } from '@/components/workbench/EasyRefinePanel';
import { EasyTopBar } from '@/components/workbench/EasyTopBar';
import { LeftMegaPalette } from '@/components/workbench/LeftMegaPalette';
import { LeftToolRail } from '@/components/workbench/LeftToolRail';
import { QuickCommandPalette } from '@/components/workbench/QuickCommandPalette';
import { RightInspectorPanel } from '@/components/workbench/RightInspectorPanel';
import { ShortcutsModal } from '@/components/workbench/ShortcutsModal';
import { StudioStageBar } from '@/components/workbench/StudioStageBar';
import { TopContextActionBar } from '@/components/workbench/TopContextActionBar';
import { TopStudioBar } from '@/components/workbench/TopStudioBar';
import { VisualGalleryModal } from '@/components/workbench/VisualGalleryModal';
import { captureArtboardPng, warmupCaptureEngine } from '@/engines/capture-engine/capture';
import { saveBlob } from '@/engines/persistence/db';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import { useProjectRouteSync } from './useProjectRouteSync';

function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
}

/**
 * Ignore canvas shortcuts while any dialog owns the screen (wizard, shortcuts
 * list, gallery, command palette, export), so Backspace or arrows never edit
 * the canvas hidden behind it.
 */
function isDialogOpen(): boolean {
  const s = useCanvasSessionStore.getState();
  return (
    s.kickoffWizardOpen ||
    s.instantDesignModalOpen ||
    s.shortcutsModalOpen ||
    s.galleryModalOpen ||
    s.commandPaletteOpen ||
    s.outputDrawerOpen ||
    document.querySelector('dialog[open], [aria-modal="true"]') !== null
  );
}

function pruneCanvasSessionTo(nodes: Record<string, unknown>, projectChanged: boolean) {
  const s = useCanvasSessionStore.getState();
  const kept = s.selectedIds.filter((id) => id in nodes);
  if (kept.length !== s.selectedIds.length) s.setSelectedIds(kept);
  if (s.editingTextNodeId && !(s.editingTextNodeId in nodes)) s.setEditingTextNodeId(null);
  if (s.contextMenu && (projectChanged || !(s.contextMenu.nodeId in nodes))) s.setContextMenu(null);
}

function handleStudioEscape() {
  const s = useCanvasSessionStore.getState();
  if (s.kickoffWizardOpen || s.instantDesignModalOpen) return;
  if (s.editingTextNodeId) s.setEditingTextNodeId(null);
  else if (s.shortcutsModalOpen) s.setShortcutsModalOpen(false);
  else if (s.galleryModalOpen) s.setGalleryModalOpen(false);
  else if (s.commandPaletteOpen) s.setCommandPaletteOpen(false);
  else if (s.outputDrawerOpen) s.setOutputDrawerOpen(false);
  else if (s.contextMenu) s.setContextMenu(null);
  else if (s.connectingFromNodeId) s.setConnectingFrom(null);
  else if (s.activeTool !== 'select') s.setActiveTool('select');
  else s.selectOnly(null);
}

function createStudioKeyBindings(): Record<string, (e: KeyboardEvent) => void> {
  const guard =
    (handler: (e: KeyboardEvent) => void, allowWhileTyping = false, allowRepeat = false) =>
    (e: KeyboardEvent) => {
      if (e.repeat && !allowRepeat) return;
      if (!allowWhileTyping && isTypingTarget(e.target)) return;
      if (isDialogOpen()) return;
      handler(e);
    };

  const nudge = (dx: number, dy: number) =>
    guard(
      (e) => {
        const ids = useCanvasSessionStore.getState().selectedIds;
        if (ids.length === 0) return;
        e.preventDefault();
        useStudioStore.getState().nudgeNodes(ids, dx, dy);
      },
      false,
      true,
    );

  const deleteSelection = guard((e) => {
    const ids = useCanvasSessionStore.getState().selectedIds;
    if (ids.length === 0) return;
    e.preventDefault();
    useStudioStore.getState().deleteNodes(ids);
    useCanvasSessionStore.getState().selectOnly(null);
  });

  return {
    '$mod+KeyZ': guard(
      (e) => {
        e.preventDefault();
        useStudioStore.getState().undo();
      },
      false,
      true,
    ),
    '$mod+Shift+KeyZ': guard(
      (e) => {
        e.preventDefault();
        useStudioStore.getState().redo();
      },
      false,
      true,
    ),
    '$mod+KeyY': guard(
      (e) => {
        e.preventDefault();
        useStudioStore.getState().redo();
      },
      false,
      true,
    ),
    '$mod+KeyD': guard((e) => {
      const ids = useCanvasSessionStore.getState().selectedIds;
      if (ids.length === 0) return;
      e.preventDefault();
      const dupes = useStudioStore.getState().duplicateNodes(ids);
      useCanvasSessionStore.getState().setSelectedIds(dupes);
    }),
    '$mod+KeyG': guard((e) => {
      const ids = useCanvasSessionStore.getState().selectedIds;
      if (ids.length < 2) return;
      e.preventDefault();
      const gid = useStudioStore.getState().groupNodes(ids, 'group');
      if (gid) {
        useCanvasSessionStore.getState().selectOnly(gid);
        toast.success('그룹(⌘G)으로 묶었습니다.');
      }
    }),
    '$mod+Shift+KeyG': guard((e) => {
      const ids = useCanvasSessionStore.getState().selectedIds;
      if (ids.length !== 1) return;
      const proj = useStudioStore.getState().project;
      const node = proj.artboards[proj.activeArtboardId]?.nodes[ids[0]];
      if (!node || node.childIds.length === 0) return;
      e.preventDefault();
      const released = useStudioStore.getState().ungroupNode(node.id);
      if (released.length === 0) {
        toast.info('묶음(⌘G)이나 자동 정렬(⇧A)로 만든 것만 풀 수 있어요.');
        return;
      }
      useCanvasSessionStore.getState().setSelectedIds(released);
      toast.success('그룹을 해제했습니다.');
    }),
    'Shift+KeyA': guard((e) => {
      const ids = useCanvasSessionStore.getState().selectedIds;
      if (ids.length < 2) return;
      e.preventDefault();
      const gid = useStudioStore.getState().groupNodes(ids, 'auto-layout');
      if (gid) {
        useCanvasSessionStore.getState().selectOnly(gid);
        toast.success('오토 레이아웃(⇧A)으로 구성했습니다.');
      }
    }),
    '$mod+Alt+KeyC': guard((e) => {
      const ids = useCanvasSessionStore.getState().selectedIds;
      if (ids.length === 0) return;
      const proj = useStudioStore.getState().project;
      const node = proj.artboards[proj.activeArtboardId]?.nodes[ids[0]];
      if (!node) return;
      e.preventDefault();
      useCanvasSessionStore
        .getState()
        .setCopiedStyle(node.styleOverride ? { ...node.styleOverride } : {});
      toast.success('스타일 속성을 복사했습니다 (⌥⌘C).');
    }),
    '$mod+Alt+KeyV': guard((e) => {
      const session = useCanvasSessionStore.getState();
      if (session.selectedIds.length === 0 || !session.copiedStyle) return;
      e.preventDefault();
      useStudioStore.getState().updateNodeStyle(session.selectedIds, session.copiedStyle);
      toast.success('스타일을 붙여넣었습니다 (⌥⌘V).');
    }),
    '$mod+KeyK': guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().setCommandPaletteOpen(true);
    }, true),
    '$mod+\\': guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().toggleBothPanels();
    }, true),
    '$mod+Equal': guard((e) => {
      e.preventDefault();
      const z = useCanvasSessionStore.getState().camera.zoom;
      useCanvasSessionStore
        .getState()
        .setCamera({ zoom: Math.min(2.2, Number((z + 0.15).toFixed(2))) });
    }, true),
    '$mod+Minus': guard((e) => {
      e.preventDefault();
      const z = useCanvasSessionStore.getState().camera.zoom;
      useCanvasSessionStore
        .getState()
        .setCamera({ zoom: Math.max(0.25, Number((z - 0.15).toFixed(2))) });
    }, true),
    'Shift+Digit1': guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().triggerFitViewport();
    }),
    'Shift+Digit0': guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().setCamera({ zoom: 1 });
    }),
    'Shift+KeyR': guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().toggleRulers();
    }),
    'Shift+KeyM': guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().toggleSoMOverlay();
    }),
    'Shift+KeyF': guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().toggleCanvasViewMode();
    }),
    'Shift+Slash': guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().setShortcutsModalOpen(true);
    }),
    '/': guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().setCommandPaletteOpen(true);
    }),
    KeyV: guard(() => {
      useCanvasSessionStore.getState().setActiveTool('select');
    }),
    KeyF: guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().setActiveTool('frame');
    }),
    KeyR: guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().setActiveTool('box');
    }),
    KeyB: guard((e) => {
      e.preventDefault();
      const s = useCanvasSessionStore.getState();
      s.setGalleryModalOpen(!s.galleryModalOpen);
    }),
    KeyT: guard((e) => {
      e.preventDefault();
      useCanvasSessionStore.getState().setActiveTool('text');
      toast.info('텍스트 도구(T) — 아무 글자나 클릭해 바로 수정하거나 빈 곳을 클릭해 글을 쓰세요.');
    }),
    Enter: guard((e) => {
      const s = useCanvasSessionStore.getState();
      if (s.selectedIds.length === 1 && s.mode === 'edit') {
        e.preventDefault();
        s.setEditingTextNodeId(s.selectedIds[0]);
      }
    }),
    KeyH: guard(() => {
      useCanvasSessionStore.getState().setActiveTool('pan');
    }),
    KeyA: guard(() => {
      useCanvasSessionStore.getState().setActiveTool('connect');
    }),
    KeyP: guard(() => {
      useCanvasSessionStore.getState().setActiveTool('pin');
    }),
    ']': guard(() => {
      const ids = useCanvasSessionStore.getState().selectedIds;
      if (ids.length === 1) useStudioStore.getState().reorderZIndex(ids[0], 'front');
    }),
    '[': guard(() => {
      const ids = useCanvasSessionStore.getState().selectedIds;
      if (ids.length === 1) useStudioStore.getState().reorderZIndex(ids[0], 'back');
    }),
    ArrowUp: nudge(0, -1),
    ArrowDown: nudge(0, 1),
    ArrowLeft: nudge(-1, 0),
    ArrowRight: nudge(1, 0),
    'Shift+ArrowUp': nudge(0, -8),
    'Shift+ArrowDown': nudge(0, 8),
    'Shift+ArrowLeft': nudge(-8, 0),
    'Shift+ArrowRight': nudge(8, 0),
    Escape: handleStudioEscape,
    Delete: deleteSelection,
    Backspace: deleteSelection,
  };
}

export function StudioLoadingScreen() {
  return (
    <div
      role="status"
      className="flex h-screen w-screen flex-col items-center justify-center gap-3 bg-[var(--studio-canvas)] text-[var(--studio-text-secondary)]"
    >
      <ModuLogoMark size={36} className="motion-safe:animate-pulse" />
      <span className="text-[13px]">스튜디오를 여는 중입니다</span>
    </div>
  );
}

export function StudioPage() {
  const artboardElRef = useRef<HTMLDivElement | null>(null);
  const [captureMode, setCaptureMode] = useState<'none' | 'som' | 'clean'>('none');
  const ready = useProjectRouteSync();
  const navigate = useNavigate();
  const isFirstRun = useStudioStore((s) => s.isFirstRun);
  const clearFirstRun = useStudioStore((s) => s.clearFirstRun);

  // Brand-new visitor who landed on the studio directly: ask what they want to make first
  useEffect(() => {
    if (!isFirstRun) return;
    clearFirstRun();
    navigate('/start', { replace: true });
  }, [isFirstRun, clearFirstRun, navigate]);

  const projectName = useStudioStore((s) => s.project.name);
  const editorMode = useCanvasSessionStore((s) => s.editorMode);
  const outputDrawerOpen = useCanvasSessionStore((s) => s.outputDrawerOpen);
  const setOutputDrawerOpen = useCanvasSessionStore((s) => s.setOutputDrawerOpen);
  const leftPanelOpen = useCanvasSessionStore((s) => s.leftPanelOpen);
  const rightPanelOpen = useCanvasSessionStore((s) => s.rightPanelOpen);
  const canvasViewMode = useCanvasSessionStore((s) => s.canvasViewMode);

  // Lock document scroll only while the full-screen workbench is mounted
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add('modu-studio-lock');
    return () => root.classList.remove('modu-studio-lock');
  }, []);

  useEffect(() => {
    document.title = `${projectName} · Modu 스튜디오`;
  }, [projectName]);

  // Figma / Adobe XD grade shortcuts, scoped to the studio route only
  // Physical key codes (KeyV) keep tools working while the Korean IME is on.
  // tinykeys' default filter drops key repeats and every key typed in a field;
  // `guard` makes those decisions per shortcut instead.
  useEffect(
    () => tinykeys(window, createStudioKeyBindings(), { ignore: (e) => e.isComposing }),
    [],
  );

  // After undo, a project switch or a page change, drop selection and editing
  // state that points at blocks which are no longer on the active page.
  useEffect(
    () =>
      useStudioStore.subscribe((state, prev) => {
        if (state.project === prev.project) return;
        const ab = state.project.artboards[state.project.activeArtboardId];
        pruneCanvasSessionTo(ab?.nodes ?? {}, state.project.id !== prev.project.id);
      }),
    [],
  );

  // Paste image directly from clipboard onto Reference Board
  useEffect(() => {
    const onPaste = async (e: ClipboardEvent) => {
      if (isTypingTarget(e.target) || isDialogOpen()) return;
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (!file) continue;
          const blobId = `ref-${nanoid(8)}`;
          await saveBlob(blobId, file);
          const proj = useStudioStore.getState().project;
          const ab = proj.artboards[proj.activeArtboardId];
          useStudioStore.getState().addReferenceOverlay({
            name: '클립보드 레퍼런스',
            blobId,
            mode: 'side-board',
            bounds: { x: ab.width + 44, y: 26, width: 420, height: 600 },
            opacity: 1,
            visible: true,
            locked: false,
          });
          toast.success('클립보드 이미지를 레퍼런스 보드에 붙여넣었습니다.');
          break;
        }
      }
    };
    window.addEventListener('paste', onPaste);
    return () => window.removeEventListener('paste', onPaste);
  }, []);

  const handleQuickSnapshot = useCallback(async () => {
    const el = artboardElRef.current;
    const proj = useStudioStore.getState().project;
    const ab = proj.artboards[proj.activeArtboardId];
    if (!el || !ab) return;

    try {
      const res = await captureArtboardPng(el, ab, { scale: 1, enableSmartSlicing: false });
      const blobId = `snap-${nanoid(8)}`;
      await saveBlob(blobId, res.blob);
      const count = proj.snapshots.length + 1;
      useStudioStore.getState().addSnapshot({
        id: nanoid(8),
        label: `${ab.name} 상태 #${count}`,
        artboardId: ab.id,
        createdAt: new Date().toISOString(),
        width: res.width,
        height: res.height,
        mode: useCanvasSessionStore.getState().showSoMOverlay ? 'som' : 'clean',
        blobId,
        markIds: Object.values(ab.nodes).map((n) => n.markId),
      });
      toast.success(`스냅샷 #${count} 저장 완료`);
    } catch (err) {
      toast.error(`스냅샷 저장 실패: ${String(err)}`);
    }
  }, []);

  const handleWarmupCapture = useCallback(() => {
    void warmupCaptureEngine(artboardElRef.current);
  }, []);

  if (!ready) return <StudioLoadingScreen />;

  const isEasy = editorMode === 'easy';
  const panelLayoutKey = `${editorMode}-${leftPanelOpen ? 'L' : 'x'}-${rightPanelOpen ? 'R' : 'x'}`;

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-[var(--studio-canvas)] text-[var(--studio-text)]">
      {isEasy ? (
        <>
          <EasyTopBar
            onOpenOutput={() => setOutputDrawerOpen(true)}
            onWarmupCapture={handleWarmupCapture}
          />
          <TopContextActionBar />
        </>
      ) : (
        <>
          <TopStudioBar
            onQuickSnapshot={() => void handleQuickSnapshot()}
            onOpenOutput={() => setOutputDrawerOpen(true)}
            onWarmupCapture={handleWarmupCapture}
          />
          <StudioStageBar onOpenOutput={() => setOutputDrawerOpen(true)} />
        </>
      )}

      {/* Dual-mode workbench: Easy and Pro share one frame (top bar, sub bar, rail, two panels)
          and one design language; only the contents of each slot differ. */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {isEasy ? <CanvaLeftRail /> : <LeftToolRail />}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <div className="min-h-0 flex-1">
            <Group
              key={panelLayoutKey}
              orientation="horizontal"
              id={`modu-workbench-${panelLayoutKey}`}
            >
              {leftPanelOpen && (
                <>
                  <Panel
                    defaultSize={isEasy ? '27%' : '24%'}
                    minSize={isEasy ? '22%' : '18%'}
                    maxSize={isEasy ? '38%' : '36%'}
                  >
                    {isEasy ? <CanvaAssetDrawer /> : <LeftMegaPalette />}
                  </Panel>
                  <Separator className="w-[3px] bg-transparent transition hover:bg-[var(--studio-accent)]" />
                </>
              )}
              <Panel minSize="35%">
                {canvasViewMode === 'flow-map' ? (
                  <MultiScreenFlowCanvas />
                ) : (
                  <InfiniteSandboxCanvas artboardElRef={artboardElRef} captureMode={captureMode} />
                )}
              </Panel>
              {rightPanelOpen && (
                <>
                  <Separator className="w-[3px] bg-transparent transition hover:bg-[var(--studio-accent)]" />
                  <Panel
                    defaultSize={isEasy ? '25%' : '23%'}
                    minSize={isEasy ? '21%' : '19%'}
                    maxSize={isEasy ? '34%' : '34%'}
                  >
                    {isEasy ? <EasyRefinePanel /> : <RightInspectorPanel />}
                  </Panel>
                </>
              )}
            </Group>
          </div>
          {isEasy && canvasViewMode === 'focus' && <BottomPageStrip />}
        </div>
      </div>

      {/* Studio Modals & Palettes */}
      <AiOutputStudioModal
        open={outputDrawerOpen}
        onClose={() => setOutputDrawerOpen(false)}
        artboardElRef={artboardElRef}
        setCaptureMode={setCaptureMode}
      />
      <QuickCommandPalette />
      <VisualGalleryModal />
      <ShortcutsModal />
      <PrototypePlayerModal />
    </div>
  );
}
