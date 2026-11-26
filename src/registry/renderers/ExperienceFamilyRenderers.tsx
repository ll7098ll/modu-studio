import {
  AlertTriangle,
  Heart,
  Image,
  Inbox,
  MapPin,
  MessageCircle,
  Mic,
  Pin,
  Play,
  Search,
  Share2,
  Sparkles,
  Video,
  Volume2,
  X,
} from 'lucide-react';
import type { ReactNode } from 'react';
import type { SandboxNode } from '@/types/studio';
import type { RendererContext } from './CoreFamilyRenderers';

const str = (node: SandboxNode, key: string, fb: string) =>
  typeof node.props[key] === 'string' ? (node.props[key] as string) : fb;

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

export function renderExperienceFamily(ctx: RendererContext): ReactNode {
  switch (ctx.node.category) {
    case 'media':
      return <MediaRenderer {...ctx} />;
    case 'overlays':
      return <OverlayRenderer {...ctx} />;
    case 'ux':
      return <UxStickerRenderer {...ctx} />;
    default:
      return null;
  }
}

function MediaRenderer({ node }: RendererContext) {
  switch (node.componentType) {
    case 'media-image':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 border p-4 text-center"
          style={mutedStyle}
        >
          <Image className="h-8 w-8 opacity-40" />
          <span className="text-xs font-medium">{str(node, 'caption', '16:9 Product Visual')}</span>
        </div>
      );

    case 'media-video-player':
      return (
        <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-lg bg-slate-900 p-3 text-white">
          <div className="text-xs font-semibold opacity-90">{str(node, 'title', '데모 영상')}</div>
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/20 backdrop-blur">
            <Play className="h-5 w-5 fill-white" />
          </div>
          <div className="space-y-1">
            <div className="h-1 w-full rounded-full bg-white/20">
              <div className="h-full w-2/5 rounded-full bg-blue-400" />
            </div>
            <div className="flex justify-between font-mono text-[10px] opacity-75">
              <span>01:04</span>
              <span>02:45</span>
            </div>
          </div>
        </div>
      );

    case 'media-audio-player':
      return (
        <div className="flex h-full w-full items-center gap-3 border px-3.5 py-2" style={cardStyle}>
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
            style={accentStyle}
          >
            <Play className="h-4 w-4 fill-current" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-bold">{str(node, 'title', '팟캐스트')}</div>
            <div
              className="truncate font-mono text-[10px]"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              {str(node, 'artist', '')}
            </div>
          </div>
          <Volume2 className="h-4 w-4 shrink-0" style={{ color: 'var(--bs-text-muted)' }} />
        </div>
      );

    case 'media-gallery':
      return (
        <div className="grid h-full w-full grid-cols-3 grid-rows-2 gap-2">
          <div
            className="col-span-2 row-span-2 flex items-center justify-center rounded-lg border"
            style={mutedStyle}
          >
            <Image className="h-7 w-7 opacity-35" />
          </div>
          <div className="flex items-center justify-center rounded-lg border" style={mutedStyle}>
            <Image className="h-5 w-5 opacity-35" />
          </div>
          <div className="flex items-center justify-center rounded-lg border" style={mutedStyle}>
            <Image className="h-5 w-5 opacity-35" />
          </div>
        </div>
      );

    case 'media-social-post':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3.5 text-xs"
          style={cardStyle}
        >
          <div className="flex items-center gap-2">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold"
              style={accentStyle}
            >
              SJ
            </span>
            <span className="font-bold">{str(node, 'author', '박서준')}</span>
          </div>
          <p className="my-2 leading-relaxed">{str(node, 'body', '')}</p>
          <div
            className="flex items-center gap-5 border-t pt-2 text-[11px]"
            style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
          >
            <span className="flex items-center gap-1">
              <Heart className="h-3.5 w-3.5" /> 142
            </span>
            <span className="flex items-center gap-1">
              <MessageCircle className="h-3.5 w-3.5" /> 24
            </span>
            <span className="flex items-center gap-1">
              <Share2 className="h-3.5 w-3.5" /> 공유
            </span>
          </div>
        </div>
      );

    case 'media-comment-thread':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3.5 text-xs"
          style={cardStyle}
        >
          <div className="font-bold">{str(node, 'title', '댓글')}</div>
          <div className="space-y-2">
            <div>
              <span className="font-semibold">민지</span>{' '}
              <span style={{ color: 'var(--bs-text-muted)' }}>
                이 배치 그대로 개발해도 되겠네요!
              </span>
            </div>
            <div className="border-l-2 pl-2.5" style={{ borderColor: 'var(--bs-border)' }}>
              <span className="font-semibold">서준</span>{' '}
              <span style={{ color: 'var(--bs-text-muted)' }}>
                네, 모바일 스택 규칙도 붙였습니다.
              </span>
            </div>
          </div>
          <div className="rounded border px-2.5 py-1.5 text-[11px]" style={mutedStyle}>
            댓글 남기기...
          </div>
        </div>
      );

    case 'media-video-call':
      return (
        <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-lg bg-slate-950 p-3 text-white">
          <div className="grid flex-1 grid-cols-2 gap-2">
            {['김지현 (발표 중)', '박서준', '이민수', '정유진'].map((u, i) => (
              <div
                key={u}
                className={`flex items-end rounded-lg bg-slate-800 p-2 text-[10px] font-medium ${i === 0 ? 'ring-2 ring-blue-500' : ''}`}
              >
                {u}
              </div>
            ))}
          </div>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800">
              <Mic className="h-3.5 w-3.5" />
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-800">
              <Video className="h-3.5 w-3.5" />
            </span>
            <span className="rounded-full bg-rose-600 px-3 py-1 text-[10px] font-bold">나가기</span>
          </div>
        </div>
      );

    default:
      // media-map-explorer
      return (
        <div
          className="relative flex h-full w-full flex-col justify-between overflow-hidden border p-3"
          style={{ ...cardStyle, background: 'var(--bs-surface-muted)' }}
        >
          <svg
            viewBox="0 0 400 260"
            className="absolute inset-0 h-full w-full opacity-35"
            aria-hidden="true"
          >
            <path
              d="M0,70 L400,110 M0,190 L400,145 M120,0 L95,260 M280,0 L315,260"
              stroke="var(--bs-border)"
              strokeWidth="6"
            />
          </svg>
          <div
            className="relative z-10 mx-auto rounded-full border px-3 py-1 text-[11px] font-semibold"
            style={cardStyle}
          >
            {str(node, 'location', '성수동 주변')}
          </div>
          <div className="relative z-10 flex justify-around">
            {['₩89,000', '₩124,000', '₩96,000'].map((p, i) => (
              <span
                key={p}
                className="flex items-center gap-1 rounded-full px-2.5 py-1 font-mono text-[10px] font-bold shadow"
                style={i === 1 ? accentStyle : cardStyle}
              >
                <MapPin className="h-3 w-3" /> {p}
              </span>
            ))}
          </div>
          <div
            className="relative z-10 text-right font-mono text-[10px]"
            style={{ color: 'var(--bs-text-muted)' }}
          >
            Map Explorer
          </div>
        </div>
      );
  }
}

