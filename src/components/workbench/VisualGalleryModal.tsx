import { BookOpen, X } from 'lucide-react';
import { toast } from 'sonner';
import {
  ALL_CATALOG_ITEMS,
  getCanonicalShortName,
  SHADCN_PRIMITIVE_CATALOG,
} from '@/registry/catalog';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { CatalogItem } from '@/types/studio';
import { ComponentCatalogView } from './ComponentCatalogView';

export function VisualGalleryModal() {
  const open = useCanvasSessionStore((s) => s.galleryModalOpen);
  const setOpen = useCanvasSessionStore((s) => s.setGalleryModalOpen);
  const selectOnly = useCanvasSessionStore((s) => s.selectOnly);

  const project = useStudioStore((s) => s.project);
  const artboard = project.artboards[project.activeArtboardId];

  if (!open) return null;

  const handleInsert = (item: CatalogItem) => {
    if (!artboard) return;
    const count = artboard.rootNodeIds.length;
    const x = Math.min(
      Math.max(16, artboard.width - item.defaultSize.width - 16),
      36 + (count % 5) * 32,
    );
    const y = 44 + (count % 6) * 36;
    const newId = useStudioStore.getState().addBlockAt(item.type, Math.max(0, x), y);
    selectOnly(newId);
    setOpen(false);
    toast.success(
      `"${getCanonicalShortName(item)} (${item.koName})" 블록을 캔버스에 추가했습니다!`,
    );
  };

  return (
    <div
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="UI/UX 컴포넌트 시각 도감"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: 'var(--studio-shadow-popover)' }}
        className="flex h-[88vh] w-full max-w-[1280px] flex-col overflow-hidden rounded-2xl border border-[var(--studio-border-strong)] bg-[var(--studio-canvas)] text-[var(--studio-text)]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-[var(--studio-border)] bg-[var(--studio-surface)] px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-bold text-[var(--studio-text)]">
                  UI/UX 컴포넌트 시각 도감 ({ALL_CATALOG_ITEMS.length}종)
                </h2>
                <span className="rounded-full bg-[var(--studio-accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--studio-accent)]">
                  shadcn/ui 기본 {SHADCN_PRIMITIVE_CATALOG.length}종 포함
                </span>
              </div>
              <p className="text-[11px] text-[var(--studio-text-muted)]">
                공식 shadcn/ui 기본 요소부터 도메인 블록까지 1:1 실시간 미리보기로 확인하고 클릭해
                배치하세요.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="도감 닫기"
            className="flex items-center gap-1 rounded-lg border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-2.5 py-1.5 text-xs text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]"
          >
            <X className="h-4 w-4" /> 닫기{' '}
            <kbd className="ml-1 font-mono text-[10px] opacity-65">Esc</kbd>
          </button>
        </div>

        <ComponentCatalogView
          designSystem={project.designSystem}
          onPrimaryAction={handleInsert}
          primaryActionLabel="캔버스에 추가"
          autoFocusSearch
          contained
        />
      </div>
    </div>
  );
}
