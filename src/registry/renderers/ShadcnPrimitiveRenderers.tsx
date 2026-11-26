import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  ArrowRight,
  BarChart3,
  Bell,
  Bold,
  Bookmark,
  Calendar,
  Check,
  ChevronDown,
  ChevronsUpDown,
  Clock,
  Code,
  CreditCard,
  Download,
  Edit3,
  FileText,
  Folder,
  Globe,
  Grid2X2,
  Heart,
  Home,
  Image as ImageIcon,
  Italic,
  Layers,
  List,
  Loader2,
  Lock,
  Mail,
  MessageSquare,
  Moon,
  Play,
  Plus,
  Search,
  Settings,
  Share2,
  Shield,
  ShoppingCart,
  Sparkles,
  Star,
  Sun,
  Terminal,
  Trash2,
  Underline,
  Upload,
  User,
  Zap,
} from 'lucide-react';
import { type ComponentType, type ReactNode, useState } from 'react';
import type { SandboxNode } from '@/types/studio';
import type { RendererContext } from './CoreFamilyRenderers';

const str = (node: SandboxNode, key: string, fb: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fb;

const num = (node: SandboxNode, key: string, fb: number) =>
  typeof node.props[key] === 'number' && !Number.isNaN(node.props[key])
    ? (node.props[key] as number)
    : fb;

const ICON_MAP: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Sparkles,
  Home,
  Search,
  Bell,
  Settings,
  User,
  Heart,
  Star,
  Check,
  Plus,
  ArrowRight,
  Mail,
  Calendar,
  Clock,
  Folder,
  FileText,
  Image: ImageIcon,
  Play,
  Download,
  Upload,
  Share2,
  Lock,
  Shield,
  Zap,
  Globe,
  CreditCard,
  ShoppingCart,
  MessageSquare,
  BarChart3,
  Layers,
  Code,
  Terminal,
  Trash2,
  Edit3,
  Sun,
  Moon,
  Bookmark,
};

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

