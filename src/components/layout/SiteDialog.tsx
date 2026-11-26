import { X } from 'lucide-react';
import { type ReactNode, useEffect, useRef } from 'react';
import { iconButton } from './siteUi';

interface SiteDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: 'md' | 'lg' | 'xl';
}

const SIZE_CLASS: Record<NonNullable<SiteDialogProps['size']>, string> = {
  md: 'max-w-lg',
  lg: 'max-w-3xl',
  xl: 'max-w-5xl',
};

/**
 * Native <dialog> wrapper: real focus trap, Esc to close, backdrop click to close.
 */
export function SiteDialog({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  size = 'lg',
}: SiteDialogProps) {
  const ref = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      aria-labelledby="site-dialog-title"
      className={`m-auto max-h-[90vh] w-[calc(100%-2rem)] ${SIZE_CLASS[size]} overflow-hidden rounded-[14px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] p-0 text-[var(--studio-text)] shadow-[var(--studio-shadow-popover)] backdrop:bg-black/60 backdrop:backdrop-blur-[2px]`}
    >
      {open && (
        <div className="flex max-h-[90vh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--studio-border)] px-5 py-4">
            <div className="min-w-0">
              <h2 id="site-dialog-title" className="text-[17px] font-bold tracking-[-0.02em]">
                {title}
              </h2>
              {description && (
                <p className="mt-1 text-[13px] leading-relaxed text-[var(--studio-text-secondary)]">
                  {description}
                </p>
              )}
            </div>
            <button type="button" onClick={onClose} aria-label="닫기" className={iconButton}>
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5">{children}</div>
          {footer && (
            <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] px-5 py-3">
              {footer}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
