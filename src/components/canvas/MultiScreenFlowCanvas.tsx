import {
  Copy,
  Flag,
  Maximize2,
  Monitor,
  Play,
  Plus,
  Smartphone,
  Spline,
  Trash2,
  X,
} from 'lucide-react';
import { type ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import { buildNodeOverrideStyle } from '@/engines/sandbox/styleOverride';
import { BlockRenderer } from '@/registry/renderers/BlockRenderer';
import {
  getResolvedArtboardPosition,
  type PresetScreenKind,
} from '@/registry/templates/multiScreenTemplates';
import { buildDesignTokenCssVars } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { ArtboardDocument, SandboxNode } from '@/types/studio';
import { useBlockBrowserZoom } from './useBlockBrowserZoom';

const NOOP_EDIT = () => {};

function renderStaticNode(ab: ArtboardDocument, nodeId: string): ReactNode {
  const node = ab.nodes[nodeId];
  if (!node || !node.visible) return null;
  const ovStyle = buildNodeOverrideStyle(node.styleOverride);

  const renderSlot = (slotKey: string, fallback?: ReactNode) => {
    const ids = node.slots[slotKey] ?? [];
    if (ids.length === 0) return fallback ?? null;
    return ids.map((cid) => (
      <div key={cid} className="min-w-0">
        {renderStaticNode(ab, cid)}
      </div>
    ));
  };

  const renderChildren = () =>
    node.childIds.map((cid) => (
      <div key={cid} className="min-w-0">
        {renderStaticNode(ab, cid)}
      </div>
    ));

  return (
    <div style={ovStyle} className="h-full w-full">
      <BlockRenderer
        node={node}
        isPlayMode={false}
        renderSlot={renderSlot}
        renderChildren={renderChildren}
        onPropEdit={NOOP_EDIT}
      />
    </div>
  );
}

const PRESET_SCREEN_MENU: Array<{ kind: PresetScreenKind; label: string; desc: string }> = [
  { kind: 'dashboard', label: '대시보드 화면', desc: 'KPI + 차트 + 테이블' },
  { kind: 'login', label: '로그인 / 가입', desc: '인증 카드 + CTA' },
  { kind: 'onboarding', label: '온보딩 · 웰컴', desc: '체크리스트 + 도구 연동' },
  { kind: 'detail', label: '상세 페이지', desc: '속성 그리드 + 타임라인' },
  { kind: 'pricing', label: '요금제 · 플랜', desc: '가격표 + 계산기 + FAQ' },
  { kind: 'checkout', label: '장바구니 / 결제', desc: '결제 폼 + 주문 요약' },
  { kind: 'profile', label: '마이페이지 · 프로필', desc: '회원 카드 + 멤버십 · 이력' },
  { kind: 'inbox', label: '메시지 · 인박스', desc: '스플릿 메시지함 + 알림' },
  { kind: 'docs', label: '문서 · 가이드 위키', desc: '트리 + 에디터 + 목차(TOC)' },
  { kind: 'settings', label: '워크스페이스 설정', desc: '프로필 + 플랜 + 팀' },
  { kind: 'landing', label: '랜딩 홈', desc: '히어로 + 벤토 + 지표' },
  { kind: 'status-error', label: '상태 · 점검 / 404', desc: '에러 안내 + 가동률' },
  { kind: 'mobile-pair', label: '모바일 반응형 쌍 (390px)', desc: '모바일 전용 뷰 추가' },
  { kind: 'blank', label: '빈 화면', desc: '백지 아트보드' },
];

export function MultiScreenFlowCanvas() {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  useBlockBrowserZoom(viewportRef);
  const project = useStudioStore((s) => s.project);
  const setActiveArtboard = useStudioStore((s) => s.setActiveArtboard);
  const addPresetScreen = useStudioStore((s) => s.addPresetScreen);
  const duplicateArtboard = useStudioStore((s) => s.duplicateArtboard);
  const deleteArtboard = useStudioStore((s) => s.deleteArtboard);
  const setEntryArtboard = useStudioStore((s) => s.setEntryArtboard);
  const addScreenFlow = useStudioStore((s) => s.addScreenFlow);
  const removeScreenFlow = useStudioStore((s) => s.removeScreenFlow);
  const moveArtboardPosition = useStudioStore((s) => s.moveArtboardPosition);

  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);
  const setMode = useCanvasSessionStore((s) => s.setMode);
  const connectingFlowFrom = useCanvasSessionStore((s) => s.connectingFlowFrom);
  const setConnectingFlowFrom = useCanvasSessionStore((s) => s.setConnectingFlowFrom);

  const [cam, setCam] = useState({ x: 40, y: 40, zoom: 0.28 });
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [selectedFlowId, setSelectedFlowId] = useState<string | null>(null);
  const [panState, setPanState] = useState<{
    startX: number;
    startY: number;
    camX: number;
    camY: number;
  } | null>(null);
  const [dragBoard, setDragBoard] = useState<{
    id: string;
    startX: number;
    startY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const artboards = useMemo(() => Object.values(project.artboards), [project.artboards]);
  const screenFlows = project.screenFlows ?? [];
  const designCssVars = useMemo(
    () => buildDesignTokenCssVars(project.designSystem),
    [project.designSystem],
  );

  const posMap = useMemo(() => {
    const map = new Map<string, { x: number; y: number }>();
    artboards.forEach((ab, idx) => {
      map.set(ab.id, getResolvedArtboardPosition(ab, idx, artboards));
    });
    return map;
  }, [artboards]);

  const fitAllScreens = () => {
    const vp = viewportRef.current;
    if (!vp || artboards.length === 0) return;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    artboards.forEach((ab, idx) => {
      const p = getResolvedArtboardPosition(ab, idx, artboards);
      minX = Math.min(minX, p.x);
      minY = Math.min(minY, p.y - 60);
      maxX = Math.max(maxX, p.x + ab.width);
      maxY = Math.max(maxY, p.y + ab.height + 40);
    });
    const contentW = Math.max(400, maxX - minX);
    const contentH = Math.max(400, maxY - minY);
    const pad = 64;
    const zoom = Math.max(
      0.12,
      Math.min(
        0.65,
        Math.min((vp.clientWidth - pad * 2) / contentW, (vp.clientHeight - pad * 2) / contentH),
      ),
    );
    const x = Math.round((vp.clientWidth - contentW * zoom) / 2 - minX * zoom);
    const y = Math.round((vp.clientHeight - contentH * zoom) / 2 - minY * zoom);
    setCam({ x, y, zoom: Number(zoom.toFixed(3)) });
  };

  useEffect(() => {
    const timer = window.setTimeout(fitAllScreens, 40);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [artboards.length, project.id]);

  // Global pointer drag handlers for panning & repositioning artboards
  useEffect(() => {
    if (!panState && !dragBoard) return;

    const onMove = (e: PointerEvent) => {
      if (panState) {
        setCam((c) => ({
          ...c,
          x: Math.round(panState.camX + (e.clientX - panState.startX)),
          y: Math.round(panState.camY + (e.clientY - panState.startY)),
        }));
      } else if (dragBoard) {
        const dx = (e.clientX - dragBoard.startX) / cam.zoom;
        const dy = (e.clientY - dragBoard.startY) / cam.zoom;
        // Recorded inside the history group opened at drag start: one undo step.
        moveArtboardPosition(dragBoard.id, dragBoard.origX + dx, dragBoard.origY + dy, true);
      }
    };

    const onUp = () => {
      if (dragBoard) useStudioStore.getState().endHistoryGroup();
      setPanState(null);
      setDragBoard(null);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [panState, dragBoard, cam.zoom, moveArtboardPosition]);

  const handleWheel = (e: React.WheelEvent) => {
    if (e.ctrlKey || e.metaKey) {
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      setCam((c) => ({
        ...c,
        zoom: Math.max(0.1, Math.min(1, Number((c.zoom * factor).toFixed(3)))),
      }));
    } else {
      setCam((c) => ({
        ...c,
        x: Math.round(c.x - e.deltaX),
        y: Math.round(c.y - e.deltaY),
      }));
    }
  };

  const handleCompleteConnect = (targetArtboardId: string) => {
    if (!connectingFlowFrom) return;
    if (connectingFlowFrom.artboardId === targetArtboardId) {
      toast.info('다른 대상 화면을 클릭해 플로우를 연결하세요.');
      return;
    }
    const fromAb = project.artboards[connectingFlowFrom.artboardId];
    const toAb = project.artboards[targetArtboardId];
    const fromNode: SandboxNode | undefined =
      connectingFlowFrom.nodeId === '*' ? undefined : fromAb?.nodes[connectingFlowFrom.nodeId];
    addScreenFlow({
      fromArtboardId: connectingFlowFrom.artboardId,
      fromNodeId: connectingFlowFrom.nodeId,
      toArtboardId: targetArtboardId,
      trigger: 'click',
      transition: 'slide-left',
      label: `${fromNode ? fromNode.name : (fromAb?.name ?? '화면')} → ${toAb?.name ?? '대상'}`,
    });
    setConnectingFlowFrom(null);
    toast.success(`화면 플로우가 연결되었습니다 → ${toAb?.name}`);
  };

  // Compute SVG bounding dimensions covering all screens
  const svgPaths = useMemo(() => {
    return screenFlows
      .map((flow) => {
        const fromAb = project.artboards[flow.fromArtboardId];
        const toAb = project.artboards[flow.toArtboardId];
        const fromPos = posMap.get(flow.fromArtboardId);
        const toPos = posMap.get(flow.toArtboardId);
        if (!fromAb || !toAb || !fromPos || !toPos) return null;

        const fromNode = flow.fromNodeId !== '*' ? fromAb.nodes[flow.fromNodeId] : undefined;
        const goingLeft = toPos.x + toAb.width / 2 < fromPos.x + fromAb.width / 2;

        const startX = goingLeft ? fromPos.x : fromPos.x + fromAb.width;
        const startY = fromNode
          ? fromPos.y + fromNode.bounds.y + fromNode.bounds.height / 2
          : fromPos.y + fromAb.height * 0.4;

        const endX = goingLeft ? toPos.x + toAb.width : toPos.x;
        const endY = toPos.y + Math.min(220, toAb.height * 0.35);

        const dx = Math.max(120, Math.abs(endX - startX) * 0.45);
        const c1x = goingLeft ? startX - dx : startX + dx;
        const c2x = goingLeft ? endX + dx : endX - dx;

        const d = `M ${startX} ${startY} C ${c1x} ${startY}, ${c2x} ${endY}, ${endX} ${endY}`;
        const midX = (startX + endX) / 2;
        const midY = (startY + endY) / 2;

        return { flow, d, startX, startY, endX, endY, midX, midY };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
  }, [screenFlows, project.artboards, posMap]);

  return (
    <div
      ref={viewportRef}
      data-flow-map-canvas="true"
      onWheel={handleWheel}
      onPointerDown={(e) => {
        if ((e.target as HTMLElement).closest('[data-flow-card="true"], [data-flow-hud="true"]')) {
          return;
        }
        setAddMenuOpen(false);
        setSelectedFlowId(null);
        setPanState({ startX: e.clientX, startY: e.clientY, camX: cam.x, camY: cam.y });
      }}
      className="relative h-full w-full overflow-hidden bg-[var(--studio-canvas)] select-none"
      style={{
        backgroundImage: 'radial-gradient(circle, var(--studio-grid-dot) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      {/* Unified Top HUD: Status + Actions (auto-wraps cleanly without colliding) */}
      <div
        data-flow-hud="true"
        className="pointer-events-none absolute inset-x-3 top-3 z-30 flex flex-wrap items-center justify-between gap-2"
      >
        <div
          className="pointer-events-auto flex items-center gap-2 rounded-ui border border-[var(--studio-border-strong)] bg-[var(--studio-surface)]/95 px-2.5 py-1.5 text-ui-sm backdrop-blur"
          style={{ boxShadow: 'var(--studio-shadow-dock)' }}
        >
          <Spline className="h-3.5 w-3.5 shrink-0 text-[var(--studio-accent)]" />
          <span className="whitespace-nowrap font-bold text-[var(--studio-text)]">
            멀티 스크린 플로우 맵
          </span>
          <span className="shrink-0 whitespace-nowrap rounded-[6px] bg-[var(--studio-elevated)] px-1.5 py-0.5 font-mono text-ui-xs text-[var(--studio-text-secondary)]">
            {artboards.length}개 화면 · {screenFlows.length}개 연결
          </span>
          {connectingFlowFrom && (
            <div className="ml-1 flex items-center gap-1.5 whitespace-nowrap rounded-[6px] bg-[var(--studio-accent)] px-2 py-0.5 text-ui-sm font-semibold text-white">
              <span>이동할 대상 화면을 클릭하세요</span>
              <button
                type="button"
                onClick={() => setConnectingFlowFrom(null)}
                className="rounded-[6px] p-0.5 hover:bg-white/20"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>

        {/* Right Action HUD: Add Screen, Fit All, Play Prototype */}
        <div className="pointer-events-auto flex shrink-0 items-center gap-1.5">
          <div className="relative">
            <button
              type="button"
              onClick={() => setAddMenuOpen((v) => !v)}
              className="flex items-center gap-1.5 whitespace-nowrap rounded-ui border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] px-2.5 py-1.5 text-ui-sm font-semibold text-[var(--studio-text)] hover:bg-[var(--studio-hover)]"
              style={{ boxShadow: 'var(--studio-shadow-dock)' }}
            >
              <Plus className="h-3.5 w-3.5 text-[var(--studio-accent)]" />
              <span>화면 추가</span>
            </button>

            {addMenuOpen && (
              <div
                style={{ boxShadow: 'var(--studio-shadow-popover)' }}
                className="absolute right-0 top-full mt-1.5 max-h-[70vh] w-60 overflow-y-auto rounded-card border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-1.5"
              >
                <div className="px-2 py-1 text-ui-xs font-semibold text-[var(--studio-text-muted)]">
                  프리셋 화면 즉시 생성
                </div>
                {PRESET_SCREEN_MENU.map((item) => (
                  <button
                    key={item.kind}
                    type="button"
                    onClick={() => {
                      addPresetScreen(item.kind);
                      setAddMenuOpen(false);
                      toast.success(`"${item.label}" 화면을 추가했습니다.`);
                    }}
                    className="flex w-full flex-col rounded-[8px] px-2.5 py-1.5 text-left hover:bg-[var(--studio-hover)]"
                  >
                    <span className="text-ui-sm font-semibold text-[var(--studio-text)]">
                      {item.label}
                    </span>
                    <span className="text-ui-xs text-[var(--studio-text-muted)]">{item.desc}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={fitAllScreens}
            title="모든 화면이 한눈에 보이게 맞춤"
            className="flex items-center gap-1 whitespace-nowrap rounded-ui border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] px-2.5 py-1.5 text-ui-sm font-medium text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
            style={{ boxShadow: 'var(--studio-shadow-dock)' }}
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>전체 맞춤</span>
          </button>

          <button
            type="button"
            onClick={() => setMode('play')}
            className="flex items-center gap-1.5 whitespace-nowrap rounded-ui bg-[var(--studio-socket)] px-3 py-1.5 text-ui-sm font-bold text-white hover:brightness-110"
            style={{ boxShadow: 'var(--studio-shadow-dock)' }}
          >
            <Play className="h-3.5 w-3.5" />
            <span>프로토타입 실행</span>
          </button>
        </div>
      </div>

      {/* Infinite Transformed Flow Plane */}
      <div
        style={{
          transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.zoom})`,
          transformOrigin: '0 0',
        }}
        className="absolute top-0 left-0"
      >
        {/* Figma Prototype Blue Bezier Noodles Layer */}
        <svg
          className="pointer-events-none absolute top-0 left-0 overflow-visible"
          width="1"
          height="1"
          style={{ zIndex: 25 }}
        >
          <defs>
            <marker
              id="modu-flow-arrow"
              viewBox="0 0 12 12"
              refX="10"
              refY="6"
              markerWidth="10"
              markerHeight="10"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 11 6 L 1 11 z" fill="#ff5436" />
            </marker>
          </defs>
          {svgPaths.map(({ flow, d, startX, startY }) => {
            const isSel = selectedFlowId === flow.id;
            return (
              <g
                key={flow.id}
                className="pointer-events-auto cursor-pointer"
                onClick={() => setSelectedFlowId(isSel ? null : flow.id)}
              >
                {/* Invisible wider hit stroke */}
                <path d={d} fill="none" stroke="transparent" strokeWidth={28} />
                <path
                  d={d}
                  fill="none"
                  stroke={isSel ? '#f59e0b' : '#ff5436'}
                  strokeWidth={isSel ? 7 : 5}
                  strokeLinecap="round"
                  markerEnd="url(#modu-flow-arrow)"
                />
                <circle
                  cx={startX}
                  cy={startY}
                  r={10}
                  fill="#ffffff"
                  stroke="#ff5436"
                  strokeWidth={5}
                />
              </g>
            );
          })}
        </svg>

        {/* Flow Pill Labels Layer (HTML so text stays super crisp) */}
        {svgPaths.map(({ flow, midX, midY }) => {
          const isSel = selectedFlowId === flow.id;
          return (
            <div
              key={`lbl-${flow.id}`}
              data-flow-hud="true"
              style={{
                left: `${midX}px`,
                top: `${midY}px`,
                zIndex: 28,
              }}
              onClick={(e) => {
                e.stopPropagation();
                setSelectedFlowId(isSel ? null : flow.id);
              }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex max-w-[240px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[16px] font-bold shadow-lg transition ${
                isSel
                  ? 'border-amber-400 bg-amber-500 text-slate-950'
                  : 'border-[#ff5436] bg-[#1a1b1e] text-white hover:bg-[#ff5436]'
              }`}
            >
              <span className="truncate">{flow.label}</span>
              <span className="shrink-0 rounded bg-black/25 px-1.5 py-0.5 font-mono text-[13px] font-medium">
                {flow.transition}
              </span>
              {isSel && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeScreenFlow(flow.id);
                    setSelectedFlowId(null);
                    toast.info('화면 플로우 연결을 삭제했습니다.');
                  }}
                  className="ml-1 rounded-full bg-black/20 p-1 hover:bg-rose-600 hover:text-white"
                  title="플로우 연결 삭제"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              )}
            </div>
          );
        })}

        {/* All Artboards Side-by-Side */}
        {artboards.map((ab) => {
          const pos = posMap.get(ab.id) ?? { x: 80, y: 80 };
          const isActive = ab.id === project.activeArtboardId;
          const isConnectSource = connectingFlowFrom?.artboardId === ab.id;
          const isConnectTarget = Boolean(connectingFlowFrom && !isConnectSource);
          const outgoingCount = screenFlows.filter((f) => f.fromArtboardId === ab.id).length;

          return (
            <div
              key={ab.id}
              data-flow-card="true"
              data-flow-artboard-id={ab.id}
              style={{ left: `${pos.x}px`, top: `${pos.y}px`, width: `${ab.width}px` }}
              onClick={(e) => {
                e.stopPropagation();
                if (connectingFlowFrom) {
                  handleCompleteConnect(ab.id);
                  return;
                }
                setActiveArtboard(ab.id);
              }}
              onDoubleClick={(e) => {
                e.stopPropagation();
                setActiveArtboard(ab.id);
                setCanvasViewMode('focus');
              }}
              className="absolute"
            >
              {/* Draggable Artboard Header Bar */}
              <div
                onPointerDown={(e) => {
                  if ((e.target as HTMLElement).closest('button')) return;
                  e.stopPropagation();
                  setActiveArtboard(ab.id);
                  useStudioStore.getState().beginHistoryGroup('화면 위치 이동');
                  setDragBoard({
                    id: ab.id,
                    startX: e.clientX,
                    startY: e.clientY,
                    origX: pos.x,
                    origY: pos.y,
                  });
                }}
                className="mb-3 flex cursor-grab items-center justify-between gap-3 active:cursor-grabbing"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  {ab.isEntryScreen && (
                    <span className="flex shrink-0 items-center gap-1.5 rounded-md bg-[#14b88a] px-3 py-1 text-[22px] font-extrabold text-white">
                      <Flag className="h-5 w-5" /> START
                    </span>
                  )}
                  {ab.preset === 'mobile' ? (
                    <Smartphone className="h-7 w-7 shrink-0 text-[var(--studio-text-secondary)]" />
                  ) : (
                    <Monitor className="h-7 w-7 shrink-0 text-[var(--studio-text-secondary)]" />
                  )}
                  <span className="truncate text-[30px] font-extrabold text-[var(--studio-text)]">
                    {ab.name}
                  </span>
                  <span className="rounded bg-[var(--studio-elevated)] px-2.5 py-0.5 font-mono text-[22px] text-[var(--studio-text-muted)]">
                    {ab.route}
                  </span>
                </div>

                {/* Quick Screen Actions */}
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    title="이 화면에서 다른 화면으로 플로우 연결"
                    onClick={(e) => {
                      e.stopPropagation();
                      setConnectingFlowFrom({ artboardId: ab.id, nodeId: '*' });
                    }}
                    className="flex items-center gap-1.5 rounded-lg bg-[#ff5436] px-3.5 py-1.5 text-[22px] font-bold text-white hover:brightness-110"
                  >
                    <Spline className="h-5 w-5" /> 연결 ({outgoingCount})
                  </button>
                  <button
                    type="button"
                    title="시작 화면(Entry)으로 지정"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEntryArtboard(ab.id);
                      toast.success(`"${ab.name}"을(를) 시작 화면으로 지정했습니다.`);
                    }}
                    className="rounded-lg border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-2 text-[var(--studio-text-secondary)] hover:text-[#0fa958]"
                  >
                    <Flag className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    title="화면 복제"
                    onClick={(e) => {
                      e.stopPropagation();
                      duplicateArtboard(ab.id);
                    }}
                    className="rounded-lg border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-2 text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]"
                  >
                    <Copy className="h-5 w-5" />
                  </button>
                  {artboards.length > 1 && (
                    <button
                      type="button"
                      title="화면 삭제"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteArtboard(ab.id);
                      }}
                      className="rounded-lg border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-2 text-[var(--studio-text-secondary)] hover:text-rose-500"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Artboard Frame Body */}
              <div
                style={{
                  ...designCssVars,
                  width: `${ab.width}px`,
                  height: `${ab.height}px`,
                  background: 'var(--bs-bg)',
                  color: 'var(--bs-text)',
                  borderRadius: ab.preset === 'mobile' ? '32px' : '10px',
                }}
                className={`relative overflow-hidden border-4 shadow-2xl transition ${
                  isConnectTarget
                    ? 'border-[#14b88a] ring-8 ring-[#14b88a]/30 cursor-crosshair'
                    : isActive
                      ? 'border-[#ff5436] ring-8 ring-[#ff5436]/20'
                      : 'border-[var(--studio-border-strong)] hover:border-[#ff5436]/70'
                }`}
              >
                {/* Render all root nodes statically at 1:1 inside scaled plane */}
                <div className="pointer-events-none relative h-full w-full">
                  {ab.rootNodeIds.map((nid) => {
                    const node = ab.nodes[nid];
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
                        {renderStaticNode(ab, nid)}
                      </div>
                    );
                  })}
                </div>

                {/* Right-edge Quick Connect Handle (Figma Prototype Blue Dot) */}
                <button
                  type="button"
                  title="이 화면에서 플로우 연결 시작"
                  onClick={(e) => {
                    e.stopPropagation();
                    setConnectingFlowFrom({ artboardId: ab.id, nodeId: '*' });
                  }}
                  className="absolute top-1/2 -right-5 z-30 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-[#ff5436] text-white shadow-lg transition hover:scale-110"
                >
                  <Plus className="h-6 w-6" />
                </button>
              </div>

              <div className="mt-2.5 flex items-center justify-between text-[22px] text-[var(--studio-text-muted)]">
                <span>
                  {ab.width} × {ab.height}px · 블록 {Object.keys(ab.nodes).length}개
                </span>
                <span className="font-semibold text-[var(--studio-accent)]">
                  더블클릭해 집중 편집 →
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Hint Bar */}
      <div
        data-flow-hud="true"
        className="pointer-events-none absolute bottom-4 left-1/2 z-30 -translate-x-1/2 rounded-full border border-[var(--studio-border-strong)] bg-[var(--studio-surface)]/92 px-4 py-1.5 text-ui-sm text-[var(--studio-text-secondary)] backdrop-blur"
        style={{ boxShadow: 'var(--studio-shadow-dock)' }}
      >
        드래그로 맵 이동 · 헤더 드래그로 화면 배치 ·{' '}
        <span className="font-semibold text-[var(--studio-text)]">더블클릭</span>으로 집중 편집 ·{' '}
        <span className="font-mono text-[var(--studio-accent)]">Shift+F</span> 전환
      </div>
    </div>
  );
}
