import {
  BarChart3,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Code2,
  FileCode,
  Folder,
  FolderOpen,
  Home,
  Inbox,
  LayoutGrid,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  SlidersHorizontal,
  Star,
  UploadCloud,
  Users,
  Zap,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';
import type { SandboxNode } from '@/types/studio';
import { isPartHidden } from '../parts';
import { EditorialMediaArt } from './VisualArtwork';

function artSeed(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
  return Math.abs(h);
}

export interface RendererContext {
  node: SandboxNode;
  isPlayMode: boolean;
  renderSlot: (slotKey: string, fallback?: ReactNode) => ReactNode;
  renderChildren: () => ReactNode;
  onPropEdit: (patch: Record<string, unknown>) => void;
}

const str = (node: SandboxNode, key: string, fb: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fb;

const splitList = (raw: string, fb: string[]) =>
  raw
    ? raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : fb;

const cardStyle = {
  background: 'var(--bs-surface)',
  borderColor: 'var(--bs-border)',
  borderRadius: 'var(--bs-radius-md)',
  boxShadow: 'var(--bs-shadow-sm)',
  color: 'var(--bs-text)',
};

const mutedStyle = {
  background: 'var(--bs-surface-muted)',
  borderColor: 'var(--bs-border)',
  borderRadius: 'var(--bs-radius-sm)',
  color: 'var(--bs-text-muted)',
};

const accentStyle = {
  background: 'var(--bs-accent)',
  color: 'var(--bs-accent-fg)',
  borderRadius: 'var(--bs-radius-sm)',
};

export function renderCoreFamily(ctx: RendererContext): ReactNode {
  const { node, isPlayMode, renderSlot, renderChildren } = ctx;
  switch (node.category) {
    case 'frames':
      return <FrameRenderer {...ctx} />;
    case 'inputs':
      return <InputRenderer {...ctx} />;
    case 'navigation':
      return <NavigationRenderer {...ctx} />;
    case 'data':
      return <DataRenderer {...ctx} />;
    default:
      return (
        <div className="h-full w-full border p-3 text-xs" style={cardStyle}>
          <div className="font-semibold">{node.name}</div>
          {renderSlot('body')}
          {renderChildren()}
          {isPlayMode ? null : null}
        </div>
      );
  }
}

function FrameRenderer({ node, renderSlot, renderChildren }: RendererContext) {
  switch (node.componentType) {
    case 'frame-browser':
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={cardStyle}>
          <div
            className="flex items-center gap-2 border-b px-3 py-2 text-[11px]"
            style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
          >
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div
              className="mx-auto flex-1 max-w-md truncate rounded border px-2.5 py-0.5 text-center font-mono text-[10px]"
              style={{
                background: 'var(--bs-surface)',
                borderColor: 'var(--bs-border)',
                color: 'var(--bs-text-muted)',
              }}
            >
              {str(node, 'url', 'https://app.modu.design')}
            </div>
          </div>
          <div
            className="relative flex-1 overflow-hidden p-3"
            style={{ background: 'var(--bs-bg)' }}
          >
            {renderSlot('body')}
            {renderChildren()}
          </div>
        </div>
      );

    case 'frame-mobile':
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden border-2"
          style={{ ...cardStyle, borderRadius: '28px', background: 'var(--bs-bg)' }}
        >
          <div className="flex items-center justify-between px-5 pt-2.5 pb-1.5 text-[11px] font-semibold">
            <span>{str(node, 'statusTime', '9:41')}</span>
            {node.variant === 'ios' && <div className="h-4 w-20 rounded-full bg-slate-900/90" />}
            <div
              className="flex items-center gap-1 text-[10px]"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              <span>5G</span>
              <span>100%</span>
            </div>
          </div>
          <div
            className="flex items-center justify-between border-b px-4 py-2"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <span className="text-sm font-bold">{str(node, 'title', '홈')}</span>
            <div className="flex items-center gap-1.5">{renderSlot('header')}</div>
          </div>
          <div className="relative flex-1 space-y-2.5 overflow-hidden p-3">
            {renderSlot(
              'body',
              <div
                className="flex h-full items-center justify-center rounded-lg border border-dashed text-[11px]"
                style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
              >
                모바일 위젯을 여기에 드롭하세요
              </div>,
            )}
            {renderChildren()}
          </div>
          <div
            className="border-t px-2 py-1.5"
            style={{ background: 'var(--bs-surface)', borderColor: 'var(--bs-border)' }}
          >
            {renderSlot(
              'bottom',
              <div
                className="flex justify-around py-1 text-[10px]"
                style={{ color: 'var(--bs-text-muted)' }}
              >
                <span className="font-semibold" style={{ color: 'var(--bs-accent)' }}>
                  홈
                </span>
                <span>탐색</span>
                <span>알림</span>
                <span>MY</span>
              </div>,
            )}
            <div className="mx-auto mt-1 h-1 w-24 rounded-full bg-slate-400/50" />
          </div>
        </div>
      );

    case 'frame-tablet':
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden border-2 p-2.5"
          style={{ ...cardStyle, borderRadius: '18px' }}
        >
          <div className="mb-2 flex items-center justify-between px-1 text-[11px] font-semibold">
            <span>{str(node, 'title', 'Tablet Workspace')}</span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              768px
            </span>
          </div>
          <div
            className="relative flex-1 overflow-hidden rounded-lg border p-2.5"
            style={{ background: 'var(--bs-bg)', borderColor: 'var(--bs-border)' }}
          >
            {renderSlot('body')}
            {renderChildren()}
          </div>
        </div>
      );

    case 'frame-app-shell':
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={cardStyle}>
          <div
            className="flex h-11 items-center justify-between border-b px-3.5"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <div className="flex items-center gap-2 text-xs font-bold">
              <span
                className="flex h-5 w-5 items-center justify-center rounded text-[10px]"
                style={accentStyle}
              >
                A
              </span>
              <span>{str(node, 'brand', 'Acme Studio')}</span>
            </div>
            <div className="flex items-center gap-2">{renderSlot('header')}</div>
          </div>
          <div className="flex flex-1 overflow-hidden">
            {node.variant !== 'topnav-only' && (
              <div
                className="hidden @md:flex w-44 shrink-0 flex-col gap-1.5 border-r p-2.5 text-xs"
                style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
              >
                {renderSlot(
                  'sidebar',
                  <div className="space-y-1 text-[11px]">
                    {['대시보드', '프로젝트', '분석', '팀', '설정'].map((m, i) => (
                      <div
                        key={m}
                        className="rounded px-2 py-1.5 font-medium"
                        style={
                          i === 0
                            ? { background: 'var(--bs-surface)', color: 'var(--bs-accent)' }
                            : { color: 'var(--bs-text-muted)' }
                        }
                      >
                        {m}
                      </div>
                    ))}
                  </div>,
                )}
              </div>
            )}
            <div
              className="relative flex-1 overflow-hidden p-3.5"
              style={{ background: 'var(--bs-bg)' }}
            >
              <div className="mb-2 text-sm font-bold">
                {str(node, 'pageTitle', '대시보드 개요')}
              </div>
              <div className="space-y-2.5">
                {renderSlot('body')}
                {renderChildren()}
              </div>
            </div>
          </div>
        </div>
      );

    case 'frame-glass-card':
      return (
        <div
          className="flex h-full w-full flex-col gap-2 border p-3.5 backdrop-blur-md"
          style={{
            background: 'color-mix(in srgb, var(--bs-surface) 78%, transparent)',
            borderColor: 'var(--bs-border)',
            borderRadius: 'var(--bs-radius-lg)',
            boxShadow: 'var(--bs-shadow-md)',
          }}
        >
          <div>
            <div className="text-xs font-bold">{str(node, 'title', '글래스 패널')}</div>
            <div className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'subtitle', 'backdrop-blur 표면')}
            </div>
          </div>
          <div className="flex-1 space-y-2">
            {renderSlot('body')}
            {renderChildren()}
          </div>
        </div>
      );

    case 'frame-bento-box': {
      const cols = Number(node.props.columns ?? 3);
      return (
        <div
          className="flex h-full w-full flex-col gap-2.5 border p-3"
          style={{ ...cardStyle, background: 'var(--bs-surface-muted)' }}
        >
          <div className="flex items-center justify-between text-xs font-semibold">
            <span>{str(node, 'title', '벤토 보드')}</span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {cols}-col Bento
            </span>
          </div>
          <div
            className="grid flex-1 gap-2.5"
            style={{
              gridTemplateColumns: `repeat(${Math.max(1, Math.min(4, cols))}, minmax(0, 1fr))`,
            }}
          >
            {renderSlot('body')}
            {renderChildren()}
            {node.childIds.length === 0 && (node.slots.body?.length ?? 0) === 0 && (
              <>
                <div
                  className="col-span-2 rounded-lg border border-dashed p-3 text-[11px]"
                  style={{
                    background: 'var(--bs-surface)',
                    borderColor: 'var(--bs-border)',
                    color: 'var(--bs-text-muted)',
                  }}
                >
                  Bento Tile A (2-col) — 위젯을 끌어다 넣으세요
                </div>
                <div
                  className="rounded-lg border border-dashed p-3 text-[11px]"
                  style={{
                    background: 'var(--bs-surface)',
                    borderColor: 'var(--bs-border)',
                    color: 'var(--bs-text-muted)',
                  }}
                >
                  Bento Tile B
                </div>
              </>
            )}
          </div>
        </div>
      );
    }

    case 'frame-auto-row':
    case 'frame-auto-col': {
      const isRow = node.containerMode === 'auto-row' || node.componentType === 'frame-auto-row';
      const gap = node.autoLayout?.gap ?? 10;
      const pad = node.autoLayout?.padding ?? 10;
      const hasContent = node.childIds.length > 0 || (node.slots.body?.length ?? 0) > 0;
      return (
        <div
          className={`flex h-full w-full ${isRow ? 'flex-row items-stretch' : 'flex-col'} border border-dashed`}
          style={{
            gap: `${gap}px`,
            padding: `${pad}px`,
            borderColor: 'var(--bs-border)',
            borderRadius: 'var(--bs-radius-md)',
            background: hasContent ? 'transparent' : 'var(--bs-surface-muted)',
          }}
        >
          {renderSlot('body')}
          {renderChildren()}
          {!hasContent && (
            <div
              className="flex flex-1 items-center justify-center text-[11px]"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              {isRow
                ? '↔ 가로 Auto-Layout 컨테이너 (블록을 드롭하세요)'
                : '↕ 세로 Auto-Layout 컨테이너 (블록을 드롭하세요)'}
            </div>
          )}
        </div>
      );
    }

    case 'frame-split-pane': {
      const leftPct = node.variant === '65-35' ? '65%' : node.variant === '50-50' ? '50%' : '35%';
      return (
        <div
          className="flex h-full w-full flex-col @md:flex-row overflow-hidden border"
          style={cardStyle}
        >
          <div
            className="flex flex-col border-b @md:border-b-0 @md:border-r p-3"
            style={{
              width: '100%',
              flexBasis: leftPct,
              borderColor: 'var(--bs-border)',
              background: 'var(--bs-surface-muted)',
            }}
          >
            <div
              className="mb-2 text-[11px] font-semibold"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              {str(node, 'leftTitle', '좌측 페인')}
            </div>
            <div className="flex-1 space-y-2">{renderSlot('left')}</div>
          </div>
          <div className="flex flex-1 flex-col p-3">
            <div
              className="mb-2 text-[11px] font-semibold"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              {str(node, 'rightTitle', '우측 페인')}
            </div>
            <div className="flex-1 space-y-2">
              {renderSlot('right')}
              {renderChildren()}
            </div>
          </div>
        </div>
      );
    }

    case 'frame-section-band':
      return (
        <div
          className="flex h-full w-full flex-col gap-2.5 border p-5"
          style={{
            ...cardStyle,
            background: node.variant === 'tinted' ? 'var(--bs-surface-muted)' : 'var(--bs-surface)',
          }}
        >
          <div>
            <h3 className="text-base font-bold">{str(node, 'heading', '핵심 기능 섹션')}</h3>
            <p className="text-xs" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'subheading', '섹션 설명')}
            </p>
          </div>
          <div className="flex-1 space-y-2">
            {renderSlot('body')}
            {renderChildren()}
          </div>
        </div>
      );

    case 'frame-divider':
      return (
        <div className="flex h-full w-full items-center gap-3 px-1">
          <div
            className={`h-px flex-1 ${node.variant === 'dashed' ? 'border-t border-dashed' : ''}`}
            style={{
              background: node.variant === 'dashed' ? 'transparent' : 'var(--bs-border)',
              borderColor: 'var(--bs-border)',
            }}
          />
          {node.variant === 'labeled' && (
            <span className="text-[11px] font-medium" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'label', '또는')}
            </span>
          )}
          <div
            className={`h-px flex-1 ${node.variant === 'dashed' ? 'border-t border-dashed' : ''}`}
            style={{
              background: node.variant === 'dashed' ? 'transparent' : 'var(--bs-border)',
              borderColor: 'var(--bs-border)',
            }}
          />
        </div>
      );

    default:
      // frame-card
      return (
        <div
          className="flex h-full w-full flex-col gap-2.5 border p-3.5"
          style={{
            ...cardStyle,
            background: node.variant === 'muted' ? 'var(--bs-surface-muted)' : 'var(--bs-surface)',
            boxShadow: node.variant === 'elevated' ? 'var(--bs-shadow-md)' : 'var(--bs-shadow-sm)',
          }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-xs font-bold">{str(node, 'title', '섹션 카드')}</div>
              <div className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'subtitle', '')}
              </div>
            </div>
            <div className="flex items-center gap-1">{renderSlot('header')}</div>
          </div>
          <div className="flex-1 space-y-2">
            {renderSlot('body')}
            {renderChildren()}
          </div>
          {(node.slots.footer?.length ?? 0) > 0 && (
            <div
              className="flex items-center justify-end gap-2 border-t pt-2"
              style={{ borderColor: 'var(--bs-border)' }}
            >
              {renderSlot('footer')}
            </div>
          )}
        </div>
      );
  }
}

