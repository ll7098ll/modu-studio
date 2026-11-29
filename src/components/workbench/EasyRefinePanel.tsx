import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowLeft,
  ChevronRight,
  Minus,
  MousePointerClick,
  Palette,
  Plus,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { Button, Chip, ChipRow, Field, IconButton, Segmented, Switch } from '@/components/ui';
import { RightInspectorPanel } from '@/components/workbench/RightInspectorPanel';
import { reflowArtboardSections } from '@/engines/auto-apply/sectionStack';
import { buildItemCountPropPatch, getItemCountControls } from '@/engines/sandbox/itemCount';
import { getCatalogItem } from '@/registry/catalog';
import { easyText } from '@/registry/easyLanguage';
import { getPartDefs, isPartHidden, withPartVisibility } from '@/registry/parts';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { NodeStyleOverride, SandboxNode } from '@/types/studio';

/* --------------------------------------------------------------------------
   The fine-tuning ladder for Easy mode:
     rung 1  one-row contextual bar (TopContextActionBar)
     rung 2  this panel — everyday words, three choices each, no numbers
     rung 3  "숫자로 정밀 조정" → the full Pro inspector, unchanged
   Every easy choice writes the same NodeStyleOverride / design dial the Pro
   inspector edits, so moving up a rung never loses or duplicates a setting.
   -------------------------------------------------------------------------- */

type Three = 'low' | 'mid' | 'high';

const RADIUS_PX: Record<Three, number | undefined> = { low: 0, mid: undefined, high: 20 };
const PADDING_PX: Record<Three, number | undefined> = { low: 8, mid: undefined, high: 22 };
const WEIGHT: Record<Three, NodeStyleOverride['fontWeight']> = { low: 400, mid: 600, high: 800 };

const ROUNDNESS_DIAL: Record<Three, number> = { low: 1, mid: 5, high: 9 };
const DENSITY_DIAL: Record<Three, number> = { low: 3, mid: 6, high: 9 };
const ELEVATION_DIAL: Record<Three, number> = { low: 0, mid: 3, high: 7 };

/** Which of three presets an exact value equals, or null when it was hand-tuned. */
function matchThree<T>(value: T, presets: Record<Three, T>): Three | null {
  return (['low', 'mid', 'high'] as const).find((k) => presets[k] === value) ?? null;
}

/** Nearest of three dial stops, so a value set in Pro mode still lights up a sensible choice. */
function nearestThree(value: number, presets: Record<Three, number>): Three {
  return (['low', 'mid', 'high'] as const).reduce((best, k) =>
    Math.abs(presets[k] - value) < Math.abs(presets[best] - value) ? k : best,
  );
}

function ColorRow({
  label,
  value,
  swatches,
  onPick,
}: {
  label: string;
  value: string | undefined;
  swatches: string[];
  onPick: (hex: string | undefined) => void;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="w-[68px] shrink-0 text-ui-sm text-[var(--studio-text-secondary)]">
        {label}
      </span>
      <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
        <button
          type="button"
          aria-pressed={value === undefined}
          onClick={() => onPick(undefined)}
          className={`h-7 rounded-full px-2.5 text-ui-xs font-semibold transition-colors ${
            value === undefined
              ? 'bg-[var(--studio-text)] text-[var(--studio-surface)]'
              : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
          }`}
        >
          자동
        </button>
        {swatches.map((hex) => (
          <button
            key={hex}
            type="button"
            title={hex}
            aria-label={`${label} ${hex}`}
            aria-pressed={value?.toLowerCase() === hex.toLowerCase()}
            onClick={() => onPick(hex)}
            className={`h-7 w-7 rounded-full border transition-transform hover:scale-110 ${
              value?.toLowerCase() === hex.toLowerCase()
                ? 'border-[var(--studio-accent)] ring-2 ring-[var(--studio-accent)] ring-offset-2 ring-offset-[var(--studio-surface)]'
                : 'border-black/15'
            }`}
            style={{ background: hex }}
          />
        ))}
        <label
          title="다른 색 직접 고르기"
          className="relative flex h-7 w-7 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-[var(--studio-border-strong)] text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]"
        >
          <Plus className="h-3.5 w-3.5" />
          <input
            type="color"
            value={value ?? '#888888'}
            onChange={(e) => onPick(e.target.value)}
            aria-label={`${label} 직접 고르기`}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
      </div>
    </div>
  );
}

