import { useVirtualizer } from '@tanstack/react-virtual';
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Eye,
  EyeOff,
  LayoutTemplate,
  Lock,
  Monitor,
  PanelLeftClose,
  Plus,
  Smartphone,
  Star,
  Tablet,
  Trash2,
  Unlink2,
  Unlock,
} from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { toast } from 'sonner';
import {
  Button,
  Chip,
  ChipRow,
  IconButton,
  PanelHeader,
  SearchInput,
  Segmented,
} from '@/components/ui';
import { findCompatibleHostsOnArtboard } from '@/engines/composability/matrix';
import {
  ALL_CATALOG_ITEMS,
  CATALOG_CATEGORIES,
  CATALOG_SUPER_GROUPS,
  getCanonicalShortName,
  getCatalogItem,
  SECTION_AND_DOMAIN_CATALOG,
  SHADCN_MICRO_GROUPS,
  SHADCN_PRIMITIVE_CATALOG,
  SHADCN_SPEC_BY_TYPE,
  type ShadcnMicroGroup,
  searchCatalog,
} from '@/registry/catalog';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { buildDesignTokenCssVars } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { CatalogCategory, CatalogItem, CatalogSuperGroup, SandboxNode } from '@/types/studio';
import { HoverPreviewPopover } from './ComponentMiniPreview';
import { MiniComponentGlyph } from './MiniComponentGlyph';

type AssetsSubTab = 'components' | 'saved' | 'templates';
type CatalogScope = 'shadcn' | 'sections' | 'all';

