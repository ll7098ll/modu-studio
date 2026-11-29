import { Search, X } from 'lucide-react';
import {
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from 'react';

/**
 * Modu shared UI parts.
 * Every studio screen builds on these instead of hand-styled <button>/<input> class strings,
 * so sizes, radii, focus rings and colors stay identical in Easy and Pro mode and in both themes.
 * Type sizes come from the text-ui-* scale (12px minimum).
 */

/* -------------------------------- Button --------------------------------- */

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger';
export type ButtonSize = 'lg' | 'md' | 'sm';

const BUTTON_BASE =
  'inline-flex shrink-0 items-center justify-center gap-1.5 rounded-ui font-semibold whitespace-nowrap transition-colors select-none disabled:pointer-events-none disabled:opacity-40';

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary:
    'bg-[var(--studio-accent)] text-[var(--studio-on-accent)] hover:bg-[var(--studio-accent-hover)]',
  secondary:
    'border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] text-[var(--studio-text)] hover:bg-[var(--studio-surface-subtle)]',
  soft: 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)] hover:bg-[var(--studio-accent-soft-strong)]',
  ghost:
    'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]',
  danger:
    'border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] text-[var(--studio-danger)] hover:bg-[var(--studio-danger-soft)]',
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  lg: 'h-11 px-5 text-ui-md',
  md: 'h-10 px-4 text-ui-md',
  sm: 'h-8 px-3 text-ui-sm',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Pressed / open state for toggle-like buttons. */
  active?: boolean;
}

export function Button({
  variant = 'secondary',
  size = 'md',
  active = false,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  const activeClass = active
    ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]'
    : '';
  return (
    <button
      type={type}
      className={`${BUTTON_BASE} ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${activeClass} ${className}`}
      {...props}
    />
  );
}

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name; also shown as the hover tooltip. */
  label: string;
  size?: 'md' | 'sm';
  variant?: 'ghost' | 'outline' | 'danger';
  active?: boolean;
}

export function IconButton({
  label,
  size = 'md',
  variant = 'ghost',
  active = false,
  className = '',
  type = 'button',
  ...props
}: IconButtonProps) {
  const sizeClass = size === 'md' ? 'h-9 w-9' : 'h-8 w-8';
  const variantClass =
    variant === 'outline'
      ? 'border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] text-[var(--studio-text)] hover:bg-[var(--studio-surface-subtle)]'
      : variant === 'danger'
        ? 'border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] text-[var(--studio-danger)] hover:bg-[var(--studio-danger-soft)]'
        : 'text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]';
  const activeClass = active
    ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]'
    : '';
  return (
    <button
      type={type}
      aria-label={label}
      title={label}
      className={`inline-flex shrink-0 items-center justify-center rounded-ui transition-colors disabled:pointer-events-none disabled:opacity-35 ${sizeClass} ${variantClass} ${activeClass} ${className}`}
      {...props}
    />
  );
}

/* ------------------------------- Segmented ------------------------------- */

interface SegmentedProps<V extends string> {
  label: string;
  value: V | null;
  options: Array<{ value: V; label: ReactNode; title?: string }>;
  onChange: (value: V) => void;
  size?: 'md' | 'sm';
}

