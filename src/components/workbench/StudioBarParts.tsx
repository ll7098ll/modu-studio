import {
  BookOpen,
  Check,
  ChevronDown,
  CircleHelp,
  Download,
  FolderOpen,
  Home,
  Keyboard,
  LayoutTemplate,
  LibraryBig,
  Maximize,
  Minus,
  Moon,
  Plus,
  Redo2,
  Search,
  Sun,
  Undo2,
  Wand2,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { ModuLogoMark } from '@/components/brand/ModuLogo';
import { IconButton, Kbd, MenuDivider, MenuItem, Popover } from '@/components/ui';
import { exportProjectJsonFile, parseImportedProjectJson } from '@/engines/handoff/exportHandoff';
import { useSaveStatus } from '@/engines/persistence/saveGuard';
import { type EditorMode, useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

/**
 * Parts shared by the Easy and Pro top bars.
 * Both bars are built from these so the logo menu, project name, undo/redo, zoom and the
 * mode switch look and sit the same in either mode; each bar only adds what is unique to it.
 */

export const STUDIO_TOP_BAR_CLASS =
  'relative z-40 flex h-14 shrink-0 items-center justify-between gap-3 border-b border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 text-[var(--studio-text)] select-none';

/** Second row under the top bar (Easy: contextual actions, Pro: build stages). */
export const STUDIO_SUB_BAR_CLASS =
  'relative z-30 flex h-[52px] shrink-0 items-center justify-between gap-3 border-b border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 select-none';

const ZOOM_MIN = 0.25;
const ZOOM_MAX = 2.2;

/* -------------------------------- Main menu ------------------------------- */

export function StudioMainMenu({ variant }: { variant: EditorMode }) {
  const navigate = useNavigate();
  const project = useStudioStore((s) => s.project);
  const importProject = useStudioStore((s) => s.importProject);
  const studioTheme = useCanvasSessionStore((s) => s.studioTheme);
  const toggleStudioTheme = useCanvasSessionStore((s) => s.toggleStudioTheme);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setShortcutsModalOpen = useCanvasSessionStore((s) => s.setShortcutsModalOpen);
  const setKickoffWizardOpen = useCanvasSessionStore((s) => s.setKickoffWizardOpen);
  const setGalleryModalOpen = useCanvasSessionStore((s) => s.setGalleryModalOpen);
  const setCommandPaletteOpen = useCanvasSessionStore((s) => s.setCommandPaletteOpen);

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
    <Popover
      width={264}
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
        <div role="menu" className="max-h-[calc(100vh-88px)] overflow-y-auto p-1.5">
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

          {variant === 'pro' && (
            <>
              <MenuDivider />
              <MenuItem
                icon={<Wand2 className="h-4 w-4" />}
                onClick={() => {
                  close();
                  setKickoffWizardOpen(true);
                }}
              >
                60초 앱 기획 마법사
              </MenuItem>
              <MenuItem
                icon={<BookOpen className="h-4 w-4" />}
                trailing={<Kbd>B</Kbd>}
                onClick={() => {
                  close();
                  setGalleryModalOpen(true);
                }}
              >
                컴포넌트 도감
              </MenuItem>
              <MenuItem
                icon={<Search className="h-4 w-4" />}
                trailing={<Kbd>/</Kbd>}
                onClick={() => {
                  close();
                  setCommandPaletteOpen(true);
                }}
              >
                빠른 모듈 넣기
              </MenuItem>
            </>
          )}

          <MenuDivider />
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

          <MenuDivider />
          <MenuItem
            icon={
              studioTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />
            }
            onClick={toggleStudioTheme}
          >
            {studioTheme === 'dark' ? '밝은 화면으로 바꾸기' : '어두운 화면으로 바꾸기'}
          </MenuItem>
          <MenuItem
            icon={<Keyboard className="h-4 w-4" />}
            trailing={variant === 'pro' ? <Kbd>?</Kbd> : undefined}
            onClick={() => {
              close();
              setShortcutsModalOpen(true);
            }}
          >
            단축키 보기
          </MenuItem>
          {variant === 'pro' && (
            <MenuItem
              icon={<CircleHelp className="h-4 w-4" />}
              onClick={() => {
                close();
                navigate('/guide');
              }}
            >
              사용 가이드
            </MenuItem>
          )}
        </div>
      )}
    </Popover>
  );
}

/* ------------------------------ Project name ------------------------------ */

