import {
  AlertCircle,
  Camera,
  ChevronDown,
  Eye,
  Monitor,
  PanelRight,
  Play,
  Plus,
  Share,
  Smartphone,
  Spline,
  Tablet,
  Wand2,
} from 'lucide-react';
import { useMemo } from 'react';
import { toast } from 'sonner';
import { Button, Field, IconButton, MenuItem, Popover, Segmented, Switch } from '@/components/ui';
import {
  EditorModeSwitch,
  HistoryButtons,
  ProjectNameField,
  SaveStatusLabel,
  STUDIO_TOP_BAR_CLASS,
  StudioMainMenu,
  ZoomControl,
} from '@/components/workbench/StudioBarParts';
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

const WORKSPACE_MODES = [
  { id: 'design', label: '디자인', icon: Wand2 },
  { id: 'prototype', label: '프로토타입', icon: Spline },
  { id: 'preview', label: '프리뷰', icon: Play },
] as const;

const DEVICE_PRESETS = [
  ['desktop', '컴퓨터', Monitor],
  ['tablet', '태블릿', Tablet],
  ['mobile', '휴대폰', Smartphone],
] as const;

const PRESET_SCREENS = [
  ['login', '로그인'],
  ['onboarding', '온보딩'],
  ['detail', '상세'],
  ['pricing', '요금제'],
  ['checkout', '결제'],
  ['profile', '마이페이지'],
  ['inbox', '메시지함'],
  ['docs', '문서 · 위키'],
  ['settings', '설정'],
  ['status-error', '404 · 상태'],
] as const;

function DeviceIcon({ preset, className }: { preset?: string; className?: string }) {
  if (preset === 'mobile') return <Smartphone className={className} />;
  if (preset === 'tablet') return <Tablet className={className} />;
  return <Monitor className={className} />;
}

/**
 * Pro-mode top bar. Same frame and shared parts as the Easy bar
 * (logo menu · project name · undo/redo · zoom · mode switch · export),
 * plus what precise work needs: screen picker, workspace tabs, view options, lint and snapshots.
 */
