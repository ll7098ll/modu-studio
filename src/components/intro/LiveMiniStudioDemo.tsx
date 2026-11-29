import { ArrowUpRight, Check, Code2, Copy, Eye, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { btnSmall, segmentGroup, segmentItem } from '@/components/layout/siteUi';
import { ArtboardThumbnail } from '@/components/preview/StaticArtboard';
import { getEntryArtboard, getTemplatePreviewProject } from '@/components/preview/templatePreview';
import { generateStarterAppFiles } from '@/engines/codegen/reactExporter';
import { compileStudioPrompt } from '@/engines/prompt-compiler/compiler';
import { createDefaultDesignSystem, THEME_PRESETS } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { FidelityLevel, StudioProject } from '@/types/studio';

const DEMO_THEME_IDS = [
  'clean-saas',
  'linear-dark',
  'fintech-crisp',
  'editorial-paper',
  'neo-brutalist',
] as const;

const FIDELITY_OPTIONS: Array<{ id: FidelityLevel; label: string }> = [
  { id: 'lofi', label: 'Wire' },
  { id: 'midfi', label: 'Mid' },
  { id: 'hifi', label: 'Hi-Fi' },
];

export function LiveMiniStudioDemo() {
  const navigate = useNavigate();
  const createNewProject = useStudioStore((s) => s.createNewProject);
  const applyThemePreset = useStudioStore((s) => s.applyThemePreset);
  const setFidelity = useStudioStore((s) => s.setFidelity);
  const showSoMOverlay = useCanvasSessionStore((s) => s.showSoMOverlay);
  const toggleSoMOverlay = useCanvasSessionStore((s) => s.toggleSoMOverlay);

  const [themeId, setThemeId] = useState<string>('clean-saas');
  const [fidelity, setLocalFidelity] = useState<FidelityLevel>('hifi');
  const [showMarks, setShowMarks] = useState<boolean>(true);
  const [outputTab, setOutputTab] = useState<'prompt' | 'code'>('prompt');
  const [copied, setCopied] = useState(false);

  const baseProject = useMemo(() => getTemplatePreviewProject('saas-dashboard'), []);

  const demoProject: StudioProject | null = useMemo(() => {
    if (!baseProject) return null;
    const ds = createDefaultDesignSystem(themeId);
    ds.fidelity = fidelity;
    return { ...baseProject, designSystem: ds };
  }, [baseProject, themeId, fidelity]);

  const entryArtboard = useMemo(
    () => (demoProject ? getEntryArtboard(demoProject) : undefined),
    [demoProject],
  );

  const compiledOutput = useMemo(() => {
    if (!demoProject) return { prompt: '', code: '', blockCount: 0, tokens: 0 };
    const promptRes = compileStudioPrompt(demoProject, {
      target: 'coding-agent',
      language: 'ko',
      verbosity: 'concise',
    });
    const files = generateStarterAppFiles(demoProject);
    const mainFile =
      files.find((f) => f.path.endsWith('.tsx') && !f.path.endsWith('main.tsx')) ?? files[0];
    return {
      prompt: promptRes.content,
      code: mainFile?.content ?? '',
      blockCount: promptRes.blockCount,
      tokens: promptRes.estimatedTokens,
    };
  }, [demoProject]);

  const activeText = outputTab === 'prompt' ? compiledOutput.prompt : compiledOutput.code;
  const activePreset = THEME_PRESETS.find((t) => t.id === themeId) ?? THEME_PRESETS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      toast.success(
        outputTab === 'prompt' ? 'AI 스펙 프롬프트를 복사했습니다.' : 'React 코드를 복사했습니다.',
      );
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error('클립보드 복사에 실패했습니다.');
    }
  };

  const handleOpenInStudio = async () => {
    const newId = await createNewProject({ templateId: 'saas-dashboard' });
    applyThemePreset(themeId);
    setFidelity(fidelity);
    if (showMarks && !showSoMOverlay) toggleSoMOverlay();
    navigate(`/studio/${newId}`);
  };

  if (!demoProject || !entryArtboard) return null;

  return (
    <div className="overflow-hidden rounded-[14px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] shadow-[var(--studio-shadow-artboard)]">
      {/* Interactive Control Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-semibold text-[var(--studio-text-secondary)]">
            테마
          </span>
          <div
            className="flex flex-wrap items-center gap-1"
            role="toolbar"
            aria-label="데모 테마 선택"
          >
            {DEMO_THEME_IDS.map((id) => {
              const preset = THEME_PRESETS.find((t) => t.id === id);
              if (!preset) return null;
              const active = themeId === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setThemeId(id)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-1 text-[11.5px] font-medium transition-colors ${
                    active
                      ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)] text-[var(--studio-text)]'
                      : 'border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-black/20"
                    style={{ background: preset.palette.accent }}
                  />
                  <span>{preset.koName.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className={segmentGroup} role="toolbar" aria-label="피델리티 단계">
            {FIDELITY_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLocalFidelity(opt.id)}
                aria-pressed={fidelity === opt.id}
                className={segmentItem(fidelity === opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setShowMarks((v) => !v)}
            aria-pressed={showMarks}
            className={`inline-flex h-8 items-center gap-1.5 rounded-[7px] border px-2.5 font-mono text-[11.5px] font-semibold transition-colors ${
              showMarks
                ? 'border-[var(--studio-accent)]/60 bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]'
                : 'border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>SoM 번호</span>
          </button>
        </div>
      </div>

      {/* Main Split Stage: Real Modu Artboard + Live AI Spec / Code */}
      <div className="grid lg:grid-cols-[1.45fr_1fr]">
        <div className="modu-canvas-grid relative min-w-0 border-b border-[var(--studio-border)] bg-[var(--studio-canvas)] bg-[length:20px_20px] p-4 sm:p-6 lg:border-r lg:border-b-0">
          <div className="mb-2.5 flex items-center justify-between gap-2 text-[11.5px] text-[var(--studio-text-muted)]">
            <span className="truncate font-medium text-[var(--studio-text-secondary)]">
              {entryArtboard.name} · {activePreset.koName}
            </span>
            <span className="shrink-0 font-mono">
              {entryArtboard.width}×{entryArtboard.height} · 블록 {compiledOutput.blockCount}개
            </span>
          </div>

          <div className="overflow-hidden rounded-[10px] border border-[var(--studio-border-strong)] shadow-[var(--studio-shadow-dock)]">
            <ArtboardThumbnail
              artboard={entryArtboard}
              designSystem={demoProject.designSystem}
              aspect={0.64}
              fit="width"
              showMarks={showMarks}
            />
          </div>
        </div>

        {/* Live Output Panel */}
        <div className="flex min-h-[340px] min-w-0 flex-col bg-[var(--studio-surface)]">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--studio-border)] px-3.5 py-2.5">
            <div className={segmentGroup} role="tablist" aria-label="출력 형식">
              <button
                type="button"
                role="tab"
                aria-selected={outputTab === 'prompt'}
                onClick={() => setOutputTab('prompt')}
                className={`${segmentItem(outputTab === 'prompt')} inline-flex items-center gap-1.5`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>AI 스펙</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={outputTab === 'code'}
                onClick={() => setOutputTab('code')}
                className={`${segmentItem(outputTab === 'code')} inline-flex items-center gap-1.5`}
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>React 코드</span>
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="hidden font-mono text-[11px] text-[var(--studio-text-muted)] sm:inline">
                ~{compiledOutput.tokens.toLocaleString()} tok
              </span>
              <button type="button" onClick={() => void handleCopy()} className={btnSmall}>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-[var(--studio-socket)]" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                <span>{copied ? '복사됨' : '복사'}</span>
              </button>
            </div>
          </div>

          <pre className="max-h-[360px] flex-1 overflow-auto bg-[var(--studio-surface-subtle)] p-4 font-mono text-[11.5px] leading-[1.6] text-[var(--studio-text-secondary)]">
            <code>{activeText.slice(0, 2600)}</code>
          </pre>

          <div className="flex items-center justify-between gap-2 border-t border-[var(--studio-border)] px-3.5 py-2.5 text-[12px]">
            <span className="text-[var(--studio-text-muted)]">
              설정을 바꾸면 프롬프트와 코드가 즉시 갱신됩니다
            </span>
            <button
              type="button"
              onClick={() => void handleOpenInStudio()}
              className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--studio-accent)] hover:underline"
            >
              <span>이 설정으로 편집</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