export function ProjectNameField({ className = '' }: { className?: string }) {
  const name = useStudioStore((s) => s.project.name);
  const updateProjectMeta = useStudioStore((s) => s.updateProjectMeta);
  return (
    <input
      value={name}
      onChange={(e) => updateProjectMeta({ name: e.target.value })}
      aria-label="프로젝트 이름"
      title="눌러서 이름 바꾸기"
      className={`h-9 min-w-0 truncate rounded-ui border border-transparent bg-transparent px-2.5 text-ui-lg font-semibold tracking-[-0.01em] text-[var(--studio-text)] transition-colors hover:bg-[var(--studio-hover)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface)] focus:outline-none ${className}`}
    />
  );
}

/* ------------------------------- Save status ------------------------------ */

function formatSavedTime(at: number | null): string {
  if (!at) return '';
  return new Date(at).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' });
}

/**
 * Shows whether the latest edit is in the browser yet. When saving fails it
 * turns into a button that downloads the project file, so nothing is lost.
 */
export function SaveStatusLabel({ className = '' }: { className?: string }) {
  const state = useSaveStatus((s) => s.state);
  const savedAt = useSaveStatus((s) => s.savedAt);
  const project = useStudioStore((s) => s.project);

  if (state === 'failed') {
    return (
      <button
        type="button"
        onClick={() => {
          exportProjectJsonFile(project);
          toast.success('프로젝트 파일(.modu.json)을 저장했습니다.');
        }}
        title="이 브라우저에 저장하지 못했어요. 눌러서 파일로 저장하세요."
        className={`h-7 shrink-0 rounded-ui bg-[var(--studio-danger-soft)] px-2 text-ui-xs font-semibold text-[var(--studio-danger)] hover:brightness-95 ${className}`}
      >
        저장 안 됨 · 파일로 저장
      </button>
    );
  }

  const label = state === 'pending' ? '저장 중…' : state === 'saved' ? '저장됨' : '자동 저장';
  const title =
    state === 'saved'
      ? `${formatSavedTime(savedAt)}에 이 브라우저에 저장했어요`
      : '고친 내용은 이 브라우저에 자동으로 저장돼요';
  return (
    <span
      title={title}
      className={`shrink-0 text-ui-xs text-[var(--studio-text-muted)] ${className}`}
    >
      {label}
    </span>
  );
}

/* -------------------------------- Undo/redo ------------------------------- */

export function HistoryButtons() {
  const undoCount = useStudioStore((s) => s.undoStack.length);
  const redoCount = useStudioStore((s) => s.redoStack.length);
  const undo = useStudioStore((s) => s.undo);
  const redo = useStudioStore((s) => s.redo);
  return (
    <div className="flex shrink-0 items-center gap-0.5">
      <IconButton label="되돌리기 (Ctrl+Z)" disabled={undoCount === 0} onClick={undo}>
        <Undo2 className="h-[18px] w-[18px]" />
      </IconButton>
      <IconButton label="다시 하기 (Ctrl+Shift+Z)" disabled={redoCount === 0} onClick={redo}>
        <Redo2 className="h-[18px] w-[18px]" />
      </IconButton>
    </div>
  );
}

/* ---------------------------------- Zoom ---------------------------------- */

const ZOOM_PRESETS: Array<{ label: string; zoom: number; shortcut?: string }> = [
  { label: '50%로 보기', zoom: 0.5 },
  { label: '100% 실제 크기', zoom: 1, shortcut: '⇧0' },
  { label: '150%로 보기', zoom: 1.5 },
  { label: '200%로 보기', zoom: 2 },
];

/**
 * − 78% + ⤢ stepper. With `presets`, the percentage opens a list of fixed zoom levels;
 * without it, the percentage fits the page to the screen.
 */
