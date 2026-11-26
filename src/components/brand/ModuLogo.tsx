import type { SVGProps } from 'react';

interface ModuLogoMarkProps extends SVGProps<SVGSVGElement> {
  size?: number;
  variant?: 'default' | 'mono';
}

/**
 * Modu (모두) CI Symbol Mark:
 * Two tactile rounded modules locking cleanly around a circular magnetic snap joint.
 * Communicates effortless modular assembly ("Modular + 모두") with 0% Figma/Framer derivative cues.
 */
export function ModuLogoMark({
  size = 20,
  variant = 'default',
  className,
  ...props
}: ModuLogoMarkProps) {
  const accent = variant === 'mono' ? 'currentColor' : '#FF5436';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect width="36" height="36" rx="9" fill="#18191C" />
      <rect
        x="0.75"
        y="0.75"
        width="34.5"
        height="34.5"
        rx="8.25"
        stroke="#FFFFFF"
        strokeOpacity="0.12"
        strokeWidth="1.5"
      />
      {/* Primary architectural module piece */}
      <path
        d="M8.5 11.5C8.5 9.843 9.843 8.5 11.5 8.5H20.5C22.157 8.5 23.5 9.843 23.5 11.5V14.5H17.5C15.843 14.5 14.5 15.843 14.5 17.5V23.5H11.5C9.843 23.5 8.5 22.157 8.5 20.5V11.5Z"
        fill="#F5F5F4"
      />
      {/* Snapping coral module piece */}
      <path
        d="M16.5 19.5C16.5 17.843 17.843 16.5 19.5 16.5H24.5C26.157 16.5 27.5 17.843 27.5 19.5V24.5C27.5 26.157 26.157 27.5 24.5 27.5H19.5C17.843 27.5 16.5 26.157 16.5 24.5V19.5Z"
        fill={accent}
      />
      {/* Precision magnetic joint dot */}
      <circle cx="19.5" cy="19.5" r="1.5" fill="#18191C" />
    </svg>
  );
}

export function ModuWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 select-none">
      <ModuLogoMark size={20} className="shrink-0" />
      {!compact && (
        <span className="text-[13px] font-bold tracking-[-0.025em] text-[var(--studio-text)]">
          Modu
        </span>
      )}
    </span>
  );
}
