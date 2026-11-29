import {
  AlertCircle,
  ArrowRight,
  Bell,
  Bot,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Eye,
  GitBranch,
  Heart,
  Info,
  Keyboard,
  Lock,
  Minus,
  PenTool,
  Phone,
  Plus,
  QrCode,
  Quote,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
  Wrench,
  X,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';
import type { SandboxNode } from '@/types/studio';
import type { RendererContext } from './CoreFamilyRenderers';
import { EditorialMediaArt } from './VisualArtwork';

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

export function renderTypographyFamily({ node }: RendererContext): ReactNode {
  switch (node.componentType) {
    case 'typo-h1':
      return (
        <div className="flex h-full w-full items-center px-1">
          <h1
            className="w-full text-3xl font-extrabold leading-tight tracking-tight"
            style={{ color: 'var(--bs-text)' }}
          >
            {str(node, 'text', '더 빠르고 정확하게 UI를 설계하세요')}
          </h1>
        </div>
      );
    case 'typo-h2':
      return (
        <div className="flex h-full w-full items-center px-1">
          <h2
            className="w-full text-xl font-bold tracking-tight"
            style={{ color: 'var(--bs-text)' }}
          >
            {str(node, 'text', '핵심 성장 지표 요약')}
          </h2>
        </div>
      );
    case 'typo-h3':
      return (
        <div className="flex h-full w-full items-center px-1">
          <h3 className="w-full text-base font-semibold" style={{ color: 'var(--bs-text)' }}>
            {str(node, 'text', '상세 옵션 설정')}
          </h3>
        </div>
      );
    case 'typo-paragraph':
      return (
        <div className="flex h-full w-full items-start px-1 py-0.5">
          <p
            className="w-full text-xs leading-relaxed"
            style={{ color: node.variant === 'muted' ? 'var(--bs-text-muted)' : 'var(--bs-text)' }}
          >
            {str(node, 'text', '본문 단락 텍스트를 입력하세요.')}
          </p>
        </div>
      );
    case 'typo-eyebrow':
      return (
        <div className="flex h-full w-full items-center">
          <span
            className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
              node.variant === 'pill' ? 'rounded-full border px-2.5 py-1' : ''
            }`}
            style={
              node.variant === 'pill'
                ? { ...mutedStyle, color: 'var(--bs-accent)' }
                : { color: 'var(--bs-accent)' }
            }
          >
            {str(node, 'text', 'NEW · v2.0')}
          </span>
        </div>
      );
    case 'typo-blockquote':
      return (
        <blockquote
          className="flex h-full w-full flex-col justify-center gap-1 border-l-4 pl-3.5 py-1"
          style={{ borderColor: 'var(--bs-accent)', color: 'var(--bs-text)' }}
        >
          <div className="flex items-start gap-1.5 text-xs italic leading-relaxed">
            <Quote className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-50" />
            <span>{str(node, 'text', '인용 문구')}</span>
          </div>
          <span className="text-[10px] font-semibold" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'author', '— Design Team')}
          </span>
        </blockquote>
      );
    case 'typo-callout': {
      const tone =
        node.variant === 'warning'
          ? 'var(--bs-warning)'
          : node.variant === 'success'
            ? 'var(--bs-success)'
            : 'var(--bs-accent)';
      return (
        <div
          className="flex h-full w-full items-start gap-2.5 border p-3"
          style={{
            ...mutedStyle,
            borderLeftWidth: '4px',
            borderLeftColor: tone,
            color: 'var(--bs-text)',
          }}
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0" style={{ color: tone }} />
          <div className="min-w-0 text-xs">
            <div className="font-bold">{str(node, 'title', '도움말 팁')}</div>
            <p
              className="mt-0.5 text-[11px] leading-snug"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              {str(node, 'text', '')}
            </p>
          </div>
        </div>
      );
    }
    case 'typo-checklist': {
      const items = str(node, 'items', '항목 1,항목 2,항목 3').split(',');
      return (
        <ul className="flex h-full w-full flex-col justify-center gap-1.5 px-1 text-xs">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span
                className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full"
                style={accentStyle}
              >
                <Check className="h-2.5 w-2.5" />
              </span>
              <span className="truncate">{item.trim()}</span>
            </li>
          ))}
        </ul>
      );
    }
    case 'typo-kv-pair':
      return (
        <div className="flex h-full w-full flex-col justify-center px-1">
          <span className="text-[11px] font-medium" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'label', '월간 활성 팀')}
          </span>
          <span
            className="font-mono text-2xl font-extrabold tracking-tight"
            style={{ color: 'var(--bs-text)' }}
          >
            {str(node, 'value', '3,840+')}
          </span>
        </div>
      );
    case 'typo-icon-row':
      return (
        <div className="flex h-full w-full items-center gap-3 px-1">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
            style={accentStyle}
          >
            <Sparkles className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="truncate text-xs font-bold">{str(node, 'title', '실시간 반응형')}</div>
            <div className="truncate text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'desc', '')}
            </div>
          </div>
        </div>
      );
    case 'typo-link':
      return (
        <div className="flex h-full w-full items-center px-1">
          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold ${
              node.variant === 'underline' ? 'underline underline-offset-4' : ''
            }`}
            style={{ color: 'var(--bs-accent)' }}
          >
            {str(node, 'text', '자세히 알아보기')}
            {node.variant === 'arrow' && <ArrowRight className="h-3.5 w-3.5" />}
          </span>
        </div>
      );
    case 'typo-kbd':
      return (
        <div className="flex h-full w-full items-center justify-center">
          <kbd
            className="rounded border px-2 py-1 font-mono text-xs font-bold shadow-xs"
            style={{ ...mutedStyle, color: 'var(--bs-text)' }}
          >
            {str(node, 'text', '⌘ + K')}
          </kbd>
        </div>
      );
    case 'typo-brand-logo':
      return (
        <div className="flex h-full w-full items-center gap-2 px-1">
          {node.variant !== 'text-only' && (
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-black"
              style={accentStyle}
            >
              {str(node, 'text', 'F').slice(0, 1)}
            </span>
          )}
          <span className="text-base font-extrabold tracking-tight">
            {str(node, 'text', 'Modu')}
          </span>
        </div>
      );
    default: {
      // typo-numbered-steps
      const items = str(node, 'items', '1단계,2단계,3단계').split(',');
      return (
        <ol className="flex h-full w-full flex-col justify-center gap-2 px-1 text-xs">
          {items.map((step, i) => (
            <li key={step} className="flex items-center gap-2.5">
              <span
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px] font-bold"
                style={accentStyle}
              >
                {i + 1}
              </span>
              <span className="truncate font-medium">{step.trim()}</span>
            </li>
          ))}
        </ol>
      );
    }
  }
}