export function ZoomControl({ presets = false }: { presets?: boolean }) {
  const zoom = useCanvasSessionStore((s) => s.camera.zoom);
  const setCamera = useCanvasSessionStore((s) => s.setCamera);
  const triggerFitViewport = useCanvasSessionStore((s) => s.triggerFitViewport);

  const stepZoom = (delta: number) =>
    setCamera({ zoom: Math.max(ZOOM_MIN, Math.min(ZOOM_MAX, Number((zoom + delta).toFixed(2)))) });

  const percentClass =
    'h-8 min-w-[52px] rounded-[8px] px-1 text-ui-sm font-semibold text-[var(--studio-text-secondary)] tabular-nums hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]';

  return (
    <div className="hidden h-9 shrink-0 items-center rounded-ui border border-[var(--studio-border)] md:flex">
      <IconButton
        size="sm"
        label="작게 보기"
        onClick={() => stepZoom(-0.1)}
        disabled={zoom <= ZOOM_MIN}
      >
        <Minus className="h-4 w-4" />
      </IconButton>
      {presets ? (
        <Popover
          width={220}
          align="end"
          trigger={({ active, ...triggerProps }) => (
            <button
              type="button"
              title="확대 비율 고르기"
              className={`${percentClass} ${active ? 'bg-[var(--studio-hover)]' : ''}`}
              {...triggerProps}
            >
              {Math.round(zoom * 100)}%
            </button>
          )}
        >
          {(close) => (
            <div role="menu" className="p-1.5">
              <MenuItem
                trailing={<Kbd>⇧1</Kbd>}
                onClick={() => {
                  triggerFitViewport();
                  close();
                }}
              >
                화면에 맞추기
              </MenuItem>
              {ZOOM_PRESETS.map((preset) => (
                <MenuItem
                  key={preset.label}
                  trailing={preset.shortcut ? <Kbd>{preset.shortcut}</Kbd> : undefined}
                  onClick={() => {
                    setCamera({ zoom: preset.zoom });
                    close();
                  }}
                >
                  {preset.label}
                </MenuItem>
              ))}
            </div>
          )}
        </Popover>
      ) : (
        <button
          type="button"
          onClick={() => triggerFitViewport()}
          title="화면에 맞추기"
          className={percentClass}
        >
          {Math.round(zoom * 100)}%
        </button>
      )}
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
  );
}

/* ------------------------------- Mode switch ------------------------------ */

const EDITOR_MODES: Array<{ id: EditorMode; label: string; hint: string }> = [
  { id: 'easy', label: '간편', hint: '골라서 쌓는 쉬운 편집' },
  { id: 'pro', label: '프로', hint: '레이어, 수치, 프로토타입까지 정밀 편집' },
];

/** 간편 | 프로 switch — the same control in the same spot of both top bars. */
export function EditorModeSwitch({ className = '' }: { className?: string }) {
  const editorMode = useCanvasSessionStore((s) => s.editorMode);
  const setEditorMode = useCanvasSessionStore((s) => s.setEditorMode);
  return (
    <div
      role="radiogroup"
      aria-label="편집 모드"
      className={`h-9 shrink-0 items-center gap-0.5 rounded-ui bg-[var(--studio-elevated)] p-1 ${className || 'flex'}`}
    >
      {EDITOR_MODES.map((m) => {
        const active = editorMode === m.id;
        return (
          // biome-ignore lint/a11y/useSemanticElements: styled radio buttons inside a radiogroup
          <button
            key={m.id}
            type="button"
            role="radio"
            aria-checked={active}
            title={m.hint}
            onClick={() => {
              if (active) return;
              setEditorMode(m.id);
              toast.success(m.id === 'easy' ? '간편 모드로 바꿨어요.' : '프로 모드로 바꿨어요.');
            }}
            className={`h-7 rounded-[7px] px-3 text-ui-sm font-semibold transition-colors ${
              active
                ? 'bg-[var(--studio-surface)] text-[var(--studio-text)] shadow-[var(--studio-shadow-control)]'
                : 'text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
            }`}
          >
            {m.label}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------- Step pill ------------------------------- */

interface StepPillProps {
  index: number;
  label: ReactNode;
  hint?: string;
  active: boolean;
  done: boolean;
  onClick: () => void;
}

/** Numbered step in a "what to do next" line (Easy: 4-step flow, Pro: 6 build stages). */
export function StepPill({ index, label, hint, active, done, onClick }: StepPillProps) {
  return (
    <button
      type="button"
      title={hint}
      aria-current={active ? 'step' : undefined}
      onClick={onClick}
      className={`flex h-9 shrink-0 items-center gap-2 rounded-full pr-3 pl-1.5 text-ui-sm font-semibold whitespace-nowrap transition-colors ${
        active
          ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]'
          : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
      }`}
    >
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-ui-xs ${
          active
            ? 'bg-[var(--studio-accent)] text-[var(--studio-on-accent)]'
            : done
              ? 'bg-[var(--studio-success-soft)] text-[var(--studio-success)]'
              : 'bg-[var(--studio-elevated)] text-[var(--studio-text-muted)]'
        }`}
      >
        {done && !active ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : index}
      </span>
      {label}
    </button>
  );
}

/** Short connector line between two StepPills. */
export function StepConnector() {
  return <span className="mx-1 h-px w-4 shrink-0 bg-[var(--studio-border-strong)]" />;
}
