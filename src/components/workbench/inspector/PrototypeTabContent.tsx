import { ArrowRight, GitBranch, Play, Plus, Spline, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type {
  ArtboardDocument,
  SandboxNode,
  ScreenFlowTransition,
  ScreenFlowTrigger,
  TriggerEventType,
  UxGestureTag,
  UxMotionTag,
  UxStateChip,
} from '@/types/studio';

const UX_STATES: Array<[UxStateChip, string]> = [
  ['loading-skeleton', '로딩 스켈레톤'],
  ['empty-state', '빈 상태'],
  ['error-retry', '에러 · 재시도'],
  ['hover-elevate', '호버 강조'],
  ['active-selected', '활성 선택'],
  ['streaming', 'AI 스트리밍'],
  ['optimistic-ui', 'Optimistic UI'],
  ['disabled', '비활성'],
];

const UX_GESTURES: Array<[UxGestureTag, string]> = [
  ['tap', '탭'],
  ['swipe-left', '좌측 스와이프'],
  ['pull-to-refresh', '당겨서 새로고침'],
  ['long-press', '롱프레스'],
  ['hover-reveal', '호버 노출'],
  ['drag-reorder', '드래그 정렬'],
];

const UX_MOTIONS: Array<[UxMotionTag, string]> = [
  ['none', '없음'],
  ['subtle-fade', '부드러운 페이드'],
  ['spring-physics', '스프링 물리'],
  ['shared-morph', '공유 요소 모핑'],
  ['sticky-shrink', '스크롤 축소 고정'],
  ['progressive-disclosure', '점진적 공개'],
];

interface PrototypeTabContentProps {
  artboard: ArtboardDocument;
  singleNode: SandboxNode | null;
}

export function PrototypeTabContent({ artboard, singleNode }: PrototypeTabContentProps) {
  const setActiveTool = useCanvasSessionStore((s) => s.setActiveTool);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);
  const setMode = useCanvasSessionStore((s) => s.setMode);

  const project = useStudioStore((s) => s.project);
  const addScreenFlow = useStudioStore((s) => s.addScreenFlow);
  const updateScreenFlow = useStudioStore((s) => s.updateScreenFlow);
  const removeScreenFlow = useStudioStore((s) => s.removeScreenFlow);
  const addPresetScreen = useStudioStore((s) => s.addPresetScreen);

  const otherArtboards = Object.values(project.artboards).filter((a) => a.id !== artboard.id);
  const [targetScreenId, setTargetScreenId] = useState(otherArtboards[0]?.id ?? '');
  const [flowTransition, setFlowTransition] = useState<ScreenFlowTransition>('slide-left');
  const [flowTrigger, setFlowTrigger] = useState<ScreenFlowTrigger>('click');
  const [flowCondition, setFlowCondition] = useState('');

  const allScreenFlows = project.screenFlows ?? [];
  const relevantScreenFlows = singleNode
    ? allScreenFlows.filter(
        (f) => f.fromArtboardId === artboard.id && f.fromNodeId === singleNode.id,
      )
    : allScreenFlows.filter((f) => f.fromArtboardId === artboard.id);

  const effectiveTargetId =
    otherArtboards.find((a) => a.id === targetScreenId)?.id ?? otherArtboards[0]?.id ?? '';

  return (
    <div className="flex-1 overflow-y-auto text-[11.5px]">
      {/* Multi-Screen App Flow Connector Section */}
      <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
        <div className="flex items-center justify-between gap-1.5">
          <h3 className="flex min-w-0 items-center gap-1 text-[11px] font-semibold text-[var(--studio-text)]">
            <GitBranch className="h-3 w-3 shrink-0 text-[var(--studio-accent)]" />
            <span className="truncate">화면 이동 ({relevantScreenFlows.length})</span>
          </h3>
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setCanvasViewMode('flow-map')}
              className="shrink-0 whitespace-nowrap rounded-[4px] bg-[var(--studio-elevated)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]"
            >
              플로우 맵
            </button>
            <button
              type="button"
              onClick={() => setMode('play')}
              className="flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-[4px] bg-[var(--studio-socket)] px-1.5 py-0.5 text-[10px] font-semibold text-white hover:brightness-110"
            >
              <Play className="h-2.5 w-2.5 shrink-0" /> Play
            </button>
          </div>
        </div>

        {otherArtboards.length === 0 ? (
          <div className="space-y-1.5 rounded-[6px] border border-dashed border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2">
            <p className="text-[10.5px] leading-relaxed text-[var(--studio-text-muted)]">
              현재 화면이 1개입니다. 두 번째 화면을 추가하면 버튼 클릭 시 화면이 이동하는 앱
              플로우를 연결할 수 있습니다.
            </p>
            <button
              type="button"
              onClick={() => {
                const newId = addPresetScreen('detail');
                setTargetScreenId(newId);
                toast.success('상세 화면을 추가했습니다. 이제 플로우를 연결하세요.');
              }}
              className="flex h-6 w-full items-center justify-center gap-1 rounded-[4px] bg-[var(--studio-accent)] text-[10.5px] font-semibold text-white"
            >
              <Plus className="h-3 w-3" /> 상세 화면 추가하기
            </button>
          </div>
        ) : (
          <div className="space-y-1.5 rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2">
            <div className="text-[10px] text-[var(--studio-text-muted)]">
              {singleNode
                ? `선택한 [${singleNode.markId}] ${singleNode.name} 클릭 시 이동:`
                : `현재 화면(${artboard.name}) 기본 이동 연결:`}
            </div>
            <div className="grid grid-cols-2 gap-1">
              <select
                aria-label="이동할 대상 화면"
                value={effectiveTargetId}
                onChange={(e) => setTargetScreenId(e.target.value)}
                className="h-6 rounded-[4px] bg-[var(--studio-elevated)] px-1.5 text-[10.5px] text-[var(--studio-text)] focus:outline-none"
              >
                {otherArtboards.map((ab) => (
                  <option key={ab.id} value={ab.id}>
                    → {ab.name} ({ab.route})
                  </option>
                ))}
              </select>
              <select
                aria-label="화면 전환 효과"
                value={flowTransition}
                onChange={(e) => setFlowTransition(e.target.value as ScreenFlowTransition)}
                className="h-6 rounded-[4px] bg-[var(--studio-elevated)] px-1.5 font-mono text-[10px] text-[var(--studio-text)] focus:outline-none"
              >
                <option value="slide-left">slide-left</option>
                <option value="slide-right">slide-right</option>
                <option value="slide-up">slide-up</option>
                <option value="fade">fade</option>
                <option value="modal-overlay">modal-overlay</option>
                <option value="instant">instant</option>
              </select>
            </div>
            <div className="grid grid-cols-3 gap-1">
              <select
                aria-label="트리거"
                value={flowTrigger}
                onChange={(e) => setFlowTrigger(e.target.value as ScreenFlowTrigger)}
                className="h-6 rounded-[4px] bg-[var(--studio-elevated)] px-1 font-mono text-[10px] text-[var(--studio-text)] focus:outline-none"
              >
                <option value="click">click</option>
                <option value="submit">submit</option>
                <option value="swipe-left">swipe</option>
                <option value="back">back</option>
              </select>
              <input
                value={flowCondition}
                onChange={(e) => setFlowCondition(e.target.value)}
                placeholder="조건 (예: 로그인 성공 시)"
                className="col-span-2 h-6 rounded-[4px] bg-[var(--studio-elevated)] px-1.5 text-[10px] text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                if (!effectiveTargetId) return;
                const targetAb = project.artboards[effectiveTargetId];
                addScreenFlow({
                  fromArtboardId: artboard.id,
                  fromNodeId: singleNode?.id ?? '*',
                  toArtboardId: effectiveTargetId,
                  trigger: flowTrigger,
                  transition: flowTransition,
                  condition: flowCondition.trim() || undefined,
                  label: `${singleNode ? singleNode.name : artboard.name} → ${targetAb?.name ?? ''}`,
                });
                setFlowCondition('');
                toast.success(`화면 이동 플로우를 연결했습니다 → ${targetAb?.name}`);
              }}
              className="flex h-6 w-full items-center justify-center gap-1 rounded-[4px] bg-[var(--studio-accent)] text-[10.5px] font-semibold text-white hover:bg-[var(--studio-accent-hover)]"
            >
              <Plus className="h-3 w-3" /> 화면 플로우 연결 추가
            </button>
          </div>
        )}

        {relevantScreenFlows.length > 0 && (
          <div className="space-y-1.5">
            {relevantScreenFlows.map((flow) => {
              const targetAb = project.artboards[flow.toArtboardId];
              const sourceNode =
                flow.fromNodeId !== '*' ? artboard.nodes[flow.fromNodeId] : undefined;
              return (
                <div
                  key={flow.id}
                  className="space-y-1 rounded-[5px] border border-[var(--studio-accent)]/35 bg-[var(--studio-accent-soft)] p-2"
                >
                  <div className="flex items-center justify-between gap-1 text-[10.5px]">
                    <div className="flex min-w-0 items-center gap-1 font-semibold text-[var(--studio-text)]">
                      <span className="truncate font-mono text-[10px] text-[var(--studio-accent)]">
                        {sourceNode ? sourceNode.markId : '화면'}
                      </span>
                      <ArrowRight className="h-3 w-3 shrink-0 text-[var(--studio-accent)]" />
                      <span className="truncate">{targetAb?.name ?? flow.toArtboardId}</span>
                    </div>
                    <button
                      type="button"
                      aria-label="화면 플로우 삭제"
                      onClick={() => removeScreenFlow(flow.id)}
                      className="rounded p-0.5 text-[var(--studio-text-muted)] hover:text-[var(--studio-danger)]"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <select
                      value={flow.transition}
                      onChange={(e) =>
                        updateScreenFlow(flow.id, {
                          transition: e.target.value as ScreenFlowTransition,
                        })
                      }
                      className="h-5 rounded bg-[var(--studio-surface)] px-1 font-mono text-[9.5px] text-[var(--studio-text)] focus:outline-none"
                    >
                      <option value="slide-left">slide-left</option>
                      <option value="slide-right">slide-right</option>
                      <option value="slide-up">slide-up</option>
                      <option value="fade">fade</option>
                      <option value="modal-overlay">modal-overlay</option>
                      <option value="instant">instant</option>
                    </select>
                    <span className="truncate text-[10px] text-[var(--studio-text-muted)]">
                      {flow.condition ?? flow.trigger}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Prototype Flow Connectors Section (Intra-Screen) */}
      <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
            인터랙션 플로우 ({artboard.connectors.length})
          </h3>
          <button
            type="button"
            onClick={() => setActiveTool('connect')}
            className="flex h-6 items-center gap-1 rounded-[4px] bg-[var(--studio-accent-soft)] px-2 text-[10.5px] font-medium text-[var(--studio-accent)] hover:brightness-110"
          >
            <Spline className="h-3 w-3" /> 연결 (A)
          </button>
        </div>

        {artboard.connectors.length === 0 ? (
          <p className="text-[10.5px] leading-relaxed text-[var(--studio-text-muted)]">
            연결 도구(<span className="font-mono">A</span>)를 선택해 캔버스의 두 레이어를 클릭하면
            프로토타입 흐름 화살표가 생성됩니다.
          </p>
        ) : (
          <div className="space-y-1.5">
            {artboard.connectors.map((c) => {
              const from = artboard.nodes[c.fromNodeId];
              const to = artboard.nodes[c.toNodeId];
              if (!from || !to) return null;
              return (
                <div
                  key={c.id}
                  className="space-y-1.5 rounded-[5px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2"
                >
                  <div className="flex items-center justify-between gap-1 text-[10.5px]">
                    <div className="flex min-w-0 items-center gap-1 font-medium text-[var(--studio-text)]">
                      <button
                        type="button"
                        onClick={() => selectOnly(from.id)}
                        className="truncate hover:text-[var(--studio-accent)]"
                      >
                        {from.markId}
                      </button>
                      <ArrowRight className="h-3 w-3 shrink-0 text-[var(--studio-accent)]" />
                      <button
                        type="button"
                        onClick={() => selectOnly(to.id)}
                        className="truncate hover:text-[var(--studio-accent)]"
                      >
                        {to.markId}
                      </button>
                    </div>
                    <button
                      type="button"
                      aria-label="플로우 삭제"
                      onClick={() => useStudioStore.getState().removeConnector(c.id)}
                      className="rounded p-0.5 text-[var(--studio-text-muted)] hover:text-[var(--studio-danger)]"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    <select
                      value={c.trigger}
                      onChange={(e) =>
                        useStudioStore.getState().updateConnector(c.id, {
                          trigger: e.target.value as TriggerEventType,
                        })
                      }
                      className="h-6 rounded-[4px] bg-[var(--studio-elevated)] px-1 font-mono text-[10px] text-[var(--studio-text)] focus:outline-none"
                    >
                      <option value="click">click</option>
                      <option value="hover">hover</option>
                      <option value="focus">focus</option>
                    </select>
                    <input
                      value={c.label}
                      onChange={(e) =>
                        useStudioStore.getState().updateConnector(c.id, { label: e.target.value })
                      }
                      className="col-span-2 h-6 rounded-[4px] bg-[var(--studio-elevated)] px-1.5 text-[10.5px] text-[var(--studio-text)] focus:outline-none"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Selected Layer UX Specification */}
      {!singleNode ? (
        <div className="px-3 py-8 text-center text-[11px] text-[var(--studio-text-muted)]">
          캔버스에서 단일 레이어를 선택하면 UX 의도, 상태, 모션, 반응형 규칙을 명세할 수 있습니다.
        </div>
      ) : (
        <>
          <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">UX 의도 명세</h3>
              <span className="font-mono text-[10px] text-[var(--studio-accent)]">
                {singleNode.markId}
              </span>
            </div>
            <textarea
              rows={3}
              value={singleNode.ux.intentNote ?? ''}
              placeholder="AI 엔지니어에게 전달할 동작 규칙이나 비즈니스 로직 (예: 행 클릭 시 상세 드로어 오픈, 실시간 폴링)"
              onChange={(e) =>
                useStudioStore.getState().updateNode(singleNode.id, (n) => {
                  n.ux.intentNote = e.target.value;
                })
              }
              className="w-full rounded-[5px] border border-transparent bg-[var(--studio-elevated)] p-2 text-[11px] text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface-subtle)] focus:outline-none"
            />
          </section>

          <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
            <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">필수 UI 상태</h3>
            <div className="flex flex-wrap gap-1">
              {UX_STATES.map(([key, label]) => {
                const active = singleNode.ux.states.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => useStudioStore.getState().toggleNodeUxState(singleNode.id, key)}
                    className={`rounded-[4px] px-2 py-1 text-[10.5px] font-medium transition ${
                      active
                        ? 'bg-[var(--studio-accent)] text-white'
                        : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
            <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">제스처 패턴</h3>
            <div className="flex flex-wrap gap-1">
              {UX_GESTURES.map(([key, label]) => {
                const active = singleNode.ux.gestures.includes(key);
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => useStudioStore.getState().toggleNodeGesture(singleNode.id, key)}
                    className={`rounded-[4px] px-2 py-1 text-[10.5px] font-medium transition ${
                      active
                        ? 'bg-[var(--studio-component)] text-white'
                        : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-2 px-3 py-2.5">
            <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">모션 · 반응형</h3>
            <div className="grid grid-cols-2 gap-1.5">
              <label className="space-y-1">
                <span className="text-[10px] text-[var(--studio-text-muted)]">트랜지션</span>
                <select
                  value={singleNode.ux.motion}
                  onChange={(e) =>
                    useStudioStore
                      .getState()
                      .setNodeMotion(singleNode.id, e.target.value as UxMotionTag)
                  }
                  className="h-7 w-full rounded-[5px] bg-[var(--studio-elevated)] px-1.5 text-[11px] text-[var(--studio-text)] focus:outline-none"
                >
                  {UX_MOTIONS.map(([k, l]) => (
                    <option key={k} value={k}>
                      {l}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-[10px] text-[var(--studio-text-muted)]">모바일 동작</span>
                <select
                  value={singleNode.ux.responsive.mobileBehavior}
                  onChange={(e) =>
                    useStudioStore.getState().updateNode(singleNode.id, (n) => {
                      n.ux.responsive.mobileBehavior = e.target
                        .value as typeof n.ux.responsive.mobileBehavior;
                    })
                  }
                  className="h-7 w-full rounded-[5px] bg-[var(--studio-elevated)] px-1.5 text-[11px] text-[var(--studio-text)] focus:outline-none"
                >
                  <option value="auto-adapt">자동 적응</option>
                  <option value="stack">1열 스택</option>
                  <option value="collapse-drawer">드로어 접힘</option>
                  <option value="horizontal-scroll">가로 스크롤</option>
                  <option value="hide">모바일 숨김</option>
                </select>
              </label>
            </div>

            <div className="space-y-1">
              <span className="block text-[10px] text-[var(--studio-text-muted)]">
                스크롤 고정 (Sticky)
              </span>
              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    ['none', '없음'],
                    ['top', '상단 고정'],
                    ['bottom', '하단 고정'],
                  ] as const
                ).map(([val, lbl]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() =>
                      useStudioStore.getState().updateNode(singleNode.id, (n) => {
                        n.ux.responsive.sticky = val;
                      })
                    }
                    className={`h-6 rounded-[4px] text-[10.5px] font-medium transition ${
                      (singleNode.ux.responsive.sticky ?? 'none') === val
                        ? 'bg-[var(--studio-accent)] text-white'
                        : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
