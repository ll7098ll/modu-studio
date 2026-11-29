import {
  AppWindow,
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChartColumn,
  FilePlus2,
  FolderOpen,
  LayoutTemplate,
  Layers,
  RefreshCw,
  Rocket,
  ShoppingBag,
  Smartphone,
  Store,
  UserRound,
  Wand2,
} from 'lucide-react';
import {
  type FormEvent,
  type ReactNode,
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Link, useNavigate } from 'react-router';
import { toast } from 'sonner';
import { ModuLogoMark } from '@/components/brand/ModuLogo';
import { ArtboardThumbnail } from '@/components/preview/StaticArtboard';
import { getEntryArtboard, templateMatchesFacet } from '@/components/preview/templatePreview';
import { Badge, Button, Segmented } from '@/components/ui';
import { LazyTemplateThumbnail } from '@/components/workbench/LazyVisibleThumbnail';
import {
  type SynthesizedVariant,
  synthesizeFourVariants,
} from '@/engines/auto-apply/instantSynthesizer';
import { parseImportedProjectJson } from '@/engines/handoff/exportHandoff';
import {
  easyText,
  START_PURPOSES,
  type StartPurpose,
  saveGuideKind,
} from '@/registry/easyLanguage';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

const PURPOSE_ICONS: Record<string, typeof Store> = {
  shop: Store,
  landing: Rocket,
  commerce: ShoppingBag,
  app: Smartphone,
  dashboard: ChartColumn,
  portfolio: UserRound,
  event: CalendarDays,
  tool: AppWindow,
};

type Device = 'desktop' | 'mobile';

/**
 * Clickable preview card. A div (not a <button>) because the live thumbnail inside
 * renders real buttons, and buttons cannot be nested.
 */
