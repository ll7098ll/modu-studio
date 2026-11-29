import {
  CheckCircle2,
  Code2,
  GitBranch,
  LayoutGrid,
  Palette,
  ShieldCheck,
  Wand2,
  X,
} from 'lucide-react';
import { useMemo } from 'react';
import { computeDesignAuditReport } from '@/engines/ux-lint/autoFixer';
import { ALL_CATALOG_ITEMS } from '@/registry/catalog';
import { THEME_PRESETS } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

interface StudioStageBarProps {
  onOpenOutput: () => void;
}

export function StudioStageBar({ onOpenOutput }: StudioStageBarProps) {
  const showStageBar = useCanvasSessionStore((s) => s.showStageBar);
  const toggleStageBar = useCanvasSessionStore((s) => s.toggleStageBar);
  const canvasViewMode = useCanvasSessionStore((s) => s.canvasViewMode);
  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);
  const setRightTab = useCanvasSessionStore((s) => s.setRightTab);
  const rightTab = useCanvasSessionStore((s) => s.rightTab);
  const setKickoffWizardOpen = useCanvasSessionStore((s) => s.setKickoffWizardOpen);
  const outputDrawerOpen = useCanvasSessionStore((s) => s.outputDrawerOpen);

  const project = useStudioStore((s) => s.project);
  const audit = useMemo(() => computeDesignAuditReport(project), [project]);

  if (!showStageBar) return null;

  const screenCount = Object.keys(project.artboards).length;
  const flowCount = (project.screenFlows ?? []).length;

  // Infer current highlighted stage cleanly from workspace state
  const currentStage = outputDrawerOpen
    ? 6
    : canvasViewMode === 'flow-map' || rightTab === 'prototype'
      ? 4
      : rightTab === 'system'
        ? audit.fixableCount > 0
          ? 5
          : 2
        : 3;

  const stages = [
    {
      num: 1,
      label: '기획 · 마법사',
      Icon: Wand2,
      done: screenCount >= 1,
      onClick: () => setKickoffWizardOpen(true),
      tip: '60초 마법사로 멀티 스크린 앱 구조를 한 번에 생성합니다.',
    },
    {
      num: 2,
      label: '디자인 시스템',
      Icon: Palette,
      done: true,
      onClick: () => setRightTab('system'),
      tip: `${THEME_PRESETS.length}종 테마 프리셋과 OKLCH 브랜드 팔레트·다이얼을 설정합니다.`,
    },
    {
      num: 3,
      label: '화면 조립',
      Icon: LayoutGrid,
      done: Object.keys(project.artboards[project.activeArtboardId]?.nodes ?? {}).length > 0,
      onClick: () => {
        setCanvasViewMode('focus');
        setRightTab('design');
      },
      tip: `${ALL_CATALOG_ITEMS.length}종 컴포넌트를 조립하고 글자 직접 편집·개수 조절(−/+)·UI 교체를 수행합니다.`,
    },
    {
      num: 4,
      label: `앱 플로우 (${screenCount})`,
      Icon: GitBranch,
      done: flowCount > 0,
      onClick: () => {
        setCanvasViewMode('flow-map');
        setRightTab('prototype');
      },
      tip: '여러 화면을 피그마처럼 연결하고 Play 모드에서 직접 눌러보며 검증합니다.',
    },
    {
      num: 5,
      label: `자동 검수 ${audit.score}점`,
      Icon: ShieldCheck,
      done: audit.score >= 88,
      badgeColor:
        audit.score >= 88
          ? 'text-[var(--studio-socket)]'
          : audit.score >= 70
            ? 'text-[var(--studio-warn)]'
            : 'text-[var(--studio-danger)]',
      onClick: () => setRightTab('system'),
      tip: 'WCAG 대비·8px 그리드·고립 화면·예외 상태를 원클릭 자동 수정합니다.',
    },
    {
      num: 6,
      label: '코드 · AI 내보내기',
      Icon: Code2,
      done: false,
      onClick: onOpenOutput,
      tip: '실행 가능한 React+Tailwind+shadcn 코드 + AI 프롬프트 + Agent Skill을 추출합니다.',
    },
  ];

  const activeStageObj = stages.find((s) => s.num === currentStage) ?? stages[2];

  return (
    <div
      data-studio-stage-bar="true"
      className="flex h-8 shrink-0 items-center justify-between gap-2 border-b border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-3 text-[10.5px] select-none"
    >
      <div className="flex min-w-0 items-center gap-1 overflow-x-auto">
        {stages.map((st, idx) => {
          const isCurrent = st.num === currentStage;
          return (
            <div key={st.num} className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={st.onClick}
                title={st.tip}
                className={`flex items-center gap-1 rounded-[5px] px-2 py-0.5 font-medium transition ${
                  isCurrent
                    ? 'bg-[var(--studio-accent-soft)] font-semibold text-[var(--studio-accent)] ring-1 ring-[var(--studio-accent)]/40'
                    : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
                }`}
              >
                {st.done && !isCurrent ? (
                  <CheckCircle2 className="h-3 w-3 text-[var(--studio-socket)]" />
                ) : (
                  <st.Icon className={`h-3 w-3 ${st.badgeColor ?? ''}`} />
                )}
                <span className="font-mono text-[9.5px] opacity-65">{st.num}</span>
                <span className={st.badgeColor && !isCurrent ? st.badgeColor : ''}>{st.label}</span>
              </button>
              {idx < stages.length - 1 && (
                <span className="text-[var(--studio-border-strong)]">›</span>
              )}
            </div>
          );
        })}
      </div>

      <div className="hidden min-w-0 items-center gap-2 xl:flex">
        <span className="truncate text-[10px] text-[var(--studio-text-muted)]">
          💡 {activeStageObj.tip}
        </span>
        <button
          type="button"
          onClick={toggleStageBar}
          title="6단계 가이드 바 숨기기"
          className="rounded p-0.5 text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
        >
          <X className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