function Section({ children }: { children: ReactNode }) {
  return <div className="space-y-5 border-b border-[var(--studio-border)] p-4">{children}</div>;
}

function LadderButton({ onClick }: { onClick: () => void }) {
  return (
    <div className="p-4">
      <button
        type="button"
        onClick={onClick}
        className="flex w-full items-center gap-3 rounded-card border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-3.5 text-left transition-colors hover:border-[var(--studio-accent)]"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-ui bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)]">
          <SlidersHorizontal className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-ui-md font-semibold">숫자로 정밀 조정</span>
          <span className="block text-ui-sm text-[var(--studio-text-secondary)]">
            위치, 크기, 글꼴을 px 단위로 맞춰요
          </span>
        </span>
        <ChevronRight className="h-5 w-5 shrink-0 text-[var(--studio-text-muted)]" />
      </button>
    </div>
  );
}

/* ------------------------------ Page level ------------------------------- */

function PageRefine({ onExact }: { onExact: () => void }) {
  const dials = useStudioStore((s) => s.project.designSystem.dials);
  const updateDials = useStudioStore((s) => s.updateDials);
  const setLeftTab = useCanvasSessionStore((s) => s.setLeftTab);
  const leftPanelOpen = useCanvasSessionStore((s) => s.leftPanelOpen);
  const toggleLeftPanel = useCanvasSessionStore((s) => s.toggleLeftPanel);

  return (
    <>
      <div className="border-b border-[var(--studio-border)] p-4">
        <h2 className="text-ui-lg font-bold tracking-[-0.02em]">페이지 전체 다듬기</h2>
        <p className="mt-1 text-ui-sm text-[var(--studio-text-secondary)]">
          여기서 고르면 모든 블록에 한 번에 적용돼요.
        </p>
        <div className="mt-3 flex items-start gap-2.5 rounded-ui bg-[var(--studio-surface-subtle)] p-3 text-ui-sm text-[var(--studio-text-secondary)]">
          <MousePointerClick className="mt-0.5 h-4 w-4 shrink-0 text-[var(--studio-accent)]" />
          블록 하나만 바꾸고 싶으면 화면에서 그 블록을 눌러 주세요.
        </div>
      </div>

      <Section>
        <Field label="모서리">
          <Segmented
            label="모서리"
            value={nearestThree(dials.roundness, ROUNDNESS_DIAL)}
            options={[
              { value: 'low', label: '각지게' },
              { value: 'mid', label: '보통' },
              { value: 'high', label: '둥글게' },
            ]}
            onChange={(v) => updateDials({ roundness: ROUNDNESS_DIAL[v] })}
          />
        </Field>
        <Field label="여백">
          <Segmented
            label="여백"
            value={nearestThree(dials.density, DENSITY_DIAL)}
            options={[
              { value: 'low', label: '넉넉하게' },
              { value: 'mid', label: '보통' },
              { value: 'high', label: '촘촘하게' },
            ]}
            onChange={(v) => updateDials({ density: DENSITY_DIAL[v] })}
          />
        </Field>
        <Field label="그림자">
          <Segmented
            label="그림자"
            value={nearestThree(dials.elevation, ELEVATION_DIAL)}
            options={[
              { value: 'low', label: '없이' },
              { value: 'mid', label: '은은하게' },
              { value: 'high', label: '또렷하게' },
            ]}
            onChange={(v) => updateDials({ elevation: ELEVATION_DIAL[v] })}
          />
        </Field>
        <Button
          className="w-full"
          onClick={() => {
            setLeftTab('styles');
            if (!leftPanelOpen) toggleLeftPanel();
          }}
        >
          <Palette className="h-4 w-4 text-[var(--studio-accent)]" />
          색과 글꼴 분위기 바꾸기
        </Button>
      </Section>

      <LadderButton onClick={onExact} />
    </>
  );
}