export function ShadcnPrimitiveRenderer(ctx: RendererContext): ReactNode {
  const { node, isPlayMode, renderSlot, renderChildren } = ctx;
  const [checked, setChecked] = useState(Boolean(node.props.checked ?? true));
  const [radioIdx, setRadioIdx] = useState(0);
  const [pressed, setPressed] = useState(Boolean(node.props.pressed ?? true));
  const [activeToggles, setActiveToggles] = useState<number[]>([0]);
  const [openCollapse, setOpenCollapse] = useState(node.variant !== 'closed');

  switch (node.componentType) {
    case 'ui-icon': {
      const Icon = ICON_MAP[str(node, 'iconName', 'Sparkles')] ?? Sparkles;
      const sw = Math.max(1, Math.min(3, num(node, 'strokeWidth', 2)));
      const boxCls =
        node.variant === 'plain'
          ? ''
          : node.variant === 'circle'
            ? 'rounded-full border'
            : 'border';
      const boxStyle =
        node.variant === 'plain'
          ? { color: 'var(--bs-accent)' }
          : node.variant === 'solid'
            ? accentStyle
            : node.variant === 'circle'
              ? { ...mutedStyle, color: 'var(--bs-accent)', borderRadius: '9999px' }
              : { ...mutedStyle, color: 'var(--bs-accent)' };
      return (
        <div
          className={`flex h-full w-full items-center justify-center ${boxCls}`}
          style={boxStyle}
        >
          <Icon className="h-[54%] w-[54%]" strokeWidth={sw} />
        </div>
      );
    }

    case 'ui-box': {
      const label = str(node, 'label', '');
      const style =
        node.variant === 'muted'
          ? { ...mutedStyle, borderStyle: 'solid' as const }
          : node.variant === 'dashed'
            ? {
                background: 'transparent',
                borderColor: 'var(--bs-border)',
                borderStyle: 'dashed' as const,
                borderRadius: 'var(--bs-radius-md)',
                color: 'var(--bs-text-muted)',
              }
            : node.variant === 'accent'
              ? accentStyle
              : cardStyle;
      return (
        <div className="relative flex h-full w-full flex-col border p-3" style={style}>
          {label && <span className="text-xs font-medium opacity-75">{label}</span>}
          <div className="flex-1">
            {renderSlot('body')}
            {renderChildren()}
          </div>
        </div>
      );
    }

    case 'ui-icon-button': {
      const Icon = ICON_MAP[str(node, 'iconName', 'Plus')] ?? Plus;
      const vStyle =
        node.variant === 'default'
          ? accentStyle
          : node.variant === 'destructive'
            ? {
                background: 'var(--bs-destructive)',
                color: '#ffffff',
                borderRadius: 'var(--bs-radius-sm)',
              }
            : node.variant === 'secondary'
              ? { ...mutedStyle, color: 'var(--bs-text)' }
              : node.variant === 'ghost'
                ? {
                    background: 'transparent',
                    color: 'var(--bs-text)',
                    borderRadius: 'var(--bs-radius-sm)',
                  }
                : { ...cardStyle, borderRadius: 'var(--bs-radius-sm)' };
      return (
        <button
          type="button"
          aria-label={str(node, 'ariaLabel', '아이콘 버튼')}
          className={`flex h-full w-full items-center justify-center transition hover:opacity-90 ${
            node.variant === 'outline' ? 'border' : ''
          }`}
          style={vStyle}
        >
          <Icon className="h-4 w-4" />
        </button>
      );
    }

    case 'ui-avatar': {
      const initials = str(node, 'initials', 'JH').slice(0, 2).toUpperCase();
      const isSquare = node.variant === 'square';
      const hasRing = node.variant === 'ring';
      return (
        <div className="relative flex h-full w-full items-center justify-center">
          <div
            className={`flex h-full w-full items-center justify-center font-bold ${
              isSquare ? 'rounded-lg' : 'rounded-full'
            } ${hasRing ? 'ring-2 ring-offset-2' : ''}`}
            style={{
              background: 'var(--bs-accent)',
              color: 'var(--bs-accent-fg)',
              fontSize: 'clamp(11px, 34cqw, 22px)',
            }}
          >
            {initials}
          </div>
          {node.variant === 'initials' && (
            <span
              className="absolute right-0 bottom-0 h-3 w-3 rounded-full border-2"
              style={{ background: 'var(--bs-success)', borderColor: 'var(--bs-surface)' }}
            />
          )}
        </div>
      );
    }

    case 'ui-checkbox':
      return (
        <div
          onClick={() => isPlayMode && setChecked((c) => !c)}
          className="flex h-full w-full items-start gap-2.5 px-1 py-1"
        >
          <span
            className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border"
            style={
              checked
                ? {
                    background: 'var(--bs-accent)',
                    borderColor: 'var(--bs-accent)',
                    color: 'var(--bs-accent-fg)',
                  }
                : { background: 'var(--bs-surface)', borderColor: 'var(--bs-border)' }
            }
          >
            {checked && <Check className="h-3 w-3" strokeWidth={3} />}
          </span>
          <div className="min-w-0">
            <div
              className="text-xs font-semibold leading-tight"
              style={{ color: 'var(--bs-text)' }}
            >
              {str(node, 'label', '이용약관 동의')}
            </div>
            {node.variant === 'with-desc' && (
              <div
                className="mt-0.5 text-[10.5px] leading-snug"
                style={{ color: 'var(--bs-text-muted)' }}
              >
                {str(node, 'description', '필수 항목에 동의합니다.')}
              </div>
            )}
          </div>
        </div>
      );

    case 'ui-radio-group': {
      const opts = str(node, 'options', '기본 알림,중요 알림만,알림 끄기')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div
          className={`flex h-full w-full ${
            node.variant === 'horizontal'
              ? 'flex-row flex-wrap items-center gap-4'
              : 'flex-col justify-center gap-2'
          } px-1`}
        >
          {opts.map((opt, idx) => {
            const active = idx === radioIdx;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => isPlayMode && setRadioIdx(idx)}
                className="flex items-center gap-2 text-left text-xs font-medium"
                style={{ color: 'var(--bs-text)' }}
              >
                <span
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full border"
                  style={{
                    borderColor: active ? 'var(--bs-accent)' : 'var(--bs-border)',
                    background: 'var(--bs-surface)',
                  }}
                >
                  {active && (
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: 'var(--bs-accent)' }}
                    />
                  )}
                </span>
                <span className="truncate">{opt}</span>
              </button>
            );
          })}
        </div>
      );
    }

    case 'ui-label':
      return (
        <div
          className="flex h-full w-full items-center gap-1 px-0.5 text-xs font-semibold"
          style={{ color: 'var(--bs-text)' }}
        >
          <span>{str(node, 'text', '이메일 주소')}</span>
          {node.variant === 'required' && <span style={{ color: 'var(--bs-destructive)' }}>*</span>}
          {node.variant === 'optional' && (
            <span className="text-[10px] font-normal" style={{ color: 'var(--bs-text-muted)' }}>
              (선택)
            </span>
          )}
        </div>
      );

    case 'ui-form-field': {
      const isErr = node.variant === 'error';
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1.5 px-0.5">
          <div
            className="text-xs font-semibold"
            style={{ color: isErr ? 'var(--bs-destructive)' : 'var(--bs-text)' }}
          >
            {str(node, 'label', '워크스페이스 URL')}
          </div>
          <div
            className="flex h-9 items-center border px-3 text-xs"
            style={{
              background: 'var(--bs-surface)',
              borderColor: isErr ? 'var(--bs-destructive)' : 'var(--bs-border)',
              borderRadius: 'var(--bs-radius-sm)',
              color: 'var(--bs-text-muted)',
            }}
          >
            {str(node, 'placeholder', 'my-team')}
          </div>
          <div
            className="text-[10.5px]"
            style={{ color: isErr ? 'var(--bs-destructive)' : 'var(--bs-text-muted)' }}
          >
            {isErr
              ? str(node, 'errorText', '이미 사용 중인 주소입니다.')
              : str(node, 'helper', '영문 소문자와 하이픈만 사용할 수 있습니다.')}
          </div>
        </div>
      );
    }

    case 'ui-input-group':
      return (
        <div
          className="flex h-full w-full items-stretch overflow-hidden border text-xs"
          style={{ ...cardStyle, borderRadius: 'var(--bs-radius-sm)' }}
        >
          {(node.variant === 'prefix-url' || node.variant === 'currency') && (
            <span
              className="flex shrink-0 items-center border-r px-2.5 font-mono text-[11px]"
              style={{
                background: 'var(--bs-surface-muted)',
                borderColor: 'var(--bs-border)',
                color: 'var(--bs-text-muted)',
              }}
            >
              {node.variant === 'currency' ? '₩' : str(node, 'prefix', 'https://')}
            </span>
          )}
          <div
            className="flex min-w-0 flex-1 items-center px-2.5"
            style={{ color: 'var(--bs-text-muted)' }}
          >
            <span className="truncate">{str(node, 'placeholder', 'app.example.com')}</span>
          </div>
          {node.variant === 'suffix-action' && (
            <span className="flex shrink-0 items-center px-3 font-semibold" style={accentStyle}>
              {str(node, 'actionLabel', '구독')}
            </span>
          )}
          {node.variant === 'currency' && (
            <span
              className="flex shrink-0 items-center border-l px-2.5 font-mono text-[10px]"
              style={{
                background: 'var(--bs-surface-muted)',
                borderColor: 'var(--bs-border)',
                color: 'var(--bs-text-muted)',
              }}
            >
              KRW
            </span>
          )}
        </div>
      );

    case 'ui-progress': {
      const pct = Math.max(0, Math.min(100, num(node, 'value', 68)));
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1.5 px-0.5">
          {node.variant === 'with-label' && (
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium" style={{ color: 'var(--bs-text)' }}>
                {str(node, 'label', '스토리지 사용량')}
              </span>
              <span className="font-mono font-semibold" style={{ color: 'var(--bs-text-muted)' }}>
                {pct}%
              </span>
            </div>
          )}
          <div
            className="h-2.5 w-full overflow-hidden rounded-full"
            style={{ background: 'var(--bs-surface-muted)' }}
          >
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${pct}%`, background: 'var(--bs-accent)' }}
            />
          </div>
        </div>
      );
    }

    case 'ui-spinner':
      return (
        <div
          className={`flex h-full w-full items-center justify-center gap-2 text-xs font-medium ${
            node.variant === 'badge' ? 'rounded-full border px-3' : ''
          }`}
          style={node.variant === 'badge' ? mutedStyle : { color: 'var(--bs-text)' }}
        >
          <Loader2 className="h-4 w-4 animate-spin" style={{ color: 'var(--bs-accent)' }} />
          {node.variant !== 'icon-only' && <span>{str(node, 'text', '불러오는 중...')}</span>}
        </div>
      );

    case 'ui-toggle':
      return (
        <button
          type="button"
          onClick={() => isPlayMode && setPressed((p) => !p)}
          className="flex h-full w-full items-center justify-center gap-1.5 border px-3 text-xs font-semibold transition"
          style={
            pressed
              ? {
                  background: 'var(--bs-surface-muted)',
                  borderColor: 'var(--bs-accent)',
                  color: 'var(--bs-accent)',
                  borderRadius: 'var(--bs-radius-sm)',
                }
              : {
                  background: 'transparent',
                  borderColor: node.variant === 'outline' ? 'var(--bs-border)' : 'transparent',
                  color: 'var(--bs-text)',
                  borderRadius: 'var(--bs-radius-sm)',
                }
          }
        >
          <Bookmark className="h-3.5 w-3.5" />
          <span className="truncate">{str(node, 'label', '북마크')}</span>
        </button>
      );

    case 'ui-toggle-group': {
      const icons =
        node.variant === 'align'
          ? [AlignLeft, AlignCenter, AlignRight]
          : node.variant === 'view'
            ? [List, Grid2X2]
            : [Bold, Italic, Underline];
      return (
        <div
          className="flex h-full w-full items-center gap-0.5 border p-0.5"
          style={{ ...cardStyle, borderRadius: 'var(--bs-radius-sm)' }}
        >
          {icons.map((Icon, i) => {
            const on = activeToggles.includes(i);
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  if (!isPlayMode) return;
                  setActiveToggles((prev) =>
                    prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
                  );
                }}
                className="flex h-full flex-1 items-center justify-center rounded-[4px]"
                style={
                  on
                    ? { background: 'var(--bs-surface-muted)', color: 'var(--bs-accent)' }
                    : { color: 'var(--bs-text-muted)' }
                }
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            );
          })}
        </div>
      );
    }

    case 'ui-collapsible': {
      const items = str(node, 'items', '@shadcn/ui,@radix-ui/primitives,@tanstack/table')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div className="flex h-full w-full flex-col gap-1.5 border p-2.5 text-xs" style={cardStyle}>
          <button
            type="button"
            onClick={() => isPlayMode && setOpenCollapse((o) => !o)}
            className="flex items-center justify-between gap-2 font-semibold"
          >
            <span className="truncate">{str(node, 'title', '연결된 저장소 3개')}</span>
            <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 opacity-70" />
          </button>
          <div
            className="rounded border px-2.5 py-1.5 font-mono text-[11px]"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            {items[0] ?? '@shadcn/ui'}
          </div>
          {openCollapse &&
            items.slice(1).map((it) => (
              <div
                key={it}
                className="rounded border px-2.5 py-1.5 font-mono text-[11px]"
                style={{ borderColor: 'var(--bs-border)', background: 'var(--bs-surface-muted)' }}
              >
                {it}
              </div>
            ))}
        </div>
      );
    }

    case 'ui-hover-card':
      return (
        <div
          className="flex h-full w-full items-start gap-3 border p-3"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold"
            style={accentStyle}
          >
            FM
          </div>
          <div className="min-w-0 space-y-1">
            <div className="truncate text-xs font-bold">{str(node, 'handle', '@modu_design')}</div>
            <p
              className="line-clamp-2 text-[11px] leading-snug"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              {str(node, 'bio', 'UI/UX 블록 조립과 AI 프롬프트 스튜디오')}
            </p>
            <div
              className="flex items-center gap-1 text-[10px]"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              <Calendar className="h-3 w-3" /> {str(node, 'meta', '2026년 11월 가입')}
            </div>
          </div>
        </div>
      );

    case 'ui-context-menu': {
      const entries = str(
        node,
        'items',
        '뒤로 가기|⌘[,앞으로 가기|⌘],새로고침|⌘R,---,복사하기|⌘C,삭제하기|⌫',
      )
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div
          className="flex h-full w-full flex-col justify-center gap-0.5 border p-1.5 text-xs"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          {entries.map((entry, idx) => {
            if (entry === '---') {
              return (
                <div key={idx} className="my-1 h-px" style={{ background: 'var(--bs-border)' }} />
              );
            }
            const [lbl, kbd] = entry.split('|');
            const isDanger = lbl?.includes('삭제');
            return (
              <div
                key={idx}
                className="flex items-center justify-between rounded px-2 py-1"
                style={{
                  background: idx === 0 ? 'var(--bs-surface-muted)' : 'transparent',
                  color: isDanger ? 'var(--bs-destructive)' : 'var(--bs-text)',
                }}
              >
                <span className="truncate">{lbl}</span>
                {kbd && (
                  <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                    {kbd}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    case 'ui-menubar': {
      const items = str(node, 'items', '파일,편집,보기,프로파일')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div
          className="flex h-full w-full items-center gap-1 border px-1.5 text-xs font-medium"
          style={cardStyle}
        >
          {items.map((item, idx) => (
            <span
              key={item}
              className="whitespace-nowrap rounded px-2.5 py-1"
              style={
                idx === 0 ? { background: 'var(--bs-surface-muted)', fontWeight: 600 } : undefined
              }
            >
              {item}
            </span>
          ))}
        </div>
      );
    }

    case 'ui-navigation-menu': {
      const items = str(node, 'items', '시작하기,컴포넌트,문서,가격')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <nav
          className="flex h-full w-full items-center gap-1.5 px-1 text-xs font-medium"
          style={{ color: 'var(--bs-text)' }}
        >
          {items.map((item, idx) => (
            <span
              key={item}
              className="flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1.5"
              style={
                idx === 1 ? { background: 'var(--bs-surface-muted)', fontWeight: 600 } : undefined
              }
            >
              <span>{item}</span>
              {idx < 2 && <ChevronDown className="h-3 w-3 opacity-60" />}
            </span>
          ))}
        </nav>
      );
    }

    case 'ui-aspect-ratio':
      return (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center gap-1.5 overflow-hidden border"
          style={mutedStyle}
        >
          <ImageIcon className="h-7 w-7 opacity-45" />
          <span className="text-xs font-semibold" style={{ color: 'var(--bs-text)' }}>
            {str(node, 'caption', 'Hero Visual Cover')}
          </span>
          <span
            className="rounded px-1.5 py-0.5 font-mono text-[10px]"
            style={{ background: 'var(--bs-surface)', color: 'var(--bs-text-muted)' }}
          >
            {node.variant}
          </span>
        </div>
      );

    case 'ui-scroll-area': {
      const items = str(node, 'items', 'v2.4.0,v2.3.2,v2.3.1,v2.2.0,v2.1.4,v2.0.0')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div className="relative flex h-full w-full overflow-hidden border" style={cardStyle}>
          <div className="flex-1 overflow-hidden p-3">
            <div className="mb-2 text-xs font-bold">{str(node, 'title', '버전 태그')}</div>
            <div className="divide-y text-[11px]" style={{ borderColor: 'var(--bs-border)' }}>
              {items.map((it) => (
                <div
                  key={it}
                  className="py-1.5 font-mono"
                  style={{ borderColor: 'var(--bs-border)' }}
                >
                  {it}
                </div>
              ))}
            </div>
            {renderSlot('body')}
            {renderChildren()}
          </div>
          {/* Visual custom shadcn scrollbar thumb */}
          <div
            className="flex w-2.5 shrink-0 flex-col items-center border-l py-1.5"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <div className="h-14 w-1.5 rounded-full" style={{ background: 'var(--bs-border)' }} />
          </div>
        </div>
      );
    }

    case 'ui-table': {
      const rowCount = Math.max(1, Math.min(8, Math.round(num(node, 'rowCount', 3))));
      const allRows = [
        ['INV-001', '결제 완료', '신용카드', '₩450,000'],
        ['INV-002', '대기 중', '계좌이체', '₩320,000'],
        ['INV-003', '결제 완료', '카카오페이', '₩480,000'],
        ['INV-004', '결제 완료', '신용카드', '₩210,000'],
        ['INV-005', '환불 완료', '토스페이', '₩150,000'],
        ['INV-006', '결제 완료', '신용카드', '₩690,000'],
        ['INV-007', '대기 중', '계좌이체', '₩380,000'],
        ['INV-008', '결제 완료', '신용카드', '₩520,000'],
      ];
      const rows = allRows.slice(0, rowCount);
      return (
        <div
          className="flex h-full w-full flex-col justify-between overflow-hidden border p-2.5 text-xs"
          style={cardStyle}
        >
          <div className="overflow-hidden">
            <div
              className="grid grid-cols-4 border-b pb-1.5 text-[10.5px] font-semibold"
              style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
            >
              <span>청구서</span>
              <span>상태</span>
              <span>수단</span>
              <span className="text-right">금액</span>
            </div>
            {rows.map((r, i) => (
              <div
                key={r[0]}
                className="grid grid-cols-4 border-b py-1.5 text-[11px]"
                style={{
                  borderColor: 'var(--bs-border)',
                  background:
                    node.variant === 'striped' && i % 2 === 1
                      ? 'var(--bs-surface-muted)'
                      : 'transparent',
                }}
              >
                <span className="font-mono font-medium">{r[0]}</span>
                <span>{r[1]}</span>
                <span style={{ color: 'var(--bs-text-muted)' }}>{r[2]}</span>
                <span className="text-right font-mono font-semibold">{r[3]}</span>
              </div>
            ))}
            <div className="grid grid-cols-4 pt-1.5 text-[11px] font-bold">
              <span className="col-span-3">{str(node, 'totalLabel', '합계')}</span>
              <span className="text-right font-mono">{str(node, 'totalAmount', '₩1,250,000')}</span>
            </div>
          </div>
          <div className="pt-1 text-center text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'caption', '최근 결제 내역 요약')}
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
