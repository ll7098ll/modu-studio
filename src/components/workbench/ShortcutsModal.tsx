import { Keyboard } from 'lucide-react';
import { Kbd, MODAL_BACKDROP_CLASS, MODAL_CARD_CLASS, ModalHeader } from '@/components/ui';
import { SHORTCUT_GROUPS } from '@/constants/shortcuts';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';

export function ShortcutsModal() {
  const open = useCanvasSessionStore((s) => s.shortcutsModalOpen);
  const setOpen = useCanvasSessionStore((s) => s.setShortcutsModalOpen);

  if (!open) return null;

  return (
    <div onClick={() => setOpen(false)} className={`${MODAL_BACKDROP_CLASS} z-50 items-center`}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="키보드 단축키"
        onClick={(e) => e.stopPropagation()}
        className={`${MODAL_CARD_CLASS} flex max-h-[88vh] w-full max-w-2xl flex-col`}
      >
        <ModalHeader
          icon={<Keyboard className="h-[18px] w-[18px]" />}
          title="키보드 단축키"
          onClose={() => setOpen(false)}
        />

        <div className="grid min-h-0 grid-cols-1 gap-x-8 gap-y-5 overflow-y-auto p-5 sm:grid-cols-2">
          {SHORTCUT_GROUPS.map((group) => (
            <div key={group.title} className="space-y-1.5">
              <div className="text-ui-sm font-bold text-[var(--studio-text)]">{group.title}</div>
              <div>
                {group.items.map(([keys, desc]) => (
                  <div
                    key={keys}
                    className="flex min-h-8 items-center justify-between gap-3 text-ui-sm"
                  >
                    <span className="text-[var(--studio-text-secondary)]">{desc}</span>
                    <Kbd>{keys}</Kbd>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
