import {
  ArrowDown,
  ArrowUp,
  Check,
  ChevronDown,
  Eye,
  MousePointerClick,
  Palette,
  Pencil,
  Plus,
  Redo2,
  Trash2,
  Type,
  Undo2,
  X,
} from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { ModuLogoMark } from '@/components/brand/ModuLogo';
import { Badge, Button, Field, IconButton, Segmented, Switch } from '@/components/ui';
import {
  createInitialPage,
  GROUP_ORDER,
  insertInOrder,
  MOODS,
  matchPreset,
  type PageState,
  padPresetValue,
  SECTION_DEFS,
  SECTION_ORDER,
  type SectionKind,
  type SectionState,
  type StepPreset,
  type Tone,
  titlePresetValue,
} from '@/lab/model';
import { RenderSection, TemplateEditContext } from '@/lab/TemplateSections';
import '@/lab/lab.css';

const ARTBOARD_WIDTH = 1280;

type LeftTab = 'guide' | 'blocks' | 'mood';

interface History {
  past: PageState[];
  present: PageState;
  future: PageState[];
}

const STEP_OPTIONS: Array<{ value: StepPreset; label: string }> = [
  { value: 'small', label: '작게' },
  { value: 'normal', label: '보통' },
  { value: 'large', label: '크게' },
];

const PAD_OPTIONS: Array<{ value: StepPreset; label: string }> = [
  { value: 'small', label: '좁게' },
  { value: 'normal', label: '보통' },
  { value: 'large', label: '넓게' },
];

const TONE_OPTIONS: Array<{ value: Tone; label: string }> = [
  { value: 'light', label: '밝게' },
  { value: 'tint', label: '은은하게' },
  { value: 'dark', label: '진하게' },
];

/** Scale a fixed-width artboard down to the available width and report its scaled height. */
function useFitScale(designWidth: number) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    const measure = () => {
      setScale(Math.min(1, outer.clientWidth / designWidth));
      setHeight(inner.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(outer);
    ro.observe(inner);
    return () => ro.disconnect();
  }, [designWidth]);

  return { outerRef, innerRef, scale, height };
}

/* ------------------------------ Top bar --------------------------------- */

const FLOW_STEPS = ['고르기', '조립하기', '다듬기', '내보내기'];

