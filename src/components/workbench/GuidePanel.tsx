import { Check, ChevronDown, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import { Badge, Button, Chip, ChipRow } from '@/components/ui';
import { LazySectionThumbnail } from '@/components/workbench/LazyVisibleThumbnail';
import { detectVisualSections } from '@/engines/auto-apply/sectionStack';
import {
  easyText,
  GUIDE_KINDS,
  type GuideKindId,
  type GuideStep,
  inferGuideKind,
  loadGuideKind,
  roleOfNode,
  saveGuideKind,
} from '@/registry/easyLanguage';
import {
  SECTION_RECIPES,
  type SectionCategoryId,
  type SectionRecipe,
} from '@/registry/sections/sectionRecipes';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

const CANDIDATES_PER_STEP = 4;

interface GuidePanelProps {
  /** Opens the full section list filtered to one kind ("더 많은 모양 보기"). */
  onBrowseCategory: (category: SectionCategoryId) => void;
}

/**
 * "길 안내" — tells a beginner what to add next and puts it in the right place.
 * It reads the sections already on the page, ticks off the steps they cover, and for the
 * next missing step offers a few ready-made shapes. Clicking one inserts it at the position
 * the recommended order says it belongs, so "where does this go?" never comes up.
 */
export function GuidePanel({ onBrowseCategory }: GuidePanelProps) {
  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);

  const [kindId, setKindId] = useState<GuideKindId>(
    () => loadGuideKind(project.id) ?? inferGuideKind(artboard),
  );
  /** null → follow the next recommended step automatically */
  const [openStepId, setOpenStepId] = useState<string | null>(null);

  const kind = GUIDE_KINDS.find((k) => k.id === kindId) ?? GUIDE_KINDS[0];

  const { bands, bandStep } = useMemo(() => {
    const detected = artboard ? detectVisualSections(artboard) : [];
    const stepOfBand = detected.map((band) => {
      const nodes = band.nodeIds.map((id) => artboard?.nodes[id]).filter((n) => n !== undefined);
      const primary = artboard?.nodes[band.primaryNodeId];
      const role =
        (primary ? roleOfNode(primary) : null) ??
        nodes.map(roleOfNode).find((r) => r !== null) ??
        null;
      return role ? kind.steps.findIndex((s) => s.categories.includes(role)) : -1;
    });
    return { bands: detected, bandStep: stepOfBand };
  }, [artboard, kind]);

  if (!artboard) return null;

  const isMobile = artboard.preset === 'mobile';
  const doneBandOf = (stepIdx: number) => bands.find((b) => bandStep[b.index] === stepIdx);
  const nextIdx = kind.steps.findIndex((_, i) => !doneBandOf(i));
  const doneCount = kind.steps.filter((_, i) => doneBandOf(i)).length;
  const activeStepId = openStepId ?? (nextIdx >= 0 ? kind.steps[nextIdx].id : null);

  const candidatesFor = (step: GuideStep): SectionRecipe[] =>
    SECTION_RECIPES.filter((r) => {
      if (!step.categories.includes(r.category)) return false;
      const dev = r.preferredDevice ?? 'both';
      return dev === 'both' || dev === (isMobile ? 'mobile' : 'desktop');
    }).slice(0, CANDIDATES_PER_STEP);

  /** Position that keeps the recommended order: right after the last earlier-or-same step. */
  const insertIndexFor = (stepIdx: number): number | undefined => {
    let last = -1;
    for (const band of bands) {
      const s = bandStep[band.index];
      if (s !== -1 && s <= stepIdx) last = band.index;
    }
    if (last >= 0) return last + 1 >= bands.length ? undefined : last + 1;
    const firstLater = bands.find((b) => bandStep[b.index] > stepIdx);
    return firstLater ? firstLater.index : undefined;
  };

  const handleInsert = (stepIdx: number, recipe: SectionRecipe) => {
    const id = useStudioStore.getState().insertSectionRecipe(recipe.id, insertIndexFor(stepIdx));
    if (id) selectOnly(id);
    setOpenStepId(null);
    toast.success(`"${kind.steps[stepIdx].label}"을(를) 알맞은 자리에 넣었어요.`);
  };

  const changeKind = (next: GuideKindId) => {
    setKindId(next);
    setOpenStepId(null);
    saveGuideKind(project.id, next);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4">
      <div className="mb-1.5 text-ui-sm font-semibold text-[var(--studio-text-secondary)]">
        무엇을 만들고 있나요?
      </div>
      <ChipRow>
        {GUIDE_KINDS.map((k) => (
          <Chip key={k.id} selected={k.id === kindId} onClick={() => changeKind(k.id)}>
            {k.label}
          </Chip>
        ))}
      </ChipRow>

      <div className="mt-4 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--studio-elevated)]">
          <div
            className="h-full rounded-full bg-[var(--studio-success)] transition-[width] duration-300"
            style={{ width: `${(doneCount / kind.steps.length) * 100}%` }}
          />
        </div>
        <span className="text-ui-sm font-semibold text-[var(--studio-text-secondary)] tabular-nums">
          {doneCount} / {kind.steps.length}
        </span>
      </div>

      <ol className="mt-4 space-y-2">
        {kind.steps.map((step, i) => {
          const doneBand = doneBandOf(i);
          const isNext = i === nextIdx;
          const isOpen = step.id === activeStepId;
          const candidates = isOpen ? candidatesFor(step) : [];
          return (
            <li
              key={step.id}
              className={`rounded-card border ${
                isNext
                  ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)]'
                  : 'border-[var(--studio-border)] bg-[var(--studio-surface)]'
              }`}
            >
              <div className="flex items-start gap-3 p-3.5">
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-ui-sm font-bold ${
                    doneBand
                      ? 'bg-[var(--studio-success-soft)] text-[var(--studio-success)]'
                      : isNext
                        ? 'bg-[var(--studio-accent)] text-[var(--studio-on-accent)]'
                        : 'bg-[var(--studio-elevated)] text-[var(--studio-text-muted)]'
                  }`}
                >
                  {doneBand ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-ui-md font-semibold tracking-[-0.01em]">
                      {step.label}
                    </span>
                    {isNext && <Badge>다음 추천</Badge>}
                  </div>
                  <p className="mt-0.5 text-ui-sm text-[var(--studio-text-secondary)]">
                    {step.why}
                  </p>
                </div>
                {doneBand ? (
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => selectOnly(doneBand.primaryNodeId)}
                  >
                    보기
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant={isNext ? 'primary' : 'soft'}
                    aria-expanded={isOpen}
                    onClick={() => setOpenStepId(isOpen && !isNext ? null : step.id)}
                  >
                    {isOpen ? (
                      <ChevronDown className="h-3.5 w-3.5" strokeWidth={2.6} />
                    ) : (
                      <Plus className="h-3.5 w-3.5" strokeWidth={2.6} />
                    )}
                    고르기
                  </Button>
                )}
              </div>

              {isOpen && !doneBand && (
                <div className="border-t border-[var(--studio-border)] bg-[var(--studio-surface)] p-3">
                  {candidates.length === 0 ? (
                    <p className="p-2 text-ui-sm text-[var(--studio-text-muted)]">
                      이 화면 크기에 맞는 모양이 아직 없어요.
                    </p>
                  ) : (
                    <>
                      <p className="mb-2 px-0.5 text-ui-sm text-[var(--studio-text-secondary)]">
                        마음에 드는 모양을 누르면 알맞은 자리에 들어가요.
                      </p>
                      <div className="space-y-2">
                        {candidates.map((recipe) => (
                          <button
                            key={recipe.id}
                            type="button"
                            onClick={() => handleInsert(i, recipe)}
                            className="group block w-full overflow-hidden rounded-ui border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] text-left transition-colors hover:border-[var(--studio-accent)]"
                          >
                            <div aria-hidden="true" className="pointer-events-none">
                              <LazySectionThumbnail
                                recipe={recipe}
                                designSystem={project.designSystem}
                                artboardWidth={artboard.width}
                              />
                            </div>
                            <div className="flex items-center justify-between gap-2 px-3 py-2.5">
                              <span className="truncate text-ui-sm font-semibold">
                                {easyText(recipe.koName)}
                              </span>
                              <span className="shrink-0 text-ui-sm font-semibold text-[var(--studio-accent-text)] opacity-0 transition-opacity group-hover:opacity-100">
                                넣기
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="mt-2 w-full"
                        onClick={() => onBrowseCategory(step.categories[0])}
                      >
                        더 많은 모양 보기
                      </Button>
                    </>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {nextIdx === -1 && (
        <div className="mt-4 rounded-card bg-[var(--studio-success-soft)] p-4 text-ui-sm font-medium text-[var(--studio-success)]">
          필요한 부분을 모두 넣었어요. 이제 블록을 눌러 내 가게에 맞게 다듬어 보세요.
        </div>
      )}
    </div>
  );
}
