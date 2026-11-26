import { AlertCircle, CheckCircle2, Sparkles, Wand2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { toast } from 'sonner';
import {
  applyAllAutoFixes,
  applySingleAutoFix,
  computeDesignAuditReport,
} from '@/engines/ux-lint/autoFixer';
import { THEME_PRESETS } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { StudioProject, UxLintIssue } from '@/types/studio';

interface SystemTabContentProps {
  project: StudioProject;
  lintIssues: UxLintIssue[];
}

export function SystemTabContent({ project }: SystemTabContentProps) {
  const [customAccent, setCustomAccent] = useState(
    project.designSystem.palette.accent || '#2563eb',
  );
  const [customDark, setCustomDark] = useState(false);
  const focusNodeByMarkId = useCanvasSessionStore((s) => s.focusNodeByMarkId);
  const audit = useMemo(() => computeDesignAuditReport(project), [project]);

  const handleAutoFixOne = (fixId: string, label: string) => {
    useStudioStore.getState().applyProjectMutation(`자동 수정: ${label}`, (draft) => {
      applySingleAutoFix(draft, fixId);
    });
    toast.success(`자동 수정 완료: ${label}`);
  };

  const handleAutoFixAll = () => {
    let fixed = 0;
    useStudioStore.getState().applyProjectMutation('디자인 품질 일괄 자동 수정', (draft) => {
      fixed = applyAllAutoFixes(draft);
    });
    if (fixed > 0) {
      toast.success(`${fixed}개 디자인 품질 이슈를 자동으로 수정했습니다 (Ctrl+Z로 취소 가능).`);
    } else {
      toast.info('자동 수정할 항목이 없습니다.');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto text-[11.5px]">
      {/* Curated Design Systems */}
      <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
        <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
          디자인 시스템 프리셋
        </h3>
        <div className="grid grid-cols-2 gap-1.5">
          {THEME_PRESETS.map((preset) => {
            const active = project.designSystem.presetId === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => useStudioStore.getState().applyThemePreset(preset.id)}
                className={`flex flex-col gap-1.5 rounded-[5px] border p-2 text-left transition ${
                  active
                    ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)]'
                    : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] hover:border-[var(--studio-border-strong)]'
                }`}
              >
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
                <div className="truncate text-[11px] font-medium text-[var(--studio-text)]">
                  {preset.koName}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* OKLCH Brand Color Generator */}
      <section className="space-y-2 border-b border-[var(--studio-border)] px-3 py-2.5">
        <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">
          OKLCH 브랜드 팔레트 생성
        </h3>
        <div className="flex items-center gap-1.5">
          <label className="relative h-7 w-8 shrink-0 cursor-pointer overflow-hidden rounded-[5px] border border-[var(--studio-border-strong)]">
            <input
              type="color"
              value={customAccent}
              onChange={(e) => setCustomAccent(e.target.value)}
              aria-label="브랜드 포인트 색상"
              className="absolute -inset-2 h-10 w-10 cursor-pointer opacity-0"
            />
            <span className="block h-full w-full" style={{ background: customAccent }} />
          </label>
          <button
            type="button"
            onClick={() => setCustomDark((d) => !d)}
            className="h-7 rounded-[5px] bg-[var(--studio-elevated)] px-2 text-[10.5px] font-medium text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
          >
            {customDark ? '다크' : '라이트'}
          </button>
          <button
            type="button"
            onClick={() => {
              useStudioStore.getState().applyAccentColor(customAccent, customDark);
              toast.success('OKLCH 조화 팔레트를 생성해 적용했습니다.');
            }}
            className="h-7 flex-1 rounded-[5px] bg-[var(--studio-accent)] text-[11px] font-semibold text-white hover:bg-[var(--studio-accent-hover)]"
          >
            토큰 적용
          </button>
        </div>
      </section>

      {/* 4 Design Dials */}
      <section className="space-y-2.5 border-b border-[var(--studio-border)] px-3 py-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-semibold text-[var(--studio-text)]">디자인 다이얼</h3>
          <span className="font-mono text-[9.5px] text-[var(--studio-text-muted)]">
            DESIGN.md 연동
          </span>
        </div>
        {(
          [
            ['density', '정보 밀도 (Density)', 1, 10],
            ['roundness', '코너 곡률 (Roundness)', 0, 10],
            ['elevation', '깊이감 (Elevation)', 0, 10],
            ['motion', '모션 강도 (Motion)', 0, 10],
          ] as const
        ).map(([key, label, min, max]) => (
          <div key={key} className="space-y-1">
            <div className="flex justify-between text-[10.5px]">
              <span className="text-[var(--studio-text-secondary)]">{label}</span>
              <span className="font-mono font-semibold tabular-nums text-[var(--studio-accent)]">
                {project.designSystem.dials[key]}/{max}
              </span>
            </div>
            <input
              type="range"
              min={min}
              max={max}
              value={project.designSystem.dials[key]}
              onChange={(e) =>
                useStudioStore.getState().updateDials({ [key]: Number(e.target.value) })
              }
              className="h-1.5 w-full cursor-pointer accent-[#ff5436]"
            />
          </div>
        ))}
      </section>

      {/* Design Quality Score & 1-Click Auto-Fix Design Critic */}
      <section data-design-critic-panel="true" className="space-y-2.5 px-3 py-2.5">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--studio-text)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--studio-accent)]" />
            자동 디자인 검수
          </h3>
          <span
            className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${
              audit.score >= 88
                ? 'bg-[var(--studio-socket-soft)] text-[var(--studio-socket)]'
                : audit.score >= 70
                  ? 'bg-[var(--studio-warn-soft)] text-[var(--studio-warn)]'
                  : 'bg-[var(--studio-danger-soft)] text-[var(--studio-danger)]'
            }`}
          >
            {audit.score}/100 ({audit.grade})
          </span>
        </div>

        {/* Category Score Breakdown */}
        <div className="grid grid-cols-5 gap-1 rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2 text-center">
          {audit.categories.map((cat) => {
            const pct = Math.round((cat.score / cat.max) * 100);
            return (
              <div key={cat.id} className="space-y-1">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--studio-elevated)]">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      background:
                        pct >= 85
                          ? 'var(--studio-socket)'
                          : pct >= 60
                            ? 'var(--studio-warn)'
                            : 'var(--studio-danger)',
                    }}
                  />
                </div>
                <div className="font-mono text-[9.5px] font-bold text-[var(--studio-text)]">
                  {cat.score}/{cat.max}
                </div>
                <div className="truncate text-[8.5px] text-[var(--studio-text-muted)]">
                  {cat.label}
                </div>
              </div>
            );
          })}
        </div>

        {audit.fixableCount > 0 && (
          <button
            type="button"
            data-autofix-all-btn="true"
            onClick={handleAutoFixAll}
            className="flex h-7 w-full items-center justify-center gap-1.5 rounded-[6px] bg-[var(--studio-accent)] text-[11px] font-bold text-white transition hover:bg-[var(--studio-accent-hover)]"
          >
            <Wand2 className="h-3.5 w-3.5" />
            <span>모든 항목 일괄 자동 수정 ({audit.fixableCount}건)</span>
          </button>
        )}

        {audit.issues.length === 0 ? (
          <div className="flex items-center gap-2 rounded-[5px] bg-[var(--studio-socket-soft)] p-2.5 text-[11px] text-[var(--studio-socket)]">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>WCAG 대비·8px 그리드·예외 상태·플로우 모두 프로덕션 기준 통과!</span>
          </div>
        ) : (
          <div className="space-y-1.5">
            {audit.issues.map((issue) => (
              <div
                key={issue.id}
                className="flex flex-col gap-1.5 rounded-[5px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-2"
              >
                <button
                  type="button"
                  onClick={() => issue.markId && focusNodeByMarkId(project, issue.markId)}
                  className="flex w-full flex-col gap-1 text-left"
                >
                  <div className="flex items-center gap-1.5">
                    <AlertCircle
                      className={`h-3.5 w-3.5 shrink-0 ${
                        issue.severity === 'error'
                          ? 'text-[var(--studio-danger)]'
                          : issue.severity === 'warning'
                            ? 'text-[var(--studio-warn)]'
                            : 'text-[var(--studio-accent)]'
                      }`}
                    />
                    <span className="font-medium text-[var(--studio-text)]">{issue.title}</span>
                  </div>
                  <p className="text-[10.5px] leading-snug text-[var(--studio-text-secondary)]">
                    {issue.message}
                  </p>
                </button>
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <span className="truncate text-[9.5px] text-[var(--studio-text-muted)]">
                    {issue.ruleId}
                  </span>
                  {issue.autoFixId && (
                    <button
                      type="button"
                      onClick={() =>
                        handleAutoFixOne(issue.autoFixId!, issue.autoFixLabel ?? issue.title)
                      }
                      className="flex shrink-0 items-center gap-1 rounded-[4px] bg-[var(--studio-accent-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--studio-accent)] hover:bg-[var(--studio-accent)] hover:text-white"
                    >
                      <Wand2 className="h-2.5 w-2.5" />
                      {issue.autoFixLabel ?? '자동 수정'}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
