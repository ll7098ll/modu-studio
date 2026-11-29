import { ArrowLeft, ArrowRight, Monitor, RotateCcw, Smartphone, Sparkles, X } from 'lucide-react';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { toast } from 'sonner';
import { buildNodeOverrideStyle } from '@/engines/sandbox/styleOverride';
import { BlockRenderer } from '@/registry/renderers/BlockRenderer';
import { buildDesignTokenCssVars } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { ArtboardDocument, ScreenFlowEdge, ScreenFlowTransition } from '@/types/studio';

const NOOP_EDIT = () => {};

function findFlowForNode(
  flows: ScreenFlowEdge[],
  artboard: ArtboardDocument,
  nodeId: string,
): ScreenFlowEdge | undefined {
  // Check exact node match or walk up parent chain
  let curr: string | null = nodeId;
  while (curr) {
    const match = flows.find((f) => f.fromArtboardId === artboard.id && f.fromNodeId === curr);
    if (match) return match;
    curr = artboard.nodes[curr]?.parentId ?? null;
  }
  return undefined;
}

export function PrototypePlayerModal() {
  const mode = useCanvasSessionStore((s) => s.mode);
  const setMode = useCanvasSessionStore((s) => s.setMode);
  const project = useStudioStore((s) => s.project);
  const setActiveArtboard = useStudioStore((s) => s.setActiveArtboard);

  const artboards = useMemo(() => Object.values(project.artboards), [project.artboards]);
  const screenFlows = project.screenFlows ?? [];
  const entryArtboardId = useMemo(() => {
    const flagged = artboards.find((a) => a.isEntryScreen);
    return flagged?.id ?? project.activeArtboardId ?? artboards[0]?.id ?? '';
  }, [artboards, project.activeArtboardId]);

  const [history, setHistory] = useState<string[]>([project.activeArtboardId || entryArtboardId]);
  const [historyIdx, setHistoryIdx] = useState(0);
  const [transitionKind, setTransitionKind] = useState<ScreenFlowTransition>('fade');
  const [animKey, setAnimKey] = useState(0);
  const [showHotspots, setShowHotspots] = useState(true);
  const [flashHotspots, setFlashHotspots] = useState(false);

  // Sync starting screen whenever Play mode opens
  useEffect(() => {
    if (mode === 'play') {
      const startId = project.artboards[project.activeArtboardId]
        ? project.activeArtboardId
        : entryArtboardId;
      setHistory([startId]);
      setHistoryIdx(0);
      setAnimKey((k) => k + 1);
    }
  }, [mode, project.activeArtboardId, entryArtboardId, project.artboards]);

  useEffect(() => {
    if (mode !== 'play') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMode('edit');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mode, setMode]);

  const designCssVars = useMemo(
    () => buildDesignTokenCssVars(project.designSystem),
    [project.designSystem],
  );

  if (mode !== 'play') return null;

  const currentId = history[historyIdx] ?? entryArtboardId;
  const currentAb = project.artboards[currentId] ?? artboards[0];
  if (!currentAb) return null;

  const outgoingFlows = screenFlows.filter((f) => f.fromArtboardId === currentAb.id);
  const linkedNodeIds = new Set(outgoingFlows.map((f) => f.fromNodeId).filter((id) => id !== '*'));
  const screenLevelFlow = outgoingFlows.find((f) => f.fromNodeId === '*');

  const navigateTo = (
    targetId: string,
    transition: ScreenFlowTransition = 'fade',
    label?: string,
  ) => {
    if (!project.artboards[targetId]) return;
    setTransitionKind(transition);
    setAnimKey((k) => k + 1);
    setHistory((prev) => [...prev.slice(0, historyIdx + 1), targetId]);
    setHistoryIdx((idx) => idx + 1);
    setActiveArtboard(targetId);
    if (label) {
      toast.info(`화면 이동: ${label}`, { duration: 1400 });
    }
  };

  const goBack = () => {
    if (historyIdx <= 0) return;
    const nextIdx = historyIdx - 1;
    setTransitionKind('slide-right');
    setAnimKey((k) => k + 1);
    setHistoryIdx(nextIdx);
    setActiveArtboard(history[nextIdx]);
  };

  const goForward = () => {
    if (historyIdx >= history.length - 1) return;
    const nextIdx = historyIdx + 1;
    setTransitionKind('slide-left');
    setAnimKey((k) => k + 1);
    setHistoryIdx(nextIdx);
    setActiveArtboard(history[nextIdx]);
  };

  const restartEntry = () => {
    setTransitionKind('fade');
    setAnimKey((k) => k + 1);
    setHistory([entryArtboardId]);
    setHistoryIdx(0);
    setActiveArtboard(entryArtboardId);
  };

  const triggerHotspotPulse = () => {
    setFlashHotspots(true);
    window.setTimeout(() => setFlashHotspots(false), 900);
  };

  const renderPlayNode = (nodeId: string): ReactNode => {
    const node = currentAb.nodes[nodeId];
    if (!node || !node.visible) return null;
    const ovStyle = buildNodeOverrideStyle(node.styleOverride);
    const matchedFlow = findFlowForNode(outgoingFlows, currentAb, node.id);

    const renderSlot = (slotKey: string, fallback?: ReactNode) => {
      const ids = node.slots[slotKey] ?? [];
      if (ids.length === 0) return fallback ?? null;
      return ids.map((cid) => (
        <div key={cid} className="min-w-0">
          {renderPlayNode(cid)}
        </div>
      ));
    };

    const renderChildren = () =>
      node.childIds.map((cid) => (
        <div key={cid} className="min-w-0">
          {renderPlayNode(cid)}
        </div>
      ));

    return (
      <div
        style={ovStyle}
        onClick={(e) => {
          if (matchedFlow) {
            e.stopPropagation();
            navigateTo(matchedFlow.toArtboardId, matchedFlow.transition, matchedFlow.label);
          }
        }}
        className={`relative h-full w-full ${matchedFlow ? 'cursor-pointer' : ''}`}
      >
        <BlockRenderer
          node={node}
          isPlayMode
          renderSlot={renderSlot}
          renderChildren={renderChildren}
          onPropEdit={NOOP_EDIT}
        />
        {matchedFlow && (showHotspots || flashHotspots) && (
          <div
            data-play-hotspot="true"
            title={`클릭해 이동: ${matchedFlow.label}`}
            className={`pointer-events-none absolute inset-0 rounded-[8px] ring-2 ring-[#ff5436] transition ${
              flashHotspots ? 'bg-[#ff5436]/20 ring-4' : 'bg-[#ff5436]/6'
            }`}
          >
            <span className="absolute -top-2.5 right-1 rounded-full bg-[#ff5436] px-1.5 py-0.5 text-ui-xs font-bold text-white shadow">
              → {project.artboards[matchedFlow.toArtboardId]?.name}
            </span>
          </div>
        )}
      </div>
    );
  };

  // Fit artboard comfortably inside modal viewport
  const isMobile = currentAb.preset === 'mobile' || currentAb.width <= 440;
  const maxStageW = typeof window !== 'undefined' ? window.innerWidth - 96 : 1200;
  const maxStageH = typeof window !== 'undefined' ? window.innerHeight - 160 : 720;
  const scale = Math.min(1, maxStageW / currentAb.width, maxStageH / currentAb.height);

  const animClass =
    transitionKind === 'slide-left'
      ? 'animate-in fade-in slide-in-from-right-6 duration-200'
      : transitionKind === 'slide-right'
        ? 'animate-in fade-in slide-in-from-left-6 duration-200'
        : transitionKind === 'slide-up'
          ? 'animate-in fade-in slide-in-from-bottom-6 duration-200'
          : 'animate-in fade-in duration-150';

  return (
    <div
      data-prototype-player="true"
      className="fixed inset-0 z-50 flex flex-col bg-[#0e1015]/95 text-white backdrop-blur-md"
    >
      {/* Top Prototype Bar */}
      <header className="flex h-12 shrink-0 items-center justify-between border-b border-white/10 bg-[#151821] px-4 text-ui-sm">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 rounded-[8px] bg-[#0fa958]/20 px-2 py-1 font-bold text-[#34d399]">
            <Sparkles className="h-3.5 w-3.5" /> 인터랙티브 프로토타입 Play
          </span>
          <span className="font-semibold text-white">{project.name}</span>
          <span className="rounded-[6px] bg-white/10 px-2 py-0.5 font-mono text-ui-xs text-slate-300">
            {currentAb.name} ({currentAb.route})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHotspots((v) => !v)}
            className={`rounded-[8px] border px-2.5 py-1 text-ui-sm font-medium transition ${
              showHotspots
                ? 'border-[#ff5436] bg-[#ff5436]/20 text-[#ff856f]'
                : 'border-white/15 bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            핫스팟 힌트 {showHotspots ? 'ON' : 'OFF'}
          </button>

          {screenLevelFlow && (
            <button
              type="button"
              onClick={() =>
                navigateTo(
                  screenLevelFlow.toArtboardId,
                  screenLevelFlow.transition,
                  screenLevelFlow.label,
                )
              }
              className="rounded-[8px] bg-[#ff5436] px-2.5 py-1 text-ui-sm font-bold text-white hover:brightness-110"
            >
              다음 화면 ({project.artboards[screenLevelFlow.toArtboardId]?.name}) →
            </button>
          )}

          <button
            type="button"
            onClick={() => setMode('edit')}
            className="flex items-center gap-1 rounded-[8px] border border-white/15 bg-white/10 px-3 py-1 text-ui-sm font-semibold text-white hover:bg-white/20"
          >
            <X className="h-3.5 w-3.5" /> 편집 복귀 (Esc)
          </button>
        </div>
      </header>

      {/* Center Device Stage */}
      <main
        onClick={triggerHotspotPulse}
        className="relative flex flex-1 items-center justify-center overflow-hidden p-6"
      >
        <div
          key={`${currentAb.id}-${animKey}`}
          className={animClass}
          style={{
            width: `${Math.round(currentAb.width * scale)}px`,
            height: `${Math.round(currentAb.height * scale)}px`,
          }}
        >
          {/* Device Bezel Frame */}
          <div
            style={{
              width: `${currentAb.width}px`,
              height: `${currentAb.height}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
              ...designCssVars,
              background: 'var(--bs-bg)',
              color: 'var(--bs-text)',
            }}
            className={`relative overflow-hidden shadow-2xl ${
              isMobile
                ? 'rounded-[40px] border-[10px] border-[#262a35] ring-1 ring-white/15'
                : 'rounded-card border border-white/15'
            }`}
          >
            {currentAb.rootNodeIds.map((nid) => {
              const node = currentAb.nodes[nid];
              if (!node || !node.visible) return null;
              return (
                <div
                  key={nid}
                  style={{
                    position: 'absolute',
                    left: `${node.bounds.x}px`,
                    top: `${node.bounds.y}px`,
                    width: `${node.bounds.width}px`,
                    height: `${node.bounds.height}px`,
                    zIndex: node.zIndex,
                    opacity: node.opacity,
                  }}
                  className="@container"
                >
                  {renderPlayNode(nid)}
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Bottom Floating Navigation HUD */}
      <footer className="flex h-13 shrink-0 items-center justify-center gap-3 border-t border-white/10 bg-[#151821] px-4 text-ui-sm">
        <div className="flex items-center gap-1 rounded-ui border border-white/10 bg-black/30 p-1">
          <button
            type="button"
            disabled={historyIdx <= 0}
            onClick={goBack}
            title="이전 화면"
            className="rounded-[6px] p-1.5 text-slate-200 hover:bg-white/10 disabled:opacity-30"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            disabled={historyIdx >= history.length - 1}
            onClick={goForward}
            title="다음 화면"
            className="rounded-[6px] p-1.5 text-slate-200 hover:bg-white/10 disabled:opacity-30"
          >
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={restartEntry}
            title="시작 화면으로 재시작"
            className="rounded-[6px] p-1.5 text-slate-200 hover:bg-white/10"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Screen Jumper Pills */}
        <div className="flex max-w-[60vw] items-center gap-1 overflow-x-auto">
          {artboards.map((ab) => {
            const active = ab.id === currentAb.id;
            return (
              <button
                key={ab.id}
                type="button"
                onClick={() => navigateTo(ab.id, 'fade')}
                className={`flex shrink-0 items-center gap-1 rounded-[8px] px-2.5 py-1 text-ui-sm font-semibold transition ${
                  active
                    ? 'bg-[#ff5436] text-white'
                    : 'bg-white/8 text-slate-300 hover:bg-white/15 hover:text-white'
                }`}
              >
                {ab.preset === 'mobile' ? (
                  <Smartphone className="h-3 w-3" />
                ) : (
                  <Monitor className="h-3 w-3" />
                )}
                <span>{ab.name}</span>
              </button>
            );
          })}
        </div>

        <span className="hidden font-mono text-ui-xs text-slate-400 md:inline">
          연결된 핫스팟 {linkedNodeIds.size}개
        </span>
      </footer>
    </div>
  );
}