export function Segmented<V extends string>({
  label,
  value,
  options,
  onChange,
  size = 'md',
}: SegmentedProps<V>) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className="grid gap-1 rounded-[12px] bg-[var(--studio-elevated)] p-1"
      style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          // biome-ignore lint/a11y/useSemanticElements: styled radio buttons inside a radiogroup
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={active}
            title={opt.title}
            onClick={() => onChange(opt.value)}
            className={`truncate rounded-[9px] px-2 font-semibold transition-colors ${
              size === 'md' ? 'h-9 text-ui-sm' : 'h-8 text-ui-xs'
            } ${
              active
                ? 'bg-[var(--studio-surface)] text-[var(--studio-text)] shadow-[var(--studio-shadow-control)]'
                : 'text-[var(--studio-text-secondary)] hover:text-[var(--studio-text)]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/* --------------------------------- Switch -------------------------------- */

export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex h-11 w-full items-center justify-between gap-3 rounded-ui px-3 text-left text-ui-md font-medium transition-colors hover:bg-[var(--studio-surface-subtle)]"
    >
      <span className={checked ? 'text-[var(--studio-text)]' : 'text-[var(--studio-text-muted)]'}>
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`relative h-6 w-[42px] shrink-0 rounded-full transition-colors ${
          checked ? 'bg-[var(--studio-accent)]' : 'bg-[var(--studio-border-strong)]'
        }`}
      >
        <span
          className={`absolute top-[3px] h-[18px] w-[18px] rounded-full bg-white shadow-[var(--studio-shadow-control)] transition-[left] ${
            checked ? 'left-[21px]' : 'left-[3px]'
          }`}
        />
      </span>
    </button>
  );
}

/* ------------------------------ Field / Badge ----------------------------- */

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <span className="text-ui-sm font-semibold text-[var(--studio-text)]">{label}</span>
        {hint && <span className="text-ui-xs text-[var(--studio-text-muted)]">{hint}</span>}
      </div>
      {children}
    </div>
  );
}

export function Badge({
  tone = 'accent',
  children,
}: {
  tone?: 'accent' | 'ok' | 'neutral';
  children: ReactNode;
}) {
  const tones = {
    accent: 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]',
    ok: 'bg-[var(--studio-success-soft)] text-[var(--studio-success)]',
    neutral: 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)]',
  };
  return (
    <span
      className={`inline-flex h-[22px] shrink-0 items-center rounded-full px-2 text-ui-xs font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

/* ---------------------------------- Chip --------------------------------- */

interface ChipProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
}

/** Filter chip. Put several inside a <ChipRow> for a horizontally scrolling filter line. */
export function Chip({ selected = false, className = '', type = 'button', ...props }: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={`h-8 shrink-0 rounded-full px-3 text-ui-sm font-semibold whitespace-nowrap transition-colors ${
        selected
          ? 'bg-[var(--studio-text)] text-[var(--studio-surface)]'
          : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
      } ${className}`}
      {...props}
    />
  );
}

export function ChipRow({ children, wrap = false }: { children: ReactNode; wrap?: boolean }) {
  return (
    <div className={`flex gap-1.5 ${wrap ? 'flex-wrap' : 'overflow-x-auto pb-1'}`}>{children}</div>
  );
}

/* ------------------------------- SearchInput ------------------------------ */

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange, className = '', ...props }: SearchInputProps) {
  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[var(--studio-text-muted)]" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-10 w-full rounded-ui border border-transparent bg-[var(--studio-elevated)] pr-9 pl-9 text-ui-md text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:border-[var(--studio-accent)] focus:bg-[var(--studio-surface)] focus:outline-none"
        {...props}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="검색어 지우기"
          className="absolute top-1/2 right-2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </div>
  );
}

/* --------------------------------- Popover -------------------------------- */

interface PopoverTriggerProps {
  onClick: () => void;
  'aria-expanded': boolean;
  active: boolean;
}

interface PopoverProps {
  trigger: (props: PopoverTriggerProps) => ReactNode;
  children: ReactNode | ((close: () => void) => ReactNode);
  align?: 'start' | 'end';
  /** Panel width in px. */
  width?: number;
  /** Closes the panel whenever this value changes (e.g. the selected node id). */
  resetKey?: string | null;
}

/** Anchored panel that closes on outside click, Escape, or when `resetKey` changes. */
export function Popover({
  trigger,
  children,
  align = 'start',
  width = 280,
  resetKey,
}: PopoverProps) {
  const [openFor, setOpenFor] = useState<{ key: string | null | undefined } | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const open = openFor !== null && openFor.key === resetKey;

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpenFor(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenFor(null);
    };
    window.addEventListener('mousedown', onDown);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const close = () => setOpenFor(null);

  return (
    <div ref={rootRef} className="relative">
      {trigger({
        onClick: () => setOpenFor(open ? null : { key: resetKey }),
        'aria-expanded': open,
        active: open,
      })}
      {open && (
        <div
          style={{ boxShadow: 'var(--studio-shadow-popover)', width, maxWidth: '92vw' }}
          className={`absolute top-full z-50 mt-2 rounded-card border border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)] ${
            align === 'end' ? 'right-0' : 'left-0'
          }`}
        >
          {typeof children === 'function' ? children(close) : children}
        </div>
      )}
    </div>
  );
}

