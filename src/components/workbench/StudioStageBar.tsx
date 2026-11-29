import { X } from 'lucide-react';
import { Fragment, useMemo } from 'react';
import { IconButton } from '@/components/ui';
import {
  STUDIO_SUB_BAR_CLASS,
  StepConnector,
  StepPill,
} from '@/components/workbench/StudioBarParts';
import { computeDesignAuditReport } from '@/engines/ux-lint/autoFixer';
import { ALL_CATALOG_ITEMS } from '@/registry/catalog';
import { THEME_PRESETS } from '@/registry/themes/presets';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

interface StudioStageBarProps {
  onOpenOutput: () => void;
}

/**
 * Pro-mode second row: the six build stages, drawn with the same step pills
 * as the Easy bar's four-step flow.
 */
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

  const scoreTone =
    audit.score >= 88
      ? 'text-[var(--studio-success)]'
      : audit.score >= 70
        ? 'text-[var(--studio-warn)]'
        : 'text-[var(--studio-danger)]';

  const stages = [
    {
      num: 1,
      label: '기획',
      done: screenCount >= 1,
      onClick: () => setKickoffWizardOpen(true),
      tip: '60초 마법사로 여러 화면의 앱 구조를 한 번에 만듭니다.',
    },
    {
      num: 2,
      label: '디자인 시스템',
      done: true,
      onClick: () => setRightTab('system'),
      tip: `테마 프리셋 ${THEME_PRESETS.length}종과 브랜드 팔레트·다이얼을 설정합니다.`,
    },
    {
      num: 3,
      label: '화면 조립',
      done: Object.keys(project.artboards[project.activeArtboardId]?.nodes ?? {}).length > 0,
      onClick: () => {
        setCanvasViewMode('focus');
        setRightTab('design');
      },
      tip: `컴포넌트 ${ALL_CATALOG_ITEMS.length}종을 조립하고 글자·개수·모양을 바로 고칩니다.`,
    },
    {
      num: 4,
      label: `앱 플로우 ${screenCount}`,
      done: flowCount > 0,
      onClick: () => {
        setCanvasViewMode('flow-map');
        setRightTab('prototype');
      },
      tip: '여러 화면을 서로 잇고 프리뷰에서 직접 눌러 보며 확인합니다.',
    },
    {
      num: 5,
      label: (
        <>
          자동 검수 <span className={`tabular-nums ${scoreTone}`}>{audit.score}점</span>
        </>
      ),
      done: audit.score >= 88,
      onClick: () => setRightTab('system'),
      tip: '대비·8px 그리드·고립 화면·예외 상태를 한 번에 자동 수정합니다.',
    },
    {
      num: 6,
      label: '내보내기',
      done: false,
      onClick: onOpenOutput,
      tip: 'React 코드, AI 프롬프트, Agent Skill로 꺼냅니다.',
    },
  ];

  const activeStage = stages.find((s) => s.num === currentStage) ?? stages[2];

  return (
    <div data-studio-stage-bar="true" className={STUDIO_SUB_BAR_CLASS}>
      <nav aria-label="만드는 단계" className="flex min-w-0 items-center gap-0.5 overflow-x-auto">
        {stages.map((st, idx) => (
          <Fragment key={st.num}>
            {idx > 0 && <StepConnector />}
            <StepPill
              index={st.num}
              label={st.label}
              hint={st.tip}
              active={st.num === currentStage}
              done={st.done}
              onClick={st.onClick}
            />
          </Fragment>
        ))}
      </nav>

      <div className="flex min-w-0 shrink items-center gap-2">
        <span className="hidden truncate text-ui-sm text-[var(--studio-text-muted)] min-[1500px]:inline">
          {activeStage.tip}
        </span>
        <IconButton size="sm" label="단계 안내 줄 숨기기" onClick={toggleStageBar}>
          <X className="h-4 w-4" />
        </IconButton>
      </div>
    </div>
  );
}