function FlowSteps({ current }: { current: number }) {
  return (
    <ol className="hidden items-center gap-1 xl:flex" aria-label="만드는 순서">
      {FLOW_STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <li
            key={label}
            className="flex items-center gap-1"
            aria-current={active ? 'step' : undefined}
          >
            {i > 0 && <span className="mx-1 h-px w-5 bg-[var(--n-line-strong)]" />}
            <span
              className={`flex h-8 items-center gap-2 rounded-full pr-3 pl-1.5 text-[13.5px] font-semibold ${
                active
                  ? 'bg-[var(--n-accent-soft)] text-[var(--n-accent-ink)]'
                  : 'text-[var(--n-ink-3)]'
              } ${done ? 'text-[var(--n-ink-2)]' : ''}`}
            >
              <span
                className={`flex h-[22px] w-[22px] items-center justify-center rounded-full text-[12px] ${
                  active
                    ? 'bg-[var(--n-accent)] text-white'
                    : done
                      ? 'bg-[var(--n-ok-soft)] text-[var(--n-ok)]'
                      : 'bg-[var(--n-canvas)] text-[var(--n-ink-3)]'
                }`}
              >
                {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
              </span>
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/* --------------------------- Left: guide tab ----------------------------- */

interface GuideProps {
  page: PageState;
  onAdd: (kind: SectionKind) => void;
  onFocus: (id: string) => void;
}

function GuidePanel({ page, onAdd, onFocus }: GuideProps) {
  const present = new Set(page.sections.map((s) => s.kind));
  const nextKind = SECTION_ORDER.find((k) => !present.has(k)) ?? null;
  const done = SECTION_ORDER.filter((k) => present.has(k)).length;
  const total = SECTION_ORDER.length;

  return (
    <div className="p-5">
      <h2 className="text-[17px] font-bold tracking-[-0.02em]">위에서부터 차례로 채워 보세요</h2>
      <p className="mt-1.5 text-[13.5px] text-[var(--n-ink-2)]">
        가게 소개 페이지에 필요한 블록을 순서대로 알려 드려요. 넣을 자리는 알아서 맞춰집니다.
      </p>

      <div className="mt-4 flex items-center gap-3">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--n-canvas)]">
          <div
            className="h-full rounded-full bg-[var(--n-ok)] transition-[width] duration-300"
            style={{ width: `${(done / total) * 100}%` }}
          />
        </div>
        <span className="text-[13px] font-semibold text-[var(--n-ink-2)] tabular-nums">
          {done} / {total}
        </span>
      </div>

      <ol className="mt-4 space-y-2">
        {SECTION_ORDER.map((kind, i) => {
          const def = SECTION_DEFS[kind];
          const isDone = present.has(kind);
          const isNext = kind === nextKind;
          return (
            <li
              key={kind}
              className={`flex items-start gap-3 rounded-[14px] border p-3.5 ${
                isNext
                  ? 'border-[var(--n-accent)] bg-[var(--n-accent-soft)]'
                  : 'border-[var(--n-line)] bg-[var(--n-surface)]'
              }`}
            >
              <span
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
                  isDone
                    ? 'bg-[var(--n-ok-soft)] text-[var(--n-ok)]'
                    : isNext
                      ? 'bg-[var(--n-accent)] text-white'
                      : 'bg-[var(--n-canvas)] text-[var(--n-ink-3)]'
                }`}
              >
                {isDone ? <Check className="h-4 w-4" strokeWidth={3} /> : i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[15px] font-semibold tracking-[-0.01em]">
                    {def.easyName}
                  </span>
                  {isNext && <Badge>다음 추천</Badge>}
                </div>
                <p className="mt-0.5 text-[13px] leading-[1.5] text-[var(--n-ink-2)]">{def.why}</p>
              </div>
              {isDone ? (
                <Button size="sm" variant="ghost" onClick={() => onFocus(kind)}>
                  보기
                </Button>
              ) : (
                <Button size="sm" variant={isNext ? 'primary' : 'soft'} onClick={() => onAdd(kind)}>
                  <Plus className="h-3.5 w-3.5" strokeWidth={2.6} />
                  넣기
                </Button>
              )}
            </li>
          );
        })}
      </ol>

      {nextKind === null && (
        <div className="mt-4 rounded-[14px] bg-[var(--n-ok-soft)] p-4 text-[13.5px] font-medium text-[var(--n-ok)]">
          필요한 블록을 모두 넣었어요. 이제 블록을 눌러 내 가게에 맞게 다듬어 보세요.
        </div>
      )}
    </div>
  );
}

/* --------------------------- Left: blocks tab ---------------------------- */

const BAR = 'rounded-[2px] bg-[var(--n-ink-3)] opacity-45';
const BOX = 'rounded-[3px] bg-[var(--n-ink-3)] opacity-25';
const HOT = 'rounded-full bg-[var(--n-accent)]';

/** Tiny structural sketch so a block can be picked by shape, not by name. */
function BlockThumb({ kind }: { kind: SectionKind }) {
  const dark = SECTION_DEFS[kind].defaults.tone === 'dark';
  return (
    <div
      aria-hidden="true"
      className={`flex h-[56px] w-[84px] shrink-0 flex-col justify-center gap-1 overflow-hidden rounded-[8px] border border-[var(--n-line)] p-2 ${
        dark ? 'bg-[#e9e5dd]' : 'bg-[var(--n-surface-2)]'
      }`}
    >
      {kind === 'nav' && (
        <div className="flex items-center justify-between">
          <span className={`${HOT} h-2 w-2`} />
          <span className="flex gap-1">
            <span className={`${BAR} h-1 w-2.5`} />
            <span className={`${BAR} h-1 w-2.5`} />
            <span className={`${BAR} h-1 w-2.5`} />
          </span>
          <span className={`${BOX} h-2 w-4`} />
        </div>
      )}
      {kind === 'hero' && (
        <div className="flex items-center gap-2">
          <div className="flex flex-1 flex-col gap-1">
            <span className={`${BAR} h-1.5 w-full`} />
            <span className={`${BAR} h-1.5 w-3/4`} />
            <span className={`${HOT} mt-0.5 h-2 w-5`} />
          </div>
          <span className={`${BOX} h-9 w-8`} />
        </div>
      )}
      {kind === 'stats' && (
        <div className="grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className={`${BAR} h-2.5 w-full`} />
              <span className={`${BOX} h-1 w-3/4`} />
            </div>
          ))}
        </div>
      )}
      {kind === 'menu' && (
        <div className="grid grid-cols-4 gap-1">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col gap-1">
              <span className={`${BOX} h-5 w-full`} />
              <span className={`${BAR} h-1 w-full`} />
            </div>
          ))}
        </div>
      )}
      {kind === 'story' && (
        <div className="flex items-center gap-2">
          <span className={`${BOX} h-9 w-8`} />
          <div className="flex flex-1 flex-col gap-1">
            <span className={`${BAR} h-1.5 w-full`} />
            <span className={`${BOX} h-1 w-full`} />
            <span className={`${BOX} h-1 w-2/3`} />
          </div>
        </div>
      )}
      {kind === 'reviews' && (
        <div className="grid grid-cols-3 gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex h-8 flex-col gap-1 rounded-[3px] border border-[var(--n-line-strong)] p-1"
            >
              <span className={`${HOT} h-1 w-3`} />
              <span className={`${BOX} h-1 w-full`} />
              <span className={`${BOX} h-1 w-2/3`} />
            </div>
          ))}
        </div>
      )}
      {kind === 'visit' && (
        <div className="flex items-center gap-2">
          <div className="flex flex-1 flex-col gap-1">
            <span className={`${BAR} h-1.5 w-full`} />
            <span className={`${BOX} h-1 w-3/4`} />
            <span className={`${HOT} mt-0.5 h-2 w-5`} />
          </div>
          <span className={`${BOX} h-8 w-9`} />
        </div>
      )}
      {kind === 'footer' && (
        <>
          <div className="flex justify-between gap-2">
            <span className={`${BAR} h-1.5 w-5`} />
            <span className="flex gap-1.5">
              <span className={`${BOX} h-4 w-3`} />
              <span className={`${BOX} h-4 w-3`} />
              <span className={`${BOX} h-4 w-3`} />
            </span>
          </div>
          <span className="h-px w-full bg-[var(--n-line-strong)]" />
        </>
      )}
    </div>
  );
}

function BlocksPanel({ page, onAdd, onFocus }: GuideProps) {
  const present = new Set(page.sections.map((s) => s.kind));
  return (
    <div className="p-5">
      <h2 className="text-[17px] font-bold tracking-[-0.02em]">블록 직접 고르기</h2>
      <p className="mt-1.5 text-[13.5px] text-[var(--n-ink-2)]">
        이름을 몰라도 괜찮아요. 페이지의 어디에 놓이는지에 따라 묶어 두었어요.
      </p>
      <div className="mt-5 space-y-5">
        {GROUP_ORDER.map((group) => {
          const kinds = SECTION_ORDER.filter((k) => SECTION_DEFS[k].group === group);
          return (
            <section key={group}>
              <h3 className="mb-2 text-[13px] font-semibold text-[var(--n-ink-3)]">{group}</h3>
              <ul className="space-y-2">
                {kinds.map((kind) => {
                  const def = SECTION_DEFS[kind];
                  const isDone = present.has(kind);
                  return (
                    <li
                      key={kind}
                      className="flex items-center gap-3 rounded-[14px] border border-[var(--n-line)] bg-[var(--n-surface)] p-3"
                    >
                      <BlockThumb kind={kind} />
                      <div className="min-w-0 flex-1">
                        <div className="text-[15px] font-semibold tracking-[-0.01em]">
                          {def.easyName}
                        </div>
                        <div className="mt-0.5 text-[12.5px] text-[var(--n-ink-3)]">
                          전문 용어: {def.proName}
                        </div>
                      </div>
                      {isDone ? (
                        <Button size="sm" variant="ghost" onClick={() => onFocus(kind)}>
                          보기
                        </Button>
                      ) : (
                        <Button size="sm" variant="soft" onClick={() => onAdd(kind)}>
                          <Plus className="h-3.5 w-3.5" strokeWidth={2.6} />
                          넣기
                        </Button>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------------------- Left: mood tab ----------------------------- */

function MoodPanel({
  page,
  onMood,
}: {
  page: PageState;
  onMood: (mood: PageState['mood']) => void;
}) {
  return (
    <div className="p-5">
      <h2 className="text-[17px] font-bold tracking-[-0.02em]">분위기 고르기</h2>
      <p className="mt-1.5 text-[13.5px] text-[var(--n-ink-2)]">
        색 조합 하나를 고르면 글자, 버튼, 그림까지 페이지 전체가 함께 바뀌어요.
      </p>
      <div className="mt-4 space-y-2">
        {MOODS.map((m) => {
          const active = page.mood === m.id;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
              onClick={() => onMood(m.id)}
              className={`flex w-full items-center gap-3.5 rounded-[14px] border p-3.5 text-left transition-colors ${
                active
                  ? 'border-[var(--n-accent)] bg-[var(--n-accent-soft)]'
                  : 'border-[var(--n-line)] bg-[var(--n-surface)] hover:border-[var(--n-line-strong)]'
              }`}
            >
              <span className="flex shrink-0 -space-x-2">
                {m.swatches.map((hex) => (
                  <span
                    key={hex}
                    className="h-8 w-8 rounded-full border-2 border-white shadow-[var(--n-shadow-1)]"
                    style={{ background: hex }}
                  />
                ))}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold tracking-[-0.01em]">
                  {m.label}
                </span>
                <span className="block text-[13px] text-[var(--n-ink-2)]">{m.desc}</span>
              </span>
              {active && (
                <Check className="h-5 w-5 shrink-0 text-[var(--n-accent)]" strokeWidth={2.6} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------- Right: refine a block ------------------------- */

interface RefineProps {
  section: SectionState;
  index: number;
  count: number;
  onPatch: (patch: Partial<SectionState>) => void;
  onMove: (dir: -1 | 1) => void;
  onRemove: () => void;
  onClose: () => void;
}

function NumberRow({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 text-[13.5px]">
      <span className="text-[var(--n-ink-2)]">{label}</span>
      <span className="flex items-center gap-1.5">
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          onChange={(e) => {
            const n = Number(e.target.value);
            if (Number.isFinite(n)) onChange(Math.max(min, Math.min(max, Math.round(n))));
          }}
          className="h-9 w-[76px] rounded-[9px] border border-[var(--n-line-strong)] bg-[var(--n-surface)] px-2.5 text-right text-[14px] font-medium tabular-nums"
        />
        <span className="w-5 text-[13px] text-[var(--n-ink-3)]">px</span>
      </span>
    </label>
  );
}

function RefinePanel({ section, index, count, onPatch, onMove, onRemove, onClose }: RefineProps) {
  const def = SECTION_DEFS[section.kind];
  const [exactOpen, setExactOpen] = useState(false);
  const titlePreset = matchPreset(section.titleSize, (p) => titlePresetValue(section.kind, p));
  const padPreset = matchPreset(section.padY, (p) => padPresetValue(section.kind, p));

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-[var(--n-line)] p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[12.5px] font-semibold text-[var(--n-accent-ink)]">
              선택한 블록
            </div>
            <h2 className="mt-0.5 text-[19px] font-bold tracking-[-0.02em]">{def.easyName}</h2>
          </div>
          <IconButton label="선택 해제" onClick={onClose}>
            <X className="h-[18px] w-[18px]" />
          </IconButton>
        </div>
        <p className="mt-1.5 text-[13.5px] text-[var(--n-ink-2)]">{def.why}</p>
        <p className="mt-1.5 text-[12.5px] text-[var(--n-ink-3)]">전문 용어: {def.proName}</p>
      </div>

      <div className="min-h-0 flex-1 space-y-6 overflow-y-auto p-5">
        <div className="flex items-center gap-2.5 rounded-[12px] bg-[var(--n-surface-2)] p-3 text-[13.5px] text-[var(--n-ink-2)]">
          <Pencil className="h-4 w-4 shrink-0 text-[var(--n-accent)]" />
          글자는 화면에서 바로 눌러 고칠 수 있어요.
        </div>

        {def.parts.length > 0 && (
          <Field label="들어 있는 것" hint="필요 없는 건 꺼 두세요">
            <div className="-mx-3">
              {def.parts.map((p) => (
                <Switch
                  key={p.id}
                  label={p.label}
                  checked={section.parts[p.id] ?? true}
                  onChange={(next) => onPatch({ parts: { ...section.parts, [p.id]: next } })}
                />
              ))}
            </div>
          </Field>
        )}

        {def.variants.length > 0 && (
          <Field label="모양 바꾸기" hint="글자는 그대로 남아요">
            <Segmented
              label="모양 바꾸기"
              value={section.variant}
              options={def.variants.map((v) => ({ value: v.id, label: v.label }))}
              onChange={(variant) => onPatch({ variant })}
            />
          </Field>
        )}

        {def.hasTitle && (
          <Field
            label={def.titleLabel ?? '제목 크기'}
            hint={titlePreset ? undefined : '직접 맞춘 값'}
          >
            <Segmented
              label={def.titleLabel ?? '제목 크기'}
              value={titlePreset}
              options={STEP_OPTIONS}
              onChange={(p) => onPatch({ titleSize: titlePresetValue(section.kind, p) })}
            />
          </Field>
        )}

        {def.hasPad && (
          <Field label="위아래 여백" hint={padPreset ? undefined : '직접 맞춘 값'}>
            <Segmented
              label="위아래 여백"
              value={padPreset}
              options={PAD_OPTIONS}
              onChange={(p) => onPatch({ padY: padPresetValue(section.kind, p) })}
            />
          </Field>
        )}

        <Field label="배경">
          <Segmented
            label="배경"
            value={section.tone}
            options={TONE_OPTIONS}
            onChange={(tone) => onPatch({ tone })}
          />
        </Field>

        <Field label="순서">
          <div className="flex gap-2">
            <Button className="flex-1" disabled={index === 0} onClick={() => onMove(-1)}>
              <ArrowUp className="h-4 w-4" />
              위로
            </Button>
            <Button className="flex-1" disabled={index === count - 1} onClick={() => onMove(1)}>
              <ArrowDown className="h-4 w-4" />
              아래로
            </Button>
            <Button variant="danger" onClick={onRemove} aria-label="이 블록 빼기">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </Field>

        {(def.hasTitle || def.hasPad) && (
          <div className="rounded-[14px] border border-[var(--n-line)]">
            <button
              type="button"
              aria-expanded={exactOpen}
              onClick={() => setExactOpen((v) => !v)}
              className="flex h-12 w-full items-center justify-between rounded-[14px] px-4 text-[14px] font-semibold hover:bg-[var(--n-surface-2)]"
            >
              숫자로 정밀 조정
              <ChevronDown
                className={`h-4 w-4 text-[var(--n-ink-3)] transition-transform ${exactOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {exactOpen && (
              <div className="space-y-3 border-t border-[var(--n-line)] p-4">
                {def.hasTitle && (
                  <NumberRow
                    label={def.titleLabel ?? '제목 크기'}
                    value={section.titleSize}
                    min={20}
                    max={120}
                    onChange={(titleSize) => onPatch({ titleSize })}
                  />
                )}
                {def.hasPad && (
                  <NumberRow
                    label="위아래 여백"
                    value={section.padY}
                    min={0}
                    max={240}
                    onChange={(padY) => onPatch({ padY })}
                  />
                )}
                <p className="text-[12.5px] leading-[1.5] text-[var(--n-ink-3)]">
                  위의 쉬운 선택과 같은 값이에요. 숫자를 바꾸면 쉬운 선택은 “직접 맞춘 값”으로
                  표시돼요.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function RefineEmpty() {
  const tips = [
    { icon: MousePointerClick, text: '블록을 누르면 들어 있는 것을 켜고 끌 수 있어요.' },
    { icon: Type, text: '글자를 누르면 그 자리에서 바로 고칠 수 있어요.' },
    { icon: Palette, text: '왼쪽 “분위기”에서 색 조합을 한 번에 바꿔요.' },
  ];
  return (
    <div className="p-5">
      <h2 className="text-[17px] font-bold tracking-[-0.02em]">화면의 블록을 눌러 보세요</h2>
      <p className="mt-1.5 text-[13.5px] text-[var(--n-ink-2)]">
        누른 블록을 여기에서 쉽게 다듬을 수 있어요.
      </p>
      <ul className="mt-5 space-y-3">
        {tips.map((t) => (
          <li key={t.text} className="flex items-start gap-3 text-[13.5px] text-[var(--n-ink-2)]">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--n-surface-2)] text-[var(--n-accent)]">
              <t.icon className="h-[18px] w-[18px]" />
            </span>
            <span className="pt-1.5">{t.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* --------------------------------- Page ---------------------------------- */

export function LabReferencePage() {
  const [history, setHistory] = useState<History>(() => ({
    past: [],
    present: createInitialPage(['nav', 'hero', 'menu']),
    future: [],
  }));
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [leftTab, setLeftTab] = useState<LeftTab>('guide');
  const [preview, setPreview] = useState(false);
  const { outerRef, innerRef, scale, height } = useFitScale(ARTBOARD_WIDTH);
  const mainRef = useRef<HTMLElement | null>(null);

  const page = history.present;
  const selected = page.sections.find((s) => s.id === selectedId) ?? null;
  const selectedIndex = selected ? page.sections.indexOf(selected) : -1;

  useEffect(() => {
    document.title = '기준 시안 · Modu';
  }, []);

  const commit = (next: PageState) =>
    setHistory((h) => ({ past: [...h.past, h.present].slice(-60), present: next, future: [] }));

  const undo = () =>
    setHistory((h) => {
      const prev = h.past[h.past.length - 1];
      if (!prev) return h;
      return { past: h.past.slice(0, -1), present: prev, future: [h.present, ...h.future] };
    });

  const redo = () =>
    setHistory((h) => {
      const next = h.future[0];
      if (!next) return h;
      return { past: [...h.past, h.present], present: next, future: h.future.slice(1) };
    });

  const patchSection = (id: string, patch: Partial<SectionState>) =>
    commit({ ...page, sections: page.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)) });

  const focusSection = (id: string) => {
    setSelectedId(id);
    requestAnimationFrame(() => {
      document
        .getElementById(`lab-sec-${id}`)
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  };

  const addSection = (kind: SectionKind) => {
    commit({ ...page, sections: insertInOrder(page.sections, kind) });
    focusSection(kind);
  };

  const moveSection = (id: string, dir: -1 | 1) => {
    const from = page.sections.findIndex((s) => s.id === id);
    const to = from + dir;
    if (from < 0 || to < 0 || to >= page.sections.length) return;
    const sections = [...page.sections];
    [sections[from], sections[to]] = [sections[to], sections[from]];
    commit({ ...page, sections });
  };

  const removeSection = (id: string) => {
    commit({ ...page, sections: page.sections.filter((s) => s.id !== id) });
    setSelectedId(null);
  };

  const editContext = {
    editable: !preview,
    onText: (sectionId: string, key: string, value: string) => {
      const target = page.sections.find((s) => s.id === sectionId);
      if (target) patchSection(sectionId, { texts: { ...target.texts, [key]: value } });
    },
  };

  const tabs: Array<{ id: LeftTab; label: string }> = [
    { id: 'guide', label: '길 안내' },
    { id: 'blocks', label: '블록 더하기' },
    { id: 'mood', label: '분위기' },
  ];

  return (
    <div
      data-studio-theme="light"
      className="lab-scope flex h-screen w-screen flex-col overflow-hidden"
    >
      <header className="flex h-[60px] shrink-0 items-center justify-between gap-4 border-b border-[var(--n-line)] bg-[var(--n-surface)] px-4">
        <div className="flex min-w-0 items-center gap-3">
          <Link to="/" aria-label="Modu 홈" className="shrink-0 rounded-[8px]">
            <ModuLogoMark size={28} />
          </Link>
          <span className="truncate text-[15px] font-semibold tracking-[-0.01em]">
            소월 로스터리 · 가게 소개 페이지
          </span>
          <Badge tone="neutral">기준 시안</Badge>
        </div>

        <FlowSteps current={selected ? 2 : 1} />

        <div className="flex shrink-0 items-center gap-1.5">
          <IconButton label="되돌리기" disabled={history.past.length === 0} onClick={undo}>
            <Undo2 className="h-[18px] w-[18px]" />
          </IconButton>
          <IconButton label="다시 하기" disabled={history.future.length === 0} onClick={redo}>
            <Redo2 className="h-[18px] w-[18px]" />
          </IconButton>
          <Link
            to="/studio"
            className="hidden h-10 items-center rounded-[10px] px-3 text-[14px] font-semibold text-[var(--n-ink-2)] hover:bg-[var(--n-surface-2)] hover:text-[var(--n-ink)] lg:inline-flex"
          >
            전문가 모드
          </Link>
          <Button
            variant={preview ? 'secondary' : 'primary'}
            onClick={() => {
              setPreview((v) => !v);
              setSelectedId(null);
              mainRef.current?.scrollTo({ top: 0 });
            }}
          >
            {preview ? <Pencil className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            {preview ? '편집으로 돌아가기' : '완성 모습 보기'}
          </Button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        {!preview && (
          <aside className="flex w-[348px] shrink-0 flex-col border-r border-[var(--n-line)] bg-[var(--n-surface)]">
            <div className="shrink-0 border-b border-[var(--n-line)] p-3">
              <Segmented
                label="왼쪽 패널"
                value={leftTab}
                options={tabs.map((t) => ({ value: t.id, label: t.label }))}
                onChange={setLeftTab}
              />
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              {leftTab === 'guide' && (
                <GuidePanel page={page} onAdd={addSection} onFocus={focusSection} />
              )}
              {leftTab === 'blocks' && (
                <BlocksPanel page={page} onAdd={addSection} onFocus={focusSection} />
              )}
              {leftTab === 'mood' && (
                <MoodPanel page={page} onMood={(mood) => commit({ ...page, mood })} />
              )}
            </div>
          </aside>
        )}

        <main
          ref={mainRef}
          className="min-w-0 flex-1 overflow-y-auto px-8 pt-12 pb-16"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedId(null);
          }}
        >
          <div ref={outerRef} className="mx-auto w-full max-w-[1280px]">
            <div
              className="mx-auto bg-white shadow-[var(--n-shadow-2)]"
              style={{ width: ARTBOARD_WIDTH * scale, height: height * scale }}
            >
              <div
                ref={innerRef}
                className="tpl-scope"
                data-mood={page.mood}
                style={{
                  width: ARTBOARD_WIDTH,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }}
              >
                <TemplateEditContext.Provider value={editContext}>
                  {page.sections.map((s) => {
                    if (preview) return <RenderSection key={s.id} s={s} />;
                    const isSelected = s.id === selectedId;
                    return (
                      <div
                        key={s.id}
                        id={`lab-sec-${s.id}`}
                        className="group/sec relative cursor-pointer"
                        onClick={() => setSelectedId(s.id)}
                      >
                        <RenderSection s={s} />
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-0 transition-opacity ${
                            isSelected ? 'opacity-100' : 'opacity-0 group-hover/sec:opacity-100'
                          }`}
                          style={{
                            boxShadow: `inset 0 0 0 ${(isSelected ? 3 : 2) / scale}px ${
                              isSelected ? 'var(--n-accent)' : 'rgba(216, 59, 30, 0.4)'
                            }`,
                          }}
                        />
                        <div
                          aria-hidden="true"
                          className={`pointer-events-none absolute bottom-full left-0 z-10 origin-bottom-left transition-opacity ${
                            isSelected ? 'opacity-100' : 'opacity-0 group-hover/sec:opacity-100'
                          }`}
                          style={{ transform: `scale(${1 / scale})` }}
                        >
                          <span
                            className={`inline-flex h-7 items-center rounded-t-[8px] px-2.5 text-[13px] leading-none font-semibold whitespace-nowrap text-white ${
                              isSelected ? 'bg-[var(--n-accent)]' : 'bg-[rgba(216,59,30,0.75)]'
                            }`}
                          >
                            {SECTION_DEFS[s.kind].easyName}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </TemplateEditContext.Provider>
              </div>
            </div>
          </div>
        </main>

        {!preview && (
          <aside
            className={`w-[332px] shrink-0 border-l border-[var(--n-line)] bg-[var(--n-surface)] ${
              selected ? '' : 'hidden xl:block'
            }`}
          >
            {selected ? (
              <RefinePanel
                key={selected.id}
                section={selected}
                index={selectedIndex}
                count={page.sections.length}
                onPatch={(patch) => patchSection(selected.id, patch)}
                onMove={(dir) => moveSection(selected.id, dir)}
                onRemove={() => removeSection(selected.id)}
                onClose={() => setSelectedId(null)}
              />
            ) : (
              <RefineEmpty />
            )}
          </aside>
        )}
      </div>
    </div>
  );
}
