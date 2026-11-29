import {
  AlertTriangle,
  ArrowRight,
  BatteryCharging,
  Building,
  Check,
  Copy,
  Cpu,
  Database,
  Eye,
  FileCheck2,
  Flame,
  GitCompare,
  Heart,
  HeartHandshake,
  KeyRound,
  Mic,
  PawPrint,
  PhoneOff,
  Radio,
  Scale,
  Sparkles,
  Trophy,
  Truck,
  Zap,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';
import type { SandboxNode } from '@/types/studio';
import type { RendererContext } from './CoreFamilyRenderers';

const str = (node: SandboxNode, key: string, fb: string) =>
  typeof node.props[key] === 'string' && (node.props[key] as string).trim()
    ? (node.props[key] as string)
    : fb;

const num = (node: SandboxNode, key: string, fb: number, min = 1, max = 12) => {
  const v = Number(node.props[key]);
  return Number.isFinite(v) ? Math.max(min, Math.min(max, Math.round(v))) : fb;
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

export function LifestyleAndAgentRenderer({ node, isPlayMode }: RendererContext): ReactNode {
  const [rsvpState, setRsvpState] = useState<'yes' | 'no'>('yes');
  const [donateAmt, setDonateAmt] = useState(1);
  const [revealed, setRevealed] = useState(false);

  switch (node.componentType) {
    // ================= F. AI AGENT & DEVELOPER PRO (8) =================
    case 'ai-workflow-canvas': {
      const stages = [
        { tag: 'TRIGGER', title: 'Webhook 수신', meta: 'Slack / API' },
        { tag: 'LLM', title: '의도 분류 · 추론', meta: 'Gemini 2.5 Pro' },
        { tag: 'TOOL', title: 'DB 조회 · 초안', meta: '3개 도구 연동' },
        { tag: 'OUTPUT', title: '자동 답변 발송', meta: '지연 1.1초' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <Cpu className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'title', '고객 문의 자동 분류 · 답변 에이전트 파이프라인')}
            </span>
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
              style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }}
            >
              ● {node.variant === 'draft' ? '편집 중' : '실행 중'}
            </span>
          </div>
          <div className="my-3 grid flex-1 grid-cols-2 items-center gap-2 @md:grid-cols-4">
            {stages.map((s, idx) => (
              <div
                key={s.tag}
                className="relative flex flex-col justify-between rounded-lg border p-3"
                style={idx === 1 ? { ...cardStyle, borderColor: 'var(--bs-accent)' } : mutedStyle}
              >
                <span className="font-mono text-[9px] font-extrabold" style={{ color: 'var(--bs-accent)' }}>
                  {s.tag}
                </span>
                <div className="mt-1.5 text-xs font-bold" style={{ color: 'var(--bs-text)' }}>
                  {s.title}
                </div>
                <div className="mt-1 font-mono text-[9.5px]">{s.meta}</div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
            <span>성공률 99.4% · 오늘 1,420회 실행</span>
            <span style={{ color: 'var(--bs-accent)' }}>+ 노드 추가</span>
          </div>
        </div>
      );
    }

    case 'ai-hitl-approval': {
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-4"
          style={{ ...cardStyle, borderColor: 'var(--bs-warning)' }}
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-extrabold" style={{ color: 'var(--bs-warning)' }}>
              <AlertTriangle className="h-4 w-4" /> 에이전트 실행 승인 필요 (HITL)
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              안전 가드레일
            </span>
          </div>
          <div className="my-2 space-y-1.5">
            <div className="text-xs font-bold">
              {str(node, 'action', '프로덕션 DB 마이그레이션 및 슬랙 공지 발송')}
            </div>
            <div className="rounded border px-2.5 py-1.5 font-mono text-[10.5px]" style={mutedStyle}>
              $ {str(node, 'tool', 'deploy_release(env="prod")')}
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" className="flex-1 rounded-md border py-1.5 text-xs font-semibold" style={mutedStyle}>
              거절 · 수정 지시
            </button>
            <button type="button" className="flex-1 py-1.5 text-xs font-bold" style={accentStyle}>
              승인 후 실행
            </button>
          </div>
        </div>
      );
    }

    case 'ai-rag-sources': {
      const count = num(node, 'itemCount', 4, 2, 6);
      const sources = [
        { name: '제품_매뉴얼_2026.pdf', chunks: '1,240 청크', status: '동기화됨' },
        { name: 'Notion 사내 위키 (84문서)', chunks: '3,810 청크', status: '동기화됨' },
        { name: 'https://docs.modu.design', chunks: '620 청크', status: '인덱싱 중' },
        { name: 'CS_FAQ_아카이브.csv', chunks: '980 청크', status: '동기화됨' },
        { name: '보안_컴플라이언스.pdf', chunks: '410 청크', status: '동기화됨' },
        { name: 'API_OpenAPI_Spec.json', chunks: '740 청크', status: '동기화됨' },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">{str(node, 'title', '연결된 지식 소스 (RAG)')}</span>
            <span className="rounded px-2 py-0.5 text-[10px] font-bold" style={accentStyle}>
              + 소스 연결
            </span>
          </div>
          <div className="mt-2.5 flex-1 space-y-1.5">
            {sources.map((s) => (
              <div key={s.name} className="flex items-center justify-between rounded border px-2.5 py-1.5 text-[11px]" style={mutedStyle}>
                <div className="min-w-0 truncate font-semibold" style={{ color: 'var(--bs-text)' }}>
                  {s.name}
                </div>
                <div className="flex shrink-0 items-center gap-2 font-mono text-[9.5px]">
                  <span>{s.chunks}</span>
                  <span style={{ color: s.status === '동기화됨' ? 'var(--bs-success)' : 'var(--bs-warning)' }}>
                    {s.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'ai-token-cost-meter': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">{str(node, 'title', '이번 달 LLM 토큰 · 비용')}</span>
            <span className="font-mono text-sm font-extrabold" style={{ color: 'var(--bs-accent)' }}>
              {str(node, 'totalCost', '$284.40')}
            </span>
          </div>
          <div className="my-2 grid grid-cols-2 gap-2 font-mono text-[10.5px]">
            <div className="rounded border p-2" style={mutedStyle}>
              <div>Input 토큰</div>
              <div className="mt-0.5 text-xs font-bold" style={{ color: 'var(--bs-text)' }}>
                31.2M
              </div>
            </div>
            <div className="rounded border p-2" style={mutedStyle}>
              <div>Output 토큰</div>
              <div className="mt-0.5 text-xs font-bold" style={{ color: 'var(--bs-text)' }}>
                11.6M
              </div>
            </div>
          </div>
          <div>
            <div className="flex justify-between font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              <span>{str(node, 'tokens', '42.8M tokens')}</span>
              <span>월 예산 $500 중 57%</span>
            </div>
            <div className="mt-1 h-2 w-full overflow-hidden rounded-full" style={{ background: 'var(--bs-surface-muted)' }}>
              <div className="h-full w-[57%] rounded-full" style={{ background: 'var(--bs-accent)' }} />
            </div>
          </div>
        </div>
      );
    }

    case 'ai-prompt-diff': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <GitCompare className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'title', '프롬프트 v2.1 vs v2.2 평가 결과')}
            </span>
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
              style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }}
            >
              {str(node, 'scoreGain', '+11.4% 정확도')}
            </span>
          </div>
          <div className="mt-2.5 grid flex-1 grid-cols-2 gap-2 font-mono text-[10px]">
            <div className="rounded-md border p-2.5" style={mutedStyle}>
              <div className="font-bold text-rose-500">- v2.1 (82.1%)</div>
              <p className="mt-1.5 leading-relaxed">
                고객 문의에 친절하게 답변하고 필요 시 문서를 요약해 주세요.
              </p>
            </div>
            <div className="rounded-md border p-2.5" style={{ ...cardStyle, borderColor: 'var(--bs-success)' }}>
              <div className="font-bold" style={{ color: 'var(--bs-success)' }}>
                + v2.2 (93.5%)
              </div>
              <p className="mt-1.5 leading-relaxed">
                RAG 출처 2건을 인용하고, JSON 스키마에 맞춰 3줄 요약과 실행 링크를 반환하세요.
              </p>
            </div>
          </div>
        </div>
      );
    }

    case 'ai-realtime-call': {
      return (
        <div className="flex h-full w-full flex-col items-center justify-between border p-5 text-center" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'persona', 'Clara · 실시간 AI 영어 튜터')}</div>
          <div className="my-3 flex flex-col items-center">
            <div
              className="flex h-24 w-24 items-center justify-center rounded-full border-4"
              style={{
                borderColor: 'var(--bs-accent)',
                background: 'var(--bs-surface-muted)',
              }}
            >
              <Sparkles className="h-9 w-9" style={{ color: 'var(--bs-accent)' }} />
            </div>
            <div className="mt-3 flex items-center gap-1">
              {[10, 22, 16, 28, 18, 24, 12].map((h, i) => (
                <span
                  key={i}
                  className="w-1 rounded-full"
                  style={{ height: `${h}px`, background: 'var(--bs-accent)' }}
                />
              ))}
            </div>
          </div>
          <p className="line-clamp-2 rounded-lg border px-3 py-2 text-[11px] leading-snug" style={mutedStyle}>
            {str(node, 'caption', '"Great job! Let’s practice ordering coffee naturally in a busy cafe."')}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full border" style={mutedStyle}>
              <Mic className="h-4 w-4" />
            </span>
            <span
              className="flex h-10 w-10 items-center justify-center rounded-full text-white"
              style={{ background: 'var(--bs-destructive)' }}
            >
              <PhoneOff className="h-4 w-4" />
            </span>
          </div>
        </div>
      );
    }

    case 'dev-env-vars-panel': {
      const count = num(node, 'itemCount', 4, 2, 6);
      const vars = [
        { k: 'DATABASE_URL', v: 'postgres://prod-ap-northeast-2...', env: 'Prod' },
        { k: 'STRIPE_WEBHOOK_SECRET', v: 'whsec_9a8f4c12...', env: 'Prod' },
        { k: 'GEMINI_API_KEY', v: 'AIzaSyD4k9...', env: 'All' },
        { k: 'REDIS_CACHE_TOKEN', v: 'rd_live_81b0...', env: 'Prod' },
        { k: 'NEXT_PUBLIC_APP_URL', v: 'https://app.modu.design', env: 'All' },
        { k: 'SENTRY_DSN', v: 'https://9a12@o45.ingest...', env: 'Staging' },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <KeyRound className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'title', '환경변수 및 시크릿 (.env)')}
            </span>
            <button
              type="button"
              onClick={() => isPlayMode && setRevealed((r) => !r)}
              className="flex items-center gap-1 rounded border px-2 py-0.5 text-[10px]"
              style={mutedStyle}
            >
              <Eye className="h-3 w-3" /> {revealed ? '숨기기' : '값 보기'}
            </button>
          </div>
          <div className="mt-2.5 flex-1 space-y-1.5 font-mono text-[10.5px]">
            {vars.map((item) => (
              <div key={item.k} className="flex items-center justify-between gap-2 rounded border px-2.5 py-1.5" style={mutedStyle}>
                <span className="truncate font-bold" style={{ color: 'var(--bs-text)' }}>
                  {item.k}
                </span>
                <span className="truncate opacity-75">{revealed ? item.v : '••••••••••••••••'}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'dev-schema-erd': {
      const tables = [
        { name: 'users', cols: ['PK id: uuid', 'email: text', 'plan: enum'] },
        { name: 'projects', cols: ['PK id: uuid', 'FK owner_id', 'schema_ver'] },
        { name: 'invoices', cols: ['PK id: uuid', 'FK user_id', 'amount_krw'] },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <Database className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'title', '프로덕션 DB 스키마 관계도 (ERD)')}
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              PostgreSQL 16
            </span>
          </div>
          <div className="mt-3 grid flex-1 grid-cols-3 gap-2.5 font-mono text-[10px]">
            {tables.map((t) => (
              <div key={t.name} className="overflow-hidden rounded-md border" style={{ borderColor: 'var(--bs-border)' }}>
                <div className="px-2.5 py-1.5 font-bold" style={accentStyle}>
                  {t.name}
                </div>
                <div className="space-y-1 p-2" style={{ background: 'var(--bs-surface-muted)' }}>
                  {t.cols.map((c) => (
                    <div key={c} className="truncate" style={{ color: 'var(--bs-text)' }}>
                      {c}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // ================= G. LIFESTYLE, SPECIAL DOMAINS & MOBILE NATIVE (14) =================
    case 'pet-profile-card': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl" style={accentStyle}>
              <PawPrint className="h-6 w-6" />
            </div>
            <div className="min-w-0">
              <div className="truncate text-sm font-extrabold">
                {str(node, 'petName', '콩이 (말티푸 · 3살)')}
              </div>
              <div className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                체중 {str(node, 'weight', '4.2kg')} · 중성화 완료 · 등록번호 인증
              </div>
            </div>
          </div>
          <div className="my-2 grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded-md border p-2" style={mutedStyle}>
              <div className="text-[9.5px]">다음 예방접종</div>
              <div className="mt-0.5 font-bold" style={{ color: 'var(--bs-accent)' }}>
                {str(node, 'nextVaccine', '심장사상충 · D-4')}
              </div>
            </div>
            <div className="rounded-md border p-2" style={mutedStyle}>
              <div className="text-[9.5px]">최근 진료</div>
              <div className="mt-0.5 font-bold" style={{ color: 'var(--bs-text)' }}>
                종합검진 정상
              </div>
            </div>
          </div>
          <button type="button" className="w-full py-1.5 text-xs font-bold" style={accentStyle}>
            건강 수첩 · 접종 기록 보기
          </button>
        </div>
      );
    }

    case 'pet-care-booking': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="rounded-full px-2 py-0.5 text-[9.5px] font-bold" style={mutedStyle}>
                {node.variant === 'hotel' ? '프리미엄 펫 호텔' : '펫 미용 · 스파'}
              </span>
              <div className="mt-1.5 text-xs font-extrabold">
                {str(node, 'title', '포우케어 가위컷 + 탄산스파 패키지')}
              </div>
            </div>
            <div className="font-mono text-sm font-extrabold" style={{ color: 'var(--bs-accent)' }}>
              {str(node, 'price', '₩65,000~')}
            </div>
          </div>
          <div className="my-2 rounded-md border px-2.5 py-2 text-[10.5px]" style={mutedStyle}>
            {str(node, 'meta', '★ 4.97 · 24시간 CCTV · 도어투도어 픽업')}
          </div>
          <button type="button" className="w-full py-2 text-xs font-bold" style={accentStyle}>
            날짜 · 미용사 선택하고 예약
          </button>
        </div>
      );
    }

    case 'legal-lawyer-card': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg" style={mutedStyle}>
              <Scale className="h-5 w-5" style={{ color: 'var(--bs-accent)' }} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-sm font-extrabold">
                  {str(node, 'advisorName', '정민수 대표 변호사')}
                </span>
                <span className="font-mono text-[10px] font-bold" style={{ color: 'var(--bs-success)' }}>
                  해결 340건+
                </span>
              </div>
              <div className="mt-0.5 text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'specialty', '기업법무 · 스타트업 투자 · 지식재산권')}
              </div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t pt-2.5" style={{ borderColor: 'var(--bs-border)' }}>
            <span className="font-mono text-xs font-bold">{str(node, 'fee', '15분 전화상담 ₩30,000')}</span>
            <button type="button" className="px-3.5 py-1.5 text-xs font-bold" style={accentStyle}>
              상담 예약
            </button>
          </div>
        </div>
      );
    }

    case 'legal-case-progress': {
      const stages = ['접수 완료', '서류 검토', '심사/신고', '최종 완료'];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="truncate text-xs font-bold">
              {str(node, 'title', '법인 종합소득세 · 경정청구 진행 현황')}
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'caseNo', 'CASE-2026-884')}
            </span>
          </div>
          <div className="my-2.5 grid grid-cols-4 gap-1.5 text-center text-[10px] font-bold">
            {stages.map((st, idx) => (
              <div key={st} className="rounded-md border py-2" style={idx <= 1 ? accentStyle : mutedStyle}>
                {idx <= 1 ? '✓ ' : ''}
                {st}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between rounded-md border px-3 py-1.5 text-[10.5px]" style={mutedStyle}>
            <span>제출 필요: 사업자등록증 사본 · 최근 3개월 원장</span>
            <span className="font-bold" style={{ color: 'var(--bs-accent)' }}>
              업로드
            </span>
          </div>
        </div>
      );
    }

    case 'wedding-invitation-hero': {
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-between border p-6 text-center"
          style={cardStyle}
        >
          <span className="font-mono text-[10px] tracking-[0.22em]" style={{ color: 'var(--bs-accent)' }}>
            {str(node, 'eyebrow', 'WEDDING INVITATION')}
          </span>
          <div
            className="my-3 flex w-full flex-1 flex-col items-center justify-center rounded-xl border p-4"
            style={mutedStyle}
          >
            <Heart className="h-6 w-6" style={{ color: 'var(--bs-accent)' }} />
            <div
              className="mt-3 text-xl font-bold tracking-tight"
              style={{ color: 'var(--bs-text)', fontFamily: 'var(--bs-font-heading)' }}
            >
              {str(node, 'couple', '김지훈  &  이서아')}
            </div>
            <p className="mt-2 text-[11px] leading-relaxed">
              두 사람이 사랑으로 하나 되어 새로운 시작을 약속합니다.
            </p>
          </div>
          <div className="space-y-0.5 text-xs">
            <div className="font-bold">{str(node, 'date', '2026년 12월 19일 토요일 오후 1시')}</div>
            <div className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'venue', '더채플앳청담 6층 커티지홀')}
            </div>
          </div>
        </div>
      );
    }

    case 'wedding-rsvp-account': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="text-center text-xs font-bold">
            {str(node, 'title', '참석 의사 전달 & 마음 전하실 곳')}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => isPlayMode && setRsvpState('yes')}
              className="rounded-md border py-2 text-xs font-bold"
              style={rsvpState === 'yes' ? accentStyle : mutedStyle}
            >
              ✓ 참석합니다
            </button>
            <button
              type="button"
              onClick={() => isPlayMode && setRsvpState('no')}
              className="rounded-md border py-2 text-xs font-bold"
              style={rsvpState === 'no' ? accentStyle : mutedStyle}
            >
              마음만 전합니다
            </button>
          </div>
          <div className="my-2 space-y-1.5 text-[10.5px]">
            <div className="flex items-center justify-between rounded border px-2.5 py-1.5" style={mutedStyle}>
              <span>신랑측 · 카카오뱅크 3333-01-••••••</span>
              <Copy className="h-3 w-3" />
            </div>
            <div className="flex items-center justify-between rounded border px-2.5 py-1.5" style={mutedStyle}>
              <span>신부측 · 신한은행 110-421-••••••</span>
              <Copy className="h-3 w-3" />
            </div>
          </div>
          <button type="button" className="w-full py-2 text-xs font-bold" style={accentStyle}>
            {str(node, 'cta', '참석 여부 전달하기')}
          </button>
        </div>
      );
    }

    case 'mobility-ev-charger': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <BatteryCharging className="h-4 w-4" style={{ color: 'var(--bs-success)' }} />
              {str(node, 'stationName', '성수 E-Pit 초급속 스테이션')}
            </span>
            <span className="font-mono text-xs font-extrabold" style={{ color: 'var(--bs-success)' }}>
              {str(node, 'battery', '78%')}
            </span>
          </div>
          <div className="my-2 grid grid-cols-3 gap-2 text-center font-mono text-[10.5px]">
            <div className="rounded-md border p-2" style={mutedStyle}>
              <div>주행 가능</div>
              <div className="mt-0.5 text-xs font-extrabold" style={{ color: 'var(--bs-text)' }}>
                {str(node, 'range', '362km')}
              </div>
            </div>
            <div className="rounded-md border p-2" style={mutedStyle}>
              <div>초급속 350kW</div>
              <div className="mt-0.5 text-xs font-extrabold" style={{ color: 'var(--bs-success)' }}>
                3 / 4대 가능
              </div>
            </div>
            <div className="rounded-md border p-2" style={mutedStyle}>
              <div>예상 완료</div>
              <div className="mt-0.5 text-xs font-extrabold" style={{ color: 'var(--bs-text)' }}>
                14분 후
              </div>
            </div>
          </div>
          <button type="button" className="flex w-full items-center justify-center gap-1.5 py-2 text-xs font-bold" style={accentStyle}>
            <Zap className="h-3.5 w-3.5" /> 충전기 예약 · 길안내 시작
          </button>
        </div>
      );
    }

    case 'logistics-fleet-monitor': {
      const count = num(node, 'itemCount', 4, 2, 6);
      const vehicles = [
        { code: 'TRK-104', route: '김포 허브 → 성수', load: '86%', eta: '14:20', ok: true },
        { code: 'TRK-209', route: '용인 센터 → 강남', load: '94%', eta: '14:35', ok: true },
        { code: 'TRK-318', route: '인천 항만 → 판교', load: '72%', eta: '+12분 지연', ok: false },
        { code: 'TRK-402', route: '남양주 → 잠실', load: '64%', eta: '14:50', ok: true },
        { code: 'TRK-511', route: '화성 → 수원', load: '80%', eta: '15:05', ok: true },
        { code: 'TRK-607', route: '평택 → 천안', load: '91%', eta: '15:20', ok: true },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <Truck className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'title', '수도권 콜드체인 배송 차량 관제')}
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-success)' }}>
              운행 중 24대
            </span>
          </div>
          <div className="mt-2.5 flex-1 space-y-1.5 text-[11px]">
            {vehicles.map((v) => (
              <div key={v.code} className="flex items-center justify-between rounded border px-2.5 py-1.5" style={mutedStyle}>
                <span className="font-mono font-bold" style={{ color: 'var(--bs-text)' }}>
                  {v.code}
                </span>
                <span className="truncate">{v.route}</span>
                <span className="font-mono text-[10px]">적재 {v.load}</span>
                <span className="font-mono text-[10px] font-bold" style={{ color: v.ok ? 'var(--bs-success)' : 'var(--bs-warning)' }}>
                  {v.eta}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'gaming-tournament-bracket': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-extrabold">
              <Trophy className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'title', 'NEXUS CHAMPIONS CUP 2026 · 플레이오프')}
            </span>
            <span className="rounded px-2 py-0.5 font-mono text-[9.5px] font-bold" style={accentStyle}>
              총상금 ₩1억
            </span>
          </div>
          <div className="mt-3 grid flex-1 grid-cols-3 items-center gap-3 font-mono text-[10.5px]">
            <div className="space-y-2">
              <div className="rounded border p-2" style={mutedStyle}>
                <div className="flex justify-between font-bold" style={{ color: 'var(--bs-text)' }}>
                  <span>T1 ACADEMY</span>
                  <span style={{ color: 'var(--bs-accent)' }}>2</span>
                </div>
                <div className="mt-1 flex justify-between opacity-65">
                  <span>NOVA FIVE</span>
                  <span>1</span>
                </div>
              </div>
              <div className="rounded border p-2" style={mutedStyle}>
                <div className="flex justify-between opacity-65">
                  <span>GEN.G PRO</span>
                  <span>0</span>
                </div>
                <div className="mt-1 flex justify-between font-bold" style={{ color: 'var(--bs-text)' }}>
                  <span>DRX PULSE</span>
                  <span style={{ color: 'var(--bs-accent)' }}>2</span>
                </div>
              </div>
            </div>
            <div className="rounded-lg border p-3" style={{ ...cardStyle, borderColor: 'var(--bs-accent)' }}>
              <div className="text-[9.5px] font-bold" style={{ color: 'var(--bs-accent)' }}>
                ● LIVE 결승전
              </div>
              <div className="mt-1.5 flex justify-between text-xs font-extrabold">
                <span>T1 ACADEMY</span>
                <span>2</span>
              </div>
              <div className="mt-1 flex justify-between text-xs font-extrabold">
                <span>DRX PULSE</span>
                <span>2</span>
              </div>
            </div>
            <div className="flex flex-col items-center justify-center rounded-lg border p-3 text-center" style={mutedStyle}>
              <Trophy className="h-6 w-6" style={{ color: 'var(--bs-warning)' }} />
              <div className="mt-1.5 text-[10px] font-bold" style={{ color: 'var(--bs-text)' }}>
                GRAND FINAL
              </div>
              <div className="text-[9.5px]">5세트 진행 중</div>
            </div>
          </div>
        </div>
      );
    }

    case 'gaming-stream-overlay': {
      return (
        <div className="grid h-full w-full grid-cols-12 overflow-hidden border" style={cardStyle}>
          <div
            className="col-span-8 flex flex-col justify-between p-4 text-white"
            style={{ background: 'linear-gradient(135deg, #0b1120 0%, #111827 65%, #064e3b 100%)' }}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1 rounded bg-rose-600 px-2 py-0.5 text-[10px] font-bold">
                <Radio className="h-3 w-3" /> LIVE · 48.2K
              </span>
              <span className="font-mono text-[10px] opacity-80">{str(node, 'channel', 'NEXUS_TV')}</span>
            </div>
            <div className="text-sm font-extrabold">
              {str(node, 'title', '[LIVE] 결승전 실시간 중계 & 시청자 참여 이벤트')}
            </div>
          </div>
          <div className="col-span-4 flex flex-col justify-between border-l p-3" style={{ borderColor: 'var(--bs-border)' }}>
            <div className="text-[11px] font-bold">실시간 후원 채팅</div>
            <div className="my-2 flex-1 space-y-1.5 text-[10px]">
              <div className="rounded p-1.5 font-bold" style={accentStyle}>
                ★ ₩10,000 후원 · "5세트 역전 가자!!"
              </div>
              <div className="rounded p-1.5" style={mutedStyle}>
                플레이어99: 방금 한타 진짜 미쳤다
              </div>
              <div className="rounded p-1.5" style={mutedStyle}>
                서폿장인: 해설 퀄리티 최고네요
              </div>
            </div>
            <div className="rounded border px-2 py-1 text-[10px]" style={mutedStyle}>
              채팅 또는 후원 입력...
            </div>
          </div>
        </div>
      );
    }

    case 'ngo-donation-campaign': {
      const amts = ['₩10,000', '₩30,000', '₩50,000', '직접입력'];
      const pct = Number(node.props.percent ?? 86);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <HeartHandshake className="h-4 w-4 shrink-0" style={{ color: 'var(--bs-accent)' }} />
              <span className="text-xs font-extrabold">{str(node, 'title', '도심 숲 10,000그루 심기 프로젝트')}</span>
            </div>
            <span className="font-mono text-xs font-extrabold" style={{ color: 'var(--bs-accent)' }}>
              {pct}%
            </span>
          </div>
          <div>
            <div className="flex justify-between font-mono text-[11px]">
              <strong style={{ color: 'var(--bs-text)' }}>{str(node, 'raised', '₩42,800,000')}</strong>
              <span style={{ color: 'var(--bs-text-muted)' }}>1,482명 참여</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full" style={{ background: 'var(--bs-surface-muted)' }}>
              <div className="h-full rounded-full" style={{ width: `${pct}%`, background: 'var(--bs-accent)' }} />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {amts.map((a, i) => (
              <button
                key={a}
                type="button"
                onClick={() => isPlayMode && setDonateAmt(i)}
                className="rounded border py-1 text-[10px] font-bold"
                style={i === donateAmt ? accentStyle : mutedStyle}
              >
                {a}
              </button>
            ))}
          </div>
          <button type="button" className="w-full py-2 text-xs font-bold" style={accentStyle}>
            {str(node, 'cta', '따뜻한 마음 보태기')}
          </button>
        </div>
      );
    }

    case 'public-service-status': {
      const count = num(node, 'itemCount', 4, 2, 6);
      const rows = (
        node.variant === 'academic'
          ? [
              { id: 'AC-2026-01', title: '2026학년도 2학기 성적 증명서 발급', status: '발급 가능' },
              { id: 'AC-2026-02', title: '전공 심화 수강 정정 신청', status: '승인 완료' },
              { id: 'AC-2026-03', title: '장학금 서류 제출 확인', status: '검토 중' },
              { id: 'AC-2026-04', title: '도서관 열람실 좌석 예약', status: '이용 중' },
            ]
          : [
              { id: 'CV-2026-841', title: '주민등록등본 온라인 전자 발급', status: '발급 완료' },
              { id: 'CV-2026-812', title: '소상공인 지원금 온라인 신청', status: '심사 중' },
              { id: 'CV-2026-795', title: '지방세 납세 증명서 발급', status: '발급 완료' },
              { id: 'CV-2026-740', title: '생활 불편 민원 처리 요청', status: '담당 배정' },
            ]
      ).slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <Building className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'title', '나의 온라인 민원 · 증명서 발급 현황')}
            </span>
            <FileCheck2 className="h-4 w-4" style={{ color: 'var(--bs-success)' }} />
          </div>
          <div className="mt-2.5 flex-1 space-y-1.5 text-[11px]">
            {rows.map((r) => (
              <div key={r.id} className="flex items-center justify-between gap-2 rounded border px-2.5 py-1.5" style={mutedStyle}>
                <span className="font-mono text-[9.5px]">{r.id}</span>
                <span className="min-w-0 flex-1 truncate font-semibold" style={{ color: 'var(--bs-text)' }}>
                  {r.title}
                </span>
                <span className="shrink-0 font-bold" style={{ color: 'var(--bs-accent)' }}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'mobile-onboarding-card': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-5 text-center" style={cardStyle}>
          <div className="flex justify-end text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
            건너뛰기
          </div>
          <div
            className="my-3 flex flex-1 flex-col items-center justify-center rounded-2xl border p-5"
            style={mutedStyle}
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl" style={accentStyle}>
              <Sparkles className="h-8 w-8" />
            </div>
            <div className="mt-4 text-base font-extrabold leading-snug" style={{ color: 'var(--bs-text)' }}>
              {str(node, 'title', '매일 5분, 나만의 루틴이 습관이 됩니다')}
            </div>
            <p className="mt-2 text-xs leading-relaxed">
              {str(node, 'subtitle', '알림과 스트릭 보상으로 작심삼일 없이 목표를 완주해 보세요.')}
            </p>
          </div>
          <div className="space-y-3">
            <div className="flex justify-center gap-1.5">
              <span className="h-1.5 w-6 rounded-full" style={{ background: 'var(--bs-accent)' }} />
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--bs-border)' }} />
              <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--bs-border)' }} />
            </div>
            <button type="button" className="flex w-full items-center justify-center gap-1 py-2.5 text-xs font-bold" style={accentStyle}>
              <span>{str(node, 'cta', '다음으로 →')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      );
    }

    case 'mobile-habit-grid': {
      const count = num(node, 'itemCount', 4, 2, 6);
      const habits = [
        { name: '물 2L 마시기', days: [1, 1, 1, 1, 1, 0, 1] },
        { name: '아침 20분 러닝', days: [1, 0, 1, 1, 1, 1, 0] },
        { name: '독서 30페이지', days: [1, 1, 1, 0, 1, 1, 1] },
        { name: '영어 단어 20개', days: [1, 1, 0, 1, 1, 1, 1] },
        { name: '명상 10분', days: [1, 1, 1, 1, 0, 1, 1] },
        { name: '감사 일기 쓰기', days: [1, 0, 1, 1, 1, 0, 1] },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">{str(node, 'title', '오늘의 데일리 루틴 (4/5 완료)')}</span>
            <span className="flex items-center gap-0.5 font-mono text-[10.5px] font-extrabold" style={{ color: 'var(--bs-accent)' }}>
              <Flame className="h-3.5 w-3.5" /> 14일
            </span>
          </div>
          <div className="mt-2.5 flex-1 space-y-2">
            {habits.map((h) => (
              <div key={h.name} className="flex items-center justify-between gap-2 text-[11px]">
                <span className="min-w-0 flex-1 truncate font-semibold">{h.name}</span>
                <div className="flex shrink-0 gap-1">
                  {h.days.map((done, i) => (
                    <span
                      key={i}
                      className="flex h-5 w-5 items-center justify-center rounded-full border text-[9px]"
                      style={done ? accentStyle : mutedStyle}
                    >
                      {done ? <Check className="h-2.5 w-2.5" /> : ''}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    default:
      return (
        <div className="flex h-full w-full items-center justify-center border p-3 text-xs" style={cardStyle}>
          미등록 블록 ({node.componentType})
        </div>
      );
  }
}
