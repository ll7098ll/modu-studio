/**
 * Shared class recipes for the marketing / hub pages so every page speaks the
 * same visual language as the studio chrome (graphite surfaces + Signal Coral).
 */
export const siteContainer = 'mx-auto w-full max-w-[1200px] px-5 md:px-8';

const btnBase =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[8px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--studio-accent)] disabled:pointer-events-none disabled:opacity-40';

export const btnPrimary = `${btnBase} h-10 px-4 text-[14px] bg-[var(--studio-accent)] text-white hover:bg-[var(--studio-accent-hover)]`;

export const btnSecondary = `${btnBase} h-10 px-4 text-[14px] border border-[var(--studio-border-strong)] bg-[var(--studio-surface)] text-[var(--studio-text)] hover:bg-[var(--studio-hover)]`;

export const btnGhost = `${btnBase} h-9 px-3 text-[13px] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]`;

export const btnSmall = `${btnBase} h-8 px-3 text-[12.5px] border border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]`;

export const iconButton =
  'inline-flex h-8 w-8 items-center justify-center rounded-[7px] text-[var(--studio-text-muted)] transition-colors hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--studio-accent)]';

export const inputBase =
  'h-10 w-full rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface)] px-3 text-[14px] text-[var(--studio-text)] placeholder:text-[var(--studio-text-muted)] focus:border-[var(--studio-accent)] focus:outline-none';

export const pageTitle =
  'text-[clamp(1.9rem,4vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--studio-text)]';

export const pageLead =
  'mt-3 max-w-[60ch] text-[15.5px] leading-[1.65] text-[var(--studio-text-secondary)]';

export const sectionTitle =
  'text-[clamp(1.4rem,2.6vw,1.9rem)] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--studio-text)]';

/** Segmented control (radio-like) pieces */
export const segmentGroup =
  'inline-flex items-center rounded-[8px] border border-[var(--studio-border)] bg-[var(--studio-surface-subtle)] p-0.5';

export function segmentItem(active: boolean): string {
  return `rounded-[6px] px-2.5 py-1 text-[12.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--studio-accent)] ${
    active
      ? 'bg-[var(--studio-elevated)] text-[var(--studio-text)] shadow-[0_1px_2px_rgba(0,0,0,0.12)]'
      : 'text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]'
  }`;
}

export function chip(active: boolean): string {
  return `inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-[12.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--studio-accent)] ${
    active
      ? 'border-[var(--studio-accent)] bg-[var(--studio-accent-soft)] text-[var(--studio-accent)]'
      : 'border-[var(--studio-border)] bg-[var(--studio-surface)] text-[var(--studio-text-secondary)] hover:border-[var(--studio-border-strong)] hover:text-[var(--studio-text)]'
  }`;
}

const relativeFormatter = new Intl.RelativeTimeFormat('ko', { numeric: 'auto' });

export function formatRelativeTime(iso: string): string {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return '';
  const diffSec = Math.round((then - Date.now()) / 1000);
  const abs = Math.abs(diffSec);
  if (abs < 45) return '방금 전';
  if (abs < 3600) return relativeFormatter.format(Math.round(diffSec / 60), 'minute');
  if (abs < 86400) return relativeFormatter.format(Math.round(diffSec / 3600), 'hour');
  if (abs < 86400 * 30) return relativeFormatter.format(Math.round(diffSec / 86400), 'day');
  return new Date(iso).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export const TECH_STACK_LABELS: Record<string, string> = {
  'react-tailwind-shadcn': 'React + shadcn/ui',
  'nextjs-tailwind': 'Next.js',
  'vue-tailwind': 'Vue 3',
  'html-css': 'HTML / CSS',
  flutter: 'Flutter',
  swiftui: 'SwiftUI',
};
