import { ArrowLeftRight, Building2, Check, Search, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { ComponentMiniPreview } from '@/components/workbench/ComponentMiniPreview';
import {
  getIndustryPackItems,
  getSwapAlternatives,
  INDUSTRY_PACKS,
} from '@/engines/swap/alternatives';
import {
  ALL_CATALOG_ITEMS,
  getCanonicalShortName,
  getCatalogItem,
  searchCatalog,
} from '@/registry/catalog';
import { buildDesignTokenCssVars } from '@/registry/themes/presets';
import { useStudioStore } from '@/store/useStudioStore';
import type { CatalogItem, SandboxNode } from '@/types/studio';

type SwapTab = 'same-role' | 'variants' | 'industries';

interface SwapAlternativesPanelProps {
  node: SandboxNode;
  compact?: boolean;
  onSwapped?: () => void;
}

/**
 * Reusable live visual UI/UX alternative picker used inside BOTH:
 * 1) RightInspectorPanel (always visible when clicking any canvas block)
 * 2) FloatingQuickBar "교체" popover (right above/below the clicked block)
 */
export function SwapAlternativesPanel({
  node,
  compact = false,
  onSwapped,
}: SwapAlternativesPanelProps) {
  const [tab, setTab] = useState<SwapTab>('same-role');
  const [keepSize, setKeepSize] = useState(true);
  const [industryId, setIndustryId] = useState<string>(INDUSTRY_PACKS[0].id);
  const [query, setQuery] = useState('');

  const designSystem = useStudioStore((s) => s.project.designSystem);
  const tokenStyle = useMemo(() => buildDesignTokenCssVars(designSystem), [designSystem]);

  const currentCatalog = getCatalogItem(node.componentType);
  const roleResult = useMemo(() => getSwapAlternatives(node.componentType), [node.componentType]);

  const displayedItems: CatalogItem[] = useMemo(() => {
    const trimmed = query.trim();
    if (trimmed) {
      return searchCatalog(trimmed)
        .filter((i) => i.type !== node.componentType)
        .slice(0, 16);
    }
    if (tab === 'industries') {
      return getIndustryPackItems(industryId).filter((i) => i.type !== node.componentType);
    }
    return roleResult.alternatives.slice(0, compact ? 10 : 12);
  }, [query, tab, industryId, roleResult.alternatives, node.componentType, compact]);

  const handleSwap = (target: CatalogItem) => {
    const prevName = currentCatalog?.koName ?? node.name;
    useStudioStore.getState().swapNodeComponent(node.id, target.type, { keepSize });
    toast.success(`"${prevName}" → "${target.koName}"(으)로 교체했습니다 (Ctrl+Z 되돌리기)`);
    onSwapped?.();
  };

  const handleVariantChange = (variantId: string, label: string) => {
    useStudioStore.getState().updateNode(node.id, (n) => {
      n.variant = variantId;
    });
    toast.success(`스타일 변형을 "${label}"(으)로 전환했습니다.`);
    onSwapped?.();
  };

  const previewW = compact ? 148 : 114;
  const previewH = compact ? 74 : 58;

  return (
    <div className="space-y-2">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1.5">
          <ArrowLeftRight className="h-4 w-4 shrink-0 text-[var(--studio-accent)]" />
          <span className="truncate text-ui-sm font-semibold text-[var(--studio-text)]">
            {roleResult.roleLabel}
          </span>
        </div>
        <label
          title="체크하면 현재 블록의 가로/세로 크기를 유지한 채 UI만 교체합니다"
          className="flex shrink-0 cursor-pointer items-center gap-1 text-ui-xs text-[var(--studio-text-secondary)]"
        >
          <input
            type="checkbox"
            checked={keepSize}
            onChange={(e) => setKeepSize(e.target.checked)}
            className="h-3.5 w-3.5 accent-[var(--studio-accent)]"
          />
          <span>크기 유지</span>
        </label>
      </div>

      {/* Mode Switcher Tabs: Same Role | Variants | Industries */}
      <div className="grid grid-cols-3 gap-0.5 rounded-[8px] bg-[var(--studio-surface-subtle)] p-0.5 text-ui-xs font-medium">
        <button
          type="button"
          onClick={() => {
            setTab('same-role');
            setQuery('');
          }}
          className={`flex items-center justify-center gap-1 whitespace-nowrap rounded-[8px] py-1 transition ${
            tab === 'same-role' && !query
              ? 'bg-[var(--studio-elevated)] text-[var(--studio-text)] shadow-xs'
              : 'text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" /> 같은 역할
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('variants');
            setQuery('');
          }}
          className={`whitespace-nowrap rounded-[8px] py-1 transition ${
            tab === 'variants' && !query
              ? 'bg-[var(--studio-elevated)] text-[var(--studio-text)] shadow-xs'
              : 'text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]'
          }`}
        >
          변형 ({currentCatalog?.variants.length ?? 1})
        </button>
        <button
          type="button"
          onClick={() => {
            setTab('industries');
            setQuery('');
          }}
          className={`flex items-center justify-center gap-1 whitespace-nowrap rounded-[8px] py-1 transition ${
            tab === 'industries' && !query
              ? 'bg-[var(--studio-elevated)] text-[var(--studio-text)] shadow-xs'
              : 'text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" /> 분야별 UI
        </button>
      </div>

      {/* Quick Search inside Swapper */}
      {tab !== 'variants' && (
        <div className="relative">
          <Search className="pointer-events-none absolute top-2 left-2 h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`${ALL_CATALOG_ITEMS.length}종 중 교체할 UI 검색 (예: 막대, 칸반, 병원, 항공...)`}
            className="h-8 w-full rounded-[8px] border border-transparent bg-[var(--studio-elevated)] pr-2 pl-7 text-ui-xs text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface-subtle)] focus:outline-none"
          />
        </div>
      )}

      {/* Industry Selector Pills when on "분야별 UI" tab */}
      {tab === 'industries' && !query && (
        <div className="flex gap-1 overflow-x-auto pb-0.5">
          {INDUSTRY_PACKS.map((pack) => (
            <button
              key={pack.id}
              type="button"
              onClick={() => setIndustryId(pack.id)}
              title={pack.description}
              className={`shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-ui-xs font-medium transition ${
                industryId === pack.id
                  ? 'bg-[var(--studio-accent)] text-white'
                  : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
              }`}
            >
              {pack.label}
            </button>
          ))}
        </div>
      )}

      {/* Variant 1-Click Switcher Tab */}
      {tab === 'variants' && !query ? (
        <div className="space-y-1.5">
          {currentCatalog && currentCatalog.variants.length > 1 ? (
            <div className="grid grid-cols-2 gap-1.5">
              {currentCatalog.variants.map((v) => {
                const active = node.variant === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => handleVariantChange(v.id, v.label)}
                    className={`flex items-center justify-between gap-1 rounded-[8px] border px-2.5 py-2 text-left text-ui-sm font-medium transition ${
                      active
                        ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]'
                        : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] text-[var(--studio-text)] hover:border-[var(--studio-border-strong)]'
                    }`}
                  >
                    <span className="truncate">{v.label}</span>
                    {active && <Check className="h-4 w-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="rounded-[8px] border border-dashed border-[var(--studio-border)] p-3 text-center text-ui-xs text-[var(--studio-text-muted)]">
              이 컴포넌트는 단일 변형입니다. <strong>[같은 역할]</strong> 또는{' '}
              <strong>[분야별 UI]</strong> 탭에서 다른 UI로 교체해 보세요.
            </div>
          )}
        </div>
      ) : (
        /* Live Miniature Preview Grid of Drop-In Alternatives */
        <div
          className={`grid grid-cols-2 gap-1.5 overflow-y-auto pr-0.5 ${
            compact ? 'max-h-[300px]' : 'max-h-[250px]'
          }`}
        >
          {displayedItems.length === 0 ? (
            <div className="col-span-2 py-6 text-center text-ui-sm text-[var(--studio-text-muted)]">
              일치하는 대체 UI가 없습니다.
            </div>
          ) : (
            displayedItems.map((item) => (
              <div
                key={item.type}
                role="button"
                tabIndex={0}
                onClick={() => handleSwap(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleSwap(item);
                  }
                }}
                title={`${item.koName} (${item.name}) — ${item.description}`}
                className="group flex cursor-pointer flex-col items-center gap-1 overflow-hidden rounded-ui border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-1.5 text-left transition hover:border-[var(--studio-accent)] hover:bg-[var(--studio-elevated)]"
              >
                <ComponentMiniPreview
                  item={item}
                  tokenStyle={tokenStyle}
                  fidelity={designSystem.fidelity}
                  boxWidth={previewW}
                  boxHeight={previewH}
                />
                <div className="w-full min-w-0 px-0.5">
                  <div className="truncate text-ui-xs font-semibold text-[var(--studio-text)] group-hover:text-[var(--studio-accent)]">
                    {getCanonicalShortName(item)}
                  </div>
                  <div className="truncate text-ui-xs text-[var(--studio-text-muted)]">
                    {item.koName.split('(')[0].trim()}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