/* ------------------------------ Block level ------------------------------ */

function BlockRefine({ nodes, onExact }: { nodes: SandboxNode[]; onExact: () => void }) {
  const palette = useStudioStore((s) => s.project.designSystem.palette);
  const artboardWidth = useStudioStore(
    (s) => s.project.artboards[s.project.activeArtboardId]?.width ?? 1280,
  );
  const updateNodeStyle = useStudioStore((s) => s.updateNodeStyle);
  const resetNodeStyle = useStudioStore((s) => s.resetNodeStyle);

  const ids = nodes.map((n) => n.id);
  const single = nodes.length === 1 ? nodes[0] : null;
  const style = single?.styleOverride ?? {};
  const catalog = single ? getCatalogItem(single.componentType) : null;
  const counts = single ? getItemCountControls(single) : [];
  const parts = single ? getPartDefs(single) : [];
  const hasOverride = nodes.some((n) => n.styleOverride && Object.keys(n.styleOverride).length > 0);

  const patch = (p: Partial<NodeStyleOverride>) => updateNodeStyle(ids, p);

  // Theme colors first (they always fit the page), then a few neutral and vivid extras
  const swatches = Array.from(
    new Set(
      [
        palette.accent,
        palette.textPrimary,
        palette.surface,
        palette.surfaceMuted,
        '#0f172a',
        '#ffffff',
        '#2563eb',
        '#059669',
        '#d97706',
        '#dc2626',
        '#7c3aed',
      ].map((c) => c.toLowerCase()),
    ),
  ).slice(0, 10);

  const isFullWidth = single ? single.bounds.width >= artboardWidth * 0.86 : false;

  /** Step the block size by ~12%. Full-width sections change height only, then the page re-stacks. */
  const stepSize = (direction: 1 | -1) => {
    if (!single) return;
    const factor = direction === 1 ? 1.12 : 1 / 1.12;
    const min = catalog?.minSize ?? { width: 40, height: 24 };
    useStudioStore.getState().applyProjectMutation(direction === 1 ? '크게' : '작게', (draft) => {
      const ab = draft.artboards[draft.activeArtboardId];
      const target = ab?.nodes[single.id];
      if (!ab || !target) return;
      const nextHeight = Math.max(min.height, Math.round(target.bounds.height * factor));
      if (isFullWidth) {
        target.bounds.height = nextHeight;
        reflowArtboardSections(ab);
      } else {
        const nextWidth = Math.min(
          ab.width - target.bounds.x,
          Math.max(min.width, Math.round(target.bounds.width * factor)),
        );
        target.bounds.width = nextWidth;
        target.bounds.height = nextHeight;
      }
    });
  };

  const stepCount = (specId: string, next: number) => {
    if (!single) return;
    const propPatch = buildItemCountPropPatch(single, specId, next);
    if (propPatch) useStudioStore.getState().updateNodeProps(single.id, propPatch);
  };

  const easyName = single ? easyText(single.name) : `블록 ${nodes.length}개`;

  return (
    <>
      <div className="border-b border-[var(--studio-border)] p-4">
        <div className="text-ui-xs font-semibold text-[var(--studio-accent-text)]">선택한 블록</div>
        <h2 className="mt-0.5 text-ui-lg font-bold tracking-[-0.02em]">{easyName}</h2>
        {single && easyName !== single.name && (
          <p className="mt-0.5 text-ui-xs text-[var(--studio-text-muted)]">
            전문 용어: {single.name}
          </p>
        )}
        {catalog && (
          <p className="mt-1.5 text-ui-sm text-[var(--studio-text-secondary)]">
            {easyText(catalog.description.split('(')[0].trim())}
          </p>
        )}
        {!single && (
          <p className="mt-1.5 text-ui-sm text-[var(--studio-text-secondary)]">
            고른 블록 모두에 같은 색과 모양이 적용돼요.
          </p>
        )}
      </div>

      {single && parts.length > 0 && (
        <Section>
          <Field label="들어 있는 것" hint="필요 없는 건 꺼 두세요">
            <div className="-mx-3">
              {parts.map((part) => (
                <Switch
                  key={part.id}
                  label={part.label}
                  checked={!isPartHidden(single, part.id)}
                  onChange={(visible) =>
                    useStudioStore.getState().updateNodeProps(single.id, {
                      hiddenParts: withPartVisibility(single, part.id, visible),
                    })
                  }
                />
              ))}
            </div>
          </Field>
        </Section>
      )}

      {single && ((catalog?.variants.length ?? 0) > 1 || counts.length > 0) && (
        <Section>
          {catalog && catalog.variants.length > 1 && (
            <Field label="모양" hint="글자는 그대로 남아요">
              <ChipRow wrap>
                {catalog.variants.map((v) => (
                  <Chip
                    key={v.id}
                    selected={single.variant === v.id}
                    onClick={() =>
                      useStudioStore.getState().updateNode(
                        single.id,
                        (n) => {
                          n.variant = v.id;
                        },
                        '모양 바꾸기',
                      )
                    }
                  >
                    {easyText(v.label)}
                  </Chip>
                ))}
              </ChipRow>
            </Field>
          )}
          {counts.length > 0 && (
            <Field label="개수">
              <div className="space-y-2">
                {counts.map((c) => (
                  <div key={c.spec.id} className="flex items-center justify-between gap-3">
                    <span className="text-ui-sm text-[var(--studio-text-secondary)]">
                      {easyText(c.spec.label)}
                    </span>
                    <div className="flex h-9 items-center rounded-ui border border-[var(--studio-border-strong)]">
                      <IconButton
                        size="sm"
                        label="하나 줄이기"
                        disabled={c.count <= c.spec.min}
                        onClick={() => stepCount(c.spec.id, c.count - 1)}
                      >
                        <Minus className="h-4 w-4" />
                      </IconButton>
                      <span className="min-w-[28px] text-center text-ui-md font-bold tabular-nums">
                        {c.count}
                      </span>
                      <IconButton
                        size="sm"
                        label="하나 늘리기"
                        disabled={c.count >= c.spec.max}
                        onClick={() => stepCount(c.spec.id, c.count + 1)}
                      >
                        <Plus className="h-4 w-4" />
                      </IconButton>
                    </div>
                  </div>
                ))}
              </div>
            </Field>
          )}
        </Section>
      )}

      <Section>
        <Field label="색" hint="자동은 페이지 분위기를 따라가요">
          <div className="space-y-2.5">
            <ColorRow
              label="포인트"
              value={style.accentColor}
              swatches={swatches}
              onPick={(hex) => patch({ accentColor: hex })}
            />
            <ColorRow
              label="바탕"
              value={style.backgroundColor}
              swatches={swatches}
              onPick={(hex) => patch({ backgroundColor: hex })}
            />
            <ColorRow
              label="글자"
              value={style.textColor}
              swatches={swatches}
              onPick={(hex) => patch({ textColor: hex })}
            />
          </div>
        </Field>
      </Section>

      <Section>
        {single && (
          <Field
            label={isFullWidth ? '높이' : '크기'}
            hint={isFullWidth ? '아래 블록은 알아서 밀려요' : undefined}
          >
            <div className="flex gap-2">
              <Button className="flex-1" onClick={() => stepSize(-1)}>
                <Minus className="h-4 w-4" />
                {isFullWidth ? '더 낮게' : '더 작게'}
              </Button>
              <Button className="flex-1" onClick={() => stepSize(1)}>
                <Plus className="h-4 w-4" />
                {isFullWidth ? '더 높게' : '더 크게'}
              </Button>
            </div>
          </Field>
        )}
        <Field label="모서리">
          <Segmented
            label="모서리"
            value={matchThree(style.borderRadius, RADIUS_PX)}
            options={[
              { value: 'low', label: '각지게' },
              { value: 'mid', label: '보통' },
              { value: 'high', label: '둥글게' },
            ]}
            onChange={(v) => patch({ borderRadius: RADIUS_PX[v] })}
          />
        </Field>
        <Field label="안쪽 여백">
          <Segmented
            label="안쪽 여백"
            value={matchThree(style.padding, PADDING_PX)}
            options={[
              { value: 'low', label: '좁게' },
              { value: 'mid', label: '보통' },
              { value: 'high', label: '넓게' },
            ]}
            onChange={(v) => patch({ padding: PADDING_PX[v] })}
          />
        </Field>
        <Field label="글자 굵기">
          <Segmented
            label="글자 굵기"
            value={style.fontWeight === undefined ? null : matchThree(style.fontWeight, WEIGHT)}
            options={[
              { value: 'low', label: '가늘게' },
              { value: 'mid', label: '굵게' },
              { value: 'high', label: '아주 굵게' },
            ]}
            onChange={(v) => patch({ fontWeight: WEIGHT[v] })}
          />
        </Field>
        <Field label="글자 정렬">
          <div className="flex gap-2">
            {(
              [
                ['left', '왼쪽', AlignLeft],
                ['center', '가운데', AlignCenter],
                ['right', '오른쪽', AlignRight],
              ] as const
            ).map(([align, label, Icon]) => (
              <Button
                key={align}
                className="flex-1 px-2"
                active={style.textAlign === align}
                onClick={() => patch({ textAlign: style.textAlign === align ? undefined : align })}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Button>
            ))}
          </div>
        </Field>
        <Button
          className="w-full"
          variant="ghost"
          disabled={!hasOverride}
          onClick={() => resetNodeStyle(ids)}
        >
          <RotateCcw className="h-4 w-4" />
          색과 모양을 처음대로 되돌리기
        </Button>
      </Section>

      <LadderButton onClick={onExact} />
    </>
  );
}