export function ExpandedFamilyRenderer({ node, isPlayMode }: RendererContext) {
  const [qty, setQty] = useState(Number(node.props.value ?? 2));
  const [activeSlot, setActiveSlot] = useState(1);

  switch (node.componentType) {
    case 'input-password':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1">
          <span className="text-[11px] font-semibold">{str(node, 'label', '새 비밀번호')}</span>
          <div
            className="flex h-9 items-center justify-between border px-2.5 font-mono text-xs"
            style={cardStyle}
          >
            <span>••••••••••••</span>
            <Eye className="h-3.5 w-3.5 opacity-55" />
          </div>
          <div className="flex items-center gap-1">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="h-1 flex-1 rounded-full"
                style={{ background: i < 3 ? 'var(--bs-success)' : 'var(--bs-border)' }}
              />
            ))}
            <span className="ml-1 text-[9px] font-semibold" style={{ color: 'var(--bs-success)' }}>
              {str(node, 'strength', '강함')}
            </span>
          </div>
        </div>
      );

    case 'input-number-stepper':
      return (
        <div
          className="flex h-full w-full items-center justify-between border px-1.5"
          style={cardStyle}
        >
          <button
            type="button"
            onClick={() => isPlayMode && setQty((q) => Math.max(1, q - 1))}
            className="flex h-7 w-7 items-center justify-center rounded"
            style={mutedStyle}
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono text-sm font-bold">{qty}</span>
          <button
            type="button"
            onClick={() => isPlayMode && setQty((q) => q + 1)}
            className="flex h-7 w-7 items-center justify-center rounded"
            style={accentStyle}
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      );

    case 'input-tag-chips': {
      const tags = str(node, 'tags', 'UI/UX,AI,반응형').split(',');
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1">
          <span className="text-[11px] font-semibold">{str(node, 'label', '태그')}</span>
          <div className="flex flex-wrap items-center gap-1 border p-1.5" style={cardStyle}>
            {tags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-semibold"
                style={mutedStyle}
              >
                <Tag className="h-2.5 w-2.5" /> {t.trim()} <X className="h-2.5 w-2.5 opacity-60" />
              </span>
            ))}
          </div>
        </div>
      );
    }

    case 'input-time-picker':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1">
          <span className="text-[11px] font-semibold">{str(node, 'label', '시간')}</span>
          <div
            className="flex h-9 items-center gap-2 border px-2.5 font-mono text-xs"
            style={cardStyle}
          >
            <Clock className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
            <span>{str(node, 'value', '오후 02:30')}</span>
          </div>
        </div>
      );

    case 'input-phone':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1">
          <span className="text-[11px] font-semibold">{str(node, 'label', '연락처')}</span>
          <div className="flex h-9 items-center overflow-hidden border text-xs" style={cardStyle}>
            <span
              className="flex h-full items-center gap-1 border-r px-2 font-mono text-[11px]"
              style={mutedStyle}
            >
              <Phone className="h-3 w-3" /> {str(node, 'code', '+82')}
            </span>
            <span className="px-2.5 font-mono" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'placeholder', '010-1234-5678')}
            </span>
          </div>
        </div>
      );

    case 'input-signature':
      return (
        <div className="flex h-full w-full flex-col gap-1">
          <span className="text-[11px] font-semibold">{str(node, 'label', '전자 서명')}</span>
          <div
            className="relative flex flex-1 items-center justify-center border border-dashed p-2"
            style={cardStyle}
          >
            <svg viewBox="0 0 220 60" className="h-12 w-44 opacity-70" aria-hidden="true">
              <path
                d="M18,42 C42,8 56,50 82,26 C104,10 116,44 148,28 C168,18 188,36 204,24"
                fill="none"
                stroke="var(--bs-text)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
            <PenTool className="absolute right-2 bottom-2 h-3.5 w-3.5 opacity-40" />
          </div>
        </div>
      );

    case 'input-format-toolbar':
      return (
        <div
          className="flex h-full w-full items-center justify-around border px-1.5 font-mono text-xs font-bold"
          style={cardStyle}
        >
          {['B', 'I', 'U', 'S', 'H1', '≡', '</>'].map((k, i) => (
            <span key={k} className="rounded px-1.5 py-1" style={i === 0 ? mutedStyle : undefined}>
              {k}
            </span>
          ))}
        </div>
      );

    case 'input-autocomplete': {
      const items = str(node, 'items', '추천 1,추천 2,추천 3').split(',');
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden border"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div
            className="flex items-center gap-2 border-b px-3 py-2 text-xs"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <Search className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
            <span className="font-semibold">{str(node, 'query', '검색어')}</span>
          </div>
          <div className="divide-y text-xs" style={{ borderColor: 'var(--bs-border)' }}>
            {items.map((it, i) => (
              <div key={it} className="px-3 py-2" style={i === 0 ? mutedStyle : undefined}>
                {it.trim()}
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'input-upload-progress':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3 text-xs"
          style={cardStyle}
        >
          <div className="font-bold">{str(node, 'title', '파일 업로드 중')}</div>
          <div className="space-y-2 text-[11px]">
            {[
              ['design-spec.pdf', 100],
              ['dashboard-v2.png', 68],
            ].map(([name, pct]) => (
              <div key={String(name)} className="space-y-1">
                <div className="flex justify-between font-mono text-[10px]">
                  <span>{String(name)}</span>
                  <span>{String(pct)}%</span>
                </div>
                <div className="h-1.5 rounded-full" style={mutedStyle}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${pct}%`, background: 'var(--bs-accent)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'input-copyable':
      return (
        <div className="flex h-full w-full items-center overflow-hidden border" style={cardStyle}>
          <span
            className="flex-1 truncate px-2.5 font-mono text-[11px]"
            style={{ color: 'var(--bs-text-muted)' }}
          >
            {str(node, 'value', 'https://modu.design')}
          </span>
          <span
            className="flex h-full items-center gap-1 px-3 text-[11px] font-bold"
            style={accentStyle}
          >
            <Copy className="h-3 w-3" /> 복사
          </span>
        </div>
      );

    case 'nav-announcement-strip':
      return (
        <div
          className="flex h-full w-full items-center justify-center px-4 text-xs font-semibold"
          style={accentStyle}
        >
          <span className="truncate">{str(node, 'text', '공지 띠배너')}</span>
        </div>
      );

    case 'nav-mega-menu':
      return (
        <div
          className="grid h-full w-full grid-cols-3 gap-3 border p-4 text-xs"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          {[
            ['스튜디오', '샌드박스 빌더,SoM 캡처,DESIGN.md'],
            ['솔루션', '스타트업 MVP,디자인 시스템,엔터프라이즈'],
          ].map(([h, ls]) => (
            <div key={h} className="space-y-1.5">
              <div className="font-bold">{h}</div>
              {ls.split(',').map((l) => (
                <div key={l} className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {l}
                </div>
              ))}
            </div>
          ))}
          <div className="flex flex-col justify-between rounded-lg p-3" style={mutedStyle}>
            <span className="font-bold" style={{ color: 'var(--bs-text)' }}>
              신규 가이드
            </span>
            <span className="text-[11px]">AI 시대의 비주얼 프롬프팅 완벽 가이드 →</span>
          </div>
        </div>
      );

    case 'nav-breadcrumb': {
      const parts = str(node, 'path', '홈,카테고리,상세').split(',');
      return (
        <div className="flex h-full w-full items-center gap-1.5 px-1 text-xs">
          {parts.map((p, i) => (
            <span key={p} className="flex items-center gap-1.5">
              <span
                style={{
                  color: i === parts.length - 1 ? 'var(--bs-text)' : 'var(--bs-text-muted)',
                  fontWeight: i === parts.length - 1 ? 600 : 400,
                }}
              >
                {p.trim()}
              </span>
              {i < parts.length - 1 && <ChevronRight className="h-3 w-3 opacity-45" />}
            </span>
          ))}
        </div>
      );
    }

    case 'nav-mobile-header':
      return (
        <div
          className="flex h-full w-full items-center justify-between border-b px-3 text-xs"
          style={cardStyle}
        >
          <ChevronLeft className="h-4 w-4" />
          <span className="font-bold">{str(node, 'title', '화면 제목')}</span>
          <span className="font-semibold" style={{ color: 'var(--bs-accent)' }}>
            {str(node, 'action', '완료')}
          </span>
        </div>
      );

    case 'nav-workspace-switcher':
      return (
        <div className="flex h-full w-full items-center gap-2.5 border px-3" style={cardStyle}>
          <span
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
            style={accentStyle}
          >
            A
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs font-bold">{str(node, 'name', 'Workspace')}</div>
            <div className="truncate text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'plan', 'Enterprise')}
            </div>
          </div>
        </div>
      );

    case 'nav-fab-speed-dial':
      return (
        <div className="flex h-full w-full flex-col items-end justify-end gap-1.5 p-1">
          {str(node, 'items', '새 문서,업로드,AI 초안')
            .split(',')
            .map((it) => (
              <span
                key={it}
                className="rounded-full border px-3 py-1 text-[11px] font-semibold shadow-sm"
                style={cardStyle}
              >
                {it.trim()}
              </span>
            ))}
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full shadow-md"
            style={accentStyle}
          >
            <Plus className="h-5 w-5" />
          </span>
        </div>
      );

    case 'chart-radar':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-between border p-3"
          style={cardStyle}
        >
          <div className="w-full text-xs font-bold">{str(node, 'title', '레이더 차트')}</div>
          <svg viewBox="0 0 160 140" className="h-36 w-40" aria-hidden="true">
            <polygon
              points="80,14 140,56 118,124 42,124 20,56"
              fill="none"
              stroke="var(--bs-border)"
            />
            <polygon
              points="80,38 116,64 102,106 58,106 44,64"
              fill="none"
              stroke="var(--bs-border)"
            />
            <polygon
              points="80,22 132,62 106,114 48,108 32,58"
              fill="var(--bs-accent)"
              fillOpacity="0.25"
              stroke="var(--bs-accent)"
              strokeWidth="2"
            />
          </svg>
        </div>
      );

    case 'chart-scatter':
      return (
        <div className="flex h-full w-full flex-col border p-3.5" style={cardStyle}>
          <div className="mb-1 text-xs font-bold">{str(node, 'title', '산점도 차트')}</div>
          <svg viewBox="0 0 320 140" className="flex-1 w-full" aria-hidden="true">
            <line x1="20" y1="124" x2="310" y2="124" stroke="var(--bs-border)" />
            <line x1="20" y1="12" x2="20" y2="124" stroke="var(--bs-border)" />
            {[
              [60, 96, 6],
              [95, 76, 10],
              [140, 84, 7],
              [185, 52, 13],
              [225, 44, 8],
              [268, 28, 11],
              [118, 102, 5],
            ].map(([cx, cy, r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fill="var(--bs-accent)" opacity="0.65" />
            ))}
          </svg>
        </div>
      );

    case 'chart-comparison-bar':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3.5 text-xs"
          style={cardStyle}
        >
          <div className="font-bold">{str(node, 'title', 'A/B 테스트 비교')}</div>
          <div className="space-y-2.5">
            {[
              ['기존안 (A)', '3.2%', 48, false],
              ['개선안 (B)', '6.8%', 92, true],
            ].map(([lbl, v, w, hi]) => (
              <div key={String(lbl)} className="space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span>{String(lbl)}</span>
                  <span className="font-mono font-bold">{String(v)}</span>
                </div>
                <div className="h-4 rounded" style={mutedStyle}>
                  <div
                    className="h-full rounded"
                    style={{
                      width: `${w}%`,
                      background: hi ? 'var(--bs-accent)' : 'var(--bs-text-muted)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'chart-uptime-bars': {
      const barCount = Math.max(7, Math.min(60, Math.round(Number(node.props.barCount ?? 30))));
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3" style={cardStyle}>
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold">{str(node, 'title', 'API 정상 가동')}</span>
            <span className="font-mono font-bold" style={{ color: 'var(--bs-success)' }}>
              {str(node, 'uptime', '99.98%')}
            </span>
          </div>
          <div className="flex h-7 gap-0.5">
            {Array.from({ length: barCount }).map((_, i) => (
              <span
                key={i}
                className="flex-1 rounded-xs"
                style={{
                  background:
                    i === Math.floor(barCount * 0.63) ? 'var(--bs-warning)' : 'var(--bs-success)',
                  opacity: i === Math.floor(barCount * 0.63) ? 1 : 0.85,
                }}
              />
            ))}
          </div>
        </div>
      );
    }

    case 'data-leaderboard': {
      const itemCount = Math.max(2, Math.min(6, Math.round(Number(node.props.itemCount ?? 3))));
      const rows = [
        ['1', '김지현', '980 pt', 96],
        ['2', '박서준', '840 pt', 82],
        ['3', '이민수', '720 pt', 70],
        ['4', '정유진', '650 pt', 63],
        ['5', '한도윤', '590 pt', 57],
        ['6', '최수빈', '510 pt', 49],
      ];
      return (
        <div
          className="flex h-full w-full flex-col justify-between overflow-hidden border p-3.5 text-xs"
          style={cardStyle}
        >
          <div className="font-bold">{str(node, 'title', '리더보드')}</div>
          <div className="space-y-1.5">
            {rows.slice(0, itemCount).map(([r, n, s, w]) => (
              <div key={String(r)} className="flex items-center gap-2">
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-bold"
                  style={r === '1' ? accentStyle : mutedStyle}
                >
                  {r}
                </span>
                <span className="w-16 truncate font-semibold">{n}</span>
                <div className="h-2 flex-1 rounded-full" style={mutedStyle}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${w}%`, background: 'var(--bs-accent)' }}
                  />
                </div>
                <span className="font-mono text-[10px]">{s}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'data-property-grid':
      return (
        <div className="flex h-full w-full flex-col border p-3.5 text-xs" style={cardStyle}>
          <div className="mb-2 font-bold">{str(node, 'title', '상세 스펙')}</div>
          <div className="divide-y" style={{ borderColor: 'var(--bs-border)' }}>
            {[
              ['상태', 'In Progress'],
              ['담당자', '김지현'],
              ['우선순위', 'High (P1)'],
              ['배포 예정', '2026.12.01'],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-1.5 text-[11px]">
                <span style={{ color: 'var(--bs-text-muted)' }}>{k}</span>
                <span className="font-semibold">{v}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'chart-progress-rings':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '리소스 현황')}</div>
          <div className="flex justify-around">
            {[
              ['CPU', 72],
              ['MEM', 54],
              ['DISK', 86],
            ].map(([l, p]) => (
              <div key={String(l)} className="flex flex-col items-center gap-1">
                <div className="relative flex h-14 w-14 items-center justify-center">
                  <svg viewBox="0 0 60 60" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle
                      cx="30"
                      cy="30"
                      r="24"
                      fill="none"
                      stroke="var(--bs-surface-muted)"
                      strokeWidth="6"
                    />
                    <circle
                      cx="30"
                      cy="30"
                      r="24"
                      fill="none"
                      stroke="var(--bs-accent)"
                      strokeWidth="6"
                      strokeDasharray={`${Math.round((Number(p) / 100) * 150)} 150`}
                    />
                  </svg>
                  <span className="absolute font-mono text-[10px] font-bold">{p}%</span>
                </div>
                <span className="font-mono text-[9px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {l}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'data-org-tree':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 border p-4 text-xs"
          style={cardStyle}
        >
          <span className="rounded-md px-3 py-1.5 font-bold" style={accentStyle}>
            {str(node, 'rootLabel', 'Product Org')}
          </span>
          <div className="h-4 w-px" style={{ background: 'var(--bs-border)' }} />
          <div className="grid w-full grid-cols-3 gap-2 text-center">
            {['Design Team', 'Frontend', 'AI Research'].map((t) => (
              <span
                key={t}
                className="rounded border px-2 py-1.5 text-[11px] font-semibold"
                style={mutedStyle}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      );

    case 'media-carousel': {
      const slideCount = Math.max(2, Math.min(6, Math.round(Number(node.props.slideCount ?? 3))));
      const title = str(node, 'title', '시즌 시그니처 컬렉션');
      const subtitle = str(node, 'subtitle', '엄선된 에디토리얼 큐레이션과 단독 혜택을 만나보세요');
      return (
        <div
          className="relative flex h-full w-full flex-col items-center justify-center gap-2 overflow-hidden border p-5 text-center"
          style={cardStyle}
        >
          <div className="pointer-events-none absolute inset-0 opacity-65">
            <EditorialMediaArt seed={title.length} />
          </div>
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, color-mix(in srgb, var(--bs-surface) 35%, transparent) 0%, color-mix(in srgb, var(--bs-surface) 88%, transparent) 100%)',
            }}
          />
          <span
            className="absolute left-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border"
            style={cardStyle}
          >
            <ChevronLeft className="h-4 w-4" />
          </span>
          <span
            className="absolute right-3 z-10 flex h-7 w-7 items-center justify-center rounded-full border"
            style={cardStyle}
          >
            <ChevronRight className="h-4 w-4" />
          </span>
          <div className="relative z-10 max-w-md space-y-1">
            <div className="text-base font-extrabold tracking-tight" style={{ color: 'var(--bs-text)' }}>
              {title}
            </div>
            <div className="text-[11.5px]" style={{ color: 'var(--bs-text-muted)' }}>
              {subtitle}
            </div>
          </div>
          <div className="absolute bottom-3 z-10 flex gap-1.5">
            {Array.from({ length: slideCount }).map((_, idx) => (
              <span
                key={idx}
                className={
                  idx === 0 ? 'h-1.5 w-5 rounded-full' : 'h-1.5 w-1.5 rounded-full opacity-45'
                }
                style={{ background: idx === 0 ? 'var(--bs-accent)' : 'var(--bs-text-muted)' }}
              />
            ))}
          </div>
        </div>
      );
    }

    case 'media-before-after':
      return (
        <div
          className="relative flex h-full w-full overflow-hidden border text-xs font-bold"
          style={cardStyle}
        >
          <div className="relative flex flex-1 flex-col justify-between p-3" style={mutedStyle}>
            <svg viewBox="0 0 180 120" className="absolute inset-0 h-full w-full opacity-45" aria-hidden="true">
              <circle cx="90" cy="64" r="36" fill="var(--bs-border)" />
              <rect x="44" y="88" width="92" height="10" rx="5" fill="var(--bs-border)" />
            </svg>
            <span
              className="relative z-10 self-start rounded px-2 py-0.5 font-mono text-[9.5px] font-bold"
              style={cardStyle}
            >
              BEFORE
            </span>
            <span className="relative z-10 text-[10.5px] font-semibold">도입 · 케어 전</span>
          </div>
          <div className="relative z-20 w-0.5" style={{ background: 'var(--bs-accent)' }}>
            <span
              className="absolute top-1/2 -left-3.5 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[10px] shadow"
              style={accentStyle}
            >
              ↔
            </span>
          </div>
          <div className="relative flex flex-1 flex-col justify-between p-3" style={cardStyle}>
            <svg viewBox="0 0 180 120" className="absolute inset-0 h-full w-full" aria-hidden="true">
              <circle cx="90" cy="60" r="44" fill="var(--bs-accent)" opacity="0.14" />
              <circle cx="90" cy="60" r="24" fill="var(--bs-accent)" opacity="0.32" />
              <path d="M26,92 Q78,52 156,30" fill="none" stroke="var(--bs-accent)" strokeWidth="3" strokeLinecap="round" />
            </svg>
            <span
              className="relative z-10 self-end rounded px-2 py-0.5 font-mono text-[9.5px] font-bold"
              style={accentStyle}
            >
              AFTER
            </span>
            <span className="relative z-10 text-right text-[10.5px] font-bold" style={{ color: 'var(--bs-accent)' }}>
              4주 개선 결과 (+64%)
            </span>
          </div>
        </div>
      );

    case 'mkt-countdown':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 border p-3"
          style={cardStyle}
        >
          <div className="text-xs font-bold">{str(node, 'title', '마감 카운트다운')}</div>
          <div className="flex gap-2 font-mono">
            {[
              ['02', '일'],
              ['14', '시간'],
              ['38', '분'],
              ['52', '초'],
            ].map(([n, u]) => (
              <div key={u} className="rounded px-2.5 py-1 text-center" style={accentStyle}>
                <div className="text-sm font-extrabold">{n}</div>
                <div className="text-[8px] opacity-85">{u}</div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'chart-live-ticker':
      return (
        <div
          className="flex h-full w-full items-center justify-around gap-3 border px-3 font-mono text-[11px]"
          style={cardStyle}
        >
          <span>
            REQ/s <strong>4,820</strong>
          </span>
          <span>
            P95 <strong style={{ color: 'var(--bs-success)' }}>42ms</strong>
          </span>
          <span>
            ERR <strong style={{ color: 'var(--bs-success)' }}>0.01%</strong>
          </span>
          <span>
            USERS <strong>12,480</strong>
          </span>
        </div>
      );

    case 'ai-template-cards':
      return (
        <div className="grid h-full w-full grid-cols-1 @sm:grid-cols-3 gap-2.5">
          {[
            ['✨ UI 블루프린트', '대시보드 레이아웃 설계'],
            ['📊 데이터 분석', '매출 이상치 원인 찾기'],
            ['⚡ 코드 리뷰', '접근성 및 성능 감사'],
          ].map(([t, d]) => (
            <div
              key={t}
              className="flex flex-col justify-between border p-3 text-xs"
              style={cardStyle}
            >
              <div className="font-bold">{t}</div>
              <div className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                {d}
              </div>
            </div>
          ))}
        </div>
      );

    case 'ai-context-pills':
      return (
        <div className="flex h-full w-full flex-wrap items-center gap-1.5 px-1">
          {str(node, 'items', '@DESIGN.md,@schema.ts')
            .split(',')
            .map((c) => (
              <span
                key={c}
                className="rounded-md border px-2 py-1 font-mono text-[10px] font-semibold"
                style={mutedStyle}
              >
                {c.trim()}
              </span>
            ))}
        </div>
      );

    case 'ai-confidence-meter':
      return (
        <div
          className="flex h-full w-full items-center justify-between border px-3.5 py-2"
          style={cardStyle}
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5" style={{ color: 'var(--bs-success)' }} />
            <div>
              <div className="text-xs font-bold">{str(node, 'label', '근거 일치 신뢰도')}</div>
              <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                가드레일 검증 통과
              </div>
            </div>
          </div>
          <span
            className="font-mono text-base font-extrabold"
            style={{ color: 'var(--bs-success)' }}
          >
            {str(node, 'score', '94%')}
          </span>
        </div>
      );

    case 'ai-model-compare':
      return (
        <div className="grid h-full w-full grid-cols-2 gap-2.5">
          {[str(node, 'modelA', 'Model A'), str(node, 'modelB', 'Model B')].map((m, i) => (
            <div
              key={m}
              className="flex flex-col justify-between border p-3 text-xs"
              style={cardStyle}
            >
              <div className="flex items-center justify-between font-bold">
                <span>{m}</span>
                <span
                  className="rounded px-1.5 py-0.5 text-[10px]"
                  style={i === 0 ? accentStyle : mutedStyle}
                >
                  {i === 0 ? '선택됨' : '비교'}
                </span>
              </div>
              <p className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                생성된 구조화 응답과 코드 품질을 나란히 비교합니다.
              </p>
            </div>
          ))}
        </div>
      );

    case 'ai-chatbot-widget':
      return (
        <div
          className="flex h-full w-full flex-col justify-between overflow-hidden border"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div
            className="flex items-center justify-between px-3.5 py-2.5 text-xs font-bold"
            style={accentStyle}
          >
            <span className="flex items-center gap-1.5">
              <Bot className="h-4 w-4" /> {str(node, 'title', 'AI 도우미')}
            </span>
            <X className="h-3.5 w-3.5" />
          </div>
          <div className="flex-1 space-y-2 p-3 text-xs">
            <div className="rounded-lg p-2.5" style={mutedStyle}>
              안녕하세요! 궁금한 점이나 필요한 UI 구성을 말씀해 주세요.
            </div>
          </div>
          <div
            className="border-t p-2 text-[11px]"
            style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
          >
            메시지 입력...
          </div>
        </div>
      );

    case 'ai-media-gen-grid':
      return (
        <div className="flex h-full w-full flex-col gap-2 border p-3" style={cardStyle}>
          <div className="grid flex-1 grid-cols-2 gap-1.5">
            {['V1', 'V2', 'V3', 'V4'].map((v) => (
              <div
                key={v}
                className="flex items-end justify-between rounded p-2 font-mono text-[10px] font-bold"
                style={mutedStyle}
              >
                <Sparkles className="h-3.5 w-3.5 opacity-40" />
                <span>{v}</span>
              </div>
            ))}
          </div>
          <div className="truncate font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'prompt', '')}
          </div>
        </div>
      );

    case 'saas-team-roles': {
      const itemCount = Math.max(1, Math.min(6, Math.round(Number(node.props.itemCount ?? 3))));
      const members = [
        ['김지현', 'Owner'],
        ['박서준', 'Admin'],
        ['이민수', 'Editor'],
        ['정유진', 'Designer'],
        ['한도윤', 'Developer'],
        ['최수빈', 'Viewer'],
      ];
      return (
        <div
          className="flex h-full w-full flex-col justify-between overflow-hidden border p-3.5 text-xs"
          style={cardStyle}
        >
          <div className="flex items-center justify-between">
            <span className="font-bold">{str(node, 'title', '팀 멤버')}</span>
            <span className="rounded px-2 py-1 text-[10px] font-bold" style={accentStyle}>
              + 초대
            </span>
          </div>
          <div className="divide-y" style={{ borderColor: 'var(--bs-border)' }}>
            {members.slice(0, itemCount).map(([n, r]) => (
              <div key={n} className="flex items-center justify-between py-2">
                <span className="font-semibold">{n}</span>
                <span className="rounded border px-2 py-0.5 text-[10px]" style={mutedStyle}>
                  {r}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'saas-webhook-log':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3.5 font-mono text-[11px]"
          style={cardStyle}
        >
          <div className="font-sans text-xs font-bold">{str(node, 'title', 'Webhook 로그')}</div>
          <div className="space-y-1.5">
            {[
              ['200', 'POST /hooks/payment.paid', '84ms'],
              ['200', 'POST /hooks/user.created', '52ms'],
              ['422', 'POST /hooks/invoice.sync', '190ms'],
            ].map(([code, ep, ms]) => (
              <div
                key={ep}
                className="flex items-center justify-between rounded px-2 py-1.5"
                style={mutedStyle}
              >
                <span
                  style={{
                    color: code === '200' ? 'var(--bs-success)' : 'var(--bs-destructive)',
                    fontWeight: 700,
                  }}
                >
                  {code}
                </span>
                <span className="truncate px-2">{ep}</span>
                <span>{ms}</span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'commerce-coupon-card':
      return (
        <div className="flex h-full w-full overflow-hidden border" style={cardStyle}>
          <div
            className="flex w-24 shrink-0 flex-col items-center justify-center border-r-2 border-dashed p-2 text-center font-mono font-extrabold"
            style={{ ...accentStyle, borderRadius: 0 }}
          >
            {str(node, 'discount', '15% OFF')}
          </div>
          <div className="flex flex-1 flex-col justify-between p-3 text-xs">
            <div className="font-bold">{str(node, 'title', '웰컴 할인 쿠폰')}</div>
            <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'expiry', '2026.12.31까지')}
            </div>
          </div>
        </div>
      );

    case 'commerce-delivery-tracker':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3.5 text-xs"
          style={cardStyle}
        >
          <div className="flex items-center gap-2 font-bold">
            <Truck className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />{' '}
            {str(node, 'status', '배송 중')}
          </div>
          <div className="grid grid-cols-4 gap-1.5 text-center text-[10px]">
            {['결제완료', '상품준비', '배송중', '배송완료'].map((s, i) => (
              <div key={s} className="space-y-1">
                <div
                  className="h-1.5 rounded-full"
                  style={{ background: i <= 2 ? 'var(--bs-accent)' : 'var(--bs-border)' }}
                />
                <span
                  style={{
                    color: i === 2 ? 'var(--bs-accent)' : 'var(--bs-text-muted)',
                    fontWeight: i === 2 ? 700 : 400,
                  }}
                >
                  {s}
                </span>
              </div>
            ))}
          </div>
          <div className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'carrier', '')}
          </div>
        </div>
      );

    case 'commerce-time-slots': {
      const slots = ['10:00', '11:00', '13:30', '14:30', '16:00', '17:30'];
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3.5 text-xs"
          style={cardStyle}
        >
          <div className="font-bold">{str(node, 'title', '예약 가능 시간')}</div>
          <div className="grid grid-cols-3 gap-1.5 font-mono">
            {slots.map((t, i) => (
              <button
                key={t}
                type="button"
                onClick={() => isPlayMode && setActiveSlot(i)}
                className="rounded border py-2 text-[11px] font-semibold"
                style={
                  i === activeSlot
                    ? accentStyle
                    : i === 2
                      ? { ...mutedStyle, opacity: 0.4 }
                      : cardStyle
                }
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      );
    }

    case 'commerce-seat-map':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3.5 text-xs"
          style={cardStyle}
        >
          <div className="text-center font-bold">{str(node, 'title', '좌석 선택')}</div>
          <div
            className="mx-auto h-1.5 w-3/4 rounded-full"
            style={{ background: 'var(--bs-border)' }}
          />
          <div className="grid grid-cols-6 gap-1.5 px-4">
            {Array.from({ length: 18 }).map((_, i) => (
              <span
                key={i}
                className="h-6 rounded-t-md border"
                style={
                  i === 7 || i === 8
                    ? accentStyle
                    : i % 5 === 0
                      ? { ...mutedStyle, opacity: 0.4 }
                      : cardStyle
                }
              />
            ))}
          </div>
        </div>
      );

    case 'saas-course-curriculum':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3.5 text-xs"
          style={cardStyle}
        >
          <div className="font-bold">{str(node, 'title', '강의 커리큘럼')}</div>
          <div className="divide-y" style={{ borderColor: 'var(--bs-border)' }}>
            {[
              ['01. 컴포넌트 아키텍처 개요', '12:40', true],
              ['02. 블록 조합 및 상태 설계', '18:20', true],
              ['03. AI 프롬프트 핸드오프 실전', '15:10', false],
            ].map(([t, dur, done]) => (
              <div key={String(t)} className="flex items-center justify-between py-2">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2
                    className="h-3.5 w-3.5"
                    style={{ color: done ? 'var(--bs-success)' : 'var(--bs-border)' }}
                  />
                  {String(t)}
                </span>
                <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {String(dur)}
                </span>
              </div>
            ))}
          </div>
        </div>
      );

    case 'media-stories-rail':
      return (
        <div className="flex h-full w-full items-center gap-3 overflow-hidden px-2">
          {['내 스토리', '지현', '서준', '민수', '유진'].map((name, i) => (
            <div key={name} className="flex flex-col items-center gap-1">
              <span
                className="flex h-12 w-12 items-center justify-center rounded-full border-2 text-xs font-bold"
                style={{
                  borderColor: i === 0 ? 'var(--bs-border)' : 'var(--bs-accent)',
                  background: 'var(--bs-surface-muted)',
                }}
              >
                {name.slice(0, 1)}
              </span>
              <span className="text-[10px]">{name}</span>
            </div>
          ))}
        </div>
      );

    case 'media-swipe-deck':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-4"
          style={{ ...cardStyle, borderRadius: '18px', boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div className="flex flex-1 flex-col justify-end rounded-xl p-4" style={mutedStyle}>
            <div className="text-sm font-extrabold" style={{ color: 'var(--bs-text)' }}>
              {str(node, 'title', '추천 카드')}
            </div>
            <div className="text-xs">{str(node, 'meta', '')}</div>
          </div>
          <div className="mt-3 flex justify-center gap-5">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full border"
              style={cardStyle}
            >
              <X className="h-4 w-4 text-rose-500" />
            </span>
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full"
              style={accentStyle}
            >
              <Heart className="h-4 w-4" />
            </span>
          </div>
        </div>
      );

    case 'overlay-action-sheet':
      return (
        <div className="flex h-full w-full flex-col justify-end gap-2 p-1 text-center text-xs">
          <div className="overflow-hidden rounded-xl border" style={cardStyle}>
            <div
              className="border-b py-2 text-[10px]"
              style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
            >
              {str(node, 'title', '선택')}
            </div>
            <div
              className="border-b py-2.5 font-semibold"
              style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-accent)' }}
            >
              카메라로 촬영
            </div>
            <div
              className="border-b py-2.5 font-semibold"
              style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-accent)' }}
            >
              앨범에서 선택
            </div>
            <div className="py-2.5 font-semibold" style={{ color: 'var(--bs-destructive)' }}>
              현재 사진 삭제
            </div>
          </div>
          <div className="rounded-xl border py-2.5 font-bold" style={cardStyle}>
            취소
          </div>
        </div>
      );

    case 'inputs-mobile-search':
      return (
        <div className="flex h-full w-full flex-col gap-2.5 border p-3 text-xs" style={cardStyle}>
          <div className="flex items-center gap-2">
            <div
              className="flex flex-1 items-center gap-1.5 rounded-full px-3 py-1.5"
              style={mutedStyle}
            >
              <Search className="h-3.5 w-3.5" />
              <span>{str(node, 'placeholder', '검색')}</span>
            </div>
            <span className="font-semibold">취소</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {str(node, 'recent', '데스크 램프,키보드')
              .split(',')
              .map((r) => (
                <span
                  key={r}
                  className="rounded-full border px-2.5 py-0.5 text-[10px]"
                  style={cardStyle}
                >
                  {r.trim()}
                </span>
              ))}
          </div>
        </div>
      );

    case 'media-qr-share':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-between border p-4 text-center text-xs"
          style={cardStyle}
        >
          <div className="font-bold">{str(node, 'title', 'QR 공유')}</div>
          <div
            className="flex h-32 w-32 items-center justify-center rounded-xl border"
            style={mutedStyle}
          >
            <QrCode className="h-20 w-20" style={{ color: 'var(--bs-text)' }} />
          </div>
          <span
            className="flex items-center gap-1 rounded px-3 py-1.5 font-semibold"
            style={accentStyle}
          >
            <Share2 className="h-3.5 w-3.5" /> 링크 공유
          </span>
        </div>
      );

    case 'mkt-paywall-gate':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2.5 border p-5 text-center"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={accentStyle}
          >
            <Lock className="h-5 w-5" />
          </span>
          <div className="text-sm font-extrabold">{str(node, 'title', 'Pro 업그레이드')}</div>
          <p className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
            무제한 AI 패키지 내보내기와 팀 공유를 활성화하세요.
          </p>
          <span className="rounded-md px-4 py-2 text-xs font-bold" style={accentStyle}>
            {str(node, 'cta', '무료 체험 시작')}
          </span>
        </div>
      );

    case 'overlay-cookie-banner':
      return (
        <div
          className="flex h-full w-full items-center justify-between gap-3 border px-4 text-xs"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <span className="truncate">{str(node, 'text', '쿠키 동의 안내')}</span>
          <div className="flex shrink-0 gap-1.5">
            <span className="rounded border px-2.5 py-1.5" style={cardStyle}>
              설정
            </span>
            <span className="rounded px-3 py-1.5 font-bold" style={accentStyle}>
              모두 동의
            </span>
          </div>
        </div>
      );

    case 'overlay-tour-spotlight':
      return (
        <div
          className="flex h-full w-full flex-col justify-between rounded-xl border-2 p-3.5 text-xs"
          style={{
            ...cardStyle,
            borderColor: 'var(--bs-accent)',
            boxShadow: 'var(--bs-shadow-md)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-bold" style={{ color: 'var(--bs-accent)' }}>
              TOUR · {str(node, 'step', '1 / 3')}
            </span>
            <X className="h-3.5 w-3.5 opacity-60" />
          </div>
          <div className="font-bold">{str(node, 'title', '기능 가이드')}</div>
          <div className="flex justify-end gap-1.5">
            <span className="rounded px-2.5 py-1 font-bold" style={accentStyle}>
              다음 →
            </span>
          </div>
        </div>
      );

    case 'overlay-error-page':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 border p-5 text-center"
          style={cardStyle}
        >
          <div className="font-mono text-4xl font-black" style={{ color: 'var(--bs-accent)' }}>
            {str(node, 'code', '404')}
          </div>
          <div className="text-sm font-bold">{str(node, 'title', '페이지를 찾을 수 없습니다')}</div>
          <span className="mt-1 rounded px-3.5 py-1.5 text-xs font-bold" style={accentStyle}>
            홈으로 돌아가기
          </span>
        </div>
      );

    case 'overlay-maintenance':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-2 border p-5 text-center"
          style={cardStyle}
        >
          <Wrench className="h-7 w-7" style={{ color: 'var(--bs-warning)' }} />
          <div className="text-sm font-bold">{str(node, 'title', '시스템 점검 중')}</div>
          <div className="font-mono text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'eta', '')}
          </div>
        </div>
      );

    case 'overlay-permission-prompt':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-between border p-4 text-center text-xs"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={mutedStyle}
          >
            <Bell className="h-5 w-5" style={{ color: 'var(--bs-accent)' }} />
          </span>
          <div className="font-bold">{str(node, 'title', '알림 권한 요청')}</div>
          <div className="grid w-full grid-cols-2 gap-2">
            <span className="rounded border py-1.5" style={cardStyle}>
              나중에
            </span>
            <span className="rounded py-1.5 font-bold" style={accentStyle}>
              허용하기
            </span>
          </div>
        </div>
      );

    case 'overlay-shortcuts-modal':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-4 text-xs"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div className="flex items-center gap-1.5 font-bold">
            <Keyboard className="h-4 w-4" /> {str(node, 'title', '단축키 가이드')}
          </div>
          <div className="space-y-1.5 font-mono text-[11px]">
            {[
              ['빠른 컴포넌트 삽입', '/'],
              ['Auto-Layout 합치기', 'Shift + A'],
              ['스타일 복사/붙여넣기', '⌘ + Alt + C/V'],
              ['실행 취소', '⌘ + Z'],
            ].map(([l, k]) => (
              <div key={l} className="flex justify-between">
                <span className="font-sans">{l}</span>
                <kbd className="rounded border px-1.5 py-0.5 text-[10px]" style={mutedStyle}>
                  {k}
                </kbd>
              </div>
            ))}
          </div>
        </div>
      );

    case 'ux-redline-spec':
      return (
        <div className="flex h-full w-full flex-col justify-center gap-1 rounded-md border-2 border-rose-500/80 bg-rose-50 p-2.5 text-rose-950">
          <div className="flex items-center gap-1 font-mono text-[10px] font-extrabold text-rose-600">
            <AlertCircle className="h-3 w-3" /> {str(node, 'title', 'DEV SPEC')}
          </div>
          <div className="font-mono text-[10px] leading-snug">{str(node, 'note', '')}</div>
        </div>
      );

    case 'ux-decision-diamond':
      return (
        <div className="flex h-full w-full items-center justify-center gap-1.5 rounded-lg border-2 border-purple-500/80 bg-purple-50 px-3 text-xs font-bold text-purple-950">
          <GitBranch className="h-4 w-4 shrink-0 text-purple-600" />
          <span className="truncate">{str(node, 'condition', '분기 조건')}</span>
        </div>
      );

    default:
      // ux-api-endpoint-tag
      return (
        <div className="flex h-full w-full items-center gap-1.5 rounded-md border border-emerald-500/70 bg-emerald-950 px-2.5 font-mono text-[10px] text-emerald-200">
          <span className="rounded bg-emerald-600 px-1 py-0.5 font-bold text-white">
            {str(node, 'method', 'GET')}
          </span>
          <span className="truncate">{str(node, 'endpoint', '/api/v1/data')}</span>
        </div>
      );
  }
}
