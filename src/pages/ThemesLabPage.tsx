import { wcagContrast } from 'culori';
import { ArrowRight, Check, Copy, Moon, RotateCcw, Sparkles, Sun } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import {
  btnPrimary,
  btnSmall,
  pageLead,
  pageTitle,
  segmentGroup,
  segmentItem,
  siteContainer,
} from '@/components/layout/siteUi';
import { ArtboardThumbnail } from '@/components/preview/StaticArtboard';
import { getEntryArtboard, getTemplatePreviewProject } from '@/components/preview/templatePreview';
import { compileDesignMd } from '@/engines/prompt-compiler/compiler';
import {
  buildDesignTokenCssVars,
  createDefaultDesignSystem,
  generatePaletteFromAccent,
  getThemePreset,
  THEME_PRESETS,
} from '@/registry/themes/presets';
import { useStudioStore } from '@/store/useStudioStore';
import type { DesignSystemConfig, FidelityLevel, StudioProject } from '@/types/studio';

const SAMPLE_TEMPLATES = [
  { id: 'saas-dashboard', label: 'SaaS 대시보드' },
  { id: 'mobile-fintech', label: '모바일 핀테크' },
  { id: 'ai-workspace', label: 'AI 워크스페이스' },
] as const;

const DIAL_SPECS: Array<{
  key: keyof DesignSystemConfig['dials'];
  label: string;
  min: number;
  max: number;
  low: string;
  high: string;
}> = [
  { key: 'density', label: '정보 밀도', min: 1, max: 10, low: '여유롭게', high: '촘촘하게' },
  { key: 'roundness', label: '모서리 곡률', min: 0, max: 10, low: '각지게', high: '둥글게' },
  { key: 'elevation', label: '입체감 · 그림자', min: 0, max: 10, low: '플랫', high: '깊게' },
  { key: 'motion', label: '모션 강도', min: 0, max: 10, low: '절제', high: '생동감' },
];

function formatContrastBadge(
  fg: string,
  bg: string,
): { ratio: string; grade: 'AAA' | 'AA' | 'Low' } {
  const r = wcagContrast(fg, bg);
  const grade = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : 'Low';
  return { ratio: `${r.toFixed(1)}:1`, grade };
}

