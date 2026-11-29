import { Copy, LayoutTemplate, Monitor, Plus, Smartphone, Tablet, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { ArtboardThumbnail } from '@/components/preview/StaticArtboard';
import { Button, IconButton } from '@/components/ui';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';

/**
 * Canva / MiriCanvas-style bottom page filmstrip.
 * Lets users view all screens as thumbnails, switch pages in 1 click, duplicate, or add new pages.
 */
export function BottomPageStrip() {
  const project = useStudioStore((s) => s.project);
  const setActiveArtboard = useStudioStore((s) => s.setActiveArtboard);
  const addArtboard = useStudioStore((s) => s.addArtboard);
  const duplicateArtboard = useStudioStore((s) => s.duplicateArtboard);
  const deleteArtboard = useStudioStore((s) => s.deleteArtboard);

  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);
  const setLeftTab = useCanvasSessionStore((s) => s.setLeftTab);
  const leftPanelOpen = useCanvasSessionStore((s) => s.leftPanelOpen);
  const toggleLeftPanel = useCanvasSessionStore((s) => s.toggleLeftPanel);
  const triggerFitViewport = useCanvasSessionStore((s) => s.triggerFitViewport);

  const artboards = Object.values(project.artboards);
  const activeAb = project.artboards[project.activeArtboardId];

  const handleOpenTemplatesForNewPage = () => {
    setLeftTab('templates');
    if (!leftPanelOpen) toggleLeftPanel();
    toast.info('왼쪽 템플릿에 마우스를 올리고 "새 페이지"를 눌러 보세요.');
  };

  return (
    <div
      data-bottom-page-strip="true"
      className="flex h-[92px] shrink-0 items-center gap-3 border-t border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 select-none"
    >
      <div className="flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto py-1">
        {artboards.map((ab, idx) => {
          const isActive = ab.id === project.activeArtboardId;
          const isMobile = ab.preset === 'mobile';
          const isTablet = ab.preset === 'tablet';
          const activatePage = () => {
            setActiveArtboard(ab.id);
            selectOnly(null);
          };
          return (
            <div
              key={ab.id}
              className={`group relative flex h-[68px] shrink-0 items-center gap-1.5 rounded-[12px] border px-2 transition-colors ${
                isActive
                  ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)]'
                  : 'border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] hover:border-[var(--studio-border-strong)]'
              }`}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={activatePage}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activatePage();
                  }
                }}
                aria-current={isActive ? 'page' : undefined}
                className="flex h-full cursor-pointer items-center gap-2.5 rounded-[8px] text-left"
              >
                {/* Mini Live Thumbnail (aria-hidden so inner preview controls aren't nested inside interactive card) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none overflow-hidden rounded-[4px] border border-[var(--studio-border)] bg-[var(--studio-canvas)] ${
                    isMobile ? 'w-[32px]' : isTablet ? 'w-[56px]' : 'w-[72px]'
                  }`}
                >
                  <ArtboardThumbnail
                    artboard={ab}
                    designSystem={project.designSystem}
                    aspect={isMobile ? 1.5 : isTablet ? 0.78 : 0.68}
                    fit={isMobile ? 'contain' : 'width'}
                  />
                </div>

                <div className="max-w-[128px] min-w-[64px]">
                  <div className="flex items-center gap-1.5 text-ui-sm font-semibold text-[var(--studio-text)]">
                    <span className="text-ui-xs text-[var(--studio-text-muted)] tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="truncate">{ab.name}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-ui-xs text-[var(--studio-text-muted)]">
                    {isMobile ? (
                      <Smartphone className="h-3.5 w-3.5" />
                    ) : isTablet ? (
                      <Tablet className="h-3.5 w-3.5" />
                    ) : (
                      <Monitor className="h-3.5 w-3.5" />
                    )}
                    <span>{isMobile ? '휴대폰' : isTablet ? '태블릿' : '컴퓨터'}</span>
                  </div>
                </div>
              </div>

              {/* Page actions (shown on hover / keyboard focus) */}
              <div className="flex flex-col opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
                <IconButton
                  size="sm"
                  label="페이지 하나 더 만들기"
                  className="h-7 w-7"
                  onClick={() => {
                    duplicateArtboard(ab.id);
                    toast.success(`"${ab.name}" 페이지를 하나 더 만들었어요.`);
                  }}
                >
                  <Copy className="h-3.5 w-3.5" />
                </IconButton>
                {artboards.length > 1 && (
                  <IconButton
                    size="sm"
                    label="페이지 지우기"
                    className="h-7 w-7 hover:text-[var(--studio-danger)]"
                    onClick={() => deleteArtboard(ab.id)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </IconButton>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Add pages */}
      <div className="flex shrink-0 items-center gap-2 border-l border-[var(--studio-border)] pl-3">
        <Button
          onClick={() => {
            addArtboard(activeAb?.preset === 'mobile' ? 'mobile' : 'desktop');
            selectOnly(null);
            triggerFitViewport();
            toast.success('빈 페이지를 추가했어요.');
          }}
        >
          <Plus className="h-4 w-4 text-[var(--studio-accent)]" />빈 페이지
        </Button>
        <Button onClick={handleOpenTemplatesForNewPage}>
          <LayoutTemplate className="h-4 w-4 text-[var(--studio-component)]" />
          <span className="hidden sm:inline">템플릿으로 추가</span>
        </Button>
      </div>
    </div>
  );
}
