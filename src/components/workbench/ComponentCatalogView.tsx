import { Layers, Plus, Search, Sparkles, X } from 'lucide-react';
import { type CSSProperties, useEffect, useMemo, useRef, useState } from 'react';
import { getIndustryPackItems, INDUSTRY_PACKS } from '@/engines/swap/alternatives';
import {
  ALL_CATALOG_ITEMS,
  CATALOG_CATEGORIES,
  CATALOG_SUPER_GROUPS,
  getCanonicalShortName,
  SHADCN_PRIMITIVE_CATALOG,
  SHADCN_SPEC_BY_TYPE,
  searchCatalog,
} from '@/registry/catalog';
import { buildDesignTokenCssVars } from '@/registry/themes/presets';
import type {
  CatalogCategory,
  CatalogItem,
  CatalogSuperGroup,
  DesignSystemConfig,
} from '@/types/studio';
import { ComponentMiniPreview } from './ComponentMiniPreview';

interface ComponentCatalogViewProps {
  designSystem: DesignSystemConfig;
  onPrimaryAction: (item: CatalogItem) => void;
  primaryActionLabel: string;
  onInspectItem?: (item: CatalogItem) => void;
  autoFocusSearch?: boolean;
  /** True inside the fixed-height modal; false on the full scrolling page. */
  contained?: boolean;
}

