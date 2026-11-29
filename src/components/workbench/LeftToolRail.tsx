import {
  BookOpen,
  Frame,
  Hand,
  Keyboard,
  Layers,
  LayoutGrid,
  Moon,
  MousePointer2,
  Pin,
  Search,
  Spline,
  Square,
  Sun,
  Type,
} from 'lucide-react';
import { ALL_CATALOG_ITEMS } from '@/registry/catalog';
import {
  type ActiveTool,
  type LeftSidebarTab,
  useCanvasSessionStore,
} from '@/store/useCanvasSessionStore';

interface ToolDef {
  id: ActiveTool;
  icon: typeof MousePointer2;
  label: string;
  shortcut: string;
}

const PRIMARY_TOOLS: ToolDef[] = [
  { id: 'select', icon: MousePointer2, label: '선택 · 이동', shortcut: 'V' },
  { id: 'frame', icon: Frame, label: '프레임 그리기', shortcut: 'F' },
  { id: 'box', icon: Square, label: '카드 · 박스 그리기', shortcut: 'R' },
  { id: 'text', icon: Type, label: '텍스트 입력 · 편집', shortcut: 'T' },
  { id: 'connect', icon: Spline, label: '프로토타입 플로우 연결', shortcut: 'A' },
  { id: 'pin', icon: Pin, label: 'UX 주석 핀', shortcut: 'P' },
  { id: 'pan', icon: Hand, label: '손바닥 캔버스 이동', shortcut: 'H' },
];

export function LeftToolRail() {
  const activeTool = useCanvasSessionStore((s) => s.activeTool);
  const setActiveTool = useCanvasSessionStore((s) => s.setActiveTool);
  const mode = useCanvasSessionStore((s) => s.mode);
  const setMode = useCanvasSessionStore((s) => s.setMode);
  const leftPanelOpen = useCanvasSessionStore((s) => s.leftPanelOpen);
  const leftTab = useCanvasSessionStore((s) => s.leftTab);
  const setLeftTab = useCanvasSessionStore((s) => s.setLeftTab);
  const toggleLeftPanel = useCanvasSessionStore((s) => s.toggleLeftPanel);
  const studioTheme = useCanvasSessionStore((s) => s.studioTheme);
  const toggleStudioTheme = useCanvasSessionStore((s) => s.toggleStudioTheme);
  const setGalleryModalOpen = useCanvasSessionStore((s) => s.setGalleryModalOpen);
  const setCommandPaletteOpen = useCanvasSessionStore((s) => s.setCommandPaletteOpen);
  const setShortcutsModalOpen = useCanvasSessionStore((s) => s.setShortcutsModalOpen);

  const handleToolSelect = (tool: ActiveTool) => {
    if (mode === 'play') setMode('edit');
    setActiveTool(tool);
  };

  const handleDrawerToggle = (target: LeftSidebarTab) => {
    if (leftPanelOpen && leftTab === target) {
      toggleLeftPanel();
    } else {
      setLeftTab(target);
      if (!leftPanelOpen) toggleLeftPanel();
    }
  };

  const railButton =
    'relative flex h-10 w-10 items-center justify-center rounded-ui transition-colors';
  const railIdle =
    'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]';
  const railActive = 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]';

  return (
    <nav
      aria-label="스튜디오 도구 레일"
      className="flex w-14 shrink-0 flex-col items-center justify-between overflow-y-auto border-r border-[var(--studio-border)] bg-[var(--studio-surface)] py-2.5 select-none"
    >
      {/* Top: Direct Manipulation & Drawing Tools */}
      <div className="flex flex-col items-center gap-1">
        {PRIMARY_TOOLS.map((tool) => {
          const Icon = tool.icon;
          const isActive = mode === 'edit' && activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => handleToolSelect(tool.id)}
              title={`${tool.label} (${tool.shortcut})`}
              aria-label={`${tool.label} (${tool.shortcut})`}
              aria-pressed={isActive}
              className={`${railButton} ${isActive ? railActive : railIdle}`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.2 : 1.8} />
            </button>
          );
        })}

        <div className="my-1.5 h-px w-6 bg-[var(--studio-border)]" />

        {/* Drawer Switchers: Modules & Layers */}
        {(
          [
            { id: 'assets', icon: LayoutGrid, label: '모듈 · 컴포넌트 서랍' },
            { id: 'layers', icon: Layers, label: '화면 · 레이어 트리' },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const isOpenTab = leftPanelOpen && leftTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleDrawerToggle(item.id)}
              title={item.label}
              aria-label={item.label}
              aria-pressed={isOpenTab}
              className={`${railButton} ${
                isOpenTab ? 'bg-[var(--studio-elevated)] text-[var(--studio-text)]' : railIdle
              }`}
            >
              {isOpenTab && (
                <span className="absolute top-2 bottom-2 -left-2 w-[3px] rounded-r-full bg-[var(--studio-accent)]" />
              )}
              <Icon className="h-[18px] w-[18px]" strokeWidth={isOpenTab ? 2.2 : 1.8} />
            </button>
          );
        })}

        {/* Quick Actions: Visual Gallery & Quick Command Insert */}
        <button
          type="button"
          onClick={() => setGalleryModalOpen(true)}
          title={`컴포넌트 시각 도감 (${ALL_CATALOG_ITEMS.length}개 · B)`}
          aria-label="컴포넌트 시각 도감 열기"
          className={`${railButton} ${railIdle}`}
        >
          <BookOpen className="h-[18px] w-[18px]" strokeWidth={1.8} />
        </button>
        <button
          type="button"
          onClick={() => setCommandPaletteOpen(true)}
          title="빠른 모듈 검색 · 삽입 (/ 또는 Ctrl+K)"
          aria-label="빠른 모듈 검색 열기"
          className={`${railButton} ${railIdle}`}
        >
          <Search className="h-[18px] w-[18px]" strokeWidth={1.8} />
        </button>
      </div>

      {/* Bottom: Theme & Shortcuts */}
      <div className="flex flex-col items-center gap-1 pt-2">
        <button
          type="button"
          onClick={toggleStudioTheme}
          title={studioTheme === 'dark' ? '밝은 화면으로 바꾸기' : '어두운 화면으로 바꾸기'}
          aria-label="스튜디오 테마 전환"
          className={`${railButton} ${railIdle}`}
        >
          {studioTheme === 'dark' ? (
            <Sun className="h-[18px] w-[18px]" strokeWidth={1.8} />
          ) : (
            <Moon className="h-[18px] w-[18px]" strokeWidth={1.8} />
          )}
        </button>
        <button
          type="button"
          onClick={() => setShortcutsModalOpen(true)}
          title="키보드 단축키 (?)"
          aria-label="키보드 단축키 열기"
          className={`${railButton} ${railIdle}`}
        >
          <Keyboard className="h-[18px] w-[18px]" strokeWidth={1.8} />
        </button>
      </div>
    </nav>
  );
}
