import { Copy, LayoutTemplate, Monitor, Plus, Smartphone, Tablet, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { ArtboardThumbnail } from '@/components/preview/StaticArtboard';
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
    toast.info('좌측 템플릿 카드에 마우스를 올려 "새 페이지" 버튼을 눌러보세요.');
  };

  return (
    <div
      data-bottom-page-strip="true"
      className="flex h-[76px] shrink-0 items-center gap-2 border-t border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 select-none"
    >
      <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto py-1">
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
              className={`group relative flex h-[58px] shrink-0 items-center gap-1.5 rounded-[8px] border px-1.5 transition ${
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
                className="flex h-full cursor-pointer items-center gap-2 rounded-[6px] px-0.5 text-left focus-visible:outline-2 focus-visible:outline-[var(--studio-accent)]"
              >
                {/* Mini Live Thumbnail (aria-hidden so inner preview controls aren't nested inside interactive card) */}
                <div
                  aria-hidden="true"
                  className={`pointer-events-none overflow-hidden rounded-[4px] border border-[var(--studio-border)] bg-[var(--studio-canvas)] ${
                    isMobile ? 'w-[28px]' : isTablet ? 'w-[46px]' : 'w-[58px]'
                  }`}
                >
                  <ArtboardThumbnail
                    artboard={ab}
                    designSystem={project.designSystem}
                    aspect={isMobile ? 1.5 : isTablet ? 0.78 : 0.68}
                    fit={isMobile ? 'contain' : 'width'}
                  />
                </div>

                <div className="max-w-[96px] min-w-[54px]">
                  <div className="flex items-center gap-1 text-[10px] font-bold text-[var(--studio-text)]">
                    <span className="font-mono text-[9px] text-[var(--studio-text-muted)]">
                      {idx + 1}
                    </span>
                    <span className="truncate">{ab.name}</span>
                  </div>
                  <div className="mt-0.5 flex items-center gap-1 text-[9.5px] text-[var(--studio-text-muted)]">
                    {isMobile ? (
                      <Smartphone className="h-2.5 w-2.5" />
                    ) : isTablet ? (
                      <Tablet className="h-2.5 w-2.5" />
                    ) : (
                      <Monitor className="h-2.5 w-2.5" />
                    )}
                    <span>{isMobile ? '모바일' : isTablet ? '태블릿' : '웹'}</span>
                  </div>
                </div>
              </div>

              {/* Hover actions */}
              <div className="flex flex-col gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                <button
                  type="button"
                  title="페이지 복제"
                  aria-label="페이지 복제"
                  onClick={() => {
                    duplicateArtboard(ab.id);
                    toast.success(`"${ab.name}" 페이지를 복제했습니다.`);
                  }}
                  className="rounded p-0.5 text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
                >
                  <Copy className="h-3 w-3" />
                </button>
                {artboards.length > 1 && (
                  <button
                    type="button"
                    title="페이지 삭제"
                    aria-label="페이지 삭제"
                    onClick={() => {
                      deleteArtboard(ab.id);
                    }}
                    className="rounded p-0.5 text-[var(--studio-text-muted)] hover:bg-[var(--studio-danger-soft)] hover:text-[var(--studio-danger)]"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Right Quick Page Add Buttons */}
      <div className="flex shrink-0 items-center gap-1.5 border-l border-[var(--studio-border)] pl-2.5">
        <button
          type="button"
          onClick={() => {
            addArtboard(activeAb?.preset === 'mobile' ? 'mobile' : 'desktop');
            selectOnly(null);
            triggerFitViewport();
            toast.success('새 빈 페이지를 추가했습니다.');
          }}
          className="flex h-10 items-center gap-1 rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-2.5 text-[11px] font-semibold text-[var(--studio-text)] transition hover:border-[var(--studio-accent)]"
        >
          <Plus className="h-3.5 w-3.5 text-[var(--studio-accent)]" />
          <span>빈 페이지</span>
        </button>

        <button
          type="button"
          onClick={handleOpenTemplatesForNewPage}
          className="flex h-10 items-center gap-1 rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-2.5 text-[11px] font-semibold text-[var(--studio-text)] transition hover:border-[var(--studio-accent)]"
        >
          <LayoutTemplate className="h-3.5 w-3.5 text-[var(--studio-component)]" />
          <span className="hidden sm:inline">템플릿 추가</span>
        </button>
      </div>
    </div>
  );
}
