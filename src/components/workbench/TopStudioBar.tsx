import {
  AlertCircle,
  BookOpen,
  Camera,
  Check,
  ChevronDown,
  Download,
  Eye,
  FolderOpen,
  Grid3X3,
  Home,
  Keyboard,
  LayoutTemplate,
  LibraryBig,
  Monitor,
  Moon,
  PanelRight,
  Play,
  Plus,
  Redo2,
  Ruler,
  Search,
  Smartphone,
  Sparkles,
  Spline,
  Sun,
  Tablet,
  Undo2,
  Wand2,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { ModuLogoMark } from '@/components/brand/ModuLogo';
import { exportProjectJsonFile, parseImportedProjectJson } from '@/engines/handoff/exportHandoff';
import { runOfflineUxLint } from '@/engines/ux-lint/analyzer';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { FidelityLevel } from '@/types/studio';

interface TopStudioBarProps {
  onQuickSnapshot: () => void;
  onOpenOutput: () => void;
  onWarmupCapture: () => void;
}

type StudioWorkspaceMode = 'design' | 'prototype' | 'preview';

export function TopStudioBar({
  onQuickSnapshot,
  onOpenOutput,
  onWarmupCapture,
}: TopStudioBarProps) {
  const [openMenu, setOpenMenu] = useState<'main' | 'screens' | 'zoom' | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const navigate = useNavigate();

  const project = useStudioStore((s) => s.project);
  const undoCount = useStudioStore((s) => s.undoStack.length);
  const redoCount = useStudioStore((s) => s.redoStack.length);
  const undo = useStudioStore((s) => s.undo);
  const redo = useStudioStore((s) => s.redo);
  const updateProjectMeta = useStudioStore((s) => s.updateProjectMeta);
  const setActiveArtboard = useStudioStore((s) => s.setActiveArtboard);
  const addArtboard = useStudioStore((s) => s.addArtboard);
  const addPresetScreen = useStudioStore((s) => s.addPresetScreen);
  const setFidelity = useStudioStore((s) => s.setFidelity);
  const importProject = useStudioStore((s) => s.importProject);

  const studioTheme = useCanvasSessionStore((s) => s.studioTheme);
  const toggleStudioTheme = useCanvasSessionStore((s) => s.toggleStudioTheme);
  const editorMode = useCanvasSessionStore((s) => s.editorMode);
  const setEditorMode = useCanvasSessionStore((s) => s.setEditorMode);
  const mode = useCanvasSessionStore((s) => s.mode);
  const setMode = useCanvasSessionStore((s) => s.setMode);
  const canvasViewMode = useCanvasSessionStore((s) => s.canvasViewMode);
  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);
  const showStageBar = useCanvasSessionStore((s) => s.showStageBar);
  const toggleStageBar = useCanvasSessionStore((s) => s.toggleStageBar);
  const setKickoffWizardOpen = useCanvasSessionStore((s) => s.setKickoffWizardOpen);
  const rightTab = useCanvasSessionStore((s) => s.rightTab);
  const setRightTab = useCanvasSessionStore((s) => s.setRightTab);
  const rightPanelOpen = useCanvasSessionStore((s) => s.rightPanelOpen);
  const toggleRightPanel = useCanvasSessionStore((s) => s.toggleRightPanel);
  const showSoMOverlay = useCanvasSessionStore((s) => s.showSoMOverlay);
  const toggleSoMOverlay = useCanvasSessionStore((s) => s.toggleSoMOverlay);
  const showRulers = useCanvasSessionStore((s) => s.showRulers);
  const toggleRulers = useCanvasSessionStore((s) => s.toggleRulers);
  const showGrid = useCanvasSessionStore((s) => s.showGrid);
  const toggleGrid = useCanvasSessionStore((s) => s.toggleGrid);
  const camera = useCanvasSessionStore((s) => s.camera);
  const setCamera = useCanvasSessionStore((s) => s.setCamera);
  const triggerFitViewport = useCanvasSessionStore((s) => s.triggerFitViewport);
  const setGalleryModalOpen = useCanvasSessionStore((s) => s.setGalleryModalOpen);
  const setCommandPaletteOpen = useCanvasSessionStore((s) => s.setCommandPaletteOpen);
  const setShortcutsModalOpen = useCanvasSessionStore((s) => s.setShortcutsModalOpen);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);

  const lintIssues = useMemo(() => runOfflineUxLint(project), [project]);
  const artboardList = Object.values(project.artboards);
  const activeArtboard = project.artboards[project.activeArtboardId];

  const workspaceMode: StudioWorkspaceMode =
    mode === 'play'
      ? 'preview'
      : rightTab === 'prototype' || canvasViewMode === 'flow-map'
        ? 'prototype'
        : 'design';

  const switchWorkspaceMode = (next: StudioWorkspaceMode) => {
    if (next === 'preview') {
      setMode('play');
      return;
    }
    if (mode !== 'edit') setMode('edit');
    if (next === 'prototype') {
      setRightTab('prototype');
      setCanvasViewMode('flow-map');
    } else {
      setRightTab('design');
      setCanvasViewMode('focus');
    }
  };

  useEffect(() => {
    if (!openMenu) return;
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    window.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [openMenu]);

  const handleImportProject = () => {
    setOpenMenu(null);
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.modu.json,.forma.json,.blockspec.json';
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const imported = parseImportedProjectJson(text);
        await importProject(imported);
        selectOnly(null);
        toast.success(`"${imported.name}" 프로젝트를 열었습니다.`);
      } catch (err) {
        toast.error(err instanceof Error ? err.message : '프로젝트 파일 불러오기에 실패했습니다.');
      }
    };
    input.click();
  };

  const handleExportProject = () => {
    setOpenMenu(null);
    exportProjectJsonFile(project);
    toast.success('Modu 프로젝트 파일(.modu.json)을 저장했습니다.');
  };

  const handleOpenLintInspector = () => {
    if (mode !== 'edit') setMode('edit');
    setRightTab('system');
    if (!rightPanelOpen) toggleRightPanel();
  };

  return (
    <header
      ref={headerRef}
      className="relative z-40 flex h-10 shrink-0 items-center justify-between gap-2 border-b border-[var(--studio-border)] bg-[var(--studio-surface)] px-2.5 text-[11.5px] text-[var(--studio-text)] select-none"
    >
      {/* LEFT: Modu Menu + Undo/Redo + 3-Mode Studio Switch */}
      <div className="flex min-w-0 items-center gap-1.5">
        {/* Modu Brand Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu((m) => (m === 'main' ? null : 'main'))}
            aria-expanded={openMenu === 'main'}
            aria-haspopup="menu"
            title="Modu 메뉴"
            className={`flex h-7 items-center gap-1.5 rounded-[6px] px-1.5 transition focus-visible:outline-2 focus-visible:outline-[var(--studio-accent)] ${
              openMenu === 'main'
                ? 'bg-[var(--studio-elevated)] text-[var(--studio-text)]'
                : 'hover:bg-[var(--studio-hover)]'
            }`}
          >
            <ModuLogoMark size={20} className="shrink-0" />
            <span className="hidden text-[13px] font-bold tracking-[-0.025em] sm:inline">Modu</span>
            <ChevronDown className="h-3 w-3 text-[var(--studio-text-muted)]" />
          </button>

          {openMenu === 'main' && (
            <div
              role="menu"
              style={{ boxShadow: 'var(--studio-shadow-popover)' }}
              className="absolute top-9 left-0 z-50 w-56 rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-1 text-[11.5px] text-[var(--studio-text)]"
            >
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpenMenu(null);
                  navigate('/projects');
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <LibraryBig className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />내 프로젝트
                </span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpenMenu(null);
                  navigate('/templates');
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <LayoutTemplate className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  템플릿 갤러리
                </span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpenMenu(null);
                  navigate('/');
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <Home className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  Modu 홈
                </span>
              </button>

              <div className="my-1 h-px bg-[var(--studio-border)]" />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpenMenu(null);
                  setKickoffWizardOpen(true);
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <Wand2 className="h-3.5 w-3.5 text-[var(--studio-component)]" />
                  60초 앱 기획 마법사
                </span>
                <span className="rounded bg-[var(--studio-accent-soft)] px-1 font-mono text-[9px] text-[var(--studio-accent)]">
                  NEW
                </span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={handleImportProject}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <FolderOpen className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  프로젝트 열기...
                </span>
                <span className="font-mono text-[9.5px] text-[var(--studio-text-muted)]">
                  .modu
                </span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={handleExportProject}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <Download className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  프로젝트 저장
                </span>
                <span className="font-mono text-[9.5px] text-[var(--studio-text-muted)]">
                  .modu.json
                </span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpenMenu(null);
                  onOpenOutput();
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--studio-accent)]" />
                  AI 스펙 · 캡처 내보내기
                </span>
              </button>

              <div className="my-1 h-px bg-[var(--studio-border)]" />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpenMenu(null);
                  setGalleryModalOpen(true);
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  컴포넌트 시각 도감
                </span>
                <kbd className="font-mono text-[10px] text-[var(--studio-text-muted)]">B</kbd>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpenMenu(null);
                  setCommandPaletteOpen(true);
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <Search className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  빠른 모듈 삽입
                </span>
                <kbd className="font-mono text-[10px] text-[var(--studio-text-muted)]">/</kbd>
              </button>

              <div className="my-1 h-px bg-[var(--studio-border)]" />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  toggleRulers();
                  setOpenMenu(null);
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <Ruler className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  눈금자 표시
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--studio-text-muted)]">
                  ⇧R {showRulers && <Check className="h-3 w-3 text-[var(--studio-accent)]" />}
                </span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  toggleGrid();
                  setOpenMenu(null);
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <Grid3X3 className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  도트 그리드
                </span>
                {showGrid && <Check className="h-3 w-3 text-[var(--studio-accent)]" />}
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  toggleSoMOverlay();
                  setOpenMenu(null);
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <Eye className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  Set-of-Mark 번호
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-[var(--studio-text-muted)]">
                  ⇧M {showSoMOverlay && <Check className="h-3 w-3 text-[var(--studio-accent)]" />}
                </span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  toggleStageBar();
                  setOpenMenu(null);
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  단계별 가이드 바
                </span>
                {showStageBar && <Check className="h-3 w-3 text-[var(--studio-accent)]" />}
              </button>

              <div className="my-1 h-px bg-[var(--studio-border)]" />

              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  toggleStudioTheme();
                  setOpenMenu(null);
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  {studioTheme === 'dark' ? (
                    <Sun className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  ) : (
                    <Moon className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  )}
                  {studioTheme === 'dark' ? '라이트 스튜디오' : '다크 스튜디오'}
                </span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpenMenu(null);
                  setShortcutsModalOpen(true);
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <Keyboard className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  키보드 단축키
                </span>
                <kbd className="font-mono text-[10px] text-[var(--studio-text-muted)]">?</kbd>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpenMenu(null);
                  navigate('/guide');
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 hover:bg-[var(--studio-hover)]"
              >
                <span className="flex items-center gap-2">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
                  사용 가이드
                </span>
              </button>
            </div>
          )}
        </div>

        <div className="h-4 w-px bg-[var(--studio-border)]" />

        {/* Quiet Undo / Redo */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={undo}
            disabled={undoCount === 0}
            title="실행 취소 (Ctrl+Z)"
            aria-label="실행 취소"
            className="flex h-7 w-7 items-center justify-center rounded-[5px] text-[var(--studio-text-secondary)] transition hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)] disabled:opacity-30"
          >
            <Undo2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={redo}
            disabled={redoCount === 0}
            title="다시 실행 (Ctrl+Shift+Z)"
            aria-label="다시 실행"
            className="flex h-7 w-7 items-center justify-center rounded-[5px] text-[var(--studio-text-secondary)] transition hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)] disabled:opacity-30"
          >
            <Redo2 className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="hidden h-4 w-px bg-[var(--studio-border)] md:block" />

        {/* Adobe XD / Figma-Grade 3-Mode Studio Switch */}
        <div
          role="tablist"
          aria-label="작업 모드"
          className="flex items-center rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-0.5"
        >
          {(
            [
              { id: 'design', label: '디자인', icon: Wand2 },
              { id: 'prototype', label: '프로토타입', icon: Spline },
              { id: 'preview', label: '프리뷰', icon: Play },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = workspaceMode === item.id;
            const activeStyle =
              item.id === 'preview'
                ? 'bg-[var(--studio-socket)] text-white'
                : item.id === 'prototype'
                  ? 'bg-[var(--studio-accent)] text-white'
                  : 'bg-[var(--studio-elevated)] text-[var(--studio-text)] shadow-2xs';
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchWorkspaceMode(item.id)}
                className={`flex items-center gap-1 whitespace-nowrap rounded-[4px] px-2 py-0.5 text-[11px] font-medium transition ${
                  active
                    ? activeStyle
                    : 'text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]'
                }`}
              >
                <Icon className="h-3 w-3 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CENTER: Clean Typographic Project / Screen Breadcrumb */}
      <div className="hidden min-w-0 items-center gap-1 lg:flex">
        <input
          value={project.name}
          onChange={(e) => updateProjectMeta({ name: e.target.value })}
          aria-label="프로젝트 이름"
          className="w-32 truncate rounded-[5px] border border-transparent bg-transparent px-1.5 py-0.5 text-right text-[11.5px] font-semibold text-[var(--studio-text-secondary)] transition hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface-subtle)] focus:text-left focus:text-[var(--studio-text)] focus:outline-none xl:w-40"
        />
        <span className="text-[var(--studio-text-muted)] opacity-50">/</span>
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu((m) => (m === 'screens' ? null : 'screens'))}
            aria-expanded={openMenu === 'screens'}
            className="flex h-7 items-center gap-1.5 whitespace-nowrap rounded-[5px] px-2 text-[11.5px] font-medium text-[var(--studio-text)] transition hover:bg-[var(--studio-hover)]"
          >
            {activeArtboard?.preset === 'mobile' ? (
              <Smartphone className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
            ) : activeArtboard?.preset === 'tablet' ? (
              <Tablet className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
            ) : (
              <Monitor className="h-3.5 w-3.5 text-[var(--studio-text-muted)]" />
            )}
            <span className="max-w-[124px] truncate">{activeArtboard?.name ?? '화면'}</span>
            {activeArtboard && (
              <span className="hidden font-mono text-[10px] text-[var(--studio-text-muted)] xl:inline">
                {activeArtboard.width}×{activeArtboard.height}
              </span>
            )}
            <ChevronDown className="h-3 w-3 text-[var(--studio-text-muted)]" />
          </button>

          {openMenu === 'screens' && (
            <div
              style={{ boxShadow: 'var(--studio-shadow-popover)' }}
              className="absolute top-9 left-1/2 z-50 w-64 -translate-x-1/2 rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-1.5"
            >
              <div className="px-2 py-1 text-[10px] font-semibold text-[var(--studio-text-muted)]">
                화면 ({artboardList.length})
              </div>
              <div className="max-h-56 space-y-0.5 overflow-y-auto">
                {artboardList.map((ab) => {
                  const isActive = ab.id === project.activeArtboardId;
                  return (
                    <button
                      key={ab.id}
                      type="button"
                      onClick={() => {
                        setActiveArtboard(ab.id);
                        setOpenMenu(null);
                      }}
                      className={`flex w-full items-center justify-between gap-2 rounded-[5px] px-2 py-1.5 text-left text-[11.5px] transition ${
                        isActive
                          ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]'
                          : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-1.5">
                        {ab.preset === 'mobile' ? (
                          <Smartphone className="h-3.5 w-3.5 shrink-0" />
                        ) : ab.preset === 'tablet' ? (
                          <Tablet className="h-3.5 w-3.5 shrink-0" />
                        ) : (
                          <Monitor className="h-3.5 w-3.5 shrink-0" />
                        )}
                        <span className="truncate font-medium">{ab.name}</span>
                      </span>
                      <span className="shrink-0 font-mono text-[10px] opacity-75">
                        {ab.width}×{ab.height}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="my-1.5 h-px bg-[var(--studio-border)]" />
              <div className="grid grid-cols-3 gap-1">
                {(
                  [
                    ['desktop', '데스크톱', Monitor],
                    ['tablet', '태블릿', Tablet],
                    ['mobile', '모바일', Smartphone],
                  ] as const
                ).map(([preset, label, Icon]) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => {
                      addArtboard(preset);
                      setOpenMenu(null);
                      toast.success(`새 ${label} 화면을 추가했습니다.`);
                    }}
                    className="flex items-center justify-center gap-1 whitespace-nowrap rounded-[5px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] py-1 text-[10.5px] font-medium text-[var(--studio-text-secondary)] hover:border-[var(--studio-accent)] hover:text-[var(--studio-text)]"
                  >
                    <Plus className="h-3 w-3" />
                    <Icon className="h-3 w-3" />
                  </button>
                ))}
              </div>
              <div className="mt-1.5 grid grid-cols-2 gap-1">
                {(
                  [
                    ['login', '+ 로그인 화면'],
                    ['onboarding', '+ 온보딩 화면'],
                    ['detail', '+ 상세 화면'],
                    ['pricing', '+ 요금제 화면'],
                    ['checkout', '+ 결제 화면'],
                    ['profile', '+ 마이페이지'],
                    ['inbox', '+ 메시지함'],
                    ['docs', '+ 문서 · 위키'],
                    ['settings', '+ 설정 화면'],
                    ['status-error', '+ 404 · 상태'],
                  ] as const
                ).map(([kind, lbl]) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => {
                      addPresetScreen(kind);
                      setOpenMenu(null);
                      toast.success(`${lbl.replace('+ ', '')}을(를) 추가했습니다.`);
                    }}
                    className="rounded-[4px] bg-[var(--studio-elevated)] px-2 py-1 text-left text-[10px] font-medium text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT: Easy/Pro Mode + Fidelity(Pro) + SoM(Pro) + Lint + Zoom + Snapshot + CTA */}
      <div className="flex shrink-0 items-center gap-1.5">
        {/* Easy (Canva) vs. Pro (Figma) Mode Toggle */}
        <div
          role="group"
          aria-label="편집 난이도 모드"
          className="flex items-center rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-0.5"
        >
          {(
            [
              ['easy', '간편'],
              ['pro', '프로'],
            ] as const
          ).map(([id, lbl]) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setEditorMode(id);
                toast.success(
                  id === 'easy'
                    ? '간편 조합 모드(캔바형)로 전환했습니다.'
                    : '정밀 프로 모드(피그마형)로 전환했습니다.',
                );
              }}
              className={`whitespace-nowrap rounded-[4px] px-2 py-0.5 text-[10.5px] font-bold transition ${
                editorMode === id
                  ? 'bg-[var(--studio-accent)] text-white shadow-2xs'
                  : 'text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]'
              }`}
            >
              {lbl}
            </button>
          ))}
        </div>

        {/* Fidelity Switch (Pro mode) */}
        {editorMode === 'pro' && (
          <div className="hidden items-center rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-0.5 xl:flex">
            {(
              [
                ['lofi', 'Wire'],
                ['midfi', 'Mid'],
                ['hifi', 'Hi-Fi'],
              ] as Array<[FidelityLevel, string]>
            ).map(([fid, label]) => (
              <button
                key={fid}
                type="button"
                onClick={() => setFidelity(fid)}
                className={`whitespace-nowrap rounded-[4px] px-1.5 py-0.5 font-mono text-[10px] font-medium transition ${
                  project.designSystem.fidelity === fid
                    ? 'bg-[var(--studio-elevated)] text-[var(--studio-text)]'
                    : 'text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}

        {/* SoM Overlay Toggle (Pro mode) */}
        {editorMode === 'pro' && (
          <button
            type="button"
            onClick={toggleSoMOverlay}
            title="Set-of-Mark([B-XX]) 번호 오버레이 표시 (⇧M)"
            aria-pressed={showSoMOverlay}
            className={`flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-[6px] border px-2 font-mono text-[10px] font-semibold transition ${
              showSoMOverlay
                ? 'border-[var(--studio-accent)]/50 bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]'
                : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]'
            }`}
          >
            <Eye className="h-3 w-3" /> SoM
          </button>
        )}

        {/* UX Lint Indicator (clickable -> jumps to System tab) */}
        {lintIssues.length > 0 && (
          <button
            type="button"
            onClick={handleOpenLintInspector}
            title="오프라인 UX Lint 점검 항목 보기"
            className="hidden h-7 items-center gap-1 whitespace-nowrap rounded-[6px] border border-[var(--studio-warn)]/35 bg-[var(--studio-warn-soft)] px-2 font-mono text-[10px] font-medium text-[var(--studio-warn)] transition hover:brightness-110 sm:flex"
          >
            <AlertCircle className="h-3 w-3" /> {lintIssues.length}
          </button>
        )}

        {/* Zoom Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setOpenMenu((m) => (m === 'zoom' ? null : 'zoom'))}
            aria-expanded={openMenu === 'zoom'}
            title="줌 및 뷰포트 설정"
            className="flex h-7 items-center gap-1 whitespace-nowrap rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-2 font-mono text-[10.5px] font-medium text-[var(--studio-text-secondary)] tabular-nums transition hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
          >
            <span>{Math.round(camera.zoom * 100)}%</span>
            <ChevronDown className="h-3 w-3 opacity-70" />
          </button>

          {openMenu === 'zoom' && (
            <div
              style={{ boxShadow: 'var(--studio-shadow-popover)' }}
              className="absolute top-9 right-0 z-50 w-44 rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface)] p-1 text-[11px]"
            >
              {[
                {
                  label: '화면에 맞춤',
                  shortcut: '⇧1',
                  action: () => triggerFitViewport(),
                },
                {
                  label: '100% 실제 크기',
                  shortcut: '⇧0',
                  action: () => setCamera({ zoom: 1 }),
                },
                {
                  label: '50% 축소 보기',
                  shortcut: '',
                  action: () => setCamera({ zoom: 0.5 }),
                },
                {
                  label: '150% 확대 보기',
                  shortcut: '',
                  action: () => setCamera({ zoom: 1.5 }),
                },
                {
                  label: '200% 픽셀 확인',
                  shortcut: '',
                  action: () => setCamera({ zoom: 2 }),
                },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    item.action();
                    setOpenMenu(null);
                  }}
                  className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                >
                  <span>{item.label}</span>
                  {item.shortcut && (
                    <kbd className="font-mono text-[9.5px] text-[var(--studio-text-muted)]">
                      {item.shortcut}
                    </kbd>
                  )}
                </button>
              ))}
              <div className="my-1 h-px bg-[var(--studio-border)]" />
              <button
                type="button"
                onClick={() => {
                  toggleRulers();
                  setOpenMenu(null);
                }}
                className="flex w-full items-center justify-between rounded-[5px] px-2.5 py-1.5 text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
              >
                <span>눈금자</span>
                <span className="flex items-center gap-1 font-mono text-[9.5px] text-[var(--studio-text-muted)]">
                  ⇧R {showRulers && <Check className="h-3 w-3 text-[var(--studio-accent)]" />}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* Snapshot */}
        <button
          type="button"
          onClick={onQuickSnapshot}
          onMouseEnter={onWarmupCapture}
          title="현재 화면 상태 스냅샷 저장"
          aria-label="스냅샷 저장"
          className="flex h-7 shrink-0 items-center gap-1 whitespace-nowrap rounded-[6px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-2 text-[11px] font-medium text-[var(--studio-text-secondary)] transition hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
        >
          <Camera className="h-3.5 w-3.5" />
          <span className="hidden 2xl:inline">스냅샷</span>
          {project.snapshots.length > 0 && (
            <span className="rounded-full bg-[var(--studio-accent)] px-1.5 font-mono text-[9px] font-semibold text-white">
              {project.snapshots.length}
            </span>
          )}
        </button>

        {/* Right Inspector Toggle */}
        <button
          type="button"
          onClick={toggleRightPanel}
          title="우측 속성 패널 토글 (⌘\\)"
          aria-label="우측 속성 패널 토글"
          aria-pressed={rightPanelOpen}
          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border transition ${
            rightPanelOpen
              ? 'border-[var(--studio-border)] bg-[var(--studio-elevated)] text-[var(--studio-text)]'
              : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]'
          }`}
        >
          <PanelRight className="h-3.5 w-3.5" />
        </button>

        {/* Primary Signal Coral Export CTA */}
        <button
          type="button"
          onClick={onOpenOutput}
          onMouseEnter={onWarmupCapture}
          className="flex h-7 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[6px] bg-[var(--studio-accent)] px-2.5 text-[11px] font-semibold text-white transition hover:bg-[var(--studio-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--studio-accent)]"
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0" />
          <span>AI 스펙</span>
        </button>
      </div>
    </header>
  );
}