export function ThemesLabPage() {
  const navigate = useNavigate();
  const project = useStudioStore((s) => s.project);
  const applyProjectMutation = useStudioStore((s) => s.applyProjectMutation);

  const [draft, setDraft] = useState<DesignSystemConfig>(() =>
    createDefaultDesignSystem(project.designSystem.presetId),
  );
  const [accentHex, setAccentHex] = useState(draft.palette.accent);
  const [customDark, setCustomDark] = useState(
    () => getThemePreset(project.designSystem.presetId).isDark,
  );
  const [sampleId, setSampleId] = useState<string>('saas-dashboard');
  const [tokenTab, setTokenTab] = useState<'css' | 'design-md'>('css');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = '디자인 시스템 랩 · Modu';
  }, []);

  const selectPreset = (presetId: string) => {
    const preset = getThemePreset(presetId);
    const next = createDefaultDesignSystem(presetId);
    next.fidelity = draft.fidelity;
    setDraft(next);
    setAccentHex(preset.palette.accent);
    setCustomDark(preset.isDark);
  };

  const applyCustomAccent = (hex: string, dark: boolean) => {
    setAccentHex(hex);
    setCustomDark(dark);
    setDraft((prev) => ({
      ...prev,
      presetId: 'custom',
      palette: generatePaletteFromAccent(hex, dark),
    }));
  };

  const sampleProject: StudioProject | null = useMemo(() => {
    const base = getTemplatePreviewProject(sampleId);
    if (!base) return null;
    return { ...base, designSystem: draft };
  }, [sampleId, draft]);

  const sampleEntry = useMemo(
    () => (sampleProject ? getEntryArtboard(sampleProject) : undefined),
    [sampleProject],
  );

  const cssVarsText = useMemo(() => {
    const vars = buildDesignTokenCssVars(draft);
    const lines = Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`);
    return `:root {\n${lines.join('\n')}\n}`;
  }, [draft]);

  const designMdText = useMemo(() => {
    if (!sampleProject) return '';
    return compileDesignMd(sampleProject, 'ko');
  }, [sampleProject]);

  const activeTokenText = tokenTab === 'css' ? cssVarsText : designMdText;

  const contrastChecks = useMemo(
    () => [
      {
        label: '본문 / 배경',
        ...formatContrastBadge(draft.palette.textPrimary, draft.palette.surface),
      },
      {
        label: '보조 텍스트 / 배경',
        ...formatContrastBadge(draft.palette.textSecondary, draft.palette.surface),
      },
      {
        label: '버튼 텍스트 / 액센트',
        ...formatContrastBadge(draft.palette.accentForeground, draft.palette.accent),
      },
    ],
    [draft.palette],
  );

  const handleCopyTokens = async () => {
    try {
      await navigator.clipboard.writeText(activeTokenText);
      setCopied(true);
      toast.success(tokenTab === 'css' ? 'CSS 변수를 복사했습니다.' : 'DESIGN.md를 복사했습니다.');
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      toast.error('클립보드 복사에 실패했습니다.');
    }
  };

  const handleApplyToStudio = () => {
    applyProjectMutation('디자인 시스템 랩 테마 적용', (target) => {
      target.designSystem = structuredClone(draft);
    });
    toast.success(`"${project.name}" 프로젝트에 디자인 시스템을 적용했습니다.`);
    navigate(`/studio/${project.id}`);
  };

  const currentPresetMeta = draft.presetId === 'custom' ? null : getThemePreset(draft.presetId);

  return (
    <div className="py-10 md:py-14">
      <div className={siteContainer}>
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--studio-border)] pb-8 lg:flex-row lg:items-end">
          <div>
            <h1 className={pageTitle}>디자인 시스템 랩</h1>
            <p className={pageLead}>
              {THEME_PRESETS.length}종 프리셋과 OKLCH 브랜드 팔레트 생성기, 4대 스타일 다이얼을
              실시간으로 조합해 보고 현재 프로젝트에 바로 적용하세요.
            </p>
          </div>
          <button type="button" onClick={handleApplyToStudio} className={btnPrimary}>
            <Sparkles className="h-4 w-4" />
            <span>현재 프로젝트에 적용 후 스튜디오 열기</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Main 2-column Lab */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[380px_1fr] lg:items-start">
          {/* Left Controls */}
          <div className="space-y-6">
            {/* 12 Presets */}
            <section className="rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[13.5px] font-bold">프리셋 ({THEME_PRESETS.length}종)</h2>
                <button
                  type="button"
                  onClick={() => selectPreset('clean-saas')}
                  className="inline-flex items-center gap-1 text-[11.5px] text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]"
                >
                  <RotateCcw className="h-3 w-3" /> 초기화
                </button>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {THEME_PRESETS.map((preset) => {
                  const active = draft.presetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => selectPreset(preset.id)}
                      className={`flex flex-col gap-1.5 rounded-[9px] border p-2.5 text-left transition-colors ${
                        active
                          ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)]'
                          : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] hover:border-[var(--studio-border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1">
                          {[
                            preset.palette.background,
                            preset.palette.surface,
                            preset.palette.accent,
                            preset.palette.textPrimary,
                          ].map((hex, i) => (
                            <span
                              key={i}
                              className="h-3 w-3 rounded-full border border-black/20"
                              style={{ background: hex }}
                            />
                          ))}
                        </div>
                        <span className="font-mono text-[9.5px] text-[var(--studio-text-muted)]">
                          {preset.isDark ? 'Dark' : 'Light'}
                        </span>
                      </div>
                      <div className="truncate text-[12px] font-semibold text-[var(--studio-text)]">
                        {preset.koName}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* OKLCH Brand Accent Generator */}
            <section className="rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-4">
              <h2 className="text-[13.5px] font-bold">OKLCH 브랜드 컬러 자동 생성</h2>
              <p className="mt-1 text-[12px] text-[var(--studio-text-secondary)]">
                대표 색상 하나만 지정하면 배경·표면·보더·텍스트 대비를 자동 계산합니다.
              </p>

              <div className="mt-3 flex items-center gap-2">
                <label className="relative flex h-9 w-11 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[7px] border border-[var(--studio-border-strong)]">
                  <input
                    type="color"
                    value={accentHex}
                    onChange={(e) => applyCustomAccent(e.target.value, customDark)}
                    aria-label="브랜드 대표 색상 선택"
                    className="h-12 w-12 cursor-pointer border-0 bg-transparent p-0"
                  />
                </label>
                <input
                  value={accentHex}
                  onChange={(e) => {
                    const v = e.target.value;
                    setAccentHex(v);
                    if (/^#[0-9a-fA-F]{6}$/.test(v)) applyCustomAccent(v, customDark);
                  }}
                  aria-label="브랜드 색상 HEX 코드"
                  className="h-9 flex-1 rounded-[7px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-2.5 font-mono text-[12.5px] focus:border-[var(--studio-accent)] focus:outline-none"
                />
                <div className={segmentGroup}>
                  <button
                    type="button"
                    onClick={() => applyCustomAccent(accentHex, false)}
                    aria-pressed={!customDark}
                    aria-label="라이트 팔레트"
                    className={`${segmentItem(!customDark)} px-2`}
                  >
                    <Sun className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => applyCustomAccent(accentHex, true)}
                    aria-pressed={customDark}
                    aria-label="다크 팔레트"
                    className={`${segmentItem(customDark)} px-2`}
                  >
                    <Moon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </section>

            {/* 4 Design Dials */}
            <section className="rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-4">
              <h2 className="text-[13.5px] font-bold">스타일 다이얼</h2>
              <div className="mt-3 space-y-4">
                {DIAL_SPECS.map((d) => {
                  const value = draft.dials[d.key];
                  return (
                    <label key={d.key} className="block">
                      <div className="flex items-center justify-between text-[12.5px]">
                        <span className="font-medium text-[var(--studio-text)]">{d.label}</span>
                        <span className="font-mono text-[12px] font-semibold text-[var(--studio-accent)]">
                          {value}
                        </span>
                      </div>
                      <input
                        type="range"
                        min={d.min}
                        max={d.max}
                        value={value}
                        onChange={(e) =>
                          setDraft((prev) => ({
                            ...prev,
                            dials: { ...prev.dials, [d.key]: Number(e.target.value) },
                          }))
                        }
                        className="mt-1.5 w-full accent-[var(--studio-accent)]"
                      />
                      <div className="flex justify-between text-[10.5px] text-[var(--studio-text-muted)]">
                        <span>{d.low}</span>
                        <span>{d.high}</span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Live Preview & Token Inspector */}
          <div className="space-y-6">
            {/* Live Preview */}
            <section className="overflow-hidden rounded-[12px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-4 py-2.5">
                <div className={segmentGroup} role="tablist" aria-label="미리보기 샘플">
                  {SAMPLE_TEMPLATES.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={sampleId === s.id}
                      onClick={() => setSampleId(s.id)}
                      className={segmentItem(sampleId === s.id)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>

                <div className={segmentGroup} role="toolbar" aria-label="피델리티">
                  {(
                    [
                      ['lofi', 'Wire'],
                      ['midfi', 'Mid'],
                      ['hifi', 'Hi-Fi'],
                    ] as Array<[FidelityLevel, string]>
                  ).map(([fid, lbl]) => (
                    <button
                      key={fid}
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, fidelity: fid }))}
                      aria-pressed={draft.fidelity === fid}
                      className={segmentItem(draft.fidelity === fid)}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="modu-canvas-grid bg-[var(--studio-canvas)] bg-[length:20px_20px] p-4 sm:p-5">
                {sampleProject && sampleEntry && (
                  <div className="overflow-hidden rounded-[10px] border border-[var(--studio-border)] shadow-[var(--studio-shadow-dock)]">
                    <ArtboardThumbnail
                      artboard={sampleEntry}
                      designSystem={draft}
                      aspect={sampleEntry.preset === 'mobile' ? 0.58 : 0.62}
                      fit={sampleEntry.preset === 'mobile' ? 'contain' : 'width'}
                    />
                  </div>
                )}
              </div>

              {/* WCAG Contrast Strip */}
              <div className="grid gap-3 border-t border-[var(--studio-border)] bg-[var(--studio-surface)] px-4 py-3 sm:grid-cols-3">
                {contrastChecks.map((c) => (
                  <div key={c.label} className="flex items-center justify-between text-[12px]">
                    <span className="text-[var(--studio-text-secondary)]">{c.label}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[11px] font-semibold ${
                        c.grade === 'Low'
                          ? 'bg-[var(--studio-warn-soft)] text-[var(--studio-warn)]'
                          : 'bg-[var(--studio-socket-soft)] text-[var(--studio-socket)]'
                      }`}
                    >
                      {c.ratio} {c.grade}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Do / Don't Guidelines */}
            <section className="grid gap-4 rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-5 sm:grid-cols-2">
              <div>
                <h3 className="text-[13px] font-bold text-[var(--studio-socket)]">
                  권장 가이드 (Do)
                </h3>
                <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-[var(--studio-text-secondary)]">
                  {draft.customDos.map((line, i) => (
                    <li key={i}>• {line}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-[13px] font-bold text-[var(--studio-danger)]">
                  지양 가이드 (Don&apos;t)
                </h3>
                <ul className="mt-2 space-y-1.5 text-[13px] leading-relaxed text-[var(--studio-text-secondary)]">
                  {draft.customDonts.map((line, i) => (
                    <li key={i}>• {line}</li>
                  ))}
                </ul>
              </div>
              {currentPresetMeta && (
                <p className="border-t border-[var(--studio-border)] pt-3 text-[12px] text-[var(--studio-text-muted)] sm:col-span-2">
                  {currentPresetMeta.mood}
                </p>
              )}
            </section>

            {/* Token Export */}
            <section className="overflow-hidden rounded-[12px] border border-[var(--studio-border)] bg-[var(--studio-surface)]">
              <div className="flex items-center justify-between border-b border-[var(--studio-border)] px-4 py-2.5">
                <div className={segmentGroup} role="tablist" aria-label="토큰 형식">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tokenTab === 'css'}
                    onClick={() => setTokenTab('css')}
                    className={segmentItem(tokenTab === 'css')}
                  >
                    CSS 변수
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tokenTab === 'design-md'}
                    onClick={() => setTokenTab('design-md')}
                    className={segmentItem(tokenTab === 'design-md')}
                  >
                    DESIGN.md
                  </button>
                </div>
                <button type="button" onClick={() => void handleCopyTokens()} className={btnSmall}>
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[var(--studio-socket)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? '복사됨' : '복사'}</span>
                </button>
              </div>
              <pre className="max-h-72 overflow-auto bg-[var(--studio-surface-subtle)] p-4 font-mono text-[11.5px] leading-[1.6] text-[var(--studio-text-secondary)]">
                <code>{activeTokenText}</code>
              </pre>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