function PickCard({
  disabled,
  onClick,
  className,
  children,
}: {
  disabled: boolean;
  onClick: () => void;
  className: string;
  children: ReactNode;
}) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: the thumbnail contains nested interactive markup
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-disabled={disabled}
      onClick={() => {
        if (!disabled) onClick();
      }}
      onKeyDown={(e) => {
        if (disabled) return;
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className={`cursor-pointer ${disabled ? 'opacity-60' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/**
 * Single starting point: "무엇을 만들까요?"
 * Replaces the five scattered entry points (one-line composer, 60-second wizard, template
 * gallery, blank canvas, import) with one question, then a handful of ready-made choices.
 */
export function StartPage() {
  const navigate = useNavigate();

  const createNewProject = useStudioStore((s) => s.createNewProject);
  const importProject = useStudioStore((s) => s.importProject);
  const savedCount = useStudioStore((s) => s.savedProjects.length);

  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);
  const setLeftTab = useCanvasSessionStore((s) => s.setLeftTab);
  const triggerFitViewport = useCanvasSessionStore((s) => s.triggerFitViewport);
  const setKickoffWizardOpen = useCanvasSessionStore((s) => s.setKickoffWizardOpen);

  const [purpose, setPurpose] = useState<StartPurpose | null>(null);
  const [draftPrompt, setDraftPrompt] = useState('');
  const [customPrompt, setCustomPrompt] = useState<string | null>(null);
  const [brand, setBrand] = useState('');
  const [device, setDevice] = useState<Device>('desktop');
  const [seed, setSeed] = useState(0);
  const [busyId, setBusyId] = useState<string | null>(null);

  const deferredBrand = useDeferredValue(brand.trim());
  const picking = purpose !== null || customPrompt !== null;
  const activePrompt = customPrompt ?? purpose?.prompt ?? '';

  useEffect(() => {
    document.title = '새로 만들기 · Modu';
  }, []);

  const variants = useMemo<SynthesizedVariant[]>(() => {
    if (!activePrompt) return [];
    return synthesizeFourVariants(activePrompt, {
      device,
      seed,
      brandKit: deferredBrand ? { brandName: deferredBrand } : undefined,
    });
  }, [activePrompt, device, seed, deferredBrand]);

  const templates = useMemo(
    () =>
      purpose
        ? STARTER_TEMPLATES.filter(
            (t) => t.id !== 'blank-sandbox' && templateMatchesFacet(t, purpose.facet),
          ).slice(0, 6)
        : [],
    [purpose],
  );

  const openInStudio = (projectId: string) => {
    if (purpose) saveGuideKind(projectId, purpose.guideKind);
    selectOnly(null);
    setCanvasViewMode('focus');
    setLeftTab('guide');
    triggerFitViewport();
    navigate(`/studio/${projectId}`);
  };

  const run = async (id: string, create: () => Promise<string>, done: string) => {
    if (busyId) return;
    setBusyId(id);
    try {
      openInStudio(await create());
      toast.success(done);
    } catch {
      toast.error('시작하는 중에 문제가 생겼어요. 다시 시도해 주세요.');
    } finally {
      setBusyId(null);
    }
  };

  const choosePurpose = (p: StartPurpose) => {
    setPurpose(p);
    setCustomPrompt(null);
    setDevice(p.device);
    setSeed(0);
    window.scrollTo({ top: 0 });
  };

  const submitPrompt = (e: FormEvent) => {
    e.preventDefault();
    const text = draftPrompt.trim();
    if (!text) return;
    setPurpose(null);
    setCustomPrompt(text);
    setSeed(0);
    window.scrollTo({ top: 0 });
  };

  const backToHome = () => {
    setPurpose(null);
    setCustomPrompt(null);
  };

  const handleImportFile = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.modu.json,.forma.json,.blockspec.json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const imported = parseImportedProjectJson(await file.text());
        openInStudio(await importProject(imported));
        toast.success(`"${imported.name}" 프로젝트를 열었어요.`);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : '파일을 불러오지 못했어요.');
      }
    };
    input.click();
  };

  return (
    <div className="min-h-screen bg-[var(--studio-canvas)] text-[var(--studio-text)]">
      <header className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2.5 rounded-ui" aria-label="Modu 홈">
          <ModuLogoMark size={28} />
          <span className="text-ui-xl font-bold tracking-[-0.03em]">Modu</span>
        </Link>
        {savedCount > 0 && (
          <Link
            to="/projects"
            className="inline-flex h-10 items-center rounded-ui px-3 text-ui-md font-semibold text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
          >
            내 프로젝트
          </Link>
        )}
      </header>

      {!picking ? (
        <main className="mx-auto max-w-[1120px] px-6 pt-10 pb-24">
          <h1 className="text-center text-[40px] leading-tight font-bold tracking-[-0.035em]">
            무엇을 만들까요?
          </h1>
          <p className="mx-auto mt-3 max-w-[520px] text-center text-ui-lg text-[var(--studio-text-secondary)]">
            고르기만 하면 바로 고칠 수 있는 화면이 준비돼요. 디자인 용어는 몰라도 괜찮아요.
          </p>

          <form
            onSubmit={submitPrompt}
            className="mx-auto mt-9 flex max-w-[720px] items-center gap-2 rounded-[18px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-2 shadow-[var(--studio-shadow-control)] focus-within:border-[var(--studio-accent)]"
          >
            <Wand2 className="ml-3 h-5 w-5 shrink-0 text-[var(--studio-accent)]" />
            <input
              value={draftPrompt}
              onChange={(e) => setDraftPrompt(e.target.value)}
              aria-label="만들고 싶은 것을 한 줄로 적기"
              placeholder="한 줄로 적어도 돼요. 예: 우리 동네 꽃집 소개 페이지"
              className="h-12 min-w-0 flex-1 bg-transparent px-1 text-ui-lg text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:outline-none"
            />
            <Button type="submit" variant="primary" size="lg" disabled={!draftPrompt.trim()}>
              시안 만들기
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>

          <h2 className="mt-14 mb-4 text-ui-lg font-bold tracking-[-0.02em]">
            또는 종류를 골라 주세요
          </h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {START_PURPOSES.map((p) => {
              const Icon = PURPOSE_ICONS[p.id] ?? LayoutTemplate;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => choosePurpose(p)}
                  className="group flex flex-col items-start rounded-[18px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-5 text-left transition-colors hover:border-[var(--studio-accent)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)] transition-colors group-hover:bg-[var(--studio-accent)] group-hover:text-[var(--studio-on-accent)]">
                    <Icon className="h-6 w-6" strokeWidth={1.9} />
                  </span>
                  <span className="mt-4 text-ui-lg font-semibold tracking-[-0.02em]">
                    {p.label}
                  </span>
                  <span className="mt-1 text-ui-sm text-[var(--studio-text-secondary)]">
                    {p.desc}
                  </span>
                </button>
              );
            })}
          </div>

          <h2 className="mt-12 mb-3 text-ui-md font-semibold text-[var(--studio-text-secondary)]">
            다른 방법으로 시작하기
          </h2>
          <div className="flex flex-wrap gap-2">
            <Button
              disabled={busyId !== null}
              onClick={() => run('blank', () => createNewProject(), '빈 화면을 준비했어요.')}
            >
              <FilePlus2 className="h-4 w-4" />빈 화면에서 시작
            </Button>
            <Button onClick={() => navigate('/templates')}>
              <LayoutTemplate className="h-4 w-4" />
              템플릿 전체 보기
            </Button>
            <Button onClick={() => setKickoffWizardOpen(true)}>
              <Layers className="h-4 w-4" />
              여러 화면을 한 번에 만들기
            </Button>
            <Button onClick={handleImportFile}>
              <FolderOpen className="h-4 w-4" />
              저장한 파일 불러오기
            </Button>
          </div>
        </main>
      ) : (
        <main className="mx-auto max-w-[1120px] px-6 pt-6 pb-24">
          <Button variant="ghost" size="sm" onClick={backToHome} className="-ml-2">
            <ArrowLeft className="h-4 w-4" />
            처음으로
          </Button>
          <h1 className="mt-3 text-[32px] leading-tight font-bold tracking-[-0.03em]">
            {purpose ? purpose.label : `“${customPrompt}”`}
          </h1>
          <p className="mt-2 text-ui-lg text-[var(--studio-text-secondary)]">
            마음에 드는 것을 하나 고르세요. 글자와 색, 순서는 들어가서 얼마든지 바꿀 수 있어요.
          </p>

          <div className="mt-6 flex flex-wrap items-end gap-3 rounded-card border border-[var(--studio-border)] bg-[var(--studio-surface)] p-4">
            <label className="min-w-[220px] flex-1">
              <span className="mb-1.5 block text-ui-sm font-semibold">
                가게 · 서비스 이름{' '}
                <span className="font-normal text-[var(--studio-text-muted)]">
                  (나중에 바꿔도 돼요)
                </span>
              </span>
              <input
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="예: 소월 로스터리"
                className="h-10 w-full rounded-ui border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] px-3 text-ui-md focus:border-[var(--studio-accent)] focus:outline-none"
              />
            </label>
            <div className="w-[200px]">
              <span className="mb-1.5 block text-ui-sm font-semibold">어디서 볼 화면인가요?</span>
              <Segmented
                label="기기"
                value={device}
                options={[
                  { value: 'desktop', label: '컴퓨터' },
                  { value: 'mobile', label: '휴대폰' },
                ]}
                onChange={setDevice}
              />
            </div>
            <Button onClick={() => setSeed((n) => n + 1)}>
              <RefreshCw className="h-4 w-4" />
              다른 시안 보기
            </Button>
          </div>

          <h2 className="mt-9 mb-3 flex items-center gap-2 text-ui-lg font-bold tracking-[-0.02em]">
            자동으로 만든 시안
            <Badge>이름과 종류에 맞춰 조합했어요</Badge>
          </h2>
          <div
            className={`grid gap-4 ${device === 'mobile' ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1 md:grid-cols-2'}`}
          >
            {variants.map((v) => {
              const entry = getEntryArtboard(v.project);
              const isMobile = v.device === 'mobile';
              return (
                <PickCard
                  disabled={busyId !== null}
                  key={v.id}
                  onClick={() =>
                    run(
                      v.id,
                      () => importProject(v.project),
                      '시안을 열었어요. 블록을 눌러 고쳐 보세요.',
                    )
                  }
                  className="group overflow-hidden rounded-[18px] border border-[var(--studio-border)] bg-[var(--studio-surface)] text-left transition-colors hover:border-[var(--studio-accent)]"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none border-b border-[var(--studio-border)] bg-[var(--studio-elevated)] ${isMobile ? 'px-10 pt-5' : ''}`}
                  >
                    {entry && (
                      <ArtboardThumbnail
                        artboard={entry}
                        designSystem={v.project.designSystem}
                        aspect={isMobile ? 1.3 : 0.56}
                        fit="width"
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <div className="truncate text-ui-lg font-semibold tracking-[-0.02em]">
                        {easyText(v.label)}
                      </div>
                      <div className="truncate text-ui-sm text-[var(--studio-text-secondary)]">
                        {v.themeName} 분위기
                      </div>
                    </div>
                    <span className="inline-flex h-9 shrink-0 items-center rounded-ui bg-[var(--studio-accent-soft)] px-3 text-ui-sm font-semibold text-[var(--studio-accent-text)] transition-colors group-hover:bg-[var(--studio-accent)] group-hover:text-[var(--studio-on-accent)]">
                      {busyId === v.id ? '여는 중…' : '이걸로 시작'}
                    </span>
                  </div>
                </PickCard>
              );
            })}
          </div>

          {templates.length > 0 && (
            <>
              <div className="mt-12 mb-3 flex items-end justify-between gap-3">
                <h2 className="text-ui-lg font-bold tracking-[-0.02em]">
                  완성된 템플릿에서 고르기
                </h2>
                <Link
                  to="/templates"
                  className="text-ui-sm font-semibold text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]"
                >
                  템플릿 전체 보기 →
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {templates.map((tpl, idx) => (
                  <PickCard
                    disabled={busyId !== null}
                    key={tpl.id}
                    onClick={() =>
                      run(
                        tpl.id,
                        () => createNewProject({ templateId: tpl.id }),
                        '템플릿을 열었어요. 블록을 눌러 고쳐 보세요.',
                      )
                    }
                    className="group overflow-hidden rounded-[18px] border border-[var(--studio-border)] bg-[var(--studio-surface)] text-left transition-colors hover:border-[var(--studio-accent)]"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none border-b border-[var(--studio-border)]"
                    >
                      <LazyTemplateThumbnail templateId={tpl.id} aspect={0.62} eager={idx < 3} />
                    </div>
                    <div className="p-4">
                      <div className="truncate text-ui-md font-semibold tracking-[-0.01em]">
                        {easyText(tpl.koName)}
                      </div>
                      <div className="mt-0.5 line-clamp-1 text-ui-sm text-[var(--studio-text-secondary)]">
                        {easyText(tpl.description)}
                      </div>
                    </div>
                  </PickCard>
                ))}
              </div>
            </>
          )}
        </main>
      )}
    </div>
  );
}