/** One row inside a Popover used as a menu. `trailing` holds a shortcut hint or a check mark. */
export function MenuItem({
  icon,
  trailing,
  active = false,
  dense = false,
  tone = 'default',
  children,
  className = '',
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: ReactNode;
  trailing?: ReactNode;
  active?: boolean;
  /** Tighter 32px row for long menus such as the canvas right-click menu. */
  dense?: boolean;
  tone?: 'default' | 'danger';
}) {
  const idleClass =
    tone === 'danger'
      ? 'text-[var(--studio-danger)] hover:bg-[var(--studio-danger-soft)]'
      : 'text-[var(--studio-text)] hover:bg-[var(--studio-hover)]';
  return (
    <button
      type={type}
      role="menuitem"
      className={`flex w-full items-center rounded-[8px] text-left font-medium transition-colors disabled:pointer-events-none disabled:opacity-40 ${
        dense ? 'h-8 gap-2 px-2.5 text-ui-sm' : 'h-10 gap-2.5 px-3 text-ui-md'
      } ${
        active ? 'bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]' : idleClass
      } ${className}`}
      {...props}
    >
      {icon && (
        <span
          className={`flex w-4 shrink-0 justify-center ${active || tone === 'danger' ? '' : 'text-[var(--studio-text-muted)]'}`}
        >
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1 truncate">{children}</span>
      {trailing && (
        <span className="flex shrink-0 items-center gap-1.5 text-ui-xs text-[var(--studio-text-muted)]">
          {trailing}
        </span>
      )}
    </button>
  );
}

/** Thin rule between groups of MenuItems. */
export function MenuDivider() {
  return <div className="my-1.5 h-px bg-[var(--studio-border)]" />;
}

/** Keyboard shortcut hint used inside menus and tooltips. */
export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex h-5 min-w-5 items-center justify-center rounded-[5px] bg-[var(--studio-elevated)] px-1 font-mono text-ui-xs text-[var(--studio-text-muted)]">
      {children}
    </kbd>
  );
}

/* ------------------------------- PanelHeader ------------------------------ */

export function PanelHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[var(--studio-border)] px-4 py-3.5">
      <div className="min-w-0">
        <h2 className="truncate text-ui-lg font-bold tracking-[-0.02em] text-[var(--studio-text)]">
          {title}
        </h2>
        {description && (
          <p className="mt-0.5 truncate text-ui-sm text-[var(--studio-text-secondary)]">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

/* -------------------------------- ModalFrame ------------------------------ */

export const MODAL_BACKDROP_CLASS =
  'fixed inset-0 flex justify-center bg-black/55 p-4 backdrop-blur-[2px]';

export const MODAL_CARD_CLASS =
  'overflow-hidden rounded-card border border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text)] shadow-[var(--studio-shadow-popover)]';

/** Title row shared by studio dialogs: icon tile, title, optional note and actions, close button. */
export function ModalHeader({
  icon,
  title,
  description,
  badge,
  actions,
  onClose,
  closeLabel = '닫기',
}: {
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  badge?: ReactNode;
  actions?: ReactNode;
  onClose: () => void;
  closeLabel?: string;
}) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-4 border-b border-[var(--studio-border)] px-4 py-3">
      <div className="flex min-w-0 items-center gap-3">
        {icon && (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-ui bg-[var(--studio-accent-soft)] text-[var(--studio-accent-text)]">
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <div className="flex min-w-0 items-center gap-2">
            <h2 className="truncate text-ui-lg font-bold tracking-[-0.02em] text-[var(--studio-text)]">
              {title}
            </h2>
            {badge}
          </div>
          {description && (
            <p className="mt-0.5 truncate text-ui-sm text-[var(--studio-text-secondary)]">
              {description}
            </p>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        {actions}
        <IconButton label={closeLabel} onClick={onClose}>
          <X className="h-[18px] w-[18px]" />
        </IconButton>
      </div>
    </div>
  );
}