/* --------------------------------- Dock ---------------------------------- */

/**
 * Right-hand panel in Easy mode ("세부 조정").
 * Starts on the easy rung; "숫자로 정밀 조정" swaps in the untouched Pro inspector.
 */
export function EasyRefinePanel() {
  const [exact, setExact] = useState(false);
  const artboard = useStudioStore((s) => s.project.artboards[s.project.activeArtboardId]);
  const selectedIds = useCanvasSessionStore((s) => s.selectedIds);

  if (exact) {
    return (
      <div className="flex h-full flex-col bg-[var(--studio-surface)]">
        <div className="flex h-12 shrink-0 items-center gap-1 border-b border-[var(--studio-border)] px-2">
          <Button variant="ghost" size="sm" onClick={() => setExact(false)}>
            <ArrowLeft className="h-4 w-4" />
            쉬운 조정으로
          </Button>
          <span className="ml-auto pr-2 text-ui-xs text-[var(--studio-text-muted)]">
            숫자로 정밀 조정
          </span>
        </div>
        <div className="min-h-0 flex-1">
          <RightInspectorPanel />
        </div>
      </div>
    );
  }

  const nodes = artboard
    ? selectedIds.map((id) => artboard.nodes[id]).filter((n): n is SandboxNode => Boolean(n))
    : [];

  return (
    <aside className="h-full overflow-y-auto border-l border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)]">
      {nodes.length > 0 ? (
        <BlockRefine nodes={nodes} onExact={() => setExact(true)} />
      ) : (
        <PageRefine onExact={() => setExact(true)} />
      )}
    </aside>
  );
}