function InputRenderer({ node, isPlayMode }: RendererContext) {
  const [checked, setChecked] = useState(Boolean(node.props.checked ?? true));
  const [sliderVal, setSliderVal] = useState(Number(node.props.value ?? 65));
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const [checkedSet, setCheckedSet] = useState<Set<number>>(() => new Set([0, 2]));
  const [stars, setStars] = useState(Math.round(Number(node.props.score ?? 5)));

  switch (node.componentType) {
    case 'btn-primary':
      return (
        <button
          type="button"
          className="flex h-full w-full items-center justify-center gap-1.5 px-3 text-xs font-semibold transition hover:opacity-95"
          style={{
            ...accentStyle,
            borderRadius: node.variant === 'pill' ? '999px' : 'var(--bs-radius-sm)',
          }}
        >
          {node.variant === 'icon-left' && <Plus className="h-3.5 w-3.5" />}
          <span className="truncate">{str(node, 'label', '새로 만들기')}</span>
          {str(node, 'shortcut', '') && (
            <span className="hidden @xs:inline rounded bg-black/15 px-1 py-0.5 font-mono text-[9px]">
              {str(node, 'shortcut', '')}
            </span>
          )}
        </button>
      );

    case 'btn-secondary': {
      const isDestructive = node.variant === 'destructive';
      return (
        <button
          type="button"
          className="flex h-full w-full items-center justify-center gap-1.5 border px-3 text-xs font-semibold"
          style={{
            background: node.variant === 'ghost' ? 'transparent' : 'var(--bs-surface)',
            borderColor:
              node.variant === 'ghost'
                ? 'transparent'
                : isDestructive
                  ? 'var(--bs-destructive)'
                  : 'var(--bs-border)',
            color: isDestructive ? 'var(--bs-destructive)' : 'var(--bs-text)',
            borderRadius: 'var(--bs-radius-sm)',
          }}
        >
          <span className="truncate">{str(node, 'label', '내보내기')}</span>
        </button>
      );
    }

    case 'btn-split':
      return (
        <div
          className="flex h-full w-full overflow-hidden border"
          style={node.variant === 'primary' ? accentStyle : cardStyle}
        >
          <div className="flex flex-1 items-center justify-center px-2.5 text-xs font-semibold">
            {str(node, 'label', '배포 실행')}
          </div>
          <div className="flex w-8 items-center justify-center border-l border-white/25">
            <ChevronDown className="h-3.5 w-3.5" />
          </div>
        </div>
      );

    case 'btn-group': {
      const items = splitList(str(node, 'items', '일간,주간,월간'), ['일간', '주간', '월간']);
      return (
        <div
          className={`flex h-full w-full ${node.variant === 'spaced' ? 'gap-1.5' : 'overflow-hidden border'}`}
          style={{ borderColor: 'var(--bs-border)', borderRadius: 'var(--bs-radius-sm)' }}
        >
          {items.map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => isPlayMode && setActiveGroupIdx(idx)}
              className={`flex-1 px-2 text-[11px] font-medium ${node.variant === 'spaced' ? 'border rounded' : idx > 0 ? 'border-l' : ''}`}
              style={{
                borderColor: 'var(--bs-border)',
                background: idx === activeGroupIdx ? 'var(--bs-accent)' : 'var(--bs-surface)',
                color: idx === activeGroupIdx ? 'var(--bs-accent-fg)' : 'var(--bs-text)',
              }}
            >
              {label}
            </button>
          ))}
        </div>
      );
    }

    case 'btn-fab':
      return (
        <div
          className="flex h-full w-full items-center justify-center gap-1.5 px-4 text-xs font-semibold"
          style={{
            ...accentStyle,
            borderRadius: '999px',
            boxShadow: 'var(--bs-shadow-md)',
          }}
        >
          <Plus className="h-4 w-4" />
          {node.variant !== 'circle' && <span>{str(node, 'label', '새 작성')}</span>}
        </div>
      );

    case 'input-search':
      return (
        <div
          className="flex h-full w-full items-center gap-2 border px-3 text-xs"
          style={{
            ...mutedStyle,
            background: 'var(--bs-surface)',
            borderRadius: node.variant === 'pill' ? '999px' : 'var(--bs-radius-sm)',
          }}
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="flex-1 truncate">{str(node, 'placeholder', '검색...')}</span>
          {node.variant === 'cmdk' && (
            <kbd
              className="rounded border px-1.5 py-0.5 font-mono text-[10px]"
              style={{ borderColor: 'var(--bs-border)', background: 'var(--bs-surface-muted)' }}
            >
              {str(node, 'shortcut', '⌘K')}
            </kbd>
          )}
        </div>
      );

    case 'input-textarea':
      return (
        <div className="flex h-full w-full flex-col gap-1">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span>{str(node, 'label', '상세 설명')}</span>
            {node.variant === 'counter' && (
              <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'count', '42 / 500')}
              </span>
            )}
          </div>
          <div
            className="flex-1 border p-2.5 text-xs"
            style={{ ...cardStyle, color: 'var(--bs-text-muted)' }}
          >
            {str(node, 'placeholder', '내용을 입력하세요...')}
          </div>
        </div>
      );

    case 'input-otp': {
      const digits = Math.max(
        4,
        Math.min(8, Math.round(Number(node.props.digits ?? (node.variant === '4-digit' ? 4 : 6)))),
      );
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1.5">
          <span className="text-[11px] font-semibold">{str(node, 'label', '인증 코드')}</span>
          <div className="flex gap-1.5">
            {Array.from({ length: digits }).map((_, idx) => (
              <div
                key={idx}
                className="flex h-10 flex-1 items-center justify-center border font-mono text-sm font-bold"
                style={{
                  ...cardStyle,
                  borderColor: idx === 2 ? 'var(--bs-accent)' : 'var(--bs-border)',
                }}
              >
                {idx < 2 ? idx + 4 : idx === 2 ? '|' : ''}
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'input-select':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1">
          <span className="text-[11px] font-semibold">{str(node, 'label', '상태 필터')}</span>
          <div
            className="flex h-9 items-center justify-between border px-2.5 text-xs"
            style={cardStyle}
          >
            {node.variant === 'multi-tags' ? (
              <div className="flex gap-1">
                <span className="rounded px-1.5 py-0.5 text-[10px] font-medium" style={mutedStyle}>
                  React
                </span>
                <span className="rounded px-1.5 py-0.5 text-[10px] font-medium" style={mutedStyle}>
                  Design
                </span>
              </div>
            ) : (
              <span>{str(node, 'value', '진행 중')}</span>
            )}
            <ChevronDown className="h-3.5 w-3.5" style={{ color: 'var(--bs-text-muted)' }} />
          </div>
        </div>
      );

    case 'input-checkbox-group': {
      const items = splitList(str(node, 'items', '이메일,Slack,푸시'), ['이메일', 'Slack', '푸시']);
      return (
        <div className="flex h-full w-full flex-col gap-1.5 overflow-hidden">
          <span className="text-[11px] font-semibold">{str(node, 'label', '옵션 선택')}</span>
          <div className="space-y-1.5">
            {items.map((label, idx) => {
              const isOn = checkedSet.has(idx);
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    if (!isPlayMode) return;
                    const next = new Set(checkedSet);
                    if (next.has(idx)) next.delete(idx);
                    else next.add(idx);
                    setCheckedSet(next);
                  }}
                  className={`flex w-full items-center gap-2 text-left text-xs ${node.variant === 'cards' ? 'border rounded p-1.5' : ''}`}
                  style={{ borderColor: 'var(--bs-border)' }}
                >
                  <span
                    className="flex h-4 w-4 shrink-0 items-center justify-center rounded border"
                    style={
                      isOn
                        ? accentStyle
                        : { borderColor: 'var(--bs-border)', background: 'var(--bs-surface)' }
                    }
                  >
                    {isOn && <Check className="h-3 w-3" />}
                  </span>
                  <span className="truncate">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    case 'input-radio-cards': {
      const pairs = splitList(str(node, 'items', '스타터|월 무료,프로|월 ₩29,000'), [
        '스타터|월 무료',
        '프로|월 ₩29,000',
      ]);
      return (
        <div
          className={`grid h-full w-full gap-2 ${node.variant === 'horizontal' ? 'grid-cols-2' : 'grid-cols-1'}`}
        >
          {pairs.map((raw, idx) => {
            const [t, sub] = raw.split('|');
            const active = idx === activeGroupIdx;
            return (
              <button
                key={raw}
                type="button"
                onClick={() => isPlayMode && setActiveGroupIdx(idx)}
                className="flex items-start justify-between border p-2.5 text-left"
                style={{
                  ...cardStyle,
                  borderColor: active ? 'var(--bs-accent)' : 'var(--bs-border)',
                  borderWidth: active ? '2px' : '1px',
                }}
              >
                <div>
                  <div className="text-xs font-bold">{t}</div>
                  <div className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                    {sub}
                  </div>
                </div>
                <span
                  className="mt-0.5 flex h-4 w-4 items-center justify-center rounded-full border"
                  style={{ borderColor: active ? 'var(--bs-accent)' : 'var(--bs-border)' }}
                >
                  {active && (
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: 'var(--bs-accent)' }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      );
    }

    case 'input-switch':
      return (
        <div
          className="flex h-full w-full items-center justify-between gap-2 border px-3 py-2"
          style={cardStyle}
        >
          <div className="min-w-0">
            <div className="truncate text-xs font-semibold">
              {str(node, 'label', '실시간 자동 저장')}
            </div>
            {node.variant === 'row' && (
              <div className="truncate text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'description', '')}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => isPlayMode && setChecked((c) => !c)}
            className="relative h-5 w-9 shrink-0 rounded-full transition"
            style={{ background: checked ? 'var(--bs-accent)' : 'var(--bs-border)' }}
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${
                checked ? 'left-4.5' : 'left-0.5'
              }`}
            />
          </button>
        </div>
      );

    case 'input-slider':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1.5 px-1">
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span>{str(node, 'label', '최대 예산')}</span>
            <span className="font-mono" style={{ color: 'var(--bs-accent)' }}>
              {sliderVal} {str(node, 'unit', '')}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={100}
            value={sliderVal}
            onChange={(e) => isPlayMode && setSliderVal(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer accent-blue-600"
          />
        </div>
      );

    case 'input-date-picker':
      return (
        <div
          className="flex h-full w-full items-center gap-2 border px-3 text-xs"
          style={cardStyle}
        >
          <Calendar className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--bs-accent)' }} />
          <span className="truncate font-mono text-[11px]">
            {str(node, 'value', '2026.11.01 — 2026.11.26')}
          </span>
        </div>
      );

    case 'input-color-picker':
      return (
        <div
          className="flex h-full w-full flex-col justify-center gap-1.5 border p-2.5"
          style={cardStyle}
        >
          <div className="flex items-center justify-between text-[11px] font-semibold">
            <span>{str(node, 'label', '테마 컬러')}</span>
            <span className="font-mono text-[10px]">{str(node, 'hex', '#2563EB')}</span>
          </div>
          <div className="flex gap-1.5">
            {['#2563eb', '#059669', '#dc2626', '#d97706', '#0f172a', '#06b6d4'].map((c) => (
              <span key={c} className="h-5 flex-1 rounded" style={{ background: c }} />
            ))}
          </div>
        </div>
      );

    case 'input-rating': {
      const activeStars = isPlayMode
        ? stars
        : Math.max(1, Math.min(5, Math.round(Number(node.props.score ?? 5))));
      return (
        <div className="flex h-full w-full items-center gap-1.5 px-1">
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <button key={n} type="button" onClick={() => isPlayMode && setStars(n)}>
                <Star
                  className="h-4 w-4"
                  style={{
                    color: n <= activeStars ? '#f59e0b' : 'var(--bs-border)',
                    fill: n <= activeStars ? '#f59e0b' : 'transparent',
                  }}
                />
              </button>
            ))}
          </div>
          {node.variant === 'summary' && (
            <span className="font-mono text-xs font-semibold">
              {activeStars}.0{' '}
              <span className="text-[10px] font-normal" style={{ color: 'var(--bs-text-muted)' }}>
                ({str(node, 'count', '1.2k')})
              </span>
            </span>
          )}
        </div>
      );
    }

    case 'input-file-dropzone':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-1.5 border-2 border-dashed p-3 text-center"
          style={{ ...mutedStyle, background: 'var(--bs-surface)' }}
        >
          <UploadCloud className="h-6 w-6" style={{ color: 'var(--bs-accent)' }} />
          <div className="text-xs font-semibold" style={{ color: 'var(--bs-text)' }}>
            {str(node, 'title', '파일을 끌어놓으세요')}
          </div>
          <div className="text-[10px]">{str(node, 'subtitle', 'PNG, PDF, CSV 최대 25MB')}</div>
        </div>
      );

    default:
      // input-text
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1">
          {node.variant !== 'compact' && (
            <span className="text-[11px] font-semibold">{str(node, 'label', '이메일 주소')}</span>
          )}
          <div
            className="flex h-9 items-center border px-2.5 text-xs"
            style={{
              ...cardStyle,
              borderColor: node.variant === 'error' ? 'var(--bs-destructive)' : 'var(--bs-border)',
              color: 'var(--bs-text-muted)',
            }}
          >
            {str(node, 'placeholder', 'name@company.com')}
          </div>
          {node.variant === 'error' ? (
            <span className="text-[10px]" style={{ color: 'var(--bs-destructive)' }}>
              올바른 이메일 형식을 입력하세요.
            </span>
          ) : node.variant === 'labeled' && str(node, 'helper', '') ? (
            <span className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'helper', '')}
            </span>
          ) : null}
        </div>
      );
  }
}

function NavigationRenderer({ node, isPlayMode, renderSlot }: RendererContext) {
  const [activeTab, setActiveTab] = useState(0);

  switch (node.componentType) {
    case 'nav-top-bar': {
      const links = splitList(str(node, 'links', '대시보드,프로젝트,분석,설정'), [
        '대시보드',
        '프로젝트',
        '분석',
      ]);
      return (
        <header
          className="flex h-full w-full items-center justify-between gap-3 border-b px-4"
          style={cardStyle}
        >
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 text-sm font-bold">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-md text-xs font-bold"
                style={accentStyle}
              >
                {str(node, 'brand', 'F').slice(0, 1)}
              </span>
              <span>{str(node, 'brand', 'Modu')}</span>
            </div>
            {!isPartHidden(node, 'links') && (
              <nav className="hidden @md:flex items-center gap-4 text-xs font-medium">
                {links.map((l, i) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => isPlayMode && setActiveTab(i)}
                    style={{ color: i === activeTab ? 'var(--bs-accent)' : 'var(--bs-text-muted)' }}
                  >
                    {l}
                  </button>
                ))}
              </nav>
            )}
          </div>
          <div className="hidden @sm:flex items-center gap-2">{renderSlot('center')}</div>
          <div className="flex items-center gap-2">
            {renderSlot(
              'right',
              isPartHidden(node, 'cta') ? null : (
                <span className="rounded px-3 py-1.5 text-xs font-semibold" style={accentStyle}>
                  {str(node, 'cta', '시작하기')}
                </span>
              ),
            )}
          </div>
        </header>
      );
    }

    case 'nav-sidebar': {
      const items = splitList(str(node, 'items', '홈,분석,고객,설정'), [
        '홈',
        '분석',
        '고객',
        '설정',
      ]);
      const icons = [Home, Inbox, BarChart3, Users, Zap, Settings];
      return (
        <aside
          className="flex h-full w-full flex-col justify-between border-r p-3"
          style={cardStyle}
        >
          <div className="space-y-3">
            <div
              className="flex items-center justify-between rounded-md border px-2.5 py-2 text-xs font-bold"
              style={{ borderColor: 'var(--bs-border)', background: 'var(--bs-surface-muted)' }}
            >
              <span className="truncate">{str(node, 'workspace', 'Product Team')}</span>
              <ChevronDown className="h-3.5 w-3.5 shrink-0" />
            </div>
            {renderSlot('header')}
            <nav className="space-y-0.5">
              {items.map((label, idx) => {
                const Icon = icons[idx % icons.length];
                const active = idx === activeTab;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => isPlayMode && setActiveTab(idx)}
                    className="flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-xs font-medium"
                    style={
                      active
                        ? {
                            background: 'var(--bs-surface-muted)',
                            color: 'var(--bs-accent)',
                            fontWeight: 600,
                          }
                        : { color: 'var(--bs-text-muted)' }
                    }
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
          <div className="border-t pt-2.5" style={{ borderColor: 'var(--bs-border)' }}>
            {renderSlot(
              'footer',
              <div className="flex items-center gap-2 px-1">
                <div
                  className="flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-bold"
                  style={accentStyle}
                >
                  JH
                </div>
                <div className="min-w-0">
                  <div className="truncate text-xs font-semibold">김지현</div>
                  <div className="truncate text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                    Pro Plan
                  </div>
                </div>
              </div>,
            )}
          </div>
        </aside>
      );
    }

    case 'nav-icon-rail': {
      const icons = [Home, Inbox, LayoutGrid, BarChart3, Users, Settings];
      return (
        <aside
          className="flex h-full w-full flex-col items-center justify-between border-r py-3"
          style={cardStyle}
        >
          <div className="flex flex-col items-center gap-2">
            <div
              className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold"
              style={accentStyle}
            >
              B
            </div>
            {icons.map((Icon, i) => (
              <button
                key={i}
                type="button"
                onClick={() => isPlayMode && setActiveTab(i)}
                className="flex h-9 w-9 items-center justify-center rounded-lg"
                style={
                  i === activeTab
                    ? { background: 'var(--bs-surface-muted)', color: 'var(--bs-accent)' }
                    : { color: 'var(--bs-text-muted)' }
                }
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>
          <div
            className="flex h-8 w-8 items-center justify-center rounded-full text-[10px] font-bold"
            style={mutedStyle}
          >
            JH
          </div>
        </aside>
      );
    }

    case 'nav-bottom-tabs': {
      const tabs = splitList(str(node, 'tabs', '홈,탐색,자산,알림,전체'), [
        '홈',
        '탐색',
        '자산',
        '알림',
      ]);
      const icons = [Home, Search, BarChart3, Inbox, LayoutGrid];
      return (
        <nav
          className="flex h-full w-full items-center justify-around border px-2"
          style={{
            ...cardStyle,
            borderRadius: node.variant === 'floating' ? '999px' : '0px',
            boxShadow: node.variant === 'floating' ? 'var(--bs-shadow-md)' : 'none',
          }}
        >
          {tabs.map((label, idx) => {
            const Icon = icons[idx % icons.length];
            const active = idx === activeTab;
            return (
              <button
                key={label}
                type="button"
                onClick={() => isPlayMode && setActiveTab(idx)}
                className="flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium"
                style={{ color: active ? 'var(--bs-accent)' : 'var(--bs-text-muted)' }}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      );
    }

    case 'nav-floating-dock': {
      const items = splitList(str(node, 'items', '선택,추가,주석,공유,실행'), [
        '선택',
        '추가',
        '주석',
        '공유',
      ]);
      return (
        <div
          className="flex h-full w-full items-center justify-center gap-1.5 border px-3"
          style={{
            background: node.variant === 'dark' ? '#111827' : 'var(--bs-surface)',
            color: node.variant === 'dark' ? '#f8fafc' : 'var(--bs-text)',
            borderColor: 'var(--bs-border)',
            borderRadius: '999px',
            boxShadow: 'var(--bs-shadow-md)',
          }}
        >
          {items.map((l, idx) => (
            <button
              key={l}
              type="button"
              onClick={() => isPlayMode && setActiveTab(idx)}
              className="rounded-full px-3 py-1.5 text-[11px] font-semibold"
              style={idx === activeTab ? accentStyle : undefined}
            >
              {l}
            </button>
          ))}
        </div>
      );
    }

    case 'nav-page-header':
      return (
        <div className="flex h-full w-full flex-col @sm:flex-row @sm:items-center justify-between gap-2 px-1">
          <div className="min-w-0">
            <div
              className="truncate font-mono text-[10px]"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              {str(node, 'breadcrumb', 'Workspace / Analytics')}
            </div>
            <h2 className="truncate text-lg font-bold tracking-tight">
              {str(node, 'title', '대시보드')}
            </h2>
            <p className="truncate text-xs" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'subtitle', '')}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {renderSlot(
              'actions',
              <span className="rounded px-3 py-1.5 text-xs font-semibold" style={accentStyle}>
                + 새 항목
              </span>,
            )}
          </div>
        </div>
      );

    case 'nav-tabs': {
      const tabs = splitList(str(node, 'tabs', '개요,분석,설정'), ['개요', '분석', '설정']);
      return (
        <div
          className="flex h-full w-full items-center gap-1 border-b px-1"
          style={{ borderColor: node.variant === 'underline' ? 'var(--bs-border)' : 'transparent' }}
        >
          {tabs.map((t, i) => {
            const active = i === activeTab;
            return (
              <button
                key={t}
                type="button"
                onClick={() => isPlayMode && setActiveTab(i)}
                className="relative px-3 py-2 text-xs font-semibold transition"
                style={
                  node.variant === 'pills'
                    ? active
                      ? accentStyle
                      : { color: 'var(--bs-text-muted)' }
                    : {
                        color: active ? 'var(--bs-accent)' : 'var(--bs-text-muted)',
                        borderBottom: active
                          ? '2px solid var(--bs-accent)'
                          : '2px solid transparent',
                      }
                }
              >
                {t}
              </button>
            );
          })}
        </div>
      );
    }

    case 'nav-segmented': {
      const items = splitList(str(node, 'items', '리스트,보드,타임라인'), [
        '리스트',
        '보드',
        '타임라인',
      ]);
      return (
        <div className="flex h-full w-max min-w-full items-center gap-1 p-1" style={mutedStyle}>
          {items.map((l, i) => (
            <button
              key={l}
              type="button"
              onClick={() => isPlayMode && setActiveTab(i)}
              className="flex h-full flex-1 shrink-0 items-center justify-center whitespace-nowrap rounded px-2.5 py-0.5 text-[11px] font-semibold"
              style={
                i === activeTab
                  ? {
                      background: 'var(--bs-surface)',
                      color: 'var(--bs-text)',
                      boxShadow: 'var(--bs-shadow-sm)',
                    }
                  : { color: 'var(--bs-text-muted)' }
              }
            >
              {l}
            </button>
          ))}
        </div>
      );
    }

    case 'nav-filter-bar': {
      const filters = splitList(str(node, 'filters', '전체,활성,대기,완료'), [
        '전체',
        '활성',
        '대기',
      ]);
      return (
        <div
          className="flex h-full w-full items-center justify-between gap-2 rounded-md border px-2.5"
          style={cardStyle}
        >
          <div className="flex items-center gap-1.5 overflow-hidden">
            <SlidersHorizontal
              className="h-3.5 w-3.5 shrink-0"
              style={{ color: 'var(--bs-text-muted)' }}
            />
            {filters.map((f, i) => (
              <button
                key={f}
                type="button"
                onClick={() => isPlayMode && setActiveTab(i)}
                className="shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium"
                style={i === activeTab ? accentStyle : mutedStyle}
              >
                {f}
              </button>
            ))}
          </div>
          {node.variant === 'with-search' && (
            <div
              className="hidden @sm:flex items-center gap-1.5 rounded border px-2 py-1 text-[11px]"
              style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
            >
              <Search className="h-3 w-3" />
              <span>빠른 필터...</span>
            </div>
          )}
        </div>
      );
    }

    case 'nav-stepper': {
      const steps = splitList(str(node, 'steps', '계정,팀 설정,결제,완료'), [
        '계정',
        '팀 설정',
        '결제',
        '완료',
      ]);
      const curr = Number(node.props.currentStep ?? 2);
      return (
        <div className="flex h-full w-full items-center justify-between gap-2 px-2">
          {steps.map((s, idx) => {
            const stepNum = idx + 1;
            const done = stepNum < curr;
            const active = stepNum === curr;
            return (
              <div key={s} className="flex flex-1 items-center gap-2">
                <div
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold"
                  style={
                    done || active
                      ? accentStyle
                      : { border: '1px solid var(--bs-border)', color: 'var(--bs-text-muted)' }
                  }
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : stepNum}
                </div>
                <span
                  className="hidden @xs:inline truncate text-xs font-medium"
                  style={{ color: active ? 'var(--bs-text)' : 'var(--bs-text-muted)' }}
                >
                  {s}
                </span>
                {idx < steps.length - 1 && (
                  <div
                    className="h-0.5 flex-1"
                    style={{ background: done ? 'var(--bs-accent)' : 'var(--bs-border)' }}
                  />
                )}
              </div>
            );
          })}
        </div>
      );
    }

    case 'nav-pagination':
      return (
        <div className="flex h-full w-full items-center justify-between px-2 text-xs">
          <span className="hidden @xs:inline text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'summary', '총 248개 중 1-20')}
          </span>
          <div className="flex items-center gap-1">
            <span
              className="flex h-7 w-7 items-center justify-center rounded border"
              style={cardStyle}
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </span>
            {node.variant === 'numbered' &&
              [1, 2, 3].map((p) => (
                <span
                  key={p}
                  className="flex h-7 w-7 items-center justify-center rounded border text-[11px] font-semibold"
                  style={p === 1 ? accentStyle : cardStyle}
                >
                  {p}
                </span>
              ))}
            <span
              className="flex h-7 w-7 items-center justify-center rounded border"
              style={cardStyle}
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      );

    default: {
      // nav-toc
      const items = splitList(str(node, 'items', '개요,시작하기,API,FAQ'), [
        '개요',
        '시작하기',
        'API',
      ]);
      return (
        <div
          className="flex h-full w-full flex-col gap-1.5 border-l-2 pl-3 py-1"
          style={{ borderColor: 'var(--bs-border)' }}
        >
          <span
            className="text-[10px] font-bold uppercase tracking-wider"
            style={{ color: 'var(--bs-text-muted)' }}
          >
            On this page
          </span>
          {items.map((item, i) => (
            <div
              key={item}
              className="text-xs"
              style={{
                color: i === 1 ? 'var(--bs-accent)' : 'var(--bs-text-muted)',
                fontWeight: i === 1 ? 600 : 400,
              }}
            >
              {item}
            </div>
          ))}
        </div>
      );
    }
  }
}

function DataRenderer({ node, isPlayMode, renderSlot }: RendererContext) {
  const [openAcc, setOpenAcc] = useState(0);

  switch (node.componentType) {
    case 'data-table': {
      const cols = splitList(str(node, 'columns', '고객명,플랜,상태,월 결제액'), [
        '고객명',
        '플랜',
        '상태',
        '월 결제액',
      ]);
      const rowCount = Math.max(1, Math.min(10, Math.round(Number(node.props.rowCount ?? 4))));
      const fallbackRows = [
        ['하이브릿지 랩스', 'Enterprise', '활성', '₩2,400,000', '김지현', '2026.12.15'],
        ['모노웨이브 스튜디오', 'Pro', '활성', '₩890,000', '박서준', '2026.12.20'],
        ['그린필드 커머스', 'Enterprise', '갱신 예정', '₩3,100,000', '이민수', '2026.12.04'],
        ['페이퍼플레인 팀', 'Pro', '활성', '₩640,000', '정유진', '2027.01.10'],
        ['노스스타 물류', 'Enterprise', '활성', '₩2,850,000', '한도윤', '2027.01.18'],
        ['브라이트 랩', 'Pro', '검토 중', '₩920,000', '최수빈', '2027.01.22'],
        ['오로라 디자인', 'Enterprise', '활성', '₩1,950,000', '강민호', '2027.02.01'],
        ['코어베이스 클라우드', 'Enterprise', '활성', '₩4,200,000', '윤서아', '2027.02.08'],
        ['리프 플랫폼', 'Pro', '대기', '₩750,000', '송재현', '2027.02.14'],
        ['스카이핀 테크', 'Enterprise', '활성', '₩3,450,000', '오하늘', '2027.02.28'],
      ];
      const customRows = str(node, 'rows', '')
        .split(';')
        .map((entry) => entry.split('|').map((s) => s.trim()))
        .filter((r) => r.length >= 2 && r[0]);
      const allRows = customRows.length > 0 ? customRows : fallbackRows;
      const rows = allRows.slice(0, rowCount);
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={cardStyle}>
          <div
            className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <span className="text-xs font-bold">{str(node, 'title', '데이터 테이블')}</span>
            <div className="flex flex-1 justify-end gap-2">{renderSlot('toolbar')}</div>
          </div>
          <div className="flex-1 overflow-hidden">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr
                  className="border-b text-[11px]"
                  style={{
                    background: 'var(--bs-surface-muted)',
                    borderColor: 'var(--bs-border)',
                    color: 'var(--bs-text-muted)',
                  }}
                >
                  {cols.map((c) => (
                    <th key={c} className="px-3.5 py-2 font-semibold">
                      {c}
                    </th>
                  ))}
                  <th className="w-8 px-2 py-2" />
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr
                    key={i}
                    className="border-b last:border-b-0"
                    style={{ borderColor: 'var(--bs-border)' }}
                  >
                    {cols.map((_, ci) => {
                      const cell = r[ci] ?? `값 ${i + 1}-${ci + 1}`;
                      return (
                        <td
                          key={ci}
                          className={`px-3.5 ${node.variant === 'compact' ? 'py-1.5' : 'py-2.5'} ${ci === 3 ? 'font-mono font-semibold' : ''}`}
                        >
                          {ci === 2 ? (
                            <span
                              className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                              style={mutedStyle}
                            >
                              {cell}
                            </span>
                          ) : (
                            cell
                          )}
                        </td>
                      );
                    })}
                    <td className="px-2">
                      <MoreHorizontal
                        className="h-3.5 w-3.5"
                        style={{ color: 'var(--bs-text-muted)' }}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {(node.slots.footer?.length ?? 0) > 0 && (
            <div
              className="border-t px-2 py-1"
              style={{ borderColor: 'var(--bs-border)', background: 'var(--bs-surface-muted)' }}
            >
              {renderSlot('footer')}
            </div>
          )}
        </div>
      );
    }

    case 'data-list': {
      const itemCount = Math.max(1, Math.min(8, Math.round(Number(node.props.itemCount ?? 4))));
      const listPool = [
        ['결제 퍼널 v2 배포', '방금 전', 'Done'],
        ['모바일 바텀시트 스펙 수정', '18분 전', 'Review'],
        ['Stripe 웹훅 재시도 규칙', '1시간 전', 'Active'],
        ['다크모드 WCAG 대비 검증', '3시간 전', 'Done'],
        ['멀티 스크린 플로우 연결', '5시간 전', 'Active'],
        ['디자인 토큰 CSS 내보내기', '어제', 'Done'],
        ['온보딩 위저드 문구 개선', '어제', 'Review'],
        ['접근성 포커스 링 점검', '2일 전', 'Done'],
      ];
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={cardStyle}>
          <div
            className="border-b px-3.5 py-2.5 text-xs font-bold"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            {str(node, 'title', '최근 업데이트')}
          </div>
          <div className="divide-y" style={{ borderColor: 'var(--bs-border)' }}>
            {listPool.slice(0, itemCount).map(([t, meta, status]) => (
              <div key={t} className="flex items-center justify-between gap-2.5 px-3.5 py-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  {node.variant === 'detailed' && (
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                      style={mutedStyle}
                    >
                      {t.slice(0, 1)}
                    </span>
                  )}
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold">{t}</div>
                    <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                      {meta}
                    </div>
                  </div>
                </div>
                <span
                  className="shrink-0 rounded px-1.5 py-0.5 text-[10px] font-medium"
                  style={mutedStyle}
                >
                  {status}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'data-master-detail':
      return (
        <div
          className="flex h-full w-full flex-col @md:flex-row overflow-hidden border"
          style={cardStyle}
        >
          <div
            className="w-full @md:w-64 shrink-0 divide-y border-b @md:border-b-0 @md:border-r"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <div
              className="px-3 py-2 text-xs font-bold"
              style={{ background: 'var(--bs-surface-muted)' }}
            >
              {str(node, 'title', '인박스')}
            </div>
            {['엔터프라이즈 견적 요청', 'SSO 연동 기술 문의', '결제 영수증 재발급'].map(
              (item, i) => (
                <div
                  key={item}
                  className="px-3 py-2.5 text-xs"
                  style={
                    i === 0
                      ? {
                          background: 'var(--bs-surface-muted)',
                          borderLeft: '3px solid var(--bs-accent)',
                        }
                      : undefined
                  }
                >
                  <div className="font-semibold">{item}</div>
                  <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                    5분 전 · 우선순위 높음
                  </div>
                </div>
              ),
            )}
          </div>
          <div className="flex-1 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="text-sm font-bold">엔터프라이즈 견적 요청</div>
              <span className="rounded px-2 py-0.5 text-[10px] font-semibold" style={accentStyle}>
                응답 대기
              </span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--bs-text-muted)' }}>
              안녕하세요, 120명 규모 조직에서 엔터프라이즈 플랜 도입을 검토 중입니다. SSO 연동 가능
              여부와 연간 계약 견적서를 안내 부탁드립니다.
            </p>
          </div>
        </div>
      );

    case 'data-tree-view':
      return (
        <div className="flex h-full w-full flex-col border p-3 text-xs" style={cardStyle}>
          <div
            className="mb-2 text-[11px] font-bold uppercase tracking-wider"
            style={{ color: 'var(--bs-text-muted)' }}
          >
            {str(node, 'title', '탐색기')}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 font-semibold">
              <FolderOpen className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} /> docs/
            </div>
            <div className="flex items-center gap-1.5 pl-4">
              <Folder className="h-3.5 w-3.5" /> guides/
            </div>
            <div
              className="flex items-center gap-1.5 pl-8 font-medium"
              style={{ color: 'var(--bs-accent)' }}
            >
              <FileCode className="h-3.5 w-3.5" /> quickstart.md
            </div>
            <div className="flex items-center gap-1.5 pl-8">
              <FileCode className="h-3.5 w-3.5" /> authentication.md
            </div>
            <div className="flex items-center gap-1.5 pl-4">
              <FileCode className="h-3.5 w-3.5" /> changelog.md
            </div>
          </div>
        </div>
      );

    case 'data-timeline': {
      const itemCount = Math.max(1, Math.min(6, Math.round(Number(node.props.itemCount ?? 3))));
      const events = [
        ['프로덕션 v2.4 배포 완료', '10분 전'],
        ['결제 서비스 성능 점검 통과', '42분 전'],
        ['신규 팀원 3명 초대됨', '2시간 전'],
        ['브랜드 가이드라인 v3 업데이트', '5시간 전'],
        ['모바일 앱 신규 버전 검수 완료', '어제'],
        ['초기 프로젝트 생성됨', '3일 전'],
      ];
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border p-3.5" style={cardStyle}>
          <div className="mb-3 text-xs font-bold">{str(node, 'title', '최근 활동')}</div>
          <div className="space-y-3 border-l pl-3.5" style={{ borderColor: 'var(--bs-border)' }}>
            {events.slice(0, itemCount).map(([title, time], i) => (
              <div key={title} className="relative">
                <span
                  className="absolute -left-[19px] top-1 h-2.5 w-2.5 rounded-full"
                  style={{ background: i === 0 ? 'var(--bs-accent)' : 'var(--bs-border)' }}
                />
                <div className="text-xs font-semibold">{title}</div>
                <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {time}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'data-accordion': {
      const items = splitList(str(node, 'items', '질문 1,질문 2,질문 3'), ['질문 1', '질문 2']);
      return (
        <div className="flex h-full w-full flex-col gap-1.5 overflow-hidden">
          {items.map((q, idx) => {
            const isOpen = idx === openAcc;
            return (
              <div key={q} className="border" style={cardStyle}>
                <button
                  type="button"
                  onClick={() => isPlayMode && setOpenAcc(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-semibold"
                >
                  <span>{q}</span>
                  {isOpen ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
                {isOpen && (
                  <div
                    className="border-t px-3.5 py-2 text-[11px]"
                    style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
                  >
                    신청 즉시 서비스가 활성화되며, 설정 화면에서 언제든지 옵션을 변경하거나 취소할
                    수 있습니다.
                  </div>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    case 'data-profile-card':
      return (
        <div
          className={`flex h-full w-full ${node.variant === 'centered' ? 'flex-col items-center text-center' : 'items-center'} gap-3 border p-3.5`}
          style={cardStyle}
        >
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-sm font-bold"
            style={accentStyle}
          >
            {str(node, 'name', '김지현').slice(0, 1)}
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-sm font-bold">{str(node, 'name', '김지현')}</div>
            <div className="truncate text-xs" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'role', 'Product Designer')}
            </div>
            <div className="mt-1 font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'meta', '프로젝트 18')}
            </div>
          </div>
        </div>
      );

    case 'data-avatar-stack': {
      const count = Math.max(1, Math.min(7, Math.round(Number(node.props.count ?? 3))));
      const pool = ['JH', 'SJ', 'MK', 'DY', 'YJ', 'MS', 'HN'];
      return (
        <div className="flex h-full w-full items-center px-1">
          <div className="flex -space-x-2">
            {pool.slice(0, count).map((initials, i) => (
              <span
                key={initials}
                className="flex h-8 w-8 items-center justify-center rounded-full border-2 text-[10px] font-bold"
                style={{
                  borderColor: 'var(--bs-surface)',
                  background: i === 0 ? 'var(--bs-accent)' : 'var(--bs-surface-muted)',
                  color: i === 0 ? 'var(--bs-accent-fg)' : 'var(--bs-text)',
                }}
              >
                {initials}
              </span>
            ))}
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full border-2 font-mono text-[10px] font-semibold"
              style={{ ...mutedStyle, borderColor: 'var(--bs-surface)' }}
            >
              {str(node, 'extra', '+5')}
            </span>
          </div>
        </div>
      );
    }

    case 'data-badge': {
      const bgMap: Record<string, string> = {
        accent: 'var(--bs-accent)',
        success: 'var(--bs-success)',
        warning: 'var(--bs-warning)',
        destructive: 'var(--bs-destructive)',
      };
      return (
        <div
          className="flex h-full w-full items-center justify-center gap-1 rounded-full px-2.5 text-[11px] font-bold text-white"
          style={{ background: bgMap[node.variant] ?? 'var(--bs-accent)' }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white/90" />
          <span className="truncate">{str(node, 'label', 'Live')}</span>
        </div>
      );
    }

    case 'data-media-card':
      return (
        <div
          className={`flex h-full w-full overflow-hidden border ${node.variant === 'horizontal' ? 'flex-row' : 'flex-col'}`}
          style={cardStyle}
        >
          <div
            className={`${node.variant === 'horizontal' ? 'w-32' : 'h-32'} shrink-0 overflow-hidden`}
            style={mutedStyle}
          >
            <EditorialMediaArt seed={artSeed(`${str(node, 'title', '')}${node.id}`)} />
          </div>
          <div className="flex flex-1 flex-col justify-between p-3">
            <div>
              <span
                className="font-mono text-[9px] font-bold uppercase tracking-wider"
                style={{ color: 'var(--bs-accent)' }}
              >
                {str(node, 'tag', 'GUIDE')}
              </span>
              <div className="mt-1 text-xs font-bold leading-snug">
                {str(node, 'title', '콘텐츠 카드 제목')}
              </div>
            </div>
            <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'meta', '5분 읽기')}
            </div>
          </div>
        </div>
      );

    case 'data-calendar':
      return (
        <div className="flex h-full w-full flex-col border p-3" style={cardStyle}>
          <div className="mb-2 flex items-center justify-between text-xs font-bold">
            <span>{str(node, 'month', '2026년 11월')}</span>
            <div className="flex gap-1">
              <ChevronLeft className="h-3.5 w-3.5" />
              <ChevronRight className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="grid grid-cols-7 gap-1 text-center font-mono text-[10px]">
            {['일', '월', '화', '수', '목', '금', '토'].map((d) => (
              <div key={d} style={{ color: 'var(--bs-text-muted)' }}>
                {d}
              </div>
            ))}
            {Array.from({ length: 28 }).map((_, i) => (
              <div
                key={i}
                className="flex h-6 items-center justify-center rounded"
                style={i === 25 ? accentStyle : i === 12 || i === 18 ? mutedStyle : undefined}
              >
                {i + 1}
              </div>
            ))}
          </div>
        </div>
      );

    default:
      // data-code-block
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden border bg-[#0d1117] text-[#e6edf3]"
          style={{ borderColor: 'var(--bs-border)', borderRadius: 'var(--bs-radius-md)' }}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5 font-mono text-[10px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <Code2 className="h-3 w-3" /> {str(node, 'filename', 'AppShell.tsx')}
            </span>
            <span>{str(node, 'lang', 'TypeScript')}</span>
          </div>
          <pre className="flex-1 overflow-hidden p-3 font-mono text-[11px] leading-relaxed">
            {node.variant === 'diff'
              ? `- <div className="flex gap-2">\n+ <div className="grid @md:grid-cols-3 gap-4">\n    <KpiStatRow />\n  </div>`
              : `export function DashboardLayout() {\n  return (\n    <AppShell sidebar={<Sidebar />}>\n      <KpiStatRow />\n    </AppShell>\n  );\n}`}
          </pre>
        </div>
      );
  }
}