export function LeftMegaPalette() {
  const [assetsSubTab, setAssetsSubTab] = useState<AssetsSubTab>('components');
  const [scope, setScope] = useState<CatalogScope>('shadcn');
  const [shadcnGroup, setShadcnGroup] = useState<ShadcnMicroGroup>('all');
  const [query, setQuery] = useState('');
  const [tplSearch, setTplSearch] = useState('');
  const [tplVisibleCount, setTplVisibleCount] = useState(30);
  const [selectedSuperGroup, setSelectedSuperGroup] = useState<CatalogSuperGroup | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<CatalogCategory | 'all'>('all');
  const [screensExpanded, setScreensExpanded] = useState(true);
  const [collapsedNodes, setCollapsedNodes] = useState<Record<string, boolean>>({});
  const [renamingNodeId, setRenamingNodeId] = useState<string | null>(null);
  const [renameDraft, setRenameDraft] = useState('');
  const [hoveredPreview, setHoveredPreview] = useState<{
    item: CatalogItem;
    rect: DOMRect;
  } | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];
  const artboardList = Object.values(project.artboards);
  const designSystem = project.designSystem;
  const customPrefabs = useStudioStore((s) => s.customPrefabs);
  const setActiveArtboard = useStudioStore((s) => s.setActiveArtboard);
  const addArtboard = useStudioStore((s) => s.addArtboard);
  const deleteArtboard = useStudioStore((s) => s.deleteArtboard);

  const leftTab = useCanvasSessionStore((s) => s.leftTab);
  const toggleLeftPanel = useCanvasSessionStore((s) => s.toggleLeftPanel);
  const selectedIds = useCanvasSessionStore((s) => s.selectedIds);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setHoveredNodeId = useCanvasSessionStore((s) => s.setHoveredNodeId);
  const setGalleryModalOpen = useCanvasSessionStore((s) => s.setGalleryModalOpen);
  const isDragging = useCanvasSessionStore((s) => Boolean(s.draggingComponentType));

  const tokenStyle = useMemo(() => buildDesignTokenCssVars(designSystem), [designSystem]);

  const visibleSubCategories = useMemo(() => {
    if (selectedSuperGroup === 'all') return CATALOG_CATEGORIES;
    return CATALOG_CATEGORIES.filter((c) => c.superGroup === selectedSuperGroup);
  }, [selectedSuperGroup]);

  const filteredItems = useMemo(() => {
    if (scope === 'shadcn') {
      const basePool =
        shadcnGroup === 'all'
          ? SHADCN_PRIMITIVE_CATALOG
          : SHADCN_PRIMITIVE_CATALOG.filter(
              (item) => SHADCN_SPEC_BY_TYPE.get(item.type)?.group === shadcnGroup,
            );
      return searchCatalog(query, 'all', 'all', basePool);
    }
    const pool = scope === 'sections' ? SECTION_AND_DOMAIN_CATALOG : ALL_CATALOG_ITEMS;
    return searchCatalog(query, selectedCategory, selectedSuperGroup, pool);
  }, [scope, shadcnGroup, query, selectedCategory, selectedSuperGroup]);

  // Crisp 3-column icon-tile virtualizer
  const COLS = 3;
  const rowCount = Math.ceil(filteredItems.length / COLS);
  const rowVirtualizer = useVirtualizer({
    count: rowCount,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => 110,
    overscan: 6,
  });

  const startDragComponent = (e: React.DragEvent, item: CatalogItem) => {
    setHoveredPreview(null);
    e.dataTransfer.setData('application/x-modu-component', item.type);
    e.dataTransfer.setData('application/x-blockspec-component', item.type);
    e.dataTransfer.effectAllowed = 'copy';

    if (artboard) {
      const compatMap = findCompatibleHostsOnArtboard(artboard, item, getCatalogItem);
      useCanvasSessionStore.getState().setDragComposability({
        componentType: item.type,
        compatibleHostMap: compatMap,
      });
    }
  };

  const endDragComponent = () => {
    useCanvasSessionStore.getState().setDragComposability({ componentType: null });
  };

  const quickInsertBlock = (item: CatalogItem) => {
    if (!artboard) return;
    setHoveredPreview(null);
    const count = artboard.rootNodeIds.length;
    const x = Math.min(
      Math.max(16, artboard.width - item.defaultSize.width - 16),
      36 + (count % 6) * 28,
    );
    const y = 44 + (count % 6) * 32;
    const newId = useStudioStore.getState().addBlockAt(item.type, Math.max(0, x), y);
    selectOnly(newId);
    toast.success(`"${getCanonicalShortName(item)} (${item.koName})" 추가됨`);
  };

  const commitLayerRename = (nodeId: string) => {
    const trimmed = renameDraft.trim();
    if (trimmed) {
      useStudioStore.getState().updateNode(
        nodeId,
        (n) => {
          n.name = trimmed;
        },
        '레이어 이름 변경',
      );
    }
    setRenamingNodeId(null);
  };

  const renderLayerNode = (node: SandboxNode, depth: number) => {
    const isSel = selectedIds.includes(node.id);
    const nestedChildren: SandboxNode[] = [
      ...Object.values(node.slots)
        .flat()
        .map((id) => artboard.nodes[id]),
      ...node.childIds.map((id) => artboard.nodes[id]),
      ...node.attachmentIds.map((id) => artboard.nodes[id]),
      ...node.boundOverlayIds.map((id) => artboard.nodes[id]),
      ...(['loading', 'empty', 'error'] as const).map((k) =>
        node.stateLayerIds[k] ? artboard.nodes[node.stateLayerIds[k]!] : undefined,
      ),
    ].filter((n): n is SandboxNode => Boolean(n));
    const hasChildren = nestedChildren.length > 0;
    const isCollapsed = Boolean(collapsedNodes[node.id]);

    return (
      <div key={node.id}>
        <div
          onClick={() => selectOnly(node.id)}
          onDoubleClick={(e) => {
            e.stopPropagation();
            setRenamingNodeId(node.id);
            setRenameDraft(node.name);
          }}
          onMouseEnter={() => setHoveredNodeId(node.id)}
          onMouseLeave={() => setHoveredNodeId(null)}
          style={{ paddingLeft: `${6 + depth * 14}px` }}
          className={`group flex h-8 cursor-pointer items-center justify-between gap-1 rounded-[8px] pr-1.5 text-ui-sm transition ${
            isSel
              ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-text)]'
              : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
          }`}
        >
          <div className="flex min-w-0 flex-1 items-center gap-1">
            {hasChildren ? (
              <button
                type="button"
                aria-label={isCollapsed ? '하위 레이어 펼치기' : '하위 레이어 접기'}
                onClick={(e) => {
                  e.stopPropagation();
                  setCollapsedNodes((prev) => ({ ...prev, [node.id]: !prev[node.id] }));
                }}
                className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[6px] text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]"
              >
                {isCollapsed ? (
                  <ChevronRight className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
              </button>
            ) : (
              <span className="w-4 shrink-0" />
            )}

            <span className="shrink-0 whitespace-nowrap rounded-[5px] bg-[var(--studio-elevated)] px-1 py-0.5 font-mono text-ui-xs text-[var(--studio-accent)]">
              {node.markId}
            </span>

            {renamingNodeId === node.id ? (
              <input
                value={renameDraft}
                autoFocus
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => setRenameDraft(e.target.value)}
                onBlur={() => commitLayerRename(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitLayerRename(node.id);
                  if (e.key === 'Escape') setRenamingNodeId(null);
                }}
                className="h-6 min-w-0 flex-1 rounded-[5px] border border-[var(--studio-accent)] bg-[var(--studio-surface-subtle)] px-1 text-ui-sm text-[var(--studio-text)] focus:outline-none"
              />
            ) : (
              <span className={`truncate ${!node.visible ? 'opacity-45 line-through' : ''}`}>
                {node.name}
              </span>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition group-hover:opacity-100">
            {node.parentId && (
              <button
                type="button"
                title="모듈 분리 (Detach)"
                aria-label="모듈 분리"
                onClick={(e) => {
                  e.stopPropagation();
                  useStudioStore.getState().detachNodeToRoot(node.id);
                }}
                className="rounded-[6px] p-0.5 hover:bg-[var(--studio-active)]"
              >
                <Unlink2 className="h-3.5 w-3.5 text-[var(--studio-warn)]" />
              </button>
            )}
            <button
              type="button"
              title={node.visible ? '숨기기' : '보이기'}
              aria-label={node.visible ? '숨기기' : '보이기'}
              onClick={(e) => {
                e.stopPropagation();
                useStudioStore.getState().updateNode(node.id, (n) => {
                  n.visible = !n.visible;
                });
              }}
              className="rounded-[6px] p-0.5 hover:bg-[var(--studio-active)]"
            >
              {node.visible ? (
                <Eye className="h-3.5 w-3.5" />
              ) : (
                <EyeOff className="h-3.5 w-3.5 opacity-45" />
              )}
            </button>
            <button
              type="button"
              title={node.locked ? '잠금 해제' : '잠금'}
              aria-label={node.locked ? '잠금 해제' : '잠금'}
              onClick={(e) => {
                e.stopPropagation();
                useStudioStore.getState().updateNode(node.id, (n) => {
                  n.locked = !n.locked;
                });
              }}
              className="rounded-[6px] p-0.5 hover:bg-[var(--studio-active)]"
            >
              {node.locked ? (
                <Lock className="h-3.5 w-3.5 text-[var(--studio-warn)]" />
              ) : (
                <Unlock className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
        {!isCollapsed && nestedChildren.map((child) => renderLayerNode(child, depth + 1))}
      </div>
    );
  };

  return (
    <aside className="flex h-full flex-col border-r border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)] select-none">
      {/* Same panel header as the Easy drawer; the tool rail switches 모듈 ↔ 레이어 */}
      <PanelHeader
        title={leftTab === 'layers' ? '레이어' : '모듈'}
        description={
          leftTab === 'layers'
            ? `화면 ${artboardList.length}개 · 레이어 ${artboard ? Object.keys(artboard.nodes).length : 0}개`
            : '눌러서 넣거나 끌어다 놓으세요'
        }
        action={
          <IconButton size="sm" label="왼쪽 서랍 접기" onClick={toggleLeftPanel}>
            <PanelLeftClose className="h-4 w-4" />
          </IconButton>
        }
      />

      {/* ====================================================================
          MODE 1: MODULES / ASSETS (Components, Saved Sets, Starter Templates)
         ==================================================================== */}
      {leftTab === 'assets' && (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="border-b border-[var(--studio-border)] px-3 py-2.5">
            <Segmented<AssetsSubTab>
              label="모듈 종류"
              size="sm"
              value={assetsSubTab}
              onChange={setAssetsSubTab}
              options={[
                {
                  value: 'components',
                  label: '컴포넌트',
                  title: `컴포넌트 ${ALL_CATALOG_ITEMS.length}개`,
                },
                {
                  value: 'saved',
                  label: '저장 세트',
                  title: `저장 세트 ${customPrefabs.length}개`,
                },
                {
                  value: 'templates',
                  label: '템플릿',
                  title: `템플릿 ${STARTER_TEMPLATES.length}개`,
                },
              ]}
            />
          </div>

          {/* SUB-TAB 1: ICONIC SHADCN/UI & MODULES PALETTE */}
          {assetsSubTab === 'components' && (
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="space-y-2.5 border-b border-[var(--studio-border)] p-3">
                {/* Search + Gallery Button */}
                <div className="flex items-center gap-2">
                  <SearchInput
                    className="min-w-0 flex-1"
                    value={query}
                    onChange={setQuery}
                    placeholder="Button, 카드, ㅊㅌ…"
                  />
                  <Button
                    variant="soft"
                    className="px-3"
                    onClick={() => setGalleryModalOpen(true)}
                    title="전체화면 시각 도감 열기 (단축키 B)"
                  >
                    <BookOpen className="h-4 w-4" /> 도감
                  </Button>
                </div>

                {/* Scope: shadcn/ui primitives | sections | all */}
                <Segmented<CatalogScope>
                  label="모듈 범위"
                  size="sm"
                  value={scope}
                  onChange={setScope}
                  options={[
                    {
                      value: 'shadcn',
                      label: `shadcn ${SHADCN_PRIMITIVE_CATALOG.length}`,
                      title: 'shadcn/ui 기본 요소',
                    },
                    {
                      value: 'sections',
                      label: `섹션 ${SECTION_AND_DOMAIN_CATALOG.length}`,
                      title: '섹션 · 도메인 모듈',
                    },
                    {
                      value: 'all',
                      label: `전체 ${ALL_CATALOG_ITEMS.length}`,
                      title: '전체 컴포넌트',
                    },
                  ]}
                />

                {/* Sub-filters */}
                {scope === 'shadcn' ? (
                  <ChipRow>
                    {SHADCN_MICRO_GROUPS.map((grp) => (
                      <Chip
                        key={grp.id}
                        selected={shadcnGroup === grp.id}
                        onClick={() => setShadcnGroup(grp.id)}
                      >
                        {grp.label}
                      </Chip>
                    ))}
                  </ChipRow>
                ) : (
                  <div className="space-y-2">
                    <div className="grid grid-cols-2 gap-1.5">
                      {CATALOG_SUPER_GROUPS.map((grp) => {
                        const active = selectedSuperGroup === grp.id;
                        return (
                          <button
                            key={grp.id}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              setSelectedSuperGroup(active ? 'all' : grp.id);
                              setSelectedCategory('all');
                            }}
                            title={grp.description}
                            className={`h-8 truncate rounded-[8px] px-2.5 text-left text-ui-xs font-semibold transition-colors ${
                              active
                                ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]'
                                : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
                            }`}
                          >
                            {grp.koName}
                          </button>
                        );
                      })}
                    </div>
                    <ChipRow>
                      <Chip
                        selected={selectedCategory === 'all'}
                        onClick={() => setSelectedCategory('all')}
                      >
                        전체 {filteredItems.length}
                      </Chip>
                      {visibleSubCategories.map((cat) => (
                        <Chip
                          key={cat.id}
                          selected={selectedCategory === cat.id}
                          onClick={() => setSelectedCategory(cat.id)}
                          title={`${cat.name} · ${cat.koName}`}
                          className="flex items-center gap-1.5"
                        >
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ background: cat.accentColor }}
                          />
                          {cat.koName.split(' ')[0]}
                        </Chip>
                      ))}
                    </ChipRow>
                  </div>
                )}
              </div>

              {/* Hint bar */}
              <div className="flex items-center justify-between gap-2 border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-3 py-1.5 text-ui-xs text-[var(--studio-text-muted)]">
                <span className="truncate">올려 두면 미리보기가 떠요</span>
                <span className="shrink-0 tabular-nums">{filteredItems.length}개</span>
              </div>

              {/* Virtualized 3-Column Crisp Vector Icon Tile Grid */}
              <div
                ref={scrollRef}
                onScroll={() => setHoveredPreview(null)}
                onMouseLeave={() => setHoveredPreview(null)}
                className="flex-1 overflow-y-auto p-3"
              >
                {filteredItems.length === 0 ? (
                  <div className="py-10 text-center text-ui-sm text-[var(--studio-text-muted)]">
                    일치하는 모듈이 없습니다.
                  </div>
                ) : (
                  <div
                    style={{ height: `${rowVirtualizer.getTotalSize()}px`, position: 'relative' }}
                  >
                    {rowVirtualizer.getVirtualItems().map((vRow) => {
                      const rowItems = filteredItems.slice(
                        vRow.index * COLS,
                        vRow.index * COLS + COLS,
                      );
                      return (
                        <div
                          key={vRow.key}
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            transform: `translateY(${vRow.start}px)`,
                          }}
                          className="grid grid-cols-3 gap-2 pb-2"
                        >
                          {rowItems.map((item) => {
                            const shortName = getCanonicalShortName(item);
                            const hasSockets = (item.composability.sockets?.length ?? 0) > 0;
                            const tags = item.composability.providesTags;
                            const dotColor = hasSockets
                              ? 'var(--studio-socket)'
                              : tags.includes('STATE_LAYER')
                                ? 'var(--studio-danger)'
                                : tags.includes('OVERLAY_PANEL')
                                  ? 'var(--studio-warn)'
                                  : null;

                            return (
                              <div
                                key={item.type}
                                draggable
                                onDragStart={(e) => startDragComponent(e, item)}
                                onDragEnd={endDragComponent}
                                onClick={() => quickInsertBlock(item)}
                                onMouseEnter={(e) => {
                                  if (!isDragging) {
                                    setHoveredPreview({
                                      item,
                                      rect: e.currentTarget.getBoundingClientRect(),
                                    });
                                  }
                                }}
                                onMouseLeave={() =>
                                  setHoveredPreview((prev) =>
                                    prev?.item.type === item.type ? null : prev,
                                  )
                                }
                                className="group relative flex h-[102px] cursor-grab flex-col items-center justify-between overflow-hidden rounded-ui border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-1.5 pt-2 pb-1.5 text-center transition-colors hover:border-[var(--studio-accent)] hover:bg-[var(--studio-elevated)] active:cursor-grabbing"
                              >
                                {dotColor && (
                                  <span
                                    title={
                                      hasSockets
                                        ? '끼워 넣기 슬롯 지원'
                                        : tags.includes('STATE_LAYER')
                                          ? '상태 레이어 결합 가능'
                                          : '오버레이 결합 가능'
                                    }
                                    style={{ background: dotColor }}
                                    className="pointer-events-none absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full opacity-85"
                                  />
                                )}

                                <div className="flex flex-1 items-center justify-center">
                                  <MiniComponentGlyph type={item.type} category={item.category} />
                                </div>

                                <div className="w-full min-w-0">
                                  <div className="truncate text-ui-xs leading-[1.3] font-semibold text-[var(--studio-text)]">
                                    {shortName}
                                  </div>
                                  <div className="truncate text-ui-xs leading-[1.3] text-[var(--studio-text-muted)]">
                                    {item.koName.split('(')[0].trim()}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Tier 2: Live Rendered Preview Popover on Hover */}
              {hoveredPreview && !isDragging && (
                <HoverPreviewPopover
                  item={hoveredPreview.item}
                  anchorRect={hoveredPreview.rect}
                  tokenStyle={tokenStyle}
                  fidelity={designSystem.fidelity}
                />
              )}
            </div>
          )}

          {/* SUB-TAB 2: Saved Custom Sets */}
          {assetsSubTab === 'saved' && (
            <div className="flex-1 space-y-2 overflow-y-auto p-3">
              {customPrefabs.length === 0 ? (
                <div className="rounded-ui border border-dashed border-[var(--studio-border-strong)] p-4 text-center text-ui-sm text-[var(--studio-text-muted)]">
                  <Star className="mx-auto mb-2 h-7 w-7 text-[var(--studio-warn)] opacity-80" />
                  <div className="font-semibold text-[var(--studio-text)]">
                    저장된 세트가 없습니다
                  </div>
                  <p className="mt-1 text-ui-sm leading-relaxed">
                    캔버스에서 모듈을 조립한 뒤 우측 인스펙터의 <strong>내 세트 저장</strong>을
                    누르면 언제든 다시 꺼내 쓸 수 있습니다.
                  </p>
                </div>
              ) : (
                customPrefabs.map((prefab) => (
                  <div
                    key={prefab.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/x-modu-prefab', prefab.id);
                      e.dataTransfer.setData('application/x-blockspec-prefab', prefab.id);
                    }}
                    className="flex items-center justify-between rounded-ui border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2.5 transition hover:border-[var(--studio-component)]"
                  >
                    <div
                      className="min-w-0 flex-1 cursor-pointer"
                      onClick={() => {
                        const id = useStudioStore.getState().instantiatePrefab(prefab.id, 60, 60);
                        if (id) selectOnly(id);
                      }}
                    >
                      <div className="truncate text-ui-sm font-semibold text-[var(--studio-text)]">
                        {prefab.name}
                      </div>
                      <div className="font-mono text-ui-xs text-[var(--studio-text-muted)]">
                        {Object.keys(prefab.nodes).length}개 모듈 · {prefab.bounds.width}×
                        {prefab.bounds.height}
                      </div>
                    </div>
                    <button
                      type="button"
                      aria-label="저장 세트 삭제"
                      onClick={() => useStudioStore.getState().deletePrefab(prefab.id)}
                      className="rounded-[6px] p-1 text-[var(--studio-text-muted)] hover:bg-[var(--studio-danger-soft)] hover:text-[var(--studio-danger)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          )}

          {/* SUB-TAB 3: Starter Templates */}
          {assetsSubTab === 'templates' && (
            <div className="flex min-h-0 flex-1 flex-col">
              <div className="border-b border-[var(--studio-border)] p-3">
                <SearchInput
                  value={tplSearch}
                  onChange={(value) => {
                    setTplSearch(value);
                    setTplVisibleCount(30);
                  }}
                  placeholder={`템플릿 ${STARTER_TEMPLATES.length}종 검색…`}
                />
              </div>
              <div className="flex-1 space-y-2 overflow-y-auto p-3">
                {(() => {
                  const q = tplSearch.trim().toLowerCase();
                  const list = q
                    ? STARTER_TEMPLATES.filter((t) =>
                        `${t.koName} ${t.name} ${t.description} ${t.badge} ${(t.tags ?? []).join(' ')}`
                          .toLowerCase()
                          .includes(q),
                      )
                    : STARTER_TEMPLATES;
                  return (
                    <>
                      {list.slice(0, tplVisibleCount).map((tpl) => (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => {
                            useStudioStore.getState().loadTemplate(tpl.id);
                            useCanvasSessionStore.getState().selectOnly(null);
                            toast.success(`"${tpl.koName}" 스타터 템플릿을 불러왔습니다.`);
                          }}
                          className="flex w-full flex-col gap-1 rounded-ui border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2.5 text-left transition hover:border-[var(--studio-accent)]"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="flex min-w-0 items-center gap-1.5 text-ui-sm font-semibold text-[var(--studio-text)]">
                              <LayoutTemplate className="h-4 w-4 shrink-0 text-[var(--studio-accent)]" />
                              <span className="truncate">{tpl.koName}</span>
                            </span>
                            <span className="shrink-0 rounded-[6px] bg-[var(--studio-accent-soft)] px-1.5 py-0.5 font-mono text-ui-xs font-semibold text-[var(--studio-accent-text)]">
                              {tpl.badge}
                            </span>
                          </div>
                          <p className="line-clamp-2 text-ui-xs leading-snug text-[var(--studio-text-muted)]">
                            {tpl.description}
                          </p>
                        </button>
                      ))}
                      {list.length > tplVisibleCount && (
                        <button
                          type="button"
                          onClick={() => setTplVisibleCount((n) => n + 30)}
                          className="w-full rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] py-1.5 text-ui-sm font-semibold text-[var(--studio-text-secondary)] hover:border-[var(--studio-accent)] hover:text-[var(--studio-text)]"
                        >
                          더 보기 ({list.length - tplVisibleCount}종 남음)
                        </button>
                      )}
                    </>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
          MODE 2: SCREENS (ARTBOARDS) & HIERARCHICAL LAYER TREE
         ==================================================================== */}
      {leftTab === 'layers' && artboard && (
        <div className="flex min-h-0 flex-1 flex-col">
          {/* Collapsible Screens (Artboards) Section */}
          <div className="border-b border-[var(--studio-border)]">
            <div className="flex items-center justify-between px-2.5 py-1.5">
              <button
                type="button"
                onClick={() => setScreensExpanded((v) => !v)}
                className="flex items-center gap-1 text-ui-xs font-semibold text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]"
              >
                {screensExpanded ? (
                  <ChevronDown className="h-3.5 w-3.5" />
                ) : (
                  <ChevronRight className="h-3.5 w-3.5" />
                )}
                <span>화면 ({artboardList.length})</span>
              </button>

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => addArtboard('desktop')}
                  title="데스크톱 화면 추가 (1440px)"
                  aria-label="데스크톱 화면 추가"
                  className="rounded-[6px] p-1 text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                >
                  <Monitor className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => addArtboard('mobile')}
                  title="모바일 화면 추가 (390px)"
                  aria-label="모바일 화면 추가"
                  className="rounded-[6px] p-1 text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {screensExpanded && (
              <div className="max-h-36 space-y-0.5 overflow-y-auto px-2 pb-2">
                {artboardList.map((ab) => {
                  const isActive = ab.id === project.activeArtboardId;
                  return (
                    <div
                      key={ab.id}
                      onClick={() => setActiveArtboard(ab.id)}
                      className={`group flex h-8 cursor-pointer items-center justify-between gap-1.5 rounded-[8px] px-2 text-ui-sm transition ${
                        isActive
                          ? 'bg-[var(--studio-accent-soft)] font-medium text-[var(--studio-accent-text)]'
                          : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-1.5">
                        {ab.preset === 'mobile' ? (
                          <Smartphone className="h-3.5 w-3.5 shrink-0" />
                        ) : ab.preset === 'tablet' ? (
                          <Tablet className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <Monitor className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span className="truncate">{ab.name}</span>
                      </span>
                      <div className="flex shrink-0 items-center gap-1">
                        <span className="font-mono text-ui-xs opacity-65">
                          {ab.width}×{ab.height}
                        </span>
                        {artboardList.length > 1 && (
                          <button
                            type="button"
                            aria-label="화면 삭제"
                            onClick={(e) => {
                              e.stopPropagation();
                              deleteArtboard(ab.id);
                            }}
                            className="rounded-[6px] p-0.5 opacity-0 hover:bg-[var(--studio-danger-soft)] hover:text-[var(--studio-danger)] group-hover:opacity-100"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Layer Tree Header */}
          <div className="flex items-center justify-between border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-2.5 py-1 text-ui-xs text-[var(--studio-text-muted)]">
            <span>레이어 트리 (더블클릭 이름 변경)</span>
            <span className="font-mono">{Object.keys(artboard.nodes).length}</span>
          </div>

          {/* Layer Tree Body */}
          <div className="flex-1 space-y-0.5 overflow-y-auto p-1.5">
            {artboard.rootNodeIds.length === 0 ? (
              <div className="p-4 text-center text-ui-sm text-[var(--studio-text-muted)]">
                배치된 레이어가 없습니다
              </div>
            ) : (
              artboard.rootNodeIds
                .map((id) => artboard.nodes[id])
                .filter((n): n is SandboxNode => Boolean(n))
                .sort((a, b) => b.zIndex - a.zIndex)
                .map((node) => renderLayerNode(node, 0))
            )}
          </div>
        </div>
      )}
    </aside>
  );
}