export function TopStudioBar({
  onQuickSnapshot,
  onOpenOutput,
  onWarmupCapture,
}: TopStudioBarProps) {
  const project = useStudioStore((s) => s.project);
  const setActiveArtboard = useStudioStore((s) => s.setActiveArtboard);
  const addArtboard = useStudioStore((s) => s.addArtboard);
  const addPresetScreen = useStudioStore((s) => s.addPresetScreen);
  const setFidelity = useStudioStore((s) => s.setFidelity);

  const mode = useCanvasSessionStore((s) => s.mode);
  const setMode = useCanvasSessionStore((s) => s.setMode);
  const canvasViewMode = useCanvasSessionStore((s) => s.canvasViewMode);
  const setCanvasViewMode = useCanvasSessionStore((s) => s.setCanvasViewMode);
  const showStageBar = useCanvasSessionStore((s) => s.showStageBar);
  const toggleStageBar = useCanvasSessionStore((s) => s.toggleStageBar);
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

  const handleOpenLintInspector = () => {
    if (mode !== 'edit') setMode('edit');
    setRightTab('system');
    if (!rightPanelOpen) toggleRightPanel();
  };

  return (
    <header className={STUDIO_TOP_BAR_CLASS}>
      {/* LEFT: home menu + project name / screen */}
      <div className="flex min-w-0 items-center gap-2">
        <StudioMainMenu variant="pro" />
        <ProjectNameField className="w-[220px] max-w-[24vw]" />
        <SaveStatusLabel className="hidden xl:inline-flex xl:items-center" />

        <span className="hidden text-ui-md text-[var(--studio-border-strong)] lg:inline">/</span>
        <div className="hidden lg:block">
          <Popover
            width={320}
            trigger={({ active, ...triggerProps }) => (
              <button
                type="button"
                title="화면 고르기 · 추가하기"
                className={`flex h-9 items-center gap-2 rounded-ui px-2.5 text-ui-md font-medium whitespace-nowrap text-[var(--studio-text)] transition-colors ${
                  active ? 'bg-[var(--studio-hover)]' : 'hover:bg-[var(--studio-hover)]'
                }`}
                {...triggerProps}
              >
                <DeviceIcon
                  preset={activeArtboard?.preset}
                  className="h-4 w-4 shrink-0 text-[var(--studio-text-muted)]"
                />
                <span className="max-w-[140px] truncate">{activeArtboard?.name ?? '화면'}</span>
                {activeArtboard && (
                  <span className="hidden font-mono text-ui-xs text-[var(--studio-text-muted)] min-[1560px]:inline">
                    {activeArtboard.width}×{activeArtboard.height}
                  </span>
                )}
                <ChevronDown className="h-4 w-4 shrink-0 text-[var(--studio-text-muted)]" />
              </button>
            )}
          >
            {(close) => (
              <div className="p-1.5">
                <div className="px-3 pt-1.5 pb-1 text-ui-xs font-semibold text-[var(--studio-text-muted)]">
                  화면 {artboardList.length}개
                </div>
                <div role="menu" className="max-h-60 overflow-y-auto">
                  {artboardList.map((ab) => (
                    <MenuItem
                      key={ab.id}
                      active={ab.id === project.activeArtboardId}
                      icon={<DeviceIcon preset={ab.preset} className="h-4 w-4" />}
                      trailing={
                        <span className="font-mono">
                          {ab.width}×{ab.height}
                        </span>
                      }
                      onClick={() => {
                        setActiveArtboard(ab.id);
                        close();
                      }}
                    >
                      {ab.name}
                    </MenuItem>
                  ))}
                </div>

                <div className="mt-1.5 space-y-2.5 border-t border-[var(--studio-border)] px-1.5 pt-3 pb-1.5">
                  <Field label="빈 화면 추가">
                    <div className="grid grid-cols-3 gap-1.5">
                      {DEVICE_PRESETS.map(([preset, label, Icon]) => (
                        <Button
                          key={preset}
                          size="sm"
                          className="px-0"
                          onClick={() => {
                            addArtboard(preset);
                            close();
                            toast.success(`새 ${label} 화면을 추가했습니다.`);
                          }}
                        >
                          <Icon className="h-4 w-4" />
                          {label}
                        </Button>
                      ))}
                    </div>
                  </Field>
                  <Field label="자주 쓰는 화면 추가">
                    <div className="grid grid-cols-2 gap-1.5">
                      {PRESET_SCREENS.map(([kind, label]) => (
                        <button
                          key={kind}
                          type="button"
                          onClick={() => {
                            addPresetScreen(kind);
                            close();
                            toast.success(`${label} 화면을 추가했습니다.`);
                          }}
                          className="flex h-8 items-center gap-1.5 rounded-[8px] bg-[var(--studio-elevated)] px-2.5 text-left text-ui-sm font-medium text-[var(--studio-text-secondary)] transition-colors hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                        >
                          <Plus className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{label}</span>
                        </button>
                      ))}
                    </div>
                  </Field>
                </div>
              </div>
            )}
          </Popover>
        </div>
      </div>

      {/* CENTER: design · prototype · preview */}
      <div
        role="tablist"
        aria-label="작업 모드"
        className="flex h-10 shrink-0 items-center gap-1 rounded-[12px] bg-[var(--studio-elevated)] p-1"
      >
        {WORKSPACE_MODES.map((item) => {
          const Icon = item.icon;
          const active = workspaceMode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => switchWorkspaceMode(item.id)}
              className={`flex h-8 items-center gap-1.5 rounded-[9px] px-3 text-ui-sm font-semibold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-[var(--studio-surface)] text-[var(--studio-text)] shadow-[var(--studio-shadow-control)]'
                  : 'text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[var(--studio-accent)]' : ''}`} />
              <span className="hidden lg:inline">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* RIGHT: history · zoom · view · lint · snapshot · panel · mode · export */}
      <div className="flex shrink-0 items-center gap-1.5">
        <HistoryButtons />
        <ZoomControl presets />

        {/* View options: fidelity + canvas overlays */}
        <Popover
          width={288}
          align="end"
          trigger={({ active, ...triggerProps }) => (
            <IconButton label="보기 설정" active={active} {...triggerProps}>
              <Eye className="h-[18px] w-[18px]" />
            </IconButton>
          )}
        >
          <div className="space-y-3 p-3.5">
            <Field label="표현 수준" hint="와이어 ↔ 완성본">
              <Segmented<FidelityLevel>
                label="표현 수준"
                size="sm"
                value={project.designSystem.fidelity}
                onChange={setFidelity}
                options={[
                  { value: 'lofi', label: 'Wire' },
                  { value: 'midfi', label: 'Mid' },
                  { value: 'hifi', label: 'Hi-Fi' },
                ]}
              />
            </Field>
            <div className="-mx-2 border-t border-[var(--studio-border)] pt-1.5">
              <Switch
                label="블록 번호 (Set-of-Mark)"
                checked={showSoMOverlay}
                onChange={toggleSoMOverlay}
              />
              <Switch label="눈금자" checked={showRulers} onChange={toggleRulers} />
              <Switch label="도트 그리드" checked={showGrid} onChange={toggleGrid} />
              <Switch label="단계 안내 줄" checked={showStageBar} onChange={toggleStageBar} />
            </div>
          </div>
        </Popover>

        {/* UX lint count → jumps to the System tab */}
        {lintIssues.length > 0 && (
          <button
            type="button"
            onClick={handleOpenLintInspector}
            title="UX 점검 항목 보기"
            className="hidden h-8 shrink-0 items-center gap-1.5 rounded-ui bg-[var(--studio-warn-soft)] px-2.5 text-ui-sm font-semibold text-[var(--studio-warn)] tabular-nums transition-colors hover:brightness-95 sm:flex"
          >
            <AlertCircle className="h-4 w-4" />
            {lintIssues.length}
          </button>
        )}

        <IconButton
          label="지금 상태를 스냅샷으로 저장"
          className="relative"
          onClick={onQuickSnapshot}
          onMouseEnter={onWarmupCapture}
        >
          <Camera className="h-[18px] w-[18px]" />
          {project.snapshots.length > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--studio-accent)] px-1 text-[10px] leading-none font-bold text-[var(--studio-on-accent)] tabular-nums">
              {project.snapshots.length}
            </span>
          )}
        </IconButton>

        <IconButton
          label="오른쪽 속성 패널 (Ctrl+\)"
          active={rightPanelOpen}
          aria-pressed={rightPanelOpen}
          onClick={toggleRightPanel}
        >
          <PanelRight className="h-[18px] w-[18px]" />
        </IconButton>

        <EditorModeSwitch />

        <Button variant="primary" onClick={onOpenOutput} onMouseEnter={onWarmupCapture}>
          <Share className="h-4 w-4" />
          내보내기
        </Button>
      </div>
    </header>
  );
}
