import { BookOpen } from 'lucide-react';
import { toast } from 'sonner';
import { Badge, MODAL_BACKDROP_CLASS, MODAL_CARD_CLASS, ModalHeader } from '@/components/ui';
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
    <div onClick={() => setOpen(false)} className={`${MODAL_BACKDROP_CLASS} z-[80] items-center`}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="UI/UX 컴포넌트 시각 도감"
        onClick={(e) => e.stopPropagation()}
        className={`${MODAL_CARD_CLASS} flex h-[88vh] w-full max-w-[1280px] flex-col`}
      >
        <ModalHeader
          icon={<BookOpen className="h-[18px] w-[18px]" />}
          title={`컴포넌트 도감 ${ALL_CATALOG_ITEMS.length}종`}
          badge={<Badge>shadcn/ui 기본 {SHADCN_PRIMITIVE_CATALOG.length}종 포함</Badge>}
          description="실제 모습을 미리 보고, 눌러서 캔버스에 넣으세요."
          onClose={() => setOpen(false)}
          closeLabel="도감 닫기 (Esc)"
        />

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
