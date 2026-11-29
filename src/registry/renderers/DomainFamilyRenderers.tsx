import {
  ArrowUpRight,
  Bot,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CreditCard,
  KeyRound,
  Mic,
  Paperclip,
  Send,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';
import type { SandboxNode } from '@/types/studio';
import { isPartHidden } from '../parts';
import type { RendererContext } from './CoreFamilyRenderers';
import { HeroVisualShowcase, ProductVisualThumb } from './VisualArtwork';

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

export function renderDomainFamily(ctx: RendererContext): ReactNode {
  switch (ctx.node.category) {
    case 'charts':
      return <ChartRenderer {...ctx} />;
    case 'ai':
      return <AiRenderer {...ctx} />;
    case 'marketing':
      return <MarketingRenderer {...ctx} />;
    case 'saas':
      return <SaasRenderer {...ctx} />;
    case 'commerce':
      return <CommerceRenderer {...ctx} />;
    default:
      return null;
  }
}

function ChartRenderer({ node, renderSlot }: RendererContext) {
  switch (node.componentType) {
    case 'chart-kpi-row': {
      const raw = str(
        node,
        'metrics',
        '월 매출(MRR)|₩84.2M|+14.2%;활성 유저|12,480|+8.4%;전환율|4.82%|+0.6%;이탈률|1.18%|-0.3%',
      );
      const separator = raw.includes(';') ? ';' : ',';
      const items = raw.split(separator).map((entry) => {
        const [label, value, delta] = entry.split('|');
        return { label: label?.trim(), value: value?.trim(), delta: delta?.trim() };
      });
      const isNarrow = node.bounds.width <= 520;
      const colsCount = isNarrow
        ? Math.min(2, items.length)
        : Math.max(1, Math.min(6, items.length));
      return (
        <div
          className="grid h-full w-full gap-2.5"
          style={{
            gridTemplateColumns: `repeat(${colsCount}, minmax(0, 1fr))`,
          }}
        >
          {items.map((m, idx) => {
            const isNeg = m.delta?.startsWith('-');
            return (
              <div key={idx} className="flex flex-col justify-between border p-3" style={cardStyle}>
                <div className="flex items-center justify-between">
                  <span
                    className="text-[11px] font-medium"
                    style={{ color: 'var(--bs-text-muted)' }}
                  >
                    {m.label}
                  </span>
                  <span
                    className="rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold"
                    style={{
                      color: isNeg ? 'var(--bs-destructive)' : 'var(--bs-success)',
                      background: 'var(--bs-surface-muted)',
                    }}
                  >
                    {m.delta}
                  </span>
                </div>
                <div className="mt-2 flex items-end justify-between gap-2">
                  <span className="font-mono text-lg font-bold tracking-tight">{m.value}</span>
                  {node.variant === 'with-spark' && (
                    <svg viewBox="0 0 60 22" className="h-5 w-14 shrink-0" aria-hidden="true">
                      <polyline
                        fill="none"
                        stroke="var(--bs-accent)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        points={isNeg ? '2,6 15,8 28,12 42,15 58,18' : '2,18 14,14 26,15 40,8 58,4'}
                      />
                    </svg>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    case 'chart-kpi-card':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <span className="text-xs font-medium" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'title', '오늘 순매출')}
          </span>
          <div className="font-mono text-xl font-bold">{str(node, 'value', '₩12,450,000')}</div>
          <div className="flex items-center justify-between text-[11px]">
            <span
              style={{
                color: node.variant === 'negative' ? 'var(--bs-destructive)' : 'var(--bs-success)',
              }}
            >
              {str(node, 'delta', '+18.4%')} vs 지난주
            </span>
            <ArrowUpRight className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
          </div>
        </div>
      );

    case 'chart-sparkline':
      return (
        <div className="flex h-full w-full items-center justify-center p-1">
          <svg viewBox="0 0 120 36" className="h-full w-full" aria-hidden="true">
            <polyline
              fill="none"
              stroke="var(--bs-accent)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={
                node.variant === 'volatile'
                  ? '4,26 22,12 42,24 62,8 84,22 102,10 116,14'
                  : '4,30 24,25 46,20 68,18 90,10 116,5'
              }
            />
          </svg>
        </div>
      );

    case 'chart-line':
    case 'chart-area': {
      const isArea = node.componentType === 'chart-area';
      return (
        <div className="flex h-full w-full flex-col border p-3.5" style={cardStyle}>
          <div className="mb-2 flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-bold">{str(node, 'title', '트렌드 차트')}</div>
              <div className="truncate text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'subtitle', '')}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-1.5">{renderSlot('header')}</div>
          </div>
          <div className="flex-1 min-h-0">
            <svg
              viewBox="0 0 420 150"
              preserveAspectRatio="none"
              className="h-full w-full"
              aria-hidden="true"
            >
              {[30, 70, 110].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="420"
                  y2={y}
                  stroke="var(--bs-border)"
                  strokeDasharray="3 3"
                />
              ))}
              {isArea && (
                <path
                  d="M0,122 C60,110 95,88 150,92 C210,96 250,54 310,48 C360,42 390,26 420,18 L420,148 L0,148 Z"
                  fill="var(--bs-accent)"
                  opacity="0.14"
                />
              )}
              <path
                d="M0,122 C60,110 95,88 150,92 C210,96 250,54 310,48 C360,42 390,26 420,18"
                fill="none"
                stroke="var(--bs-accent)"
                strokeWidth="2.5"
              />
              {node.variant === 'multi' && (
                <path
                  d="M0,134 C65,126 115,112 175,115 C235,118 280,82 340,78 C385,74 405,62 420,58"
                  fill="none"
                  stroke="var(--bs-text-muted)"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
              )}
            </svg>
          </div>
        </div>
      );
    }

    case 'chart-bar': {
      const barCount = Math.max(3, Math.min(12, Math.round(Number(node.props.barCount ?? 7))));
      const barPool = [42, 68, 54, 88, 76, 94, 66, 72, 85, 61, 90, 78];
      const bars = barPool.slice(0, barCount);
      const maxVal = Math.max(...bars);
      return (
        <div className="flex h-full w-full flex-col border p-3.5" style={cardStyle}>
          <div className="mb-2">
            <div className="text-xs font-bold">{str(node, 'title', '막대 차트')}</div>
            <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'subtitle', '')}
            </div>
          </div>
          <div className="flex flex-1 items-end gap-2 pt-2">
            {bars.map((h, i) => (
              <div key={i} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div
                  className="flex w-full flex-1 flex-col justify-end overflow-hidden rounded-t"
                  style={{ background: 'var(--bs-surface-muted)' }}
                >
                  <div
                    className="w-full rounded-t"
                    style={{
                      height: `${h}%`,
                      background: 'var(--bs-accent)',
                      opacity: h === maxVal ? 1 : 0.78,
                    }}
                  />
                </div>
                <span className="font-mono text-[9px]" style={{ color: 'var(--bs-text-muted)' }}>
                  M{i + 1}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'chart-donut':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '매출 비중')}</div>
          <div className="flex flex-1 items-center justify-center gap-4">
            <div className="relative flex h-28 w-28 items-center justify-center">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden="true">
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="var(--bs-surface-muted)"
                  strokeWidth="12"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="var(--bs-accent)"
                  strokeWidth="12"
                  strokeDasharray="145 240"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  fill="none"
                  stroke="var(--bs-success)"
                  strokeWidth="12"
                  strokeDasharray="55 240"
                  strokeDashoffset="-148"
                />
              </svg>
              <div className="absolute text-center">
                <div className="font-mono text-sm font-bold">
                  {str(node, 'centerValue', '₩84M')}
                </div>
                <div className="text-[9px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {str(node, 'centerLabel', '총계')}
                </div>
              </div>
            </div>
            <div className="hidden @xs:flex flex-col gap-1.5 text-[11px]">
              <div className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ background: 'var(--bs-accent)' }}
                />{' '}
                Enterprise 61%
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ background: 'var(--bs-success)' }}
                />{' '}
                Pro 24%
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-sm"
                  style={{ background: 'var(--bs-border)' }}
                />{' '}
                Starter 15%
              </div>
            </div>
          </div>
        </div>
      );

    case 'chart-gauge': {
      const pct = Math.min(100, Math.max(0, Number(node.props.percent ?? 78)));
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '목표 달성률')}</div>
          {node.variant === 'linear' ? (
            <div className="space-y-2 my-auto">
              <div className="flex justify-between font-mono text-sm font-bold">
                <span>{pct}%</span>
                <span style={{ color: 'var(--bs-text-muted)' }}>100%</span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full" style={mutedStyle}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${pct}%`, background: 'var(--bs-accent)' }}
                />
              </div>
            </div>
          ) : (
            <div className="relative mx-auto flex h-24 w-36 items-end justify-center">
              <svg viewBox="0 0 120 70" className="h-full w-full" aria-hidden="true">
                <path
                  d="M12,62 A48,48 0 0,1 108,62"
                  fill="none"
                  stroke="var(--bs-surface-muted)"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                <path
                  d="M12,62 A48,48 0 0,1 108,62"
                  fill="none"
                  stroke="var(--bs-accent)"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray={`${Math.round((pct / 100) * 151)} 160`}
                />
              </svg>
              <span className="absolute bottom-1 font-mono text-lg font-bold">{pct}%</span>
            </div>
          )}
        </div>
      );
    }

    case 'chart-heatmap':
      return (
        <div className="flex h-full w-full flex-col border p-3.5" style={cardStyle}>
          <div className="mb-2 text-xs font-bold">{str(node, 'title', '활동 히트맵')}</div>
          <div className="grid flex-1 grid-cols-14 gap-1">
            {Array.from({ length: 56 }).map((_, i) => {
              const level = (i * 7 + 3) % 5;
              return (
                <div
                  key={i}
                  className="rounded-xs"
                  style={{
                    background: level === 0 ? 'var(--bs-surface-muted)' : 'var(--bs-accent)',
                    opacity: level === 0 ? 1 : 0.2 + level * 0.2,
                  }}
                />
              );
            })}
          </div>
        </div>
      );

    default: {
      // chart-funnel
      const stageCount = Math.max(2, Math.min(6, Math.round(Number(node.props.stageCount ?? 4))));
      const allStages = [
        ['방문자', '100%', 100],
        ['회원가입', '38%', 68],
        ['온보딩 완료', '24%', 48],
        ['핵심 기능 사용', '15%', 34],
        ['유료 전환', '8.4%', 22],
        ['연간 재계약', '6.1%', 16],
      ] as const;
      const stages = allStages.slice(0, stageCount);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '전환 퍼널')}</div>
          <div className="space-y-2">
            {stages.map(([label, rate, w]) => (
              <div key={label} className="space-y-0.5">
                <div className="flex justify-between text-[11px]">
                  <span>{label}</span>
                  <span className="font-mono font-semibold">{rate}</span>
                </div>
                <div className="h-3.5 w-full rounded" style={mutedStyle}>
                  <div
                    className="h-full rounded"
                    style={{ width: `${w}%`, background: 'var(--bs-accent)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
  }
}

function AiRenderer({ node, isPlayMode, renderSlot }: RendererContext) {
  const [thinkingOpen, setThinkingOpen] = useState(node.variant !== 'collapsed');

  switch (node.componentType) {
    case 'ai-prompt-composer':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div className="text-xs leading-relaxed" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'placeholder', '무엇을 설계할까요?')}
          </div>
          <div
            className="flex items-center justify-between gap-2 border-t pt-2"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <div className="flex items-center gap-1.5">
              <span
                className="flex items-center gap-1 rounded border px-2 py-1 text-[10px] font-medium"
                style={mutedStyle}
              >
                <Paperclip className="h-3 w-3" /> 첨부
              </span>
              <span
                className="flex items-center gap-1 rounded border px-2 py-1 font-mono text-[10px]"
                style={mutedStyle}
              >
                <Sparkles className="h-3 w-3" style={{ color: 'var(--bs-accent)' }} />
                {str(node, 'model', 'Gemini 4 Pro')}
              </span>
              {renderSlot('actions')}
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-md border"
                style={mutedStyle}
              >
                <Mic className="h-3.5 w-3.5" />
              </span>
              <span
                className="flex h-7 items-center gap-1 rounded-md px-2.5 text-[11px] font-semibold"
                style={accentStyle}
              >
                <Send className="h-3 w-3" /> 전송
              </span>
            </div>
          </div>
        </div>
      );

    case 'ai-chat-stream':
      return (
        <div
          className="flex h-full w-full flex-col justify-between overflow-hidden border p-3.5"
          style={cardStyle}
        >
          <div className="space-y-3 overflow-hidden">
            <div className="ml-auto max-w-[82%] rounded-xl px-3.5 py-2 text-xs" style={accentStyle}>
              {str(node, 'userMsg', '이번 달 매출 원인을 분석해줘.')}
            </div>
            <div className="space-y-2">
              <div
                className="flex items-center gap-1.5 text-[11px] font-semibold"
                style={{ color: 'var(--bs-accent)' }}
              >
                <Bot className="h-3.5 w-3.5" /> AI Assistant
              </div>
              {renderSlot('thinking')}
              <div className="rounded-lg border p-3 text-xs leading-relaxed" style={mutedStyle}>
                <span style={{ color: 'var(--bs-text)' }}>
                  {str(node, 'aiMsg', '데이터 분석 결과입니다.')}
                </span>
              </div>
            </div>
          </div>
          {(node.slots.footer?.length ?? 0) > 0 && (
            <div className="mt-2">{renderSlot('footer')}</div>
          )}
        </div>
      );

    case 'ai-thinking-accordion':
      return (
        <div
          className="w-full border p-2.5"
          style={{ ...cardStyle, background: 'var(--bs-surface-muted)' }}
        >
          <button
            type="button"
            onClick={() => isPlayMode && setThinkingOpen((o) => !o)}
            className="flex w-full items-center justify-between text-[11px] font-semibold"
          >
            <span className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'title', '추론 완료 · 3.4초')}
            </span>
            {thinkingOpen ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
          {thinkingOpen && (
            <div
              className="mt-1.5 font-mono text-[10px] leading-relaxed"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              {str(node, 'steps', '요구사항 분석 → 레이아웃 추론 → 스펙 합성')}
            </div>
          )}
        </div>
      );

    case 'ai-tool-call':
      return (
        <div
          className="flex h-full w-full items-center justify-between gap-2 border px-3 py-2"
          style={cardStyle}
        >
          <div className="flex items-center gap-2 min-w-0">
            <Wrench className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--bs-accent)' }} />
            <div className="min-w-0">
              <div className="truncate font-mono text-[11px] font-semibold">
                {str(node, 'toolName', 'query_db')}
              </div>
              <div className="truncate text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'detail', '')}
              </div>
            </div>
          </div>
          <span
            className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold"
            style={{
              background: 'var(--bs-surface-muted)',
              color: node.variant === 'approval' ? 'var(--bs-warning)' : 'var(--bs-success)',
            }}
          >
            {node.variant === 'running'
              ? '실행 중'
              : node.variant === 'approval'
                ? '승인 대기'
                : '완료'}
          </span>
        </div>
      );

    case 'ai-artifact-viewer':
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={cardStyle}>
          <div
            className="flex items-center justify-between border-b px-3.5 py-2"
            style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
          >
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold">{str(node, 'title', 'Artifact.tsx')}</span>
              <span className="rounded px-1.5 py-0.5 font-mono text-[9px]" style={accentStyle}>
                {str(node, 'badge', 'Live')}
              </span>
            </div>
            <div className="flex gap-1 text-[10px]">
              <span
                className="rounded px-2 py-0.5 font-semibold"
                style={{ background: 'var(--bs-surface)' }}
              >
                Preview
              </span>
              <span className="px-2 py-0.5" style={{ color: 'var(--bs-text-muted)' }}>
                Code
              </span>
            </div>
          </div>
          <div className="flex-1 overflow-hidden p-3" style={{ background: 'var(--bs-bg)' }}>
            {renderSlot(
              'body',
              <div
                className="flex h-full items-center justify-center rounded-lg border border-dashed text-xs"
                style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
              >
                아티팩트 라이브 프리뷰 영역 (차트/코드 위젯 드롭 가능)
              </div>,
            )}
          </div>
        </div>
      );

    case 'ai-citations': {
      const list = str(node, 'sources', '[1] 문서 A,[2] 문서 B,[3] 문서 C').split(',');
      return (
        <div
          className="flex h-full w-full flex-col justify-center gap-1.5 border p-2.5"
          style={cardStyle}
        >
          <span
            className="text-[10px] font-bold uppercase tracking-wider"
            style={{ color: 'var(--bs-text-muted)' }}
          >
            Sources & Citations
          </span>
          <div className="flex flex-wrap gap-1.5">
            {list.map((s) => (
              <span
                key={s}
                className="rounded border px-2 py-1 text-[11px] font-medium"
                style={mutedStyle}
              >
                {s.trim()}
              </span>
            ))}
          </div>
        </div>
      );
    }

    case 'ai-suggestion-chips': {
      const chips = str(node, 'chips', '✨ 요약 생성,📊 차트 분석,🎨 리디자인').split(',');
      return (
        <div className="flex h-full w-full flex-wrap items-center gap-1.5">
          {chips.map((c) => (
            <span
              key={c}
              className="rounded-full border px-3 py-1 text-[11px] font-medium"
              style={cardStyle}
            >
              {c.trim()}
            </span>
          ))}
        </div>
      );
    }

    case 'ai-model-params':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3 text-xs"
          style={cardStyle}
        >
          <div className="font-bold">모델 파라미터</div>
          <div className="space-y-2 text-[11px]">
            <div className="flex justify-between rounded border px-2.5 py-1.5" style={mutedStyle}>
              <span>Model</span>
              <span className="font-mono font-semibold">{str(node, 'model', 'Claude 4.5')}</span>
            </div>
            <div className="flex justify-between">
              <span>Temperature</span>
              <span className="font-mono">{str(node, 'temp', '0.3')}</span>
            </div>
            <div className="h-1.5 rounded-full" style={mutedStyle}>
              <div
                className="h-full w-1/3 rounded-full"
                style={{ background: 'var(--bs-accent)' }}
              />
            </div>
            <div className="flex justify-between">
              <span>Max Tokens</span>
              <span className="font-mono">8,192</span>
            </div>
          </div>
        </div>
      );

    case 'ai-voice-bar':
      return (
        <div
          className="flex h-full w-full items-center justify-between gap-3 rounded-full border px-4"
          style={cardStyle}
        >
          <span
            className="flex h-7 w-7 items-center justify-center rounded-full"
            style={accentStyle}
          >
            <Mic className="h-3.5 w-3.5" />
          </span>
          <div className="flex flex-1 items-center justify-center gap-1">
            {[8, 16, 24, 14, 22, 10, 18, 26, 12, 16].map((h, i) => (
              <span
                key={i}
                className="w-1 rounded-full"
                style={{ height: `${h}px`, background: 'var(--bs-accent)' }}
              />
            ))}
          </div>
          <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'status', '00:12')}
          </span>
        </div>
      );

    default:
      // ai-agent-monitor
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between text-xs font-bold">
            <span>{str(node, 'title', '활성 에이전트 (3)')}</span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-success)' }}>
              ● Running
            </span>
          </div>
          <div className="space-y-2 text-[11px]">
            {[
              ['Research Agent', '완료 · 12개 소스 검증', '100%'],
              ['UI Architect', '컴포넌트 트리 합성 중', '72%'],
              ['QA Verifier', '대기 중', '0%'],
            ].map(([name, desc, pct]) => (
              <div
                key={name}
                className="flex items-center justify-between rounded border px-2.5 py-1.5"
                style={mutedStyle}
              >
                <div>
                  <div className="font-semibold" style={{ color: 'var(--bs-text)' }}>
                    {name}
                  </div>
                  <div className="text-[10px]">{desc}</div>
                </div>
                <span className="font-mono text-[10px] font-bold">{pct}</span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

function MarketingRenderer({ node, isPlayMode, renderSlot }: RendererContext) {
  const [annual, setAnnual] = useState(true);
  const isNarrow = node.bounds.width <= 540;

  switch (node.componentType) {
    case 'mkt-hero-split': {
      const isCentered = node.variant === 'centered' || isNarrow;
      const primaryLabel =
        str(node, 'ctaPrimary', '') || str(node, 'primaryCta', '') || '무료로 시작하기';
      const secondaryLabel =
        str(node, 'ctaSecondary', '') || str(node, 'secondaryCta', '') || '자세히 보기';
      const eyebrow = str(node, 'eyebrow', 'NEW RELEASE · 2026');
      const visualKind = str(node, 'visualKind', 'dashboard');
      const showVisual = !isCentered && !isPartHidden(node, 'visual');
      return (
        <div
          className={`grid h-full w-full ${isCentered ? 'grid-cols-1 place-items-center text-center' : 'grid-cols-12'} items-center gap-6 border p-6 @md:p-8`}
          style={cardStyle}
        >
          <div
            className={`${isCentered ? 'max-w-xl' : showVisual ? 'col-span-7' : 'col-span-12'} min-w-0 space-y-3`}
          >
            {!isPartHidden(node, 'eyebrow') && (
              <span
                className="inline-block rounded-full border px-3 py-1 font-mono text-[10px] font-semibold"
                style={mutedStyle}
              >
                {eyebrow}
              </span>
            )}
            <h1 className="text-xl @md:text-3xl font-extrabold leading-tight tracking-tight">
              {str(node, 'headline', '팀의 성장을 한눈에 설계하고 실행하세요')}
            </h1>
            {!isPartHidden(node, 'subcopy') && (
              <p
                className="text-xs @md:text-sm leading-relaxed"
                style={{ color: 'var(--bs-text-muted)' }}
              >
                {str(
                  node,
                  'subcopy',
                  '복잡한 설정 없이 핵심 지표와 워크플로우를 하나의 공간에서 깔끔하게 관리합니다.',
                )}
              </p>
            )}
            <div className={`flex flex-wrap gap-2.5 pt-2 ${isCentered ? 'justify-center' : ''}`}>
              <span className="rounded-md px-4 py-2 text-xs font-semibold" style={accentStyle}>
                {primaryLabel}
              </span>
              {!isPartHidden(node, 'ctaSecondary') && (
                <span
                  className="rounded-md border px-4 py-2 text-xs font-semibold"
                  style={cardStyle}
                >
                  {secondaryLabel}
                </span>
              )}
            </div>
          </div>
          {showVisual && (
            <div
              className="col-span-5 h-full min-h-[180px] overflow-hidden rounded-xl border p-2.5"
              style={mutedStyle}
            >
              {renderSlot(
                'visual',
                <HeroVisualShowcase
                  kind={visualKind}
                  eyebrow={eyebrow}
                  metric={str(node, 'visualMetric', '+34.8%')}
                />,
              )}
            </div>
          )}
        </div>
      );
    }

    case 'mkt-logo-cloud': {
      const logos = str(node, 'logos', 'TOSS,KARROT,KRAFTON,NAVER CLOUD,MUSINSA')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 px-4">
          <span className="text-[11px] font-medium" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'caption', '신뢰하는 파트너와 고객사')}
          </span>
          <div className="flex w-full flex-wrap items-center justify-around gap-4 font-mono text-xs font-bold tracking-wider opacity-55">
            {logos.map((logo) => (
              <span key={logo}>{logo}</span>
            ))}
          </div>
        </div>
      );
    }

    case 'mkt-feature-bento': {
      const cardCount = Math.max(2, Math.min(6, Math.round(Number(node.props.cardCount ?? 3))));
      const defaultCards = [
        [
          '실시간 자동 동기화',
          '웹과 모바일 어디서나 변경 사항이 즉시 반영되어 팀 전체가 같은 최신 정보를 봅니다.',
        ],
        [
          '맞춤형 워크플로우',
          '반복 업무를 자동화 규칙으로 연결해 처리 속도를 3배 이상 끌어올립니다.',
        ],
        [
          '정교한 리포트 · 인사이트',
          '핵심 성과 지표와 전환 추이를 별도 분석 도구 없이 한 화면에서 파악합니다.',
        ],
        [
          '엔터프라이즈 보안 표준',
          '권한별 접근 제어와 감사 로그로 민감한 고객 데이터를 안전하게 보호합니다.',
        ],
        [
          '원클릭 외부 연동',
          '슬랙·캘린더·결제·CRM 등 자주 쓰는 도구를 1분 안에 연동할 수 있습니다.',
        ],
        ['전담 고객 성공 지원', '도입 컨설팅부터 팀 온보딩까지 전문 매니저가 빠르게 지원합니다.'],
      ];
      const rawCards = str(node, 'cards', '');
      const parsedCards = rawCards
        ? rawCards
            .split(';')
            .map((entry) => {
              const [t, d] = entry.split('|');
              return [t?.trim() ?? '', d?.trim() ?? ''] as [string, string];
            })
            .filter(([t]) => Boolean(t))
        : defaultCards;
      const visible = (parsedCards.length >= 2 ? parsedCards : defaultCards).slice(0, cardCount);
      const gridCols = isNarrow ? 1 : cardCount <= 2 ? 3 : cardCount <= 4 ? 2 : 3;
      return (
        <div className="flex h-full w-full flex-col gap-3.5 border p-5" style={cardStyle}>
          <h2 className="text-base @md:text-lg font-bold">
            {str(node, 'heading', '핵심 기능 한눈에 보기')}
          </h2>
          <div
            className="grid flex-1 gap-3"
            style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}
          >
            {visible.map(([title, desc], idx) => (
              <div
                key={`${title}-${idx}`}
                className={`${!isNarrow && cardCount === 2 && idx === 0 ? 'col-span-2' : ''} flex flex-col justify-between rounded-lg border p-3.5`}
                style={mutedStyle}
              >
                <div className="flex items-center gap-2">
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-[10px] font-bold"
                    style={accentStyle}
                  >
                    0{idx + 1}
                  </span>
                  <div
                    className="truncate text-xs @md:text-sm font-bold"
                    style={{ color: 'var(--bs-text)' }}
                  >
                    {title}
                  </div>
                </div>
                <p className="mt-2 line-clamp-3 text-[11.5px] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'mkt-pricing': {
      const defaultTiers = node.variant === '2-tier' ? 2 : 3;
      const tierCount = Math.max(
        1,
        Math.min(4, Math.round(Number(node.props.tierCount ?? defaultTiers))),
      );
      const defaultTierPool: Array<[string, string, string[], boolean]> = [
        [
          'Starter',
          '₩0',
          ['기본 기능 무제한 이용', '월 1,000건 처리량 포함', '이메일 고객 지원'],
          false,
        ],
        [
          'Pro',
          annual ? '₩29,000' : '₩35,000',
          ['팀 협업 · 무제한 프로젝트', '실시간 분석 리포트 제공', '우선 지원 및 자동화 연동'],
          true,
        ],
        [
          'Business',
          annual ? '₩69,000' : '₩84,000',
          ['고급 권한 관리 · SSO', '전용 SLA 99.9% 보장', '전담 매니저 온보딩'],
          false,
        ],
        [
          'Enterprise',
          '맞춤 견적',
          ['전용 인프라 및 보안 감사', '커스텀 API · 사내 연동', '24/7 긴급 기술 지원'],
          false,
        ],
      ];
      const rawTiers = str(node, 'tiers', '');
      const parsedTiers: Array<[string, string, string[], boolean]> = rawTiers
        ? rawTiers
            .split(';')
            .map((entry, idx) => {
              const [name, price, featStr] = entry.split('|');
              const feats = (featStr ?? '')
                .split(',')
                .map((f) => f.trim())
                .filter(Boolean);
              return [
                name?.trim() || `플랜 ${idx + 1}`,
                price?.trim() || '₩29,000',
                feats.length > 0 ? feats : ['핵심 서비스 전체 이용', '우선 예약 및 지원'],
                idx === 1,
              ] as [string, string, string[], boolean];
            })
            .filter(([name]) => Boolean(name))
        : defaultTierPool;
      const shownTiers = (parsedTiers.length > 0 ? parsedTiers : defaultTierPool).slice(
        0,
        tierCount,
      );
      return (
        <div className="flex h-full w-full flex-col gap-3 border p-5" style={cardStyle}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold">{str(node, 'heading', '투명한 요금제')}</h2>
            {!isPartHidden(node, 'billingToggle') && (
              <button
                type="button"
                onClick={() => isPlayMode && setAnnual((a) => !a)}
                className="rounded-full border px-3 py-1 text-[11px] font-semibold"
                style={mutedStyle}
              >
                {annual ? '연간 결제 (20% 할인)' : '월간 결제'}
              </button>
            )}
          </div>
          <div
            className="grid flex-1 gap-3"
            style={{
              gridTemplateColumns: `repeat(${isNarrow ? 1 : shownTiers.length}, minmax(0, 1fr))`,
            }}
          >
            {shownTiers.map(([name, price, feats, featured]) => (
              <div
                key={name}
                className="flex flex-col justify-between border p-4"
                style={{
                  ...cardStyle,
                  borderColor: featured ? 'var(--bs-accent)' : 'var(--bs-border)',
                  borderWidth: featured ? '2px' : '1px',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <span className="text-xs font-bold">{name}</span>
                    {featured && (
                      <span
                        className="rounded-full px-2 py-0.5 text-[9px] font-bold"
                        style={accentStyle}
                      >
                        인기
                      </span>
                    )}
                  </div>
                  <div className="mt-1 font-mono text-xl font-extrabold">
                    {price}
                    {price.startsWith('₩') && <span className="text-[10px] font-normal"> /월</span>}
                  </div>
                  <ul
                    className="mt-3 space-y-1.5 text-[11px]"
                    style={{ color: 'var(--bs-text-muted)' }}
                  >
                    {feats.map((f) => (
                      <li key={f} className="flex items-center gap-1.5">
                        <Check className="h-3 w-3 shrink-0" style={{ color: 'var(--bs-accent)' }} />
                        <span className="truncate">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className="mt-3 rounded py-1.5 text-center text-xs font-semibold"
                  style={featured ? accentStyle : mutedStyle}
                >
                  선택하기
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'mkt-comparison':
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border p-4" style={cardStyle}>
          <div className="mb-2 text-sm font-bold">{str(node, 'heading', '플랜별 상세 비교')}</div>
          <table className="w-full text-xs">
            <thead>
              <tr
                className="border-b text-left"
                style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
              >
                <th className="py-1.5">제공 항목</th>
                <th>Starter</th>
                <th>Pro</th>
                <th>Business</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ borderColor: 'var(--bs-border)' }}>
              {[
                ['실시간 대시보드 · 리포트', '기본', '무제한', '무제한'],
                ['팀 권한 · 워크플로우 자동화', '-', '포함', '고급 규칙'],
                ['전담 기술 지원 · SLA', '-', '우선 응답', '99.9% 보장'],
              ].map(([f, a, b, c]) => (
                <tr key={f}>
                  <td className="py-2 font-medium">{f}</td>
                  <td>{a}</td>
                  <td className="font-bold" style={{ color: 'var(--bs-accent)' }}>
                    {b}
                  </td>
                  <td>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'mkt-testimonials': {
      const cardCount = Math.max(1, Math.min(4, Math.round(Number(node.props.cardCount ?? 3))));
      const defaultQuotes = [
        [
          '"도입 첫 달부터 팀의 반복 업무 시간이 절반 가까이 줄고 협업 속도가 눈에 띄게 빨라졌습니다."',
          '이민수 · 프로덕트 총괄',
        ],
        [
          '"복잡한 교육 없이 첫날 바로 실무에 적용할 수 있을 만큼 직관적이고 안정적입니다."',
          '정유진 · 운영 매니저',
        ],
        [
          '"실시간 지표와 고객 피드백을 한 화면에서 관리하면서 전환율이 28% 이상 개선됐습니다."',
          '한도윤 · 그로스 리드',
        ],
        ['"고객 지원 응답이 빠르고 업데이트가 꾸준해 믿고 장기 도입했습니다."', '박서연 · 팀 리드'],
      ];
      const rawQuotes = str(node, 'quotes', '');
      const parsedQuotes = rawQuotes
        ? rawQuotes
            .split(';')
            .map((entry) => {
              const [q, who] = entry.split('|');
              return [q?.trim() ?? '', who?.trim() ?? ''] as [string, string];
            })
            .filter(([q]) => Boolean(q))
        : defaultQuotes;
      const shown = (parsedQuotes.length > 0 ? parsedQuotes : defaultQuotes).slice(0, cardCount);
      return (
        <div className="flex h-full w-full flex-col gap-3 border p-5" style={cardStyle}>
          {!isPartHidden(node, 'heading') && (
            <div className="text-sm font-bold">{str(node, 'heading', '실제 고객 후기')}</div>
          )}
          <div
            className="grid flex-1 gap-3"
            style={{
              gridTemplateColumns: `repeat(${isNarrow ? 1 : shown.length}, minmax(0, 1fr))`,
            }}
          >
            {shown.map(([q, who]) => (
              <div
                key={who}
                className="flex flex-col justify-between rounded-lg border p-3.5 text-xs"
                style={mutedStyle}
              >
                <p className="leading-relaxed" style={{ color: 'var(--bs-text)' }}>
                  {q}
                </p>
                <span className="mt-2 text-[11px] font-semibold">{who}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'mkt-stats-banner': {
      const statCount = Math.max(2, Math.min(5, Math.round(Number(node.props.statCount ?? 3))));
      const defaultStats = [
        ['99.9%', '안정적 서비스 가동률'],
        ['4.9 / 5', '실제 고객 만족도'],
        ['3.2x', '평균 업무 처리 속도'],
        ['12만+', '누적 활성 사용자'],
        ['24시간', '실시간 고객 지원'],
      ];
      const rawStats = str(node, 'stats', '');
      const parsedStats = rawStats
        ? rawStats
            .split(',')
            .map((entry) => {
              const [val, lbl] = entry.split('|');
              return [val?.trim() ?? '', lbl?.trim() ?? ''] as [string, string];
            })
            .filter(([val]) => Boolean(val))
        : defaultStats;
      const shown = (parsedStats.length >= 2 ? parsedStats : defaultStats).slice(0, statCount);
      return (
        <div
          className="grid h-full w-full items-center divide-x border p-4 text-center"
          style={{
            ...cardStyle,
            gridTemplateColumns: `repeat(${isNarrow ? Math.min(2, shown.length) : shown.length}, minmax(0, 1fr))`,
          }}
        >
          {shown.map(([val, lbl]) => (
            <div key={lbl} className="px-2">
              <div
                className="font-mono text-xl @md:text-2xl font-extrabold"
                style={{ color: 'var(--bs-accent)' }}
              >
                {val}
              </div>
              <div
                className="mt-0.5 truncate text-[11px]"
                style={{ color: 'var(--bs-text-muted)' }}
              >
                {lbl}
              </div>
            </div>
          ))}
        </div>
      );
    }

    case 'mkt-cta-banner':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
          style={node.variant === 'accent' ? accentStyle : cardStyle}
        >
          <h2 className="text-lg font-extrabold">{str(node, 'title', '지금 바로 시작해보세요')}</h2>
          <div className="flex flex-wrap justify-center gap-2">
            {node.variant === 'waitlist' && (
              <span
                className="rounded border px-3 py-1.5 text-xs"
                style={{
                  background: 'var(--bs-surface)',
                  color: 'var(--bs-text-muted)',
                  borderColor: 'var(--bs-border)',
                }}
              >
                name@company.com
              </span>
            )}
            <span
              className="rounded px-4 py-1.5 text-xs font-bold"
              style={
                node.variant === 'accent'
                  ? { background: '#ffffff', color: '#0f172a' }
                  : accentStyle
              }
            >
              {str(node, 'cta', '무료로 시작하기')}
            </span>
          </div>
        </div>
      );

    case 'mkt-footer':
      return (
        <footer
          className="flex h-full w-full flex-col justify-between border-t p-6 text-xs"
          style={cardStyle}
        >
          <div className="grid grid-cols-2 @sm:grid-cols-4 gap-4">
            <div>
              <div className="font-bold">{str(node, 'brand', 'Veloce')}</div>
              {!isPartHidden(node, 'tagline') && (
                <p className="mt-1 text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {str(node, 'tagline', '더 나은 일상을 만드는 디지털 서비스')}
                </p>
              )}
            </div>
            {(isPartHidden(node, 'links')
              ? []
              : [
                  ['서비스', '소개,주요 기능,요금 안내'],
                  ['고객 지원', '도움말,자주 묻는 질문,공지사항'],
                  ['회사 정보', '브랜드 스토리,채용,제휴 문의'],
                ]
            ).map(([h, items]) => (
              <div key={h}>
                <div className="font-semibold">{h}</div>
                <div
                  className="mt-1.5 space-y-1 text-[11px]"
                  style={{ color: 'var(--bs-text-muted)' }}
                >
                  {items.split(',').map((i) => (
                    <div key={i}>{i}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          {!isPartHidden(node, 'copyright') && (
            <div
              className="border-t pt-3 font-mono text-[10px]"
              style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
            >
              {str(node, 'copyright', '© 2026 All rights reserved.')}
            </div>
          )}
        </footer>
      );

    default:
      // mkt-auth-card
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-5"
          style={{ ...cardStyle, boxShadow: 'var(--bs-shadow-md)' }}
        >
          <div>
            <h2 className="text-base font-bold">{str(node, 'title', '워크스페이스 로그인')}</h2>
            <p className="mt-0.5 text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
              Google 또는 업무용 이메일로 계속하세요
            </p>
          </div>
          <div className="space-y-2.5">
            <div
              className="rounded border py-2 text-center text-xs font-semibold"
              style={mutedStyle}
            >
              Google 계정으로 계속
            </div>
            <div
              className="rounded border px-3 py-2 text-xs"
              style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
            >
              name@company.com
            </div>
            <div
              className="rounded border px-3 py-2 text-xs"
              style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
            >
              ••••••••••••
            </div>
            {renderSlot('fields')}
          </div>
          <div className="rounded py-2 text-center text-xs font-bold" style={accentStyle}>
            {str(node, 'cta', '계속하기')}
          </div>
        </div>
      );
  }
}

function SaasRenderer({ node, renderSlot }: RendererContext) {
  switch (node.componentType) {
    case 'saas-kanban': {
      const cols = str(node, 'columns', 'Backlog,In Progress,Done')
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean);
      const sampleCards = [
        ['결제 훅 재시도 로직', 'P0 · Backend'],
        ['모바일 바텀시트 제스처', 'P1 · UI/UX'],
        ['DESIGN.md 내보내기', 'Done'],
      ];
      return (
        <div
          className="flex h-full w-full flex-col gap-2.5 border p-3"
          style={{ ...cardStyle, background: 'var(--bs-surface-muted)' }}
        >
          {(node.slots.toolbar?.length ?? 0) > 0 && <div>{renderSlot('toolbar')}</div>}
          <div
            className="grid flex-1 gap-2.5 overflow-hidden"
            style={{
              gridTemplateColumns: `repeat(${Math.max(1, Math.min(5, cols.length))}, minmax(0, 1fr))`,
            }}
          >
            {cols.map((col, ci) => (
              <div
                key={`${col}-${ci}`}
                className="flex flex-col gap-2 rounded-lg border p-2.5"
                style={cardStyle}
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="truncate">{col}</span>
                  <span
                    className="rounded-full px-1.5 py-0.5 font-mono text-[10px]"
                    style={mutedStyle}
                  >
                    {2 + ci}
                  </span>
                </div>
                {sampleCards.slice(0, 2).map(([title, tag], idx) => (
                  <div
                    key={`${ci}-${idx}`}
                    className="rounded border p-2.5 text-xs"
                    style={{
                      borderColor: 'var(--bs-border)',
                      background: 'var(--bs-surface-muted)',
                    }}
                  >
                    <div className="truncate font-semibold">{title}</div>
                    <div
                      className="mt-1 font-mono text-[10px]"
                      style={{ color: 'var(--bs-text-muted)' }}
                    >
                      {tag}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'saas-gantt': {
      const rowCount = Math.max(2, Math.min(6, Math.round(Number(node.props.rowCount ?? 3))));
      const tracks = [
        ['Phase 1: 샌드박스 엔진', '5%', '42%'],
        ['Phase 2: 262종 컴포넌트', '25%', '40%'],
        ['Phase 3: 멀티 스크린 플로우', '48%', '36%'],
        ['Phase 4: 자동 디자인 검수', '60%', '28%'],
        ['Phase 5: React 코드 추출', '72%', '24%'],
        ['Phase 6: 프로덕션 런칭', '84%', '16%'],
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '제품 로드맵')}</div>
          <div className="space-y-2 text-xs">
            {tracks.slice(0, rowCount).map(([label, left, width]) => (
              <div key={label} className="flex items-center gap-3">
                <span className="w-40 shrink-0 truncate text-[11px] font-medium">{label}</span>
                <div className="relative h-5 flex-1 rounded" style={mutedStyle}>
                  <div
                    className="absolute top-0.5 bottom-0.5 rounded"
                    style={{ left, width, background: 'var(--bs-accent)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'saas-rich-editor':
      return (
        <div className="flex h-full w-full flex-col border p-4" style={cardStyle}>
          {node.variant === 'toolbar' && (
            <div
              className="mb-2 flex gap-2 border-b pb-2 font-mono text-[11px]"
              style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
            >
              <span>B</span>
              <span>I</span>
              <span>H1</span>
              <span>Code</span>
              <span>Quote</span>
            </div>
          )}
          <div className="text-lg font-extrabold">{str(node, 'title', '2026 Q4 기획서')}</div>
          <p className="mt-2 text-xs leading-relaxed" style={{ color: 'var(--bs-text-muted)' }}>
            / 를 입력해 표, 콜아웃, 토글 블록을 삽입하세요. 모든 변경 사항은 실시간으로 팀원들과
            동기화됩니다.
          </p>
        </div>
      );

    case 'saas-settings-panel':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div>
            <div className="text-sm font-bold">{str(node, 'title', '워크스페이스 일반 설정')}</div>
            <div className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'subtitle', '')}
            </div>
          </div>
          <div className="my-3 space-y-2.5 flex-1">
            <div className="space-y-1">
              <div className="text-[11px] font-semibold">워크스페이스 이름</div>
              <div className="rounded border px-2.5 py-1.5 text-xs" style={mutedStyle}>
                Modu Core Team
              </div>
            </div>
            {renderSlot('fields')}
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

    case 'saas-billing-card':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-xs font-bold">{str(node, 'plan', 'Pro Workspace')}</div>
              <div className="font-mono text-base font-extrabold">
                {str(node, 'price', '₩49,000 / 월')}
              </div>
            </div>
            <span className="rounded px-2 py-1 text-[10px] font-semibold" style={accentStyle}>
              플랜 변경
            </span>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[11px]">
              <span>이번 달 AI 내보내기 사용량</span>
              <span className="font-mono font-bold">{str(node, 'usage', '74%')}</span>
            </div>
            <div className="h-2 rounded-full" style={mutedStyle}>
              <div
                className="h-full w-3/4 rounded-full"
                style={{ background: 'var(--bs-accent)' }}
              />
            </div>
          </div>
        </div>
      );

    case 'saas-onboarding-checklist': {
      const itemCount = Math.max(2, Math.min(6, Math.round(Number(node.props.itemCount ?? 4))));
      const checklist = [
        ['첫 아트보드 생성하기', true],
        ['블록 위 블록 조합해보기', true],
        ['DESIGN.md 테마 커스터마이징', false],
        ['화면 플로우 연결하고 Play 테스트', false],
        ['자동 검수로 접근성 100점 만들기', false],
        ['React 코드 + AI 패키지 내보내기', false],
      ];
      return (
        <div
          className="flex h-full w-full flex-col justify-between overflow-hidden border p-3.5"
          style={cardStyle}
        >
          <div className="text-xs font-bold">
            {str(node, 'title', `시작하기 체크리스트 (2/${itemCount})`)}
          </div>
          <div className="space-y-1.5 text-xs">
            {checklist.slice(0, itemCount).map(([label, done]) => (
              <div key={String(label)} className="flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0"
                  style={{ color: done ? 'var(--bs-success)' : 'var(--bs-border)' }}
                />
                <span
                  className="truncate"
                  style={{
                    textDecoration: done ? 'line-through' : 'none',
                    color: done ? 'var(--bs-text-muted)' : 'var(--bs-text)',
                  }}
                >
                  {String(label)}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'saas-api-keys':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <KeyRound className="h-3.5 w-3.5" /> {str(node, 'title', 'API 키')}
            </span>
            <span className="rounded px-2 py-1 text-[10px] font-semibold" style={accentStyle}>
              + 새 키 발급
            </span>
          </div>
          <div className="space-y-1.5 font-mono text-[11px]">
            <div
              className="flex items-center justify-between rounded border px-2.5 py-2"
              style={mutedStyle}
            >
              <span>api_live_••••••••8f2a</span>
              <span>복사</span>
            </div>
            <div
              className="flex items-center justify-between rounded border px-2.5 py-2"
              style={mutedStyle}
            >
              <span>api_dev_••••••••1c9e</span>
              <span>복사</span>
            </div>
          </div>
        </div>
      );

    case 'saas-terminal':
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden border bg-[#090d14] font-mono text-[11px] text-emerald-400"
          style={{ borderColor: 'var(--bs-border)', borderRadius: 'var(--bs-radius-md)' }}
        >
          <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-1.5 text-slate-400">
            <Terminal className="h-3.5 w-3.5" /> {str(node, 'title', 'Terminal')}
          </div>
          <div className="space-y-1 p-3">
            <div>$ npm run build</div>
            <div className="text-slate-300">vite v8.3.8 building for production (Rolldown)...</div>
            <div className="text-emerald-400">✓ built in 412ms — 0 errors</div>
          </div>
        </div>
      );

    default: {
      // saas-notification-center
      const itemCount = Math.max(1, Math.min(6, Math.round(Number(node.props.itemCount ?? 3))));
      const msgs = [
        '김지현님이 블루프린트에 댓글을 남겼습니다.',
        '빌드 파이프라인이 정상 완료되었습니다.',
        'Pro 플랜 결제 영수증이 발급되었습니다.',
        '신규 팀원 박서준님이 워크스페이스에 합류했습니다.',
        'WCAG 명도 대비 자동 검수 리포트가 준비되었습니다.',
        'API 키 보안 점검 알림이 도착했습니다.',
      ];
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border p-3.5" style={cardStyle}>
          <div className="mb-2 flex items-center justify-between text-xs font-bold">
            <span>{str(node, 'title', `알림 (${itemCount})`)}</span>
            <span className="text-[10px] font-medium" style={{ color: 'var(--bs-accent)' }}>
              모두 읽음
            </span>
          </div>
          <div className="space-y-2 text-xs">
            {msgs.slice(0, itemCount).map((msg, i) => (
              <div
                key={msg}
                className="rounded border p-2"
                style={
                  i === 0 ? { ...mutedStyle, borderLeft: '3px solid var(--bs-accent)' } : mutedStyle
                }
              >
                <div className="truncate" style={{ color: 'var(--bs-text)' }}>
                  {msg}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }
  }
}

function CommerceRenderer({ node, renderSlot }: RendererContext) {
  const isNarrow = node.bounds.width <= 480;
  switch (node.componentType) {
    case 'commerce-product-card': {
      const name = str(node, 'name', '아르크 데스크 램프');
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={cardStyle}>
          <div
            className="relative flex flex-1 items-center justify-center overflow-hidden"
            style={mutedStyle}
          >
            <ProductVisualThumb name={name} />
            {node.variant === 'discount' && (
              <span
                className="absolute top-2 left-2 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold text-white"
                style={{ background: 'var(--bs-destructive)' }}
              >
                -{str(node, 'discount', '20%')}
              </span>
            )}
          </div>
          <div className="space-y-1 p-3">
            <div className="truncate text-xs font-bold">{name}</div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-extrabold">
                {str(node, 'price', '₩128,000')}
              </span>
              <span className="text-[10px]" style={{ color: 'var(--bs-warning)' }}>
                ★ {str(node, 'rating', '4.9')}
              </span>
            </div>
          </div>
        </div>
      );
    }

    case 'commerce-product-grid': {
      const itemCount = Math.max(2, Math.min(6, Math.round(Number(node.props.itemCount ?? 3))));
      const fallbackProducts = [
        ['아르크 데스크 램프 Pro', '₩128,000'],
        ['기계식 키보드 75%', '₩189,000'],
        ['스튜디오 무선 헤드폰', '₩249,000'],
        ['시그니처 배리어 세럼', '₩54,000'],
        ['모니터 라이트바 LED', '₩79,000'],
        ['알루미늄 노트북 스탠드', '₩64,000'],
      ];
      const customProducts = str(node, 'products', '')
        .split(';')
        .map((entry) => entry.split('|').map((s) => s.trim()))
        .filter((p) => p[0]);
      const products = customProducts.length >= 2 ? customProducts : fallbackProducts;
      const shown = products.slice(0, itemCount);
      const cols = isNarrow ? 2 : itemCount <= 3 ? itemCount : itemCount === 4 ? 2 : 3;
      return (
        <div className="flex h-full w-full flex-col gap-2.5 border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">{str(node, 'title', '인기 상품')}</span>
            <div>{renderSlot('toolbar')}</div>
          </div>
          <div
            className="grid flex-1 gap-2.5"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {shown.map(([n, p], idx) => (
              <div
                key={n}
                className="flex flex-col overflow-hidden rounded-lg border"
                style={{ borderColor: 'var(--bs-border)' }}
              >
                <div
                  className="relative flex flex-1 items-center justify-center overflow-hidden"
                  style={mutedStyle}
                >
                  <ProductVisualThumb name={n} index={idx} />
                </div>
                <div className="p-2 text-xs">
                  <div className="truncate font-semibold">{n}</div>
                  <div className="font-mono font-bold" style={{ color: 'var(--bs-accent)' }}>
                    {p}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'commerce-facet-sidebar':
      return (
        <div className="flex h-full w-full flex-col gap-3 border p-3.5 text-xs" style={cardStyle}>
          <div className="font-bold">{str(node, 'title', '상세 필터')}</div>
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold" style={{ color: 'var(--bs-text-muted)' }}>
              카테고리
            </div>
            {str(node, 'categories', '조명 · 데스크,키보드 · 입력장치,오디오')
              .split(',')
              .map((c) => c.trim())
              .filter(Boolean)
              .slice(0, 5)
              .map((c, i) => (
                <div key={c} className="flex items-center gap-2">
                  <span
                    className="h-3.5 w-3.5 rounded border"
                    style={i === 0 ? accentStyle : { borderColor: 'var(--bs-border)' }}
                  />
                  <span>{c}</span>
                </div>
              ))}
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-semibold" style={{ color: 'var(--bs-text-muted)' }}>
              가격대
            </div>
            <div className="h-1.5 rounded-full" style={mutedStyle}>
              <div
                className="h-full w-2/3 rounded-full"
                style={{ background: 'var(--bs-accent)' }}
              />
            </div>
          </div>
        </div>
      );

    case 'commerce-cart-summary':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-4 text-xs"
          style={cardStyle}
        >
          <div className="font-bold">{str(node, 'title', '주문 요약')}</div>
          <div className="space-y-2 border-y py-2.5" style={{ borderColor: 'var(--bs-border)' }}>
            <div className="flex justify-between">
              <span>상품 금액</span>
              <span className="font-mono">₩164,000</span>
            </div>
            <div className="flex justify-between">
              <span>배송비</span>
              <span className="font-mono" style={{ color: 'var(--bs-success)' }}>
                무료
              </span>
            </div>
            <div className="flex justify-between text-sm font-bold">
              <span>총 결제금액</span>
              <span className="font-mono">{str(node, 'total', '₩164,000')}</span>
            </div>
          </div>
          <div className="rounded py-2 text-center font-bold" style={accentStyle}>
            결제 진행하기
          </div>
        </div>
      );

    case 'commerce-checkout-payment':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-4 text-xs"
          style={cardStyle}
        >
          <div className="flex items-center gap-1.5 font-bold">
            <CreditCard className="h-4 w-4" /> {str(node, 'title', '결제 정보')}
          </div>
          <div className="space-y-2">
            <div className="rounded border px-3 py-2 font-mono" style={mutedStyle}>
              4242 •••• •••• 4242
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded border px-3 py-2 font-mono" style={mutedStyle}>
                12 / 29
              </div>
              <div className="rounded border px-3 py-2 font-mono" style={mutedStyle}>
                CVC 842
              </div>
            </div>
          </div>
          <div className="rounded py-2 text-center font-bold" style={accentStyle}>
            ₩164,000 결제하기
          </div>
        </div>
      );

    case 'commerce-review-breakdown':
      return (
        <div className="flex h-full w-full items-center gap-4 border p-3.5" style={cardStyle}>
          <div className="text-center">
            <div className="font-mono text-2xl font-extrabold">{str(node, 'score', '4.8')}</div>
            <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'total', '1,284 리뷰')}
            </div>
          </div>
          <div className="flex-1 space-y-1">
            {[82, 12, 4, 1, 1].map((w, i) => (
              <div key={i} className="flex items-center gap-2 text-[10px]">
                <span className="w-4 font-mono">{5 - i}★</span>
                <div className="h-2 flex-1 rounded-full" style={mutedStyle}>
                  <div className="h-full rounded-full bg-amber-400" style={{ width: `${w}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'fintech-balance-hero':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-4"
          style={
            node.variant === 'card-dark'
              ? {
                  background: '#111827',
                  color: '#f8fafc',
                  borderColor: '#1f2937',
                  borderRadius: 'var(--bs-radius-lg)',
                }
              : { ...cardStyle, borderRadius: 'var(--bs-radius-lg)' }
          }
        >
          <div>
            <div className="text-xs opacity-75">{str(node, 'label', '총 보유 자산')}</div>
            <div className="mt-1 font-mono text-2xl font-extrabold tracking-tight">
              {str(node, 'amount', '₩24,850,000')}
            </div>
            <div
              className="mt-0.5 font-mono text-[11px] font-semibold"
              style={{ color: 'var(--bs-success)' }}
            >
              {str(node, 'delta', '+₩420,000 (+1.7%)')}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg py-2 text-center text-xs font-bold" style={accentStyle}>
              송금하기
            </div>
            <div
              className="rounded-lg border py-2 text-center text-xs font-bold"
              style={{ borderColor: 'var(--bs-border)' }}
            >
              채우기
            </div>
          </div>
        </div>
      );

    case 'fintech-credit-card':
      return (
        <div
          className="flex h-full w-full flex-col justify-between p-4 text-white"
          style={{
            background:
              node.variant === 'accent'
                ? 'var(--bs-accent)'
                : 'linear-gradient(135deg, #18181b, #27272a)',
            borderRadius: '14px',
            boxShadow: 'var(--bs-shadow-md)',
          }}
        >
          <div className="flex items-center justify-between text-xs font-bold">
            <span>{str(node, 'cardBrand', 'NOVA BLACK')}</span>
            <span className="h-5 w-7 rounded bg-amber-300/80" />
          </div>
          <div className="font-mono text-sm tracking-widest">
            {str(node, 'number', '•••• •••• •••• 4829')}
          </div>
          <div className="flex justify-between font-mono text-[10px] opacity-80">
            <span>{str(node, 'holder', 'JIHYUN KIM')}</span>
            <span>EXP {str(node, 'expiry', '09/29')}</span>
          </div>
        </div>
      );

    case 'fintech-ticker':
      return (
        <div
          className="flex h-full w-full items-center justify-between border px-3 py-2"
          style={cardStyle}
        >
          <div className="min-w-0">
            <div className="font-mono text-xs font-extrabold">{str(node, 'symbol', 'NVDA')}</div>
            <div className="truncate text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'name', '')}
            </div>
          </div>
          <div className="text-right font-mono">
            <div className="text-xs font-bold">{str(node, 'price', '$142.80')}</div>
            <div
              className="text-[10px] font-semibold"
              style={{
                color: node.variant === 'down' ? 'var(--bs-destructive)' : 'var(--bs-success)',
              }}
            >
              {str(node, 'change', '+3.42%')}
            </div>
          </div>
        </div>
      );

    default: {
      // fintech-transactions
      const itemCount = Math.max(1, Math.min(8, Math.round(Number(node.props.itemCount ?? 4))));
      const txns = [
        ['스타벅스 성수점', '카페 · 13:20', '-₩6,500', false],
        ['월급 입금 (Acme)', '급여 · 어제', '+₩5,800,000', true],
        ['쿠팡 로켓배송', '쇼핑 · 11.24', '-₩42,900', false],
        ['카카오택시', '교통 · 11.23', '-₩14,200', false],
        ['배달의민족', '식비 · 11.22', '-₩26,800', false],
        ['넷플릭스 정기결제', '구독 · 11.20', '-₩17,000', false],
        ['예금 이자 입금', '금융 · 11.18', '+₩38,400', true],
        ['교보문고 광화문', '도서 · 11.15', '-₩32,000', false],
      ];
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border p-3.5" style={cardStyle}>
          <div className="mb-2 text-xs font-bold">{str(node, 'title', '최근 거래 내역')}</div>
          <div className="divide-y text-xs" style={{ borderColor: 'var(--bs-border)' }}>
            {txns.slice(0, itemCount).map(([name, meta, amt, plus]) => (
              <div key={String(name)} className="flex items-center justify-between py-2">
                <div>
                  <div className="font-semibold">{String(name)}</div>
                  <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                    {String(meta)}
                  </div>
                </div>
                <span
                  className="font-mono font-bold"
                  style={{ color: plus ? 'var(--bs-success)' : 'var(--bs-text)' }}
                >
                  {String(amt)}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }
  }
}
