import {
  Check,
  ChevronDown,
  Download,
  FolderOpen,
  Home,
  Keyboard,
  LayoutTemplate,
  LibraryBig,
  Maximize,
  Minus,
  Moon,
  Pencil,
  Play,
  Plus,
  Redo2,
  Share,
  SlidersHorizontal,
  Sun,
  Undo2,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { ModuLogoMark } from '@/components/brand/ModuLogo';
import { Button, IconButton, MenuItem, Popover } from '@/components/ui';
import { exportProjectJsonFile, parseImportedProjectJson } from '@/engines/handoff/exportHandoff';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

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

const ZOOM_MIN = 0.25;
const ZOOM_MAX = 2.2;

/**
 * Easy-mode top bar: only what a first-time maker needs.
 * Home menu · project name · undo/redo · zoom · try it · expert mode · export.
 * (Snapshot, Set-of-Mark, lint, rulers and the 3-mode switch stay in Pro mode.)
 */
export function EasyTopBar({ onOpenOutput, onWarmupCapture }: EasyTopBarProps) {
  const navigate = useNavigate();

  const project = useStudioStore((s) => s.project);
  const undoCount = useStudioStore((s) => s.undoStack.length);
  const redoCount = useStudioStore((s) => s.redoStack.length);
  const undo = useStudioStore((s) => s.undo);
  const redo = useStudioStore((s) => s.redo);
  const updateProjectMeta = useStudioStore((s) => s.updateProjectMeta);
  const importProject = useStudioStore((s) => s.importProject);

  const studioTheme = useCanvasSessionStore((s) => s.studioTheme);
  const toggleStudioTheme = useCanvasSessionStore((s) => s.toggleStudioTheme);
  const setEditorMode = useCanvasSessionStore((s) => s.setEditorMode);
  const mode = useCanvasSessionStore((s) => s.mode);
  const setMode = useCanvasSessionStore((s) => s.setMode);
  const zoom = useCanvasSessionStore((s) => s.camera.zoom);
  const setCamera = useCanvasSessionStore((s) => s.setCamera);
  const triggerFitViewport = useCanvasSessionStore((s) => s.triggerFitViewport);
  const setShortcutsModalOpen = useCanvasSessionStore((s) => s.setShortcutsModalOpen);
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

  const stepZoom = (delta: number) =>
    setCamera({ zoom: Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, Number((zoom + delta).toFixed(2)))) });

  const handleImportProject = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.modu.json,.forma.json,.blockspec.json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const imported = parseImportedProjectJson(await file.text());
        await importProject(imported);
        selectOnly(null);
        toast.success(`"${imported.name}" 프로젝트를 열었습니다.`);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : '프로젝트 파일을 불러오지 못했습니다.');
      }
    };
    input.click();
  };

  return (
    <header className="relative z-40 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 text-[var(--studio-text)] select-none">
      {/* LEFT: home menu + project name */}
      <div className="flex min-w-0 items-center gap-2">
        <Popover
          width={248}
          trigger={({ active, ...triggerProps }) => (
            <button
              type="button"
              aria-haspopup="menu"
              title="Modu 메뉴"
              className={`flex h-10 shrink-0 items-center gap-2 rounded-ui pr-2 pl-1.5 transition-colors ${
                active ? 'bg-[var(--studio-hover)]' : 'hover:bg-[var(--studio-hover)]'
              }`}
              {...triggerProps}
            >
              <ModuLogoMark size={26} />
              <ChevronDown className="h-4 w-4 text-[var(--studio-text-muted)]" />
            </button>
          )}
        >
          {(close) => (
            <div role="menu" className="p-1.5">
              <MenuItem
                icon={<Home className="h-4 w-4" />}
                onClick={() => {
                  close();
                  navigate('/');
                }}
              >
                처음 화면으로
              </MenuItem>
              <MenuItem
                icon={<LibraryBig className="h-4 w-4" />}
                onClick={() => {
                  close();
                  navigate('/projects');
                }}
              >
                내 프로젝트
              </MenuItem>
              <MenuItem
                icon={<LayoutTemplate className="h-4 w-4" />}
                onClick={() => {
                  close();
                  navigate('/templates');
                }}
              >
                템플릿 둘러보기
              </MenuItem>
              <div className="my-1.5 h-px bg-[var(--studio-border)]" />
              <MenuItem
                icon={<Download className="h-4 w-4" />}
                onClick={() => {
                  close();
                  exportProjectJsonFile(project);
                  toast.success('프로젝트 파일(.modu.json)을 저장했습니다.');
                }}
              >
                파일로 저장하기
              </MenuItem>
              <MenuItem
                icon={<FolderOpen className="h-4 w-4" />}
                onClick={() => {
                  close();
                  handleImportProject();
                }}
              >
                파일 불러오기
              </MenuItem>
              <div className="my-1.5 h-px bg-[var(--studio-border)]" />
              <MenuItem
                icon={
                  studioTheme === 'dark' ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )
                }
                onClick={toggleStudioTheme}
              >
                {studioTheme === 'dark' ? '밝은 화면으로 바꾸기' : '어두운 화면으로 바꾸기'}
              </MenuItem>
              <MenuItem
                icon={<Keyboard className="h-4 w-4" />}
                onClick={() => {
                  close();
                  setShortcutsModalOpen(true);
                }}
              >
                단축키 보기
              </MenuItem>
            </div>
          )}
        </Popover>

        <input
          value={project.name}
          onChange={(e) => updateProjectMeta({ name: e.target.value })}
          aria-label="프로젝트 이름"
          title="눌러서 이름 바꾸기"
          className="h-9 w-[220px] max-w-[30vw] min-w-0 truncate rounded-ui border border-transparent bg-transparent px-2.5 text-ui-lg font-semibold tracking-[-0.01em] text-[var(--studio-text)] transition-colors hover:bg-[var(--studio-hover)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface)] focus:outline-none"
        />
        <span className="hidden text-ui-xs text-[var(--studio-text-muted)] lg:inline">
          자동 저장
        </span>
      </div>

      {/* CENTER: the whole journey in one line */}
      <ol className="hidden items-center gap-0.5 min-[1400px]:flex" aria-label="만드는 순서">
        {FLOW_STEPS.map((step, i) => {
          const active = i === currentStep;
          const done = i < currentStep;
          return (
            <li key={step.id} className="flex items-center gap-0.5">
              {i > 0 && <span className="mx-1 h-px w-4 bg-[var(--studio-border-strong)]" />}
              <button
                type="button"
                title={step.hint}
                aria-current={active ? 'step' : undefined}
                onClick={() => goToStep(i)}
                className={`flex h-9 items-center gap-2 rounded-full pr-3 pl-1.5 text-ui-sm font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]'
                    : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
                }`}
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-ui-xs ${
                    active
                      ? 'bg-[var(--studio-accent)] text-[var(--studio-on-accent)]'
                      : done
                        ? 'bg-[var(--studio-success-soft)] text-[var(--studio-success)]'
                        : 'bg-[var(--studio-elevated)] text-[var(--studio-text-muted)]'
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
                </span>
                {step.label}
              </button>
            </li>
          );
        })}
      </ol>

      {/* RIGHT: history · zoom · try · expert · export */}
      <div className="flex shrink-0 items-center gap-1.5">
        <IconButton label="되돌리기 (Ctrl+Z)" disabled={undoCount === 0} onClick={undo}>
          <Undo2 className="h-[18px] w-[18px]" />
        </IconButton>
        <IconButton label="다시 하기 (Ctrl+Shift+Z)" disabled={redoCount === 0} onClick={redo}>
          <Redo2 className="h-[18px] w-[18px]" />
        </IconButton>

        <div className="mx-1 hidden h-9 items-center rounded-ui border border-[var(--studio-border)] md:flex">
          <IconButton
            size="sm"
            label="작게 보기"
            onClick={() => stepZoom(-0.1)}
            disabled={zoom <= ZOOM_MIN}
          >
            <Minus className="h-4 w-4" />
          </IconButton>
          <button
            type="button"
            onClick={() => triggerFitViewport()}
            title="화면에 맞추기"
            className="h-8 min-w-[52px] rounded-[8px] px-1 text-ui-sm font-semibold text-[var(--studio-text-secondary)] tabular-nums hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
          >
            {Math.round(zoom * 100)}%
          </button>
          <IconButton
            size="sm"
            label="크게 보기"
            onClick={() => stepZoom(0.1)}
            disabled={zoom >= ZOOM_MAX}
          >
            <Plus className="h-4 w-4" />
          </IconButton>
          <IconButton size="sm" label="화면에 맞추기" onClick={() => triggerFitViewport()}>
            <Maximize className="h-4 w-4" />
          </IconButton>
        </div>

        <Button
          variant="ghost"
          className="hidden lg:inline-flex"
          onClick={() => setEditorMode('pro')}
        >
          <SlidersHorizontal className="h-4 w-4" />
          전문가 모드
        </Button>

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
