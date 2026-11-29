import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ClipboardPaste,
  Paintbrush,
  RotateCcw,
} from 'lucide-react';
import { toast } from 'sonner';
import { ScrubInput } from '@/components/ui/ScrubInput';
import { QUICK_COLOR_SWATCHES } from '@/engines/sandbox/styleOverride';
import { useCanvasSessionStore } from '@/store/useCanvasSessionStore';
import { useStudioStore } from '@/store/useStudioStore';
import type { NodeStyleOverride } from '@/types/studio';

interface StyleOverrideSectionProps {
  targetIds: string[];
  currentStyle?: NodeStyleOverride;
}

const FONT_SIZE_PRESETS = [12, 14, 16, 20, 28, 36];

const FONT_WEIGHTS: Array<{ value: 400 | 500 | 600 | 700 | 800; label: string }> = [
  { value: 400, label: 'Regular (400)' },
  { value: 500, label: 'Medium (500)' },
  { value: 600, label: 'SemiBold (600)' },
  { value: 700, label: 'Bold (700)' },
  { value: 800, label: 'ExtraBold (800)' },
];

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value?: string;
  onChange: (hex: string | undefined) => void;
}) {
  return (
    <div className="flex h-8 min-w-0 items-center justify-between gap-1 rounded-[8px] bg-[var(--studio-elevated)] px-1.5">
      <div className="flex min-w-0 items-center gap-1">
        <label className="relative h-4 w-4 shrink-0 cursor-pointer overflow-hidden rounded-[5px] border border-[var(--studio-border-strong)]">
          <input
            type="color"
            value={value || '#ff5436'}
            onChange={(e) => onChange(e.target.value)}
            aria-label={label}
            className="absolute -inset-2 h-8 w-8 cursor-pointer opacity-0"
          />
          <span
            className="block h-full w-full"
            style={{
              background:
                value || 'repeating-conic-gradient(#777 0% 25%, transparent 0% 50%) 50% / 6px 6px',
            }}
          />
        </label>
        <span className="shrink-0 text-ui-xs font-medium text-[var(--studio-text-secondary)]">
          {label}
        </span>
      </div>
      <div className="flex min-w-0 items-center gap-0.5">
        <span className="truncate font-mono text-ui-xs uppercase text-[var(--studio-text-muted)]">
          {value ? value.replace('#', '') : 'Auto'}
        </span>
        {value && (
          <button
            type="button"
            title="기본값으로 복원"
            onClick={() => onChange(undefined)}
            className="shrink-0 pl-0.5 text-ui-xs text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}

export function StyleOverrideSection({ targetIds, currentStyle }: StyleOverrideSectionProps) {
  const copiedStyle = useCanvasSessionStore((s) => s.copiedStyle);
  const setCopiedStyle = useCanvasSessionStore((s) => s.setCopiedStyle);
  const updateNodeStyle = useStudioStore((s) => s.updateNodeStyle);
  const resetNodeStyle = useStudioStore((s) => s.resetNodeStyle);

  const patch = (next: Partial<NodeStyleOverride>) => {
    updateNodeStyle(targetIds, next);
  };

  const hasOverrides = Boolean(currentStyle && Object.keys(currentStyle).length > 0);

  return (
    <>
      {/* Typography Section */}
      <section className="space-y-2 border-b border-[var(--studio-border)] px-4 py-3.5">
        <div className="flex items-center justify-between">
          <h3 className="text-ui-sm font-semibold text-[var(--studio-text)]">타이포그래피</h3>
          <div className="flex items-center gap-0.5">
            <button
              type="button"
              title="스타일 복사 (⌥⌘C)"
              onClick={() => {
                setCopiedStyle(currentStyle ? { ...currentStyle } : {});
                toast.success('스타일을 복사했습니다.');
              }}
              className="flex h-7 w-7 items-center justify-center rounded-[6px] text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
            >
              <Paintbrush className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              title="스타일 붙여넣기 (⌥⌘V)"
              disabled={!copiedStyle}
              onClick={() => {
                if (!copiedStyle) return;
                updateNodeStyle(targetIds, copiedStyle);
                toast.success('스타일을 붙여넣었습니다.');
              }}
              className="flex h-7 w-7 items-center justify-center rounded-[6px] text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)] disabled:opacity-30"
            >
              <ClipboardPaste className="h-3.5 w-3.5" />
            </button>
            {hasOverrides && (
              <button
                type="button"
                title="개별 스타일 초기화"
                onClick={() => resetNodeStyle(targetIds)}
                className="flex h-7 w-7 items-center justify-center rounded-[6px] text-[var(--studio-text-muted)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <ScrubInput
            label="Size"
            value={currentStyle?.fontSize ?? 14}
            min={10}
            max={64}
            suffix="px"
            title="글꼴 크기 (드래그해 조절)"
            onChange={(val) => patch({ fontSize: val })}
          />
          <select
            aria-label="글꼴 굵기"
            value={currentStyle?.fontWeight ?? ''}
            onChange={(e) =>
              patch({
                fontWeight: e.target.value
                  ? (Number(e.target.value) as NodeStyleOverride['fontWeight'])
                  : undefined,
              })
            }
            className="h-8 min-w-0 rounded-[8px] border border-transparent bg-[var(--studio-elevated)] px-1.5 text-ui-sm text-[var(--studio-text)] hover:border-[var(--studio-border-strong)] focus:border-[var(--studio-accent)] focus:outline-none"
          >
            <option value="">기본 굵기</option>
            {FONT_WEIGHTS.map((w) => (
              <option key={w.value} value={w.value}>
                {w.label}
              </option>
            ))}
          </select>
        </div>

        {/* 1-Click Quick Font Size Presets */}
        <div className="grid grid-cols-6 gap-1">
          {FONT_SIZE_PRESETS.map((px) => {
            const active = currentStyle?.fontSize === px;
            return (
              <button
                key={px}
                type="button"
                onClick={() => patch({ fontSize: active ? undefined : px })}
                className={`h-7 rounded-[6px] font-mono text-ui-xs font-medium transition ${
                  active
                    ? 'bg-[var(--studio-accent)] text-white'
                    : 'bg-[var(--studio-elevated)] text-[var(--studio-text-secondary)] hover:bg-[var(--studio-hover)] hover:text-[var(--studio-text)]'
                }`}
              >
                {px}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <ColorField
            label="텍스트"
            value={currentStyle?.textColor}
            onChange={(v) => patch({ textColor: v })}
          />
          <div className="grid grid-cols-3 gap-0.5 rounded-[8px] bg-[var(--studio-elevated)] p-0.5">
            {(
              [
                ['left', AlignLeft, '좌측 정렬'],
                ['center', AlignCenter, '가운데 정렬'],
                ['right', AlignRight, '우측 정렬'],
              ] as const
            ).map(([align, Icon, title]) => (
              <button
                key={align}
                type="button"
                title={title}
                onClick={() =>
                  patch({ textAlign: currentStyle?.textAlign === align ? undefined : align })
                }
                className={`flex h-7 items-center justify-center rounded-[6px] transition ${
                  currentStyle?.textAlign === align
                    ? 'bg-[var(--studio-surface)] text-[var(--studio-text)] shadow-xs'
                    : 'text-[var(--studio-text-muted)] hover:text-[var(--studio-text)]'
                }`}
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Appearance: Fill, Stroke, Radius, Padding */}
      <section className="space-y-2 border-b border-[var(--studio-border)] px-4 py-3.5">
        <h3 className="text-ui-sm font-semibold text-[var(--studio-text)]">외형 · 채우기</h3>

        <div className="grid grid-cols-2 gap-1.5">
          <ColorField
            label="배경"
            value={currentStyle?.backgroundColor}
            onChange={(v) => patch({ backgroundColor: v })}
          />
          <ColorField
            label="포인트"
            value={currentStyle?.accentColor}
            onChange={(v) => patch({ accentColor: v })}
          />
          <ColorField
            label="테두리"
            value={currentStyle?.borderColor}
            onChange={(v) => patch({ borderColor: v })}
          />
          <ScrubInput
            label="R"
            value={currentStyle?.borderRadius ?? 8}
            min={0}
            max={32}
            suffix="px"
            title="코너 곡률 (Corner Radius)"
            onChange={(val) => patch({ borderRadius: val })}
          />
        </div>

        <ScrubInput
          label="Pad"
          value={currentStyle?.padding ?? 12}
          min={0}
          max={40}
          suffix="px"
          title="내부 여백 (Padding)"
          onChange={(val) => patch({ padding: val })}
        />

        {/* Full-Width 8-Column Quick Accent Color Swatches (Zero Overflow) */}
        <div className="grid grid-cols-8 gap-1 pt-0.5">
          {QUICK_COLOR_SWATCHES.slice(0, 8).map((hex) => (
            <button
              key={hex}
              type="button"
              title={`포인트 컬러 ${hex} 적용`}
              onClick={() => patch({ accentColor: hex })}
              style={{ background: hex }}
              className="h-6 w-full rounded-[6px] border border-black/25 transition hover:scale-105"
            />
          ))}
        </div>
      </section>
    </>
  );
}
