import { Pencil, Play, Share } from 'lucide-react';
import { Fragment } from 'react';
import { Button } from '@/components/ui';
import {
  EditorModeSwitch,
  HistoryButtons,
  ProjectNameField,
  STUDIO_TOP_BAR_CLASS,
  StepConnector,
  StepPill,
  StudioMainMenu,
  ZoomControl,
} from '@/components/workbench/StudioBarParts';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';

interface EasyTopBarProps {
  onOpenOutput: () => void;
  onWarmupCapture: () => void;
}

const FLOW_STEPS = [
  { id: 'pick', label: '고르기', hint: '완성된 화면에서 고르거나 바꿔요' },
  { id: 'build', label: '조립하기', hint: '필요한 부분을 차례로 쌓아요' },
  { id: 'refine', label: '다듬기', hint: '색과 글자, 세부 모양을 맞춰요' },
  { id: 'export', label: '내보내기', hint: '개발용 설명과 코드로 꺼내요' },
] as const;

/**
 * Easy-mode top bar: only what a first-time maker needs.
 * Home menu · project name · 4-step flow · undo/redo · zoom · mode switch · try it · export.
 * Built from the same StudioBarParts as the Pro bar, so both modes share one frame.
 * (Snapshot, Set-of-Mark, lint, rulers and the workspace tabs stay in Pro mode.)
 */
export function EasyTopBar({ onOpenOutput, onWarmupCapture }: EasyTopBarProps) {
  const mode = useCanvasSessionStore((s) => s.mode);
  const setMode = useCanvasSessionStore((s) => s.setMode);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const leftTab = useCanvasSessionStore((s) => s.leftTab);
  const leftPanelOpen = useCanvasSessionStore((s) => s.leftPanelOpen);
  const setLeftTab = useCanvasSessionStore((s) => s.setLeftTab);
  const toggleLeftPanel = useCanvasSessionStore((s) => s.toggleLeftPanel);
  const hasSelection = useCanvasSessionStore((s) => s.selectedIds.length > 0);
  const outputOpen = useCanvasSessionStore((s) => s.outputDrawerOpen);

  const isPlaying = mode === 'play';

  // Where the user currently is in the four-step flow
  const currentStep = outputOpen
    ? 3
    : leftTab === 'templates'
      ? 0
      : hasSelection || leftTab === 'styles' || leftTab === 'brand'
        ? 2
        : 1;

  const openLeftTab = (tab: 'templates' | 'guide' | 'styles') => {
    setLeftTab(tab);
    if (!leftPanelOpen) toggleLeftPanel();
  };

  const goToStep = (index: number) => {
    if (index === 0) openLeftTab('templates');
    else if (index === 1) {
      selectOnly(null);
      openLeftTab('guide');
    } else if (index === 2) openLeftTab('styles');
    else onOpenOutput();
  };

  return (
    <header className={STUDIO_TOP_BAR_CLASS}>
      {/* LEFT: home menu + project name */}
      <div className="flex min-w-0 items-center gap-2">
        <StudioMainMenu variant="easy" />
        <ProjectNameField className="w-[220px] max-w-[30vw]" />
        <span className="hidden text-ui-xs text-[var(--studio-text-muted)] lg:inline">
          자동 저장
        </span>
      </div>

      {/* CENTER: the whole journey in one line */}
      <nav aria-label="만드는 순서" className="hidden items-center gap-0.5 min-[1400px]:flex">
        {FLOW_STEPS.map((step, i) => (
          <Fragment key={step.id}>
            {i > 0 && <StepConnector />}
            <StepPill
              index={i + 1}
              label={step.label}
              hint={step.hint}
              active={i === currentStep}
              done={i < currentStep}
              onClick={() => goToStep(i)}
            />
          </Fragment>
        ))}
      </nav>

      {/* RIGHT: history · zoom · mode · try · export */}
      <div className="flex shrink-0 items-center gap-1.5">
        <HistoryButtons />
        <ZoomControl />
        <EditorModeSwitch className="hidden lg:flex" />

        <Button
          active={isPlaying}
          onClick={() => {
            selectOnly(null);
            setMode(isPlaying ? 'edit' : 'play');
          }}
        >
          {isPlaying ? <Pencil className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          {isPlaying ? '편집으로 돌아가기' : '눌러 보기'}
        </Button>

        <Button variant="primary" onClick={onOpenOutput} onMouseEnter={onWarmupCapture}>
          <Share className="h-4 w-4" />
          내보내기
        </Button>
      </div>
    </header>
  );
}