function OverlayRenderer({ node, renderSlot, renderChildren }: RendererContext) {
  switch (node.componentType) {
    case 'overlay-modal':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-4"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm font-bold">{str(node, 'title', '새 프로젝트 생성')}</div>
              <div className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'subtitle', '')}
              </div>
            </div>
            <X className="h-4 w-4" style={{ color: 'var(--bs-text-muted)' }} />
          </div>
          <div className="my-2 flex-1 space-y-2">
            {renderSlot('body')}
            {renderChildren()}
          </div>
          <div
            className="flex justify-end gap-2 border-t pt-2.5"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            {renderSlot(
              'footer',
              <>
                <span className="rounded border px-3 py-1.5 text-xs" style={cardStyle}>
                  취소
                </span>
                <span className="rounded px-3 py-1.5 text-xs font-semibold" style={accentStyle}>
                  {str(node, 'confirm', '확인')}
                </span>
              </>,
            )}
          </div>
        </div>
      );

    case 'overlay-confirm-dialog':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-4"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div className="flex items-start gap-2.5">
            <AlertTriangle
              className="mt-0.5 h-5 w-5 shrink-0"
              style={{ color: 'var(--bs-destructive)' }}
            />
            <div>
              <div className="text-sm font-bold">
                {str(node, 'title', '정말 삭제하시겠습니까?')}
              </div>
              <p className="mt-1 text-xs" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'body', '')}
              </p>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <span className="rounded border px-3 py-1.5 text-xs" style={cardStyle}>
              취소
            </span>
            <span
              className="rounded px-3 py-1.5 text-xs font-bold text-white"
              style={{ background: 'var(--bs-destructive)' }}
            >
              {str(node, 'cta', '삭제')}
            </span>
          </div>
        </div>
      );

    case 'overlay-drawer':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border-l p-4"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div
            className="flex items-start justify-between border-b pb-3"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <div>
              <div className="text-sm font-bold">{str(node, 'title', '상세 드로어')}</div>
              <div className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'subtitle', '')}
              </div>
            </div>
            <X className="h-4 w-4" />
          </div>
          <div className="my-3 flex-1 space-y-2.5 text-xs">
            {renderSlot(
              'body',
              <div className="space-y-2">
                <div className="rounded border p-2.5" style={mutedStyle}>
                  상태: 활성 구독 · 자동 갱신 ON
                </div>
                <div className="rounded border p-2.5" style={mutedStyle}>
                  담당자: 김지현 · 최근 접속 5분 전
                </div>
              </div>,
            )}
            {renderChildren()}
          </div>
          <div
            className="flex justify-end gap-2 border-t pt-2.5"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            {renderSlot(
              'footer',
              <span className="rounded px-3 py-1.5 text-xs font-semibold" style={accentStyle}>
                변경 저장
              </span>,
            )}
          </div>
        </div>
      );

    case 'overlay-bottom-sheet':
      return (
        <div
          className="flex h-full w-full flex-col border p-3.5"
          style={{
            ...cardStyle,
            borderRadius: '20px 20px 8px 8px',
            boxShadow: 'var(--bs-shadow-md)',
          }}
        >
          <div className="mx-auto mb-2.5 h-1.5 w-10 rounded-full bg-slate-400/50" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold">{str(node, 'title', '바텀 시트')}</span>
            <span className="rounded px-1.5 py-0.5 font-mono text-[9px]" style={mutedStyle}>
              {str(node, 'detents', '50%/90%')}
            </span>
          </div>
          <div className="mt-3 flex-1 space-y-2">
            {renderSlot('body')}
            {renderChildren()}
          </div>
        </div>
      );

    case 'overlay-command-palette':
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden border"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div
            className="flex items-center gap-2 border-b px-3.5 py-2.5 text-xs"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <Search className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
            <span style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'placeholder', '명령어 검색...')}
            </span>
          </div>
          <div className="space-y-1 p-2 text-xs">
            {[
              ['새 대시보드 생성', '⌘N'],
              ['다크/라이트 테마 전환', '⌘T'],
              ['AI 프롬프트 패키지 내보내기', '⌘E'],
            ].map(([l, k], i) => (
              <div
                key={l}
                className="flex items-center justify-between rounded px-2.5 py-2"
                style={i === 0 ? mutedStyle : undefined}
              >
                <span style={{ color: 'var(--bs-text)' }}>{l}</span>
                <kbd className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {k}
                </kbd>
              </div>
            ))}
          </div>
        </div>
      );

    case 'overlay-popover':
      return (
        <div
          className="flex h-full w-full flex-col gap-1.5 border p-3 text-xs"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div className="font-bold">{str(node, 'title', '팝오버')}</div>
          <p className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'body', '')}
          </p>
          {renderSlot('body')}
        </div>
      );

    case 'overlay-dropdown': {
      const items = str(node, 'items', '편집|⌘E,복제|⌘D,삭제|⌫').split(',');
      return (
        <div
          className="flex h-full w-full flex-col justify-center gap-0.5 border p-1.5 text-xs"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          {items.map((raw, i) => {
            const [lbl, k] = raw.split('|');
            return (
              <div
                key={raw}
                className="flex items-center justify-between rounded px-2.5 py-1.5"
                style={i === 0 ? mutedStyle : undefined}
              >
                <span
                  style={{
                    color: i === items.length - 1 ? 'var(--bs-destructive)' : 'var(--bs-text)',
                  }}
                >
                  {lbl}
                </span>
                {k && (
                  <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                    {k}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    case 'overlay-tooltip':
      return (
        <div className="flex h-full w-full items-center justify-center rounded-md bg-slate-900 px-3 text-[11px] font-medium text-white shadow">
          {str(node, 'text', '도움말 툴팁')}
        </div>
      );

    case 'overlay-toast':
      return (
        <div
          className="flex h-full w-full items-center justify-between gap-2 border px-3.5 text-xs"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <span className="truncate font-semibold">{str(node, 'title', '저장되었습니다')}</span>
          {node.variant === 'undo' && (
            <span className="shrink-0 font-semibold" style={{ color: 'var(--bs-accent)' }}>
              {str(node, 'action', '실행 취소')}
            </span>
          )}
        </div>
      );

    case 'overlay-alert-banner': {
      const tone =
        node.variant === 'error'
          ? 'var(--bs-destructive)'
          : node.variant === 'warning'
            ? 'var(--bs-warning)'
            : 'var(--bs-accent)';
      return (
        <div
          className="flex h-full w-full items-center justify-between gap-3 border px-3.5 text-xs"
          style={{ ...cardStyle, borderLeftWidth: '4px', borderLeftColor: tone }}
        >
          <div className="min-w-0">
            <div className="font-bold" style={{ color: tone }}>
              {str(node, 'title', '오류 발생')}
            </div>
            <div className="truncate text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'detail', '')}
            </div>
          </div>
          <span
            className="shrink-0 rounded border px-2.5 py-1 text-[11px] font-semibold"
            style={cardStyle}
          >
            {str(node, 'action', '다시 시도')}
          </span>
        </div>
      );
    }

    case 'overlay-empty-state':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 border border-dashed p-4 text-center"
          style={cardStyle}
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={mutedStyle}
          >
            <Inbox className="h-5 w-5" />
          </span>
          <div className="text-xs font-bold">{str(node, 'title', '데이터가 없습니다')}</div>
          <p className="max-w-xs text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'subtitle', '')}
          </p>
          <span className="mt-1 rounded px-3 py-1.5 text-xs font-semibold" style={accentStyle}>
            {str(node, 'cta', '새로 만들기')}
          </span>
        </div>
      );

    default:
      // overlay-skeleton
      return (
        <div
          className="flex h-full w-full flex-col justify-center gap-2.5 border p-4"
          style={cardStyle}
        >
          <div className="flex items-center justify-between">
            <div
              className="h-3.5 w-1/3 rounded animate-pulse"
              style={{ background: 'var(--bs-border)' }}
            />
            <span className="font-mono text-[9px]" style={{ color: 'var(--bs-text-muted)' }}>
              SKELETON
            </span>
          </div>
          <div
            className="h-3 w-full rounded animate-pulse"
            style={{ background: 'var(--bs-surface-muted)' }}
          />
          <div
            className="h-3 w-5/6 rounded animate-pulse"
            style={{ background: 'var(--bs-surface-muted)' }}
          />
          <div
            className="h-3 w-2/3 rounded animate-pulse"
            style={{ background: 'var(--bs-surface-muted)' }}
          />
        </div>
      );
  }
}

function UxStickerRenderer({ node }: RendererContext) {
  switch (node.componentType) {
    case 'ux-pin':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-0.5 rounded-lg border-2 border-amber-400 bg-amber-50 px-2.5 py-1.5 text-amber-950 shadow-sm">
          <div className="flex items-center gap-1 text-[11px] font-bold">
            <Pin className="h-3 w-3 text-amber-600" />
            <span className="truncate">{str(node, 'title', 'UX 핀')}</span>
          </div>
          <div className="line-clamp-2 text-[10px] leading-snug text-amber-900/80">
            {str(node, 'note', '')}
          </div>
        </div>
      );

    case 'ux-sticky-note': {
      const tones: Record<string, string> = {
        amber: 'bg-amber-100 border-amber-300 text-amber-950',
        blue: 'bg-sky-100 border-sky-300 text-sky-950',
        emerald: 'bg-emerald-100 border-emerald-300 text-emerald-950',
      };
      return (
        <div
          className={`flex h-full w-full flex-col gap-1 rounded-md border p-3 shadow-sm ${tones[node.variant] ?? tones.amber}`}
        >
          <div className="text-xs font-bold">{str(node, 'title', '기획 메모')}</div>
          <p className="text-[11px] leading-relaxed opacity-90">{str(node, 'note', '')}</p>
        </div>
      );
    }

    case 'ux-fold-line':
      return (
        <div className="flex h-full w-full items-center gap-2">
          <div className="h-0.5 flex-1 border-t-2 border-dashed border-amber-500" />
          <span className="shrink-0 rounded bg-amber-500 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
            {str(node, 'label', 'Above the Fold')}
          </span>
          <div className="h-0.5 flex-1 border-t-2 border-dashed border-amber-500" />
        </div>
      );

    case 'ux-dimension-ruler':
      return (
        <div className="flex h-full w-full items-center gap-1 font-mono text-[10px] font-bold text-pink-600">
          <span className="h-3 w-0.5 bg-pink-500" />
          <div className="h-px flex-1 bg-pink-500" />
          <span className="rounded bg-pink-500 px-1.5 py-0.5 text-white">
            {str(node, 'label', '24px')}
          </span>
          <div className="h-px flex-1 bg-pink-500" />
          <span className="h-3 w-0.5 bg-pink-500" />
        </div>
      );

    case 'ux-persona-badge':
      return (
        <div className="flex h-full w-full flex-col justify-center rounded-lg border border-indigo-400/60 bg-indigo-50 p-2.5 text-indigo-950">
          <div className="text-[10px] font-bold uppercase text-indigo-600">Persona Context</div>
          <div className="text-xs font-bold">{str(node, 'persona', '타겟 사용자')}</div>
          <div className="truncate text-[10px] opacity-80">{str(node, 'context', '')}</div>
        </div>
      );

    case 'ux-state-matrix-note':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1 rounded-lg border border-cyan-500/60 bg-cyan-50 p-2.5 text-cyan-950">
          <div className="text-[11px] font-bold">{str(node, 'title', '상태 머신')}</div>
          <div className="font-mono text-[10px] leading-snug">
            {str(node, 'flow', 'Idle → Loading → Success')}
          </div>
        </div>
      );

    default: {
      // Gesture / Motion / Haptic / Focal / Responsive / A11y compact sticker pills
      const iconMap: Record<string, string> = {
        'ux-gesture-sticker': '👆',
        'ux-motion-badge': '⚡',
        'ux-haptic-tag': '📳',
        'ux-focal-ring': '★',
        'ux-responsive-tag': '📱',
        'ux-a11y-tag': '⌨️',
      };
      return (
        <div className="flex h-full w-full items-center gap-1.5 rounded-full border border-amber-500/70 bg-amber-50 px-2.5 text-[10px] font-bold text-amber-950 shadow-sm">
          <span>{iconMap[node.componentType] ?? <Sparkles className="h-3 w-3" />}</span>
          <span className="truncate">
            {node.name}: {node.variant}
          </span>
        </div>
      );
    }
  }
}
