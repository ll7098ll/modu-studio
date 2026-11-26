import type { ReactNode, PointerEvent as ReactPointerEvent } from 'react';

interface ScrubInputProps {
  label: ReactNode;
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  step?: number;
  suffix?: string;
  title?: string;
  disabled?: boolean;
}

/**
 * Figma / Adobe XD style numeric property field with horizontal drag-to-scrub on the label prefix.
 */
export function ScrubInput({
  label,
  value,
  onChange,
  min = -9999,
  max = 9999,
  step = 1,
  suffix,
  title,
  disabled = false,
}: ScrubInputProps) {
  const clamp = (n: number) => Math.max(min, Math.min(max, Math.round(n)));

  const handleLabelPointerDown = (e: ReactPointerEvent<HTMLSpanElement>) => {
    if (disabled || e.button !== 0) return;
    e.preventDefault();
    const startX = e.clientX;
    const startVal = value;
    document.body.style.cursor = 'ew-resize';

    const onMove = (ev: PointerEvent) => {
      const multiplier = ev.shiftKey ? step * 10 : step;
      const delta = Math.round((ev.clientX - startX) / 2) * multiplier;
      onChange(clamp(startVal + delta));
    };

    const onUp = () => {
      document.body.style.cursor = '';
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <div
      title={title}
      className="group flex h-7 items-center gap-1 rounded-[5px] border border-transparent bg-[var(--studio-elevated)] px-1.5 transition hover:border-[var(--studio-border-strong)] focus-within:border-[var(--studio-accent)] focus-within:bg-[var(--studio-surface-subtle)]"
    >
      <span
        onPointerDown={handleLabelPointerDown}
        className={`flex shrink-0 select-none items-center justify-center font-mono text-[10px] font-medium text-[var(--studio-text-muted)] group-hover:text-[var(--studio-text-secondary)] ${
          disabled ? 'cursor-default' : 'cursor-ew-resize'
        }`}
      >
        {label}
      </span>
      <input
        type="number"
        disabled={disabled}
        value={Number.isFinite(value) ? value : 0}
        onChange={(e) => {
          const parsed = Number(e.target.value);
          if (!Number.isNaN(parsed)) onChange(clamp(parsed));
        }}
        className="w-full min-w-0 bg-transparent font-mono text-[11px] tabular-nums text-[var(--studio-text)] focus:outline-none disabled:opacity-50"
      />
      {suffix && (
        <span className="shrink-0 select-none font-mono text-[9px] text-[var(--studio-text-muted)]">
          {suffix}
        </span>
      )}
    </div>
  );
}
