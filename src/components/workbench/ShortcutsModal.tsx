import { Keyboard, X } from 'lucide-react';
import { SHORTCUT_GROUPS } from '@/constants/shortcuts';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';

export function ShortcutsModal() {
  const open = useCanvasSessionStore((s) => s.shortcutsModalOpen);
  const setOpen = useCanvasSessionStore((s) => s.setShortcutsModalOpen);

  if (!open) return null;

  return (
    <div
      onClick={() => setOpen(false)}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-[2px]"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="키보드 단축키"
        onClick={(e) => e.stopPropagation()}
        style={{ boxShadow: 'var(--studio-shadow-popover)' }}
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)]"
      >
        <div className="flex items-center justify-between border-b border-[var(--studio-border)] px-4 py-3">
          <div className="flex items-center gap-2">
            <Keyboard className="h-4 w-4 text-[var(--studio-accent)]" />
            <h2 className="text-[13px] font-semibold">Modu 키보드 단축키</h2>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="닫기"
            className="rounded-[5px] p-1 text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-5 p-4 sm:grid-cols-2">
          {SHORTCUT_GROUPS.map((group) => (
            <div key={group.title} className="space-y-2">
              <div className="text-[11px] font-semibold text-[var(--studio-text-secondary)]">
                {group.title}
              </div>
              <div className="space-y-1">
                {group.items.map(([keys, desc]) => (
                  <div
                    key={keys}
                    className="flex items-center justify-between gap-2 rounded-[5px] py-1 text-[11.5px]"
                  >
                    <span className="text-[var(--studio-text-secondary)]">{desc}</span>
                    <kbd className="shrink-0 rounded-[4px] border border-[var(--studio-border)] bg-[var(--studio-elevated)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--studio-text)]">
                      {keys}
                    </kbd>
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
