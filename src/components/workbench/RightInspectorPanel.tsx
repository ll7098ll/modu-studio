import {
  AlignCenterHorizontal,
  AlignCenterVertical,
  AlignEndHorizontal,
  AlignEndVertical,
  AlignHorizontalSpaceAround,
  AlignStartHorizontal,
  AlignStartVertical,
  AlignVerticalSpaceAround,
  ArrowDown,
  ArrowDownToLine,
  ArrowUp,
  ArrowUpToLine,
  Bookmark,
  Columns2,
  Component,
  Copy,
  Eye,
  EyeOff,
  Group,
  Layers,
  LayoutGrid,
  Minus,
  Plus,
  Rows2,
  Trash2,
  Ungroup,
  Unlink2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { ScrubInput } from '@/components/ui/ScrubInput';
import { PrototypeTabContent } from '@/components/workbench/inspector/PrototypeTabContent';
import { StyleOverrideSection } from '@/components/workbench/inspector/StyleOverrideSection';
import { SwapAlternativesPanel } from '@/components/workbench/inspector/SwapAlternativesSection';
import { SystemTabContent } from '@/components/workbench/inspector/SystemTabContent';
import { buildItemCountPropPatch, getItemCountControls } from '@/engines/sandbox/itemCount';
import { runOfflineUxLint } from '@/engines/ux-lint/analyzer';
import { getCatalogItem } from '@/registry/catalog';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { ContainerMode, TechStackPreset } from '@/types/studio';

export function RightInspectorPanel() {
  const rightTab = useCanvasSessionStore((s) => s.rightTab);
  const setRightTab = useCanvasSessionStore((s) => s.setRightTab);

  const [prefabName, setPrefabName] = useState('');

  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];
  const selectedIds = useCanvasSessionStore((s) => s.selectedIds);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setSelectedIds = useCanvasSessionStore((s) => s.setSelectedIds);

  const lintIssues = useMemo(() => runOfflineUxLint(project), [project]);

  const selectedNodes = useMemo(
    () => (artboard ? selectedIds.map((id) => artboard.nodes[id]).filter((n) => Boolean(n)) : []),
    [artboard, selectedIds],
  );

  const singleNode = selectedNodes.length === 1 ? selectedNodes[0] : null;
  const singleCatalog = singleNode ? getCatalogItem(singleNode.componentType) : null;
  const canAlign = selectedNodes.some((n) => n.parentId === null && !n.locked);

  const handleSavePrefab = async () => {
    if (selectedIds.length === 0) return;
    const name =
      prefabName.trim() || (singleNode ? singleNode.name : `컴포넌트 세트 (${selectedIds.length})`);
    const saved = await useStudioStore.getState().saveSelectionAsPrefab(selectedIds, name);
    if (saved) {
      setPrefabName('');
      toast.success(`"${saved.name}"을(를) 에셋 라이브러리에 저장했습니다.`);
    }
  };

  if (!artboard) return null;

  return (
    <aside className="flex h-full flex-col border-l border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)] select-none">
      {/* Figma-style 3-Tab Header: Design | Prototype | System */}
      <div
        role="tablist"
        className="flex h-9 shrink-0 items-center gap-1 border-b border-[var(--studio-border)] px-2"
      >
        {(
          [
            ['design', '디자인'],
            ['prototype', '프로토타입'],
            ['system', '시스템'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={rightTab === id}
            onClick={() => setRightTab(id)}
            className={`relative flex h-9 items-center gap-1.5 px-2 text-[11.5px] font-medium transition ${
              rightTab === id
                ? 'text-[var(--studio-text)]'
                : 'text-[var(--studio-text-muted)] hover:text-[var(--studio-text-secondary)]'
            }`}
          >
            <span>{label}</span>
            {id === 'system' && lintIssues.length > 0 && (
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--studio-warn)]" />
            )}
            {rightTab === id && (
              <span className="absolute right-1.5 bottom-0 left-1.5 h-[1.5px] rounded-full bg-[var(--studio-text)]" />
            )}
          </button>
        ))}
      </div>

      {/* =================================================================
          TAB 1: DESIGN INSPECTOR (Figma / Adobe XD Property Inspector)
         ================================================================= */}
      {rightTab === 'design' && (
        <div className="flex-1 overflow-y-auto text-[11.5px]">
          {/* Pinned Top Alignment Bar (Figma signature: always available for 1 or N nodes) */}
          {selectedNodes.length >= 1 && (
            <div className="flex items-center justify-between border-b border-[var(--studio-border)] px-2 py-1.5">
              {(
                [
                  ['left', AlignStartVertical, '좌측 정렬'],
                  ['center-x', AlignCenterVertical, '가로 중앙 정렬'],
                  ['right', AlignEndVertical, '우측 정렬'],
                  ['top', AlignStartHorizontal, '상단 정렬'],
                  ['center-y', AlignCenterHorizontal, '세로 중앙 정렬'],
                  ['bottom', AlignEndHorizontal, '하단 정렬'],
                  ['distribute-x', AlignHorizontalSpaceAround, '가로 등간격 분배 (3개 이상)'],
                  ['distribute-y', AlignVerticalSpaceAround, '세로 등간격 분배 (3개 이상)'],
                ] as const
              ).map(([mode, Icon, title]) => {
                const isDistribute = mode.startsWith('distribute');
                const disabled = !canAlign || (isDistribute && selectedNodes.length < 3);
                return (
                  <button
                    key={mode}
                    type="button"
                    disabled={disabled}
                    title={title}
                    aria-label={title}
                    onClick={() => useStudioStore.getState().alignNodes(selectedIds, mode)}
                    className="flex h-6 w-6 items-center justify-center rounded-[4px] text-[var(--studio-text-secondary)] transition hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)] disabled:opacity-25 disabled:hover:bg-transparent"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </button>
                );
              })}
            </div>
          )}

          {/* CASE A: NO SELECTION -> ARTBOARD FRAME + CONTEXT + REFERENCE LAYERS */}
          {selectedNodes.length === 0 && (
            <>
              <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
                <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
                  프레임 · 아트보드
                </h3>
                <div className="space-y-1.5">
                  <div className="grid grid-cols-2 gap-1.5">
                    <ScrubInput
                      label="W"
                      value={artboard.width}
                      min={320}
                      max={3840}
                      title="아트보드 너비 (px)"
                      onChange={(val) => useStudioStore.getState().updateArtboard({ width: val })}
                    />
                    <ScrubInput
                      label="H"
                      value={artboard.height}
                      min={400}
                      max={8000}
                      title="아트보드 높이 (px)"
                      onChange={(val) => useStudioStore.getState().updateArtboard({ height: val })}
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-1">
                    {[
                      ['Desktop', 1280, 900],
                      ['Tablet', 768, 1024],
                      ['Mobile', 390, 844],
                    ].map(([lbl, w, h]) => (
                      <button
                        key={String(lbl)}
                        type="button"
                        onClick={() =>
                          useStudioStore.getState().updateArtboard({
                            width: Number(w),
                            height: Number(h),
                          })
                        }
                        className="h-6 rounded-[4px] bg-[var(--studio-elevated)] text-[10.5px] font-medium text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                      >
                        {String(lbl)}
                      </button>
                    ))}
                  </div>
                  <label className="block space-y-1 pt-0.5">
                    <span className="text-[10px] text-[var(--studio-text-muted)]">화면 이름</span>
                    <input
                      value={artboard.name}
                      onChange={(e) =>
                        useStudioStore.getState().updateArtboard({ name: e.target.value })
                      }
                      className="h-7 w-full rounded-[5px] border border-transparent bg-[var(--studio-elevated)] px-2 text-[11.5px] text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface-subtle)] focus:outline-none"
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    <label className="space-y-1">
                      <span className="text-[10px] text-[var(--studio-text-muted)]">라우트</span>
                      <input
                        value={artboard.route}
                        onChange={(e) =>
                          useStudioStore.getState().updateArtboard({ route: e.target.value })
                        }
                        className="h-7 w-full rounded-[5px] border border-transparent bg-[var(--studio-elevated)] px-2 font-mono text-[11px] text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface-subtle)] focus:outline-none"
                      />
                    </label>
                    <div className="space-y-1">
                      <span className="block text-[10px] text-[var(--studio-text-muted)]">
                        Fold 선
                      </span>
                      <ScrubInput
                        label="Y"
                        value={artboard.foldLineY ?? 800}
                        min={200}
                        max={2400}
                        onChange={(val) =>
                          useStudioStore.getState().updateArtboard({ foldLineY: val })
                        }
                      />
                    </div>
                  </div>
                </div>
              </section>

              <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
                <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
                  AI 스펙 컨텍스트
                </h3>
                <label className="block space-y-1">
                  <span className="text-[10px] text-[var(--studio-text-muted)]">제품 설명</span>
                  <textarea
                    rows={2}
                    value={project.description}
                    onChange={(e) =>
                      useStudioStore.getState().updateProjectMeta({ description: e.target.value })
                    }
                    className="w-full rounded-[5px] border border-transparent bg-[var(--studio-elevated)] p-2 text-[11px] text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface-subtle)] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[10px] text-[var(--studio-text-muted)]">타겟 사용자</span>
                  <input
                    value={project.targetAudience}
                    onChange={(e) =>
                      useStudioStore
                        .getState()
                        .updateProjectMeta({ targetAudience: e.target.value })
                    }
                    className="h-7 w-full rounded-[5px] border border-transparent bg-[var(--studio-elevated)] px-2 text-[11px] text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface-subtle)] focus:outline-none"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-[10px] text-[var(--studio-text-muted)]">
                    구현 기술 스택
                  </span>
                  <select
                    value={project.techStack}
                    onChange={(e) =>
                      useStudioStore
                        .getState()
                        .updateProjectMeta({ techStack: e.target.value as TechStackPreset })
                    }
                    className="h-7 w-full rounded-[5px] border border-transparent bg-[var(--studio-elevated)] px-2 text-[11px] text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:outline-none"
                  >
                    <option value="react-tailwind-shadcn">React + Tailwind v4 + shadcn/ui</option>
                    <option value="nextjs-tailwind">Next.js App Router + Tailwind</option>
                    <option value="vue-tailwind">Vue 3 + Tailwind</option>
                    <option value="html-css">Semantic HTML + CSS</option>
                    <option value="flutter">Flutter (Material 3)</option>
                    <option value="swiftui">SwiftUI (iOS HIG)</option>
                  </select>
                </label>
              </section>

              {/* Reference Overlays Manager (Onion-Skin / Side-Board opacity & mode) */}
              {artboard.referenceOverlays.length > 0 && (
                <section className="space-y-2 px-3 py-2.5">
                  <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
                    레퍼런스 레이어 ({artboard.referenceOverlays.length})
                  </h3>
                  <div className="space-y-2">
                    {artboard.referenceOverlays.map((ref) => (
                      <div
                        key={ref.id}
                        className="space-y-1.5 rounded-[5px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="truncate text-[11px] font-medium">{ref.name}</span>
                          <div className="flex items-center gap-0.5">
                            <button
                              type="button"
                              title={ref.visible ? '숨기기' : '보이기'}
                              onClick={() =>
                                useStudioStore
                                  .getState()
                                  .updateReferenceOverlay(ref.id, { visible: !ref.visible })
                              }
                              className="rounded p-1 text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]"
                            >
                              {ref.visible ? (
                                <Eye className="h-3 w-3" />
                              ) : (
                                <EyeOff className="h-3 w-3" />
                              )}
                            </button>
                            <button
                              type="button"
                              title="삭제"
                              onClick={() =>
                                useStudioStore.getState().removeReferenceOverlay(ref.id)
                              }
                              className="rounded p-1 text-[var(--studio-text-muted)] hover:text-[var(--studio-danger)]"
                            >
                              <Trash2 className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() =>
                              useStudioStore.getState().updateReferenceOverlay(ref.id, {
                                mode: ref.mode === 'onion-skin' ? 'side-board' : 'onion-skin',
                                opacity: ref.mode === 'onion-skin' ? 1 : 0.25,
                              })
                            }
                            className="h-6 rounded-[4px] bg-[var(--studio-elevated)] px-2 text-[10px] font-medium text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]"
                          >
                            {ref.mode === 'onion-skin' ? '트레이싱 오버레이' : '사이드 보드'}
                          </button>
                          <input
                            type="range"
                            min={0.05}
                            max={1}
                            step={0.05}
                            value={ref.opacity}
                            onChange={(e) =>
                              useStudioStore
                                .getState()
                                .updateReferenceOverlay(ref.id, { opacity: Number(e.target.value) })
                            }
                            className="h-1 flex-1 accent-[#ff5436]"
                          />
                          <span className="w-7 text-right font-mono text-[9.5px] text-[var(--studio-text-muted)]">
                            {Math.round(ref.opacity * 100)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </>
          )}

          {/* CASE B: MULTI-SELECTION */}
          {selectedNodes.length >= 2 && (
            <>
              <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[var(--studio-text)]">
                    {selectedNodes.length}개 레이어 선택됨
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      useStudioStore.getState().deleteNodes(selectedIds);
                      selectOnly(null);
                    }}
                    className="rounded-[4px] p-1 text-[var(--studio-text-muted)] hover:bg-[var(--studio-danger-soft)] hover:text-[var(--studio-danger)]"
                    title="선택 레이어 모두 삭제"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const gid = useStudioStore.getState().groupNodes(selectedIds, 'group');
                      if (gid) {
                        selectOnly(gid);
                        toast.success('그룹(⌘G)으로 묶었습니다.');
                      }
                    }}
                    className="flex h-7 items-center justify-center gap-1.5 rounded-[5px] bg-[var(--studio-elevated)] text-[11px] font-medium text-[var(--studio-text)] hover:bg-[var(--studio-hover)]"
                  >
                    <Group className="h-3.5 w-3.5" /> 그룹 (⌘G)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const gid = useStudioStore.getState().groupNodes(selectedIds, 'auto-layout');
                      if (gid) {
                        selectOnly(gid);
                        toast.success('오토 레이아웃(⇧A)으로 구성했습니다.');
                      }
                    }}
                    className="flex h-7 items-center justify-center gap-1.5 rounded-[5px] bg-[var(--studio-accent)] text-[11px] font-semibold text-white hover:bg-[var(--studio-accent-hover)]"
                  >
                    <Layers className="h-3.5 w-3.5" /> 오토 레이아웃
                  </button>
                </div>
              </section>

              <StyleOverrideSection
                targetIds={selectedIds}
                currentStyle={selectedNodes[0]?.styleOverride}
              />

              <section className="space-y-1.5 px-3 py-2.5">
                <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
                  라이브러리 컴포넌트로 저장
                </h3>
                <div className="flex gap-1.5">
                  <input
                    value={prefabName}
                    onChange={(e) => setPrefabName(e.target.value)}
                    placeholder="컴포넌트 이름..."
                    className="h-7 flex-1 rounded-[5px] border border-transparent bg-[var(--studio-elevated)] px-2 text-[11px] text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:border-[var(--studio-accent)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSavePrefab}
                    className="flex h-7 items-center gap-1 rounded-[5px] bg-[var(--studio-component)] px-2.5 text-[11px] font-semibold text-white hover:brightness-110"
                  >
                    <Bookmark className="h-3 w-3" /> 저장
                  </button>
                </div>
              </section>
            </>
          )}

          {/* CASE C: SINGLE LAYER SELECTION */}
          {singleNode && (
            <>
              {/* Identity Header */}
              <section className="flex items-center justify-between gap-2 border-b border-[var(--studio-border)] px-3 py-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="shrink-0 rounded-[3px] bg-[var(--studio-accent-soft)] px-1.5 py-0.5 font-mono text-[9.5px] font-semibold text-[var(--studio-accent)]">
                      {singleNode.markId}
                    </span>
                    <input
                      value={singleNode.name}
                      onChange={(e) =>
                        useStudioStore.getState().updateNode(singleNode.id, (n) => {
                          n.name = e.target.value;
                        })
                      }
                      aria-label="레이어 이름"
                      className="min-w-0 flex-1 truncate rounded-[4px] bg-transparent px-1 py-0.5 text-[12px] font-semibold text-[var(--studio-text)] hover:bg-[var(--studio-hover)] focus:bg-[var(--studio-elevated)] focus:outline-none"
                    />
                  </div>
                  <div className="mt-0.5 pl-1 font-mono text-[9.5px] text-[var(--studio-text-muted)]">
                    {singleNode.componentType}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-0.5">
                  {singleNode.parentId && (
                    <button
                      type="button"
                      title="호스트에서 분리"
                      onClick={() => useStudioStore.getState().detachNodeToRoot(singleNode.id)}
                      className="flex h-6 w-6 items-center justify-center rounded-[4px] text-[var(--studio-warn)] hover:bg-[var(--studio-warn-soft)]"
                    >
                      <Unlink2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                  {singleNode.childIds.length > 0 && (
                    <button
                      type="button"
                      title="그룹 해제 (⇧⌘G)"
                      onClick={() => {
                        const released = useStudioStore.getState().ungroupNode(singleNode.id);
                        setSelectedIds(released);
                      }}
                      className="flex h-6 w-6 items-center justify-center rounded-[4px] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                    >
                      <Ungroup className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <button
                    type="button"
                    title="복제 (⌘D)"
                    onClick={() => {
                      const dupes = useStudioStore.getState().duplicateNodes([singleNode.id]);
                      if (dupes[0]) selectOnly(dupes[0]);
                    }}
                    className="flex h-6 w-6 items-center justify-center rounded-[4px] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    title="삭제 (Del)"
                    onClick={() => {
                      useStudioStore.getState().deleteNodes([singleNode.id]);
                      selectOnly(null);
                    }}
                    className="flex h-6 w-6 items-center justify-center rounded-[4px] text-[var(--studio-text-muted)] hover:bg-[var(--studio-danger-soft)] hover:text-[var(--studio-danger)]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </section>

              {/* ★ 1-Click Visual UI/UX Alternative Swapper (Front & Center on Selection!) */}
              <section className="border-b border-[var(--studio-border)] px-3 py-2.5">
                <SwapAlternativesPanel node={singleNode} />
              </section>

              {/* ★ Dynamic Item / Row / Column Count Controls */}
              {(() => {
                const countControls = getItemCountControls(singleNode);
                if (countControls.length === 0) return null;
                return (
                  <section
                    data-inspector-item-counts="true"
                    className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
                        항목 개수 · 구조
                      </h3>
                      <span className="font-mono text-[9.5px] text-[var(--studio-text-muted)]">
                        클릭해 즉시 증감
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {countControls.map(({ spec, count }) => (
                        <div
                          key={spec.id}
                          className="flex items-center justify-between gap-2 rounded-[5px] bg-[var(--studio-elevated)] px-2 py-1.5"
                        >
                          <div className="min-w-0">
                            <span className="text-[11px] font-medium text-[var(--studio-text)]">
                              {spec.label} 수
                            </span>
                            <span className="ml-1.5 font-mono text-[9.5px] text-[var(--studio-text-muted)]">
                              ({spec.min}–{spec.max})
                            </span>
                          </div>
                          <div className="flex shrink-0 items-center gap-1">
                            <button
                              type="button"
                              aria-label={`${spec.label} 수 줄이기`}
                              disabled={count <= spec.min}
                              onClick={() => {
                                const patch = buildItemCountPropPatch(
                                  singleNode,
                                  spec.id,
                                  count - 1,
                                );
                                if (patch) {
                                  useStudioStore.getState().updateNodeProps(singleNode.id, patch);
                                }
                              }}
                              className="flex h-6 w-6 items-center justify-center rounded-[4px] border border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text-secondary)] hover:border-[var(--studio-accent)] hover:text-[var(--studio-text)] disabled:opacity-30"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[34px] text-center font-mono text-[11.5px] font-bold text-[var(--studio-accent)]">
                              {count}
                              {spec.unit ?? ''}
                            </span>
                            <button
                              type="button"
                              aria-label={`${spec.label} 수 늘리기`}
                              disabled={count >= spec.max}
                              onClick={() => {
                                const patch = buildItemCountPropPatch(
                                  singleNode,
                                  spec.id,
                                  count + 1,
                                );
                                if (patch) {
                                  useStudioStore.getState().updateNodeProps(singleNode.id, patch);
                                }
                              }}
                              className="flex h-6 w-6 items-center justify-center rounded-[4px] border border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text-secondary)] hover:border-[var(--studio-accent)] hover:text-[var(--studio-text)] disabled:opacity-30"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })()}

              {/* Position, Dimensions, Opacity & Z-Order */}
              <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
                <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
                  위치 및 크기
                </h3>
                {singleNode.parentId === null && (
                  <div className="grid grid-cols-2 gap-1.5">
                    <ScrubInput
                      label="X"
                      value={singleNode.bounds.x}
                      title="X 좌표 (드래그해 조절)"
                      onChange={(val) =>
                        useStudioStore
                          .getState()
                          .resizeNode(singleNode.id, { ...singleNode.bounds, x: val }, true)
                      }
                    />
                    <ScrubInput
                      label="Y"
                      value={singleNode.bounds.y}
                      title="Y 좌표 (드래그해 조절)"
                      onChange={(val) =>
                        useStudioStore
                          .getState()
                          .resizeNode(singleNode.id, { ...singleNode.bounds, y: val }, true)
                      }
                    />
                    <ScrubInput
                      label="W"
                      value={singleNode.bounds.width}
                      min={24}
                      max={3840}
                      title="너비 (드래그해 조절)"
                      onChange={(val) =>
                        useStudioStore
                          .getState()
                          .resizeNode(singleNode.id, { ...singleNode.bounds, width: val }, true)
                      }
                    />
                    <ScrubInput
                      label="H"
                      value={singleNode.bounds.height}
                      min={20}
                      max={4000}
                      title="높이 (드래그해 조절)"
                      onChange={(val) =>
                        useStudioStore
                          .getState()
                          .resizeNode(singleNode.id, { ...singleNode.bounds, height: val }, true)
                      }
                    />
                  </div>
                )}

                <div className="grid grid-cols-2 gap-1.5">
                  <ScrubInput
                    label="불투명"
                    value={Math.round(singleNode.opacity * 100)}
                    min={10}
                    max={100}
                    suffix="%"
                    title="레이어 불투명도"
                    onChange={(val) =>
                      useStudioStore.getState().updateNode(singleNode.id, (n) => {
                        n.opacity = Math.max(0.1, Math.min(1, val / 100));
                      })
                    }
                  />
                  {singleNode.parentId === null && (
                    <div className="grid grid-cols-4 gap-0.5 rounded-[5px] bg-[var(--studio-elevated)] p-0.5">
                      {(
                        [
                          ['front', ArrowUpToLine, '맨 앞으로'],
                          ['forward', ArrowUp, '앞으로'],
                          ['backward', ArrowDown, '뒤로'],
                          ['back', ArrowDownToLine, '맨 뒤로'],
                        ] as const
                      ).map(([dir, Icon, title]) => (
                        <button
                          key={dir}
                          type="button"
                          title={title}
                          onClick={() =>
                            useStudioStore.getState().reorderZIndex(singleNode.id, dir)
                          }
                          className="flex h-6 items-center justify-center rounded-[4px] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                        >
                          <Icon className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </section>

              {/* Auto Layout Controls (shown for containers & grouped frames) */}
              {(singleNode.containerMode === 'auto-row' ||
                singleNode.containerMode === 'auto-col' ||
                singleNode.containerMode === 'auto-grid' ||
                singleNode.childIds.length > 0) && (
                <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
                  <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
                    오토 레이아웃
                  </h3>
                  <div className="grid grid-cols-3 gap-1">
                    {(
                      [
                        ['auto-row', Columns2, '가로'],
                        ['auto-col', Rows2, '세로'],
                        ['auto-grid', LayoutGrid, '그리드'],
                      ] as Array<[ContainerMode, typeof Columns2, string]>
                    ).map(([cm, Icon, lbl]) => (
                      <button
                        key={cm}
                        type="button"
                        onClick={() =>
                          useStudioStore.getState().updateNode(singleNode.id, (n) => {
                            n.containerMode = cm;
                            if (!n.autoLayout) {
                              n.autoLayout = {
                                gap: 12,
                                padding: 12,
                                align: 'stretch',
                                justify: 'start',
                              };
                            }
                          })
                        }
                        className={`flex h-7 items-center justify-center gap-1 rounded-[5px] text-[10.5px] font-medium ${
                          singleNode.containerMode === cm
                            ? 'bg-[var(--studio-accent)] text-white'
                            : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)]'
                        }`}
                      >
                        <Icon className="h-3 w-3" /> {lbl}
                      </button>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <ScrubInput
                      label="Gap"
                      value={singleNode.autoLayout?.gap ?? 12}
                      min={0}
                      max={64}
                      suffix="px"
                      onChange={(val) =>
                        useStudioStore.getState().updateNode(singleNode.id, (n) => {
                          n.autoLayout = {
                            gap: val,
                            padding: n.autoLayout?.padding ?? 12,
                            align: n.autoLayout?.align ?? 'stretch',
                            justify: n.autoLayout?.justify ?? 'start',
                          };
                        })
                      }
                    />
                    <ScrubInput
                      label="Pad"
                      value={singleNode.autoLayout?.padding ?? 12}
                      min={0}
                      max={64}
                      suffix="px"
                      onChange={(val) =>
                        useStudioStore.getState().updateNode(singleNode.id, (n) => {
                          n.autoLayout = {
                            gap: n.autoLayout?.gap ?? 12,
                            padding: val,
                            align: n.autoLayout?.align ?? 'stretch',
                            justify: n.autoLayout?.justify ?? 'start',
                          };
                        })
                      }
                    />
                  </div>
                </section>
              )}

              {/* Typography + Fill + Stroke + Corner Radius Overrides */}
              <StyleOverrideSection
                targetIds={[singleNode.id]}
                currentStyle={singleNode.styleOverride}
              />

              {/* Component Variant & Content Props */}
              {singleCatalog &&
                (singleCatalog.variants.length > 1 ||
                  (singleCatalog.inspectorFields && singleCatalog.inspectorFields.length > 0)) && (
                  <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
                    <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
                      컴포넌트 속성
                    </h3>
                    {singleCatalog.variants.length > 1 && (
                      <label className="grid grid-cols-3 items-center gap-2">
                        <span className="text-[10.5px] text-[var(--studio-text-secondary)]">
                          Variant
                        </span>
                        <select
                          value={singleNode.variant}
                          onChange={(e) =>
                            useStudioStore.getState().updateNode(singleNode.id, (n) => {
                              n.variant = e.target.value;
                            })
                          }
                          className="col-span-2 h-7 rounded-[5px] border border-transparent bg-[var(--studio-elevated)] px-2 text-[11px] text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:outline-none"
                        >
                          {singleCatalog.variants.map((v) => (
                            <option key={v.id} value={v.id}>
                              {v.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    )}

                    {singleCatalog.inspectorFields?.map((field) => {
                      const fieldId = `prop-${singleNode.id}-${field.key}`;
                      return (
                        <div key={field.key} className="space-y-1">
                          <label
                            htmlFor={fieldId}
                            className="block text-[10px] text-[var(--studio-text-muted)]"
                          >
                            {field.label}
                          </label>
                          {field.type === 'textarea' ? (
                            <textarea
                              id={fieldId}
                              rows={2}
                              value={String(singleNode.props[field.key] ?? '')}
                              onChange={(e) =>
                                useStudioStore.getState().updateNodeProps(singleNode.id, {
                                  [field.key]: e.target.value,
                                })
                              }
                              className="w-full rounded-[5px] border border-transparent bg-[var(--studio-elevated)] p-1.5 text-[11px] text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface-subtle)] focus:outline-none"
                            />
                          ) : field.type === 'number' ? (
                            <input
                              id={fieldId}
                              type="number"
                              min={field.min}
                              max={field.max}
                              value={Number(singleNode.props[field.key] ?? 0)}
                              onChange={(e) =>
                                useStudioStore.getState().updateNodeProps(singleNode.id, {
                                  [field.key]: Number(e.target.value),
                                })
                              }
                              className="h-7 w-full rounded-[5px] border border-transparent bg-[var(--studio-elevated)] px-2 font-mono text-[11px] text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:outline-none"
                            />
                          ) : field.type === 'boolean' ? (
                            <div className="pt-0.5">
                              <input
                                id={fieldId}
                                type="checkbox"
                                checked={Boolean(singleNode.props[field.key])}
                                onChange={(e) =>
                                  useStudioStore.getState().updateNodeProps(singleNode.id, {
                                    [field.key]: e.target.checked,
                                  })
                                }
                                className="h-4 w-4 accent-[#ff5436]"
                              />
                            </div>
                          ) : (
                            <input
                              id={fieldId}
                              value={String(singleNode.props[field.key] ?? '')}
                              onChange={(e) =>
                                useStudioStore.getState().updateNodeProps(singleNode.id, {
                                  [field.key]: e.target.value,
                                })
                              }
                              className="h-7 w-full rounded-[5px] border border-transparent bg-[var(--studio-elevated)] px-2 text-[11px] text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface-subtle)] focus:outline-none"
                            />
                          )}
                        </div>
                      );
                    })}
                  </section>
                )}

              {/* Quick Slot Composition Add-ons */}
              {singleCatalog?.composability.recommendedAddons &&
                singleCatalog.composability.recommendedAddons.length > 0 && (
                  <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <Component className="h-3 w-3 text-[var(--studio-component)]" />
                      <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
                        호환 슬롯 빠른 결합
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {singleCatalog.composability.recommendedAddons.map((addonType) => {
                        const addon = getCatalogItem(addonType);
                        if (!addon) return null;
                        return (
                          <button
                            key={addonType}
                            type="button"
                            onClick={() => {
                              useStudioStore
                                .getState()
                                .addRecommendedAddon(singleNode.id, addonType);
                              toast.success(
                                `"${addon.koName}"을(를) [${singleNode.markId}]에 결합했습니다.`,
                              );
                            }}
                            className="flex items-center gap-1 rounded-[4px] border border-[var(--studio-component)]/35 bg-[var(--studio-component-soft)] px-2 py-1 text-[10.5px] font-medium text-[var(--studio-component)] transition hover:bg-[var(--studio-component)] hover:text-white"
                          >
                            <Plus className="h-3 w-3" /> {addon.koName}
                          </button>
                        );
                      })}
                    </div>
                  </section>
                )}

              {/* Save to Component Library */}
              <section className="space-y-1.5 px-3 py-2.5">
                <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
                  내 세트 저장
                </h3>
                <div className="flex items-center gap-1.5">
                  <input
                    value={prefabName}
                    onChange={(e) => setPrefabName(e.target.value)}
                    placeholder="저장할 모듈 세트 이름..."
                    className="h-7 min-w-0 flex-1 rounded-[5px] border border-transparent bg-[var(--studio-elevated)] px-2 text-[11px] text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:border-[var(--studio-accent)] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSavePrefab}
                    className="flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-[5px] bg-[var(--studio-elevated)] px-2.5 text-[11px] font-medium text-[var(--studio-text)] hover:bg-[var(--studio-component)] hover:text-white"
                  >
                    <Bookmark className="h-3 w-3 shrink-0" /> 저장
                  </button>
                </div>
              </section>
            </>
          )}
        </div>
      )}

      {/* TAB 2: PROTOTYPE & UX SPEC */}
      {rightTab === 'prototype' && (
        <PrototypeTabContent artboard={artboard} singleNode={singleNode} />
      )}

      {/* TAB 3: DESIGN SYSTEM, TOKENS & UX LINT */}
      {rightTab === 'system' && <SystemTabContent project={project} lintIssues={lintIssues} />}
    </aside>
  );
}
