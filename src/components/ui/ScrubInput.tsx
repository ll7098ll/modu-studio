import {
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  useState,
} from 'react';
import { useStudioStore } from '@/store/useStudioStore';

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
 *
 * - Typing is kept as text until Enter or blur, so "120" is not clamped to the
 *   minimum after the first digit and "-" can start a negative number.
 *   Escape restores the current value.
 * - A scrub is one undo step: edits made while dragging are merged.
 * - ↑/↓ step by `step` (Shift: ×10).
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
  const [draft, setDraft] = useState<string | null>(null);
  const clamp = (n: number) => Math.max(min, Math.min(max, Math.round(n)));
  const shown = Number.isFinite(value) ? value : 0;

  const commitDraft = () => {
    if (draft === null) return;
    setDraft(null);
    const trimmed = draft.trim();
    const parsed = Number(trimmed);
    if (trimmed === '' || !Number.isFinite(parsed)) return;
    const next = clamp(parsed);
    if (next !== shown) onChange(next);
  };

  const handleKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.nativeEvent.isComposing) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      commitDraft();
    } else if (e.key === 'Escape') {
      if (draft !== null) {
        e.preventDefault();
        e.stopPropagation();
        setDraft(null);
      }
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault();
      const base = draft !== null && Number.isFinite(Number(draft)) ? Number(draft) : shown;
      const delta = (e.key === 'ArrowUp' ? 1 : -1) * (e.shiftKey ? step * 10 : step);
      setDraft(null);
      const next = clamp(base + delta);
      if (next !== shown) onChange(next);
    }
  };

  const handleLabelPointerDown = (e: ReactPointerEvent<HTMLSpanElement>) => {
    if (disabled || e.button !== 0) return;
    e.preventDefault();
    const startX = e.clientX;
    const startVal = shown;
    let last = startVal;
    document.body.style.cursor = 'ew-resize';
    useStudioStore.getState().beginHistoryGroup('값 조정');

    const onMove = (ev: PointerEvent) => {
      const multiplier = ev.shiftKey ? step * 10 : step;
      const delta = Math.round((ev.clientX - startX) / 2) * multiplier;
      const next = clamp(startVal + delta);
      if (next === last) return;
      last = next;
      onChange(next);
    };

    const onUp = () => {
      document.body.style.cursor = '';
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      useStudioStore.getState().endHistoryGroup();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  return (
    <div
      title={title}
      className="group flex h-8 items-center gap-1 rounded-[8px] border border-transparent bg-[var(--studio-elevated)] px-1.5 transition hover:border-[var(--studio-border-strong)] focus-within:border-[var(--studio-accent)] focus-within:bg-[var(--studio-surface-subtle)]"
    >
      <span
        onPointerDown={handleLabelPointerDown}
        className={`flex shrink-0 select-none items-center justify-center font-mono text-ui-xs font-medium text-[var(--studio-text-muted)] group-hover:text-[var(--studio-text-secondary)] ${
          disabled ? 'cursor-default' : 'cursor-ew-resize'
        }`}
      >
        {label}
      </span>
      <input
        type="text"
        inputMode="numeric"
        aria-label={typeof label === 'string' ? label : title}
        disabled={disabled}
        value={draft ?? String(shown)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commitDraft}
        onKeyDown={handleKeyDown}
        className="w-full min-w-0 bg-transparent font-mono text-ui-sm tabular-nums text-[var(--studio-text)] focus:outline-none disabled:opacity-50"
      />
      {suffix && (
        <span className="shrink-0 select-none font-mono text-ui-xs text-[var(--studio-text-muted)]">
          {suffix}
        </span>
      )}
    </div>
  );
}
