import {
  Blocks,
  LayoutGrid,
  LayoutTemplate,
  ListChecks,
  Palette,
  Plus,
  Sparkles,
  Type,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { type LeftSidebarTab, useCanvasSessionStore } from '@/store/useCanvasSessionStore';

interface CanvaRailItem {
  id: LeftSidebarTab;
  label: string;
  icon: typeof LayoutTemplate;
  hint: string;
}

const RAIL_ITEMS: CanvaRailItem[] = [
  {
    id: 'guide',
    label: '길 안내',
    icon: ListChecks,
    hint: '다음에 무엇을 넣으면 좋은지 차례로 알려 드려요',
  },
  {
    id: 'templates',
    label: '템플릿',
    icon: LayoutTemplate,
    hint: '완성된 화면을 골라서 시작하기',
  },
  {
    id: 'sections',
    label: '섹션',
    icon: LayoutGrid,
    hint: '화면을 이루는 큰 덩어리를 한 번에 쌓기',
  },
  {
    id: 'elements',
    label: '요소',
    icon: Blocks,
    hint: '버튼, 카드, 차트 같은 낱개 부품 넣기',
  },
  {
    id: 'text',
    label: '글자',
    icon: Type,
    hint: '크기와 간격이 맞춰진 글자 묶음 넣기',
  },
  {
    id: 'styles',
    label: '분위기',
    icon: Palette,
    hint: '색과 글꼴, 모서리 느낌을 한 번에 바꾸기',
  },
  {
    id: 'brand',
    label: '내 브랜드',
    icon: Sparkles,
    hint: '가게 이름과 업종을 넣어 내용 자동 채우기',
  },
];

/** Easy-mode left rail: the path guide first, then plain-language pickers. */
export function CanvaLeftRail() {
  const leftPanelOpen = useCanvasSessionStore((s) => s.leftPanelOpen);
  const leftTab = useCanvasSessionStore((s) => s.leftTab);
  const setLeftTab = useCanvasSessionStore((s) => s.setLeftTab);
  const toggleLeftPanel = useCanvasSessionStore((s) => s.toggleLeftPanel);
  const navigate = useNavigate();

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
      className="flex w-[80px] shrink-0 flex-col items-center gap-1 border-r border-[var(--studio-border)] bg-[var(--studio-surface)] px-2 py-2.5 select-none"
    >
      <button
        type="button"
        onClick={() => navigate('/start')}
        title="다른 것을 새로 만들기"
        className="mb-1.5 flex h-[60px] w-full flex-col items-center justify-center gap-1 rounded-[12px] bg-[var(--studio-accent)] text-[var(--studio-on-accent)] transition-colors hover:bg-[var(--studio-accent-hover)]"
      >
        <Plus className="h-5 w-5" strokeWidth={2.4} />
        <span className="text-ui-xs leading-none font-bold">새로 만들기</span>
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
            className={`flex h-[58px] w-full flex-col items-center justify-center gap-1.5 rounded-[12px] transition-colors ${
              isActive
                ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]'
                : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
            }`}
          >
            <Icon className="h-5 w-5" strokeWidth={isActive ? 2.2 : 1.8} />
            <span className="text-ui-xs leading-none font-semibold">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
