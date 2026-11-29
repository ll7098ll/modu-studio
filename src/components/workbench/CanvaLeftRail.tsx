import {
  Blocks,
  LayoutGrid,
  LayoutTemplate,
  Moon,
  Palette,
  Sliders,
  Sparkles,
  Sun,
  Type,
  Wand2,
} from 'lucide-react';
import { SECTION_RECIPES } from '@/registry/sections/sectionRecipes';
import { STARTER_TEMPLATES } from '@/registry/templates/starterTemplates';
import { THEME_PRESETS } from '@/registry/themes/presets';
import { type LeftSidebarTab, useCanvasSessionStore } from '@/store/useCanvasSessionStore';

interface CanvaRailItem {
  id: LeftSidebarTab;
  label: string;
  icon: typeof LayoutTemplate;
  hint: string;
}

const RAIL_ITEMS: CanvaRailItem[] = [
  {
    id: 'templates',
    label: '템플릿',
    icon: LayoutTemplate,
    hint: `${STARTER_TEMPLATES.length}종 완성 화면 템플릿 골라 쓰기`,
  },
  {
    id: 'sections',
    label: '섹션',
    icon: LayoutGrid,
    hint: `${SECTION_RECIPES.length}종 레고 섹션 클릭 한 번에 쌓기`,
  },
  {
    id: 'elements',
    label: '요소',
    icon: Blocks,
    hint: '버튼 · 카드 · 차트 · 입력창 개별 요소',
  },
  {
    id: 'text',
    label: '텍스트',
    icon: Type,
    hint: '미리 조판된 제목 · 숫자 · CTA 글자 조합',
  },
  {
    id: 'styles',
    label: '스타일',
    icon: Palette,
    hint: `원클릭 배색 셔플 · 이미지 색상 추출 · ${THEME_PRESETS.length}종 테마`,
  },
  {
    id: 'brand',
    label: '브랜드',
    icon: Sparkles,
    hint: '내 브랜드명 · 업종 카피 전체 자동 채우기',
  },
];

export function CanvaLeftRail() {
  const leftPanelOpen = useCanvasSessionStore((s) => s.leftPanelOpen);
  const leftTab = useCanvasSessionStore((s) => s.leftTab);
  const setLeftTab = useCanvasSessionStore((s) => s.setLeftTab);
  const toggleLeftPanel = useCanvasSessionStore((s) => s.toggleLeftPanel);
  const setInstantDesignModalOpen = useCanvasSessionStore((s) => s.setInstantDesignModalOpen);
  const studioTheme = useCanvasSessionStore((s) => s.studioTheme);
  const toggleStudioTheme = useCanvasSessionStore((s) => s.toggleStudioTheme);
  const setEditorMode = useCanvasSessionStore((s) => s.setEditorMode);

  const handleSelectTab = (tab: LeftSidebarTab) => {
    if (leftPanelOpen && leftTab === tab) {
      toggleLeftPanel();
    } else {
      setLeftTab(tab);
      if (!leftPanelOpen) toggleLeftPanel();
    }
  };

  return (
    <nav
      aria-label="간편 편집 메뉴"
      className="flex w-[64px] shrink-0 flex-col items-center justify-between border-r border-[var(--studio-border)] bg-[var(--studio-surface)] py-2 select-none"
    >
      <div className="flex w-full flex-col items-center gap-1 px-1">
        {/* Top Magic 1-Line 4-Variant Synthesizer Shortcut */}
        <button
          type="button"
          onClick={() => setInstantDesignModalOpen(true)}
          title="한 줄 입력으로 시안 4안 자동 생성"
          className="mb-1 flex w-full flex-col items-center justify-center gap-1 rounded-[9px] bg-[var(--studio-accent)] px-1 py-2 text-white shadow-xs transition hover:bg-[var(--studio-accent-hover)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--studio-accent)]"
        >
          <Wand2 className="h-4 w-4" strokeWidth={2.1} />
          <span className="text-[9.5px] leading-none font-bold">자동조합</span>
        </button>

        {RAIL_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = leftPanelOpen && leftTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectTab(item.id)}
              title={item.hint}
              aria-pressed={isActive}
              className={`relative flex w-full flex-col items-center justify-center gap-1 rounded-[9px] py-2 transition focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--studio-accent)] ${
                isActive
                  ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]'
                  : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
              }`}
            >
              {isActive && (
                <span className="absolute top-2 bottom-2 left-0 w-[2.5px] rounded-r-full bg-[var(--studio-accent)]" />
              )}
              <Icon className="h-[17px] w-[17px]" strokeWidth={isActive ? 2.1 : 1.75} />
              <span className="text-[10px] leading-none font-semibold">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Bottom utilities: Pro Mode switch + Dark/Light */}
      <div className="flex w-full flex-col items-center gap-1 border-t border-[var(--studio-border)] px-1 pt-2">
        <button
          type="button"
          onClick={() => setEditorMode('pro')}
          title="피그마 스타일 정밀 프로 모드로 전환"
          className="flex w-full flex-col items-center justify-center gap-1 rounded-[8px] py-1.5 text-[var(--studio-text-muted)] transition hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
        >
          <Sliders className="h-4 w-4" />
          <span className="text-[9.5px] leading-none font-medium">프로모드</span>
        </button>
        <button
          type="button"
          onClick={toggleStudioTheme}
          title={studioTheme === 'dark' ? '라이트 스튜디오로 전환' : '다크 스튜디오로 전환'}
          aria-label="스튜디오 테마 전환"
          className="flex h-8 w-8 items-center justify-center rounded-[8px] text-[var(--studio-text-muted)] transition hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
        >
          {studioTheme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </div>
    </nav>
  );
}