export function ComponentCatalogView({
  designSystem,
  onPrimaryAction,
  primaryActionLabel,
  onInspectItem,
  autoFocusSearch = false,
  contained = false,
}: ComponentCatalogViewProps) {
  const [query, setQuery] = useState('');
  const [shadcnOnly, setShadcnOnly] = useState(true);
  const [industryPackId, setIndustryPackId] = useState<string | null>(null);
  const [superGroup, setSuperGroup] = useState<CatalogSuperGroup | 'all'>('all');
  const [category, setCategory] = useState<CatalogCategory | 'all'>('all');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (autoFocusSearch) searchInputRef.current?.focus();
  }, [autoFocusSearch]);

  const tokenStyle = useMemo(
    () => buildDesignTokenCssVars(designSystem) as CSSProperties,
    [designSystem],
  );

  const filteredItems = useMemo(() => {
    if (industryPackId) {
      return searchCatalog(query, 'all', 'all', getIndustryPackItems(industryPackId));
    }
    if (shadcnOnly) {
      return searchCatalog(query, 'all', 'all', SHADCN_PRIMITIVE_CATALOG);
    }
    return searchCatalog(query, category, superGroup);
  }, [query, industryPackId, shadcnOnly, category, superGroup]);

  const categoryCounts = useMemo(() => {
    const map = new Map<CatalogCategory, number>();
    for (const item of ALL_CATALOG_ITEMS) {
      map.set(item.category, (map.get(item.category) ?? 0) + 1);
    }
    return map;
  }, []);

  return (
    <div
      className={`flex ${contained ? 'min-h-0 flex-1' : 'flex-col gap-6 lg:flex-row lg:items-start'}`}
    >
      {/* Left Category Navigation */}
      <nav
        aria-label="컴포넌트 카테고리"
        className={
          contained
            ? 'w-64 shrink-0 overflow-y-auto border-r border-[var(--studio-border)] bg-[var(--studio-surface)] p-3 text-ui-sm'
            : 'w-full shrink-0 rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-3 text-ui-sm lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:w-64 lg:overflow-y-auto'
        }
      >
        <div className="mb-3 space-y-1.5">
          <button
            type="button"
            onClick={() => {
              setIndustryPackId(null);
              setShadcnOnly(true);
              setSuperGroup('all');
              setCategory('all');
            }}
            className={`flex w-full items-center justify-between rounded-ui px-4 py-3 font-semibold transition ${
              shadcnOnly && !industryPackId
                ? 'bg-[var(--studio-accent)] text-white'
                : 'bg-[var(--studio-elevated)] text-[var(--studio-text)] hover:bg-[var(--studio-hover)]'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Layers className="h-4 w-4" /> shadcn/ui 기본 요소
            </span>
            <span className="font-mono text-ui-xs opacity-90">
              {SHADCN_PRIMITIVE_CATALOG.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setIndustryPackId(null);
              setShadcnOnly(false);
              setSuperGroup('all');
              setCategory('all');
            }}
            className={`flex w-full items-center justify-between rounded-ui px-4 py-3 font-semibold transition ${
              !shadcnOnly && !industryPackId && superGroup === 'all' && category === 'all'
                ? 'bg-[var(--studio-accent)] text-white'
                : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
            }`}
          >
            <span>전체 컴포넌트 보기</span>
            <span className="font-mono text-ui-xs opacity-85">{ALL_CATALOG_ITEMS.length}</span>
          </button>
        </div>

        <div className="space-y-3">
          {CATALOG_SUPER_GROUPS.map((grp) => {
            const grpCount = grp.categories.reduce(
              (acc, cid) => acc + (categoryCounts.get(cid) ?? 0),
              0,
            );
            const grpActive =
              !shadcnOnly && !industryPackId && superGroup === grp.id && category === 'all';
            return (
              <div key={grp.id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setIndustryPackId(null);
                    setShadcnOnly(false);
                    setSuperGroup(grp.id);
                    setCategory('all');
                  }}
                  className={`flex w-full items-center justify-between rounded-[8px] px-2.5 py-1.5 text-left text-ui-sm font-bold transition ${
                    grpActive
                      ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)] ring-1 ring-[var(--studio-accent)]/50'
                      : 'text-[var(--studio-text)] hover:bg-[var(--studio-hover)]'
                  }`}
                >
                  <span className="truncate">{grp.koName}</span>
                  <span className="font-mono text-ui-xs text-[var(--studio-text-muted)]">
                    {grpCount}
                  </span>
                </button>

                <div className="space-y-0.5 pl-2">
                  {grp.categories.map((catId) => {
                    const cat = CATALOG_CATEGORIES.find((c) => c.id === catId);
                    if (!cat) return null;
                    const active = !shadcnOnly && !industryPackId && category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => {
                          setIndustryPackId(null);
                          setShadcnOnly(false);
                          setSuperGroup(grp.id);
                          setCategory(cat.id);
                        }}
                        className={`flex w-full items-center justify-between gap-2 rounded-[8px] px-2.5 py-1.5 text-left transition ${
                          active
                            ? 'bg-[var(--studio-accent)] text-white'
                            : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className="h-2 w-2 shrink-0 rounded-full"
                            style={{ background: cat.accentColor }}
                          />
                          <div className="min-w-0">
                            <div className="truncate text-ui-sm font-medium">{cat.koName}</div>
                            <div
                              className={`truncate font-mono text-ui-xs ${
                                active ? 'text-white/80' : 'text-[var(--studio-text-muted)]'
                              }`}
                            >
                              {cat.name}
                            </div>
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-ui-xs opacity-75">
                          {categoryCounts.get(cat.id) ?? 0}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </nav>

      {/* Right Main Grid */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div
          className={`space-y-2 border-[var(--studio-border)] ${
            contained
              ? 'border-b bg-[var(--studio-surface-subtle)] px-5 py-3'
              : 'mb-5 rounded-[12px] border bg-[var(--studio-surface)] p-4'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative min-w-[240px] max-w-md flex-1">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[var(--studio-text-muted)]" />
              <input
                ref={searchInputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="shadcn/ui · 분야별 UI 검색 (예: Button, 병원, 항공권, 호가창, 퀴즈, ㅊㅌ...)"
                aria-label="컴포넌트 검색"
                className="w-full rounded-ui border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] py-2 pr-8 pl-9 text-ui-sm text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:border-[var(--studio-accent)] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="검색어 지우기"
                  className="absolute top-2 right-2.5 rounded-[6px] p-0.5 text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-2 text-ui-sm text-[var(--studio-text-secondary)]">
              <Sparkles className="h-4 w-4 text-[var(--studio-accent)]" />
              <span>
                검색 결과{' '}
                <strong className="font-mono text-[var(--studio-text)]">
                  {filteredItems.length}
                </strong>
                개
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
            <span className="shrink-0 text-ui-xs font-semibold text-[var(--studio-text-muted)]">
              분야별 팩:
            </span>
            {INDUSTRY_PACKS.map((pack) => {
              const active = industryPackId === pack.id;
              return (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => {
                    setIndustryPackId(active ? null : pack.id);
                    if (!active) setShadcnOnly(false);
                  }}
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-ui-xs font-medium transition ${
                    active
                      ? 'bg-[var(--studio-accent)] text-white'
                      : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
                  }`}
                >
                  {pack.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className={contained ? 'flex-1 overflow-y-auto p-5' : ''}>
          {filteredItems.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center gap-2 rounded-[12px] border border-dashed border-[var(--studio-border-strong)] text-center text-[var(--studio-text-muted)]">
              <div className="text-ui-md font-semibold text-[var(--studio-text)]">
                일치하는 컴포넌트가 없습니다
              </div>
              <p className="text-ui-sm">
                다른 검색어를 입력하거나 좌측에서 [전체 컴포넌트 보기]를 선택해 보세요.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredItems.map((item) => {
                const cat = CATALOG_CATEGORIES.find((c) => c.id === item.category);
                const isShadcn = SHADCN_SPEC_BY_TYPE.has(item.type);
                const hasSockets = (item.composability.sockets?.length ?? 0) > 0;
                return (
                  <div
                    key={item.type}
                    className="group flex flex-col justify-between rounded-card border border-[var(--studio-border)] bg-[var(--studio-surface)] p-3 transition hover:border-[var(--studio-border-strong)]"
                  >
                    <div>
                      <div className="mb-2.5 flex justify-center">
                        <ComponentMiniPreview
                          item={item}
                          tokenStyle={tokenStyle}
                          fidelity={designSystem.fidelity}
                          boxWidth={268}
                          boxHeight={128}
                        />
                      </div>

                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-ui-sm font-bold text-[var(--studio-text)]">
                              {getCanonicalShortName(item)}
                            </span>
                            {isShadcn && (
                              <span className="shrink-0 rounded-[6px] bg-[var(--studio-accent-soft)] px-1 py-0.5 font-mono text-ui-xs font-semibold text-[var(--studio-accent-text)]">
                                shadcn
                              </span>
                            )}
                          </div>
                          <div className="truncate text-ui-xs text-[var(--studio-text-secondary)]">
                            {item.koName}
                          </div>
                        </div>
                        {cat && (
                          <span
                            className="shrink-0 rounded-[6px] px-1.5 py-0.5 text-ui-xs font-semibold"
                            style={{
                              background: `${cat.accentColor}22`,
                              color: cat.accentColor,
                            }}
                          >
                            {cat.koName.split(' ')[0]}
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 line-clamp-2 text-ui-sm leading-snug text-[var(--studio-text-muted)]">
                        {item.description}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center gap-1 text-ui-xs">
                        <span className="rounded-[6px] bg-[var(--studio-elevated)] px-1.5 py-0.5 font-mono text-[var(--studio-text-secondary)]">
                          {item.defaultSize.width}×{item.defaultSize.height}
                        </span>
                        {hasSockets && (
                          <span className="rounded-[6px] bg-[var(--studio-socket-soft)] px-1.5 py-0.5 font-semibold text-[var(--studio-socket)]">
                            소켓 결합
                          </span>
                        )}
                        {item.composability.providesTags.includes('OVERLAY_PANEL') && (
                          <span className="rounded-[6px] bg-[var(--studio-warn-soft)] px-1.5 py-0.5 font-semibold text-[var(--studio-warn)]">
                            오버레이
                          </span>
                        )}
                        {item.composability.providesTags.includes('STATE_LAYER') && (
                          <span className="rounded-[6px] bg-[var(--studio-danger-soft)] px-1.5 py-0.5 font-semibold text-[var(--studio-danger)]">
                            상태 적층
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onPrimaryAction(item)}
                        className="flex flex-1 items-center justify-center gap-1.5 rounded-ui bg-[var(--studio-accent)] py-1.5 text-ui-sm font-bold text-white transition hover:bg-[var(--studio-accent-hover)]"
                      >
                        <Plus className="h-4 w-4" /> {primaryActionLabel}
                      </button>
                      {onInspectItem && (
                        <button
                          type="button"
                          onClick={() => onInspectItem(item)}
                          className="rounded-ui border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-2.5 py-1.5 text-ui-sm font-semibold text-[var(--studio-text-secondary)] transition hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                        >
                          상세
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
