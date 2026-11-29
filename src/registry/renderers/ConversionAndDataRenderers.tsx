import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  Copy,
  Gift,
  Globe,
  KeyRound,
  Lock,
  Mail,
  MapPin,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tag,
  TrendingUp,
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

export function ConversionAndDataRenderer({ node, isPlayMode }: RendererContext): ReactNode {
  const [sliderVal, setSliderVal] = useState(12);
  const [checkedSet, setCheckedSet] = useState<Set<number>>(() => new Set([0, 1, 2]));
  const [stepIdx, setStepIdx] = useState(node.variant === 'step-2' ? 1 : 0);

  const toggleCheck = (idx: number) => {
    if (!isPlayMode) return;
    setCheckedSet((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  switch (node.componentType) {
    // ================= A. MARKETING & CONVERSION (10) =================
    case 'mkt-marquee-strip': {
      const raw = str(
        node,
        'items',
        '99.98% SLA 보장,실시간 AI 동기화,WCAG AA 접근성,1초 원클릭 배포,50,000+ 팀 신뢰',
      );
      const items = raw
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const isBold = node.variant === 'bold-banner';
      return (
        <div
          className="flex h-full w-full items-center gap-3 overflow-hidden border px-4"
          style={
            isBold
              ? {
                  ...accentStyle,
                  borderColor: 'var(--bs-accent)',
                  borderRadius: 'var(--bs-radius-md)',
                }
              : cardStyle
          }
        >
          <div className="flex w-full items-center justify-around gap-4 overflow-hidden">
            {items.map((item, idx) => (
              <div key={idx} className="flex shrink-0 items-center gap-2 text-xs font-bold">
                <Sparkles
                  className="h-3.5 w-3.5 shrink-0"
                  style={{ color: isBold ? 'var(--bs-accent-fg)' : 'var(--bs-accent)' }}
                />
                <span className="whitespace-nowrap">{item}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'mkt-pricing-calculator': {
      const unitPrice = Number(node.props.unitPrice ?? 19000) || 19000;
      const monthly = sliderVal * unitPrice;
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-sm font-bold">{str(node, 'title', '우리 팀 예상 요금 계산기')}</div>
              <div className="mt-0.5 text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                연간 결제 시 20% 자동 할인 적용
              </div>
            </div>
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
              style={mutedStyle}
            >
              {node.variant === 'usage' ? '종량제' : '좌석제'}
            </span>
          </div>

          <div className="my-3 rounded-lg border p-3" style={mutedStyle}>
            <div className="flex items-center justify-between text-xs font-semibold">
              <span style={{ color: 'var(--bs-text)' }}>{str(node, 'unitLabel', '팀원 수')}</span>
              <span className="font-mono text-sm font-bold" style={{ color: 'var(--bs-accent)' }}>
                {sliderVal} {node.variant === 'usage' ? '만 건' : '명'}
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={100}
              value={sliderVal}
              onChange={(e) => {
                if (isPlayMode) setSliderVal(Number(e.target.value));
              }}
              aria-label="수량 조절"
              className="mt-2 w-full accent-[var(--bs-accent)]"
            />
            <div className="mt-1 flex justify-between font-mono text-[10px]">
              <span>2</span>
              <span>25</span>
              <span>50</span>
              <span>100+</span>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                예상 월 구독료
              </div>
              <div className="font-mono text-xl font-extrabold tabular-nums">
                ₩{monthly.toLocaleString('ko-KR')}
                <span className="ml-1 text-xs font-medium" style={{ color: 'var(--bs-text-muted)' }}>
                  /월
                </span>
              </div>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold"
              style={accentStyle}
            >
              <span>{str(node, 'cta', '맞춤 견적서 받기')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      );
    }

    case 'mkt-team-grid': {
      const count = num(node, 'itemCount', 4, 2, 6);
      const members = [
        { name: '김서연', role: 'Head of Design', bio: '전 토스·라인 디자인 시스템 리드', init: 'SY' },
        { name: '박준혁', role: 'CTO · Co-Founder', bio: '분산 클라우드 및 AI 엔진 아키텍트', init: 'JH' },
        { name: '이하은', role: 'Product Lead', bio: 'B2B SaaS 그로스 · 전환율 전략 총괄', init: 'HE' },
        { name: '최민재', role: 'Staff Engineer', bio: '프론트엔드 렌더링 엔진 및 성능 최적화', init: 'MJ' },
        { name: '정유나', role: 'UX Researcher', bio: '사용자 리서치 및 접근성 표준 수립', init: 'YN' },
        { name: '한도윤', role: 'AI Specialist', bio: '멀티모달 에이전트 파이프라인 설계', init: 'DY' },
      ].slice(0, count);
      const cols = node.bounds.width <= 480 ? 2 : Math.min(4, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div className="text-sm font-bold">{str(node, 'heading', '함께 만드는 전문가 팀')}</div>
            <span className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
              {count}명의 리드 멤버
            </span>
          </div>
          <div
            className="mt-3 grid flex-1 gap-2.5"
            style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
          >
            {members.map((m) => (
              <div
                key={m.name}
                className="flex flex-col justify-between rounded-lg border p-3"
                style={mutedStyle}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold"
                    style={accentStyle}
                  >
                    {m.init}
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold" style={{ color: 'var(--bs-text)' }}>
                      {m.name}
                    </div>
                    <div className="truncate text-[10px]" style={{ color: 'var(--bs-accent)' }}>
                      {m.role}
                    </div>
                  </div>
                </div>
                <p className="mt-2 line-clamp-2 text-[10.5px] leading-snug">{m.bio}</p>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'mkt-press-badges': {
      const awards = [
        { outlet: 'Product Hunt', quote: '#1 Product of the Day' },
        { outlet: 'Red Dot Design', quote: 'Interface Winner 2026' },
        { outlet: 'TechCrunch', quote: '"디자인-코드 격차를 줄인 도구"' },
        { outlet: '아웃스탠딩', quote: '"실무팀의 필수 워크플로우"' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border px-4 py-3" style={cardStyle}>
          <div className="text-center text-[11px] font-semibold" style={{ color: 'var(--bs-text-muted)' }}>
            {str(node, 'heading', '주요 언론과 디자인 어워드가 주목한 프로덕트')}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 @md:grid-cols-4">
            {awards.map((a) => (
              <div
                key={a.outlet}
                className="flex items-center gap-2 rounded-md border px-2.5 py-2"
                style={mutedStyle}
              >
                <Award className="h-4 w-4 shrink-0" style={{ color: 'var(--bs-accent)' }} />
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-bold" style={{ color: 'var(--bs-text)' }}>
                    {a.outlet}
                  </div>
                  <div className="truncate text-[9.5px]">{a.quote}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'mkt-app-download-banner': {
      const isAcc = node.variant === 'accent';
      return (
        <div
          className="flex h-full w-full items-center justify-between gap-4 border p-5"
          style={
            isAcc
              ? { ...accentStyle, borderColor: 'var(--bs-accent)', borderRadius: 'var(--bs-radius-lg)' }
              : cardStyle
          }
        >
          <div className="min-w-0 flex-1 space-y-2">
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold"
              style={
                isAcc
                  ? { background: 'rgba(255,255,255,0.18)', color: 'var(--bs-accent-fg)' }
                  : mutedStyle
              }
            >
              <Smartphone className="h-3 w-3" />
              {str(node, 'rating', '4.9 ★ (18,400+ 리뷰)')}
            </span>
            <div className="text-base font-extrabold leading-tight">
              {str(node, 'title', '모바일 앱에서 더 빠르게 이용해 보세요')}
            </div>
            <p className="text-xs opacity-80">
              {str(node, 'subtitle', '실시간 푸시 알림과 원터치 간편 예약을 언제 어디서나.')}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span
                className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[11px] font-bold"
                style={isAcc ? { background: '#0f172a', color: '#fff', borderColor: 'transparent' } : accentStyle}
              >
                App Store
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-[11px] font-bold"
                style={isAcc ? { background: 'rgba(255,255,255,0.14)', borderColor: 'rgba(255,255,255,0.3)' } : mutedStyle}
              >
                Google Play
              </span>
            </div>
          </div>
          <div
            className="hidden shrink-0 flex-col items-center gap-1.5 rounded-xl border p-3 @md:flex"
            style={{ background: '#ffffff', borderColor: 'var(--bs-border)', color: '#0f172a' }}
          >
            <QrCode className="h-14 w-14" />
            <span className="font-mono text-[9.5px] font-semibold">QR 스캔 설치</span>
          </div>
        </div>
      );
    }

    case 'mkt-referral-card': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start gap-2.5">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
              style={accentStyle}
            >
              <Gift className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold leading-snug">
                {str(node, 'title', '친구를 초대하고 ₩10,000 크레딧을 함께 받으세요')}
              </div>
              <div className="mt-0.5 text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                현재 3 / 5명 초대 완료 · 다음 보너스까지 2명 남음
              </div>
            </div>
          </div>
          <div className="my-2 h-2 w-full overflow-hidden rounded-full" style={{ background: 'var(--bs-surface-muted)' }}>
            <div className="h-full w-3/5 rounded-full" style={{ background: 'var(--bs-accent)' }} />
          </div>
          <div className="flex items-center gap-2">
            <div
              className="flex flex-1 items-center justify-between rounded-md border px-2.5 py-1.5 font-mono text-[11px] font-semibold"
              style={mutedStyle}
            >
              <span className="truncate">{str(node, 'code', 'MODU-FRIEND-2026')}</span>
              <Copy className="h-3.5 w-3.5 shrink-0" />
            </div>
            <button type="button" className="shrink-0 px-3 py-1.5 text-[11px] font-bold" style={accentStyle}>
              {str(node, 'cta', '초대 링크 복사')}
            </button>
          </div>
        </div>
      );
    }

    case 'mkt-brand-timeline': {
      const count = num(node, 'itemCount', 4, 2, 6);
      const steps = [
        { year: '2023', title: '브랜드 설립 & 시드 투자', desc: '첫 번째 프로토타입 출시' },
        { year: '2024', title: '10,000팀 돌파', desc: '디자인 시스템 자동화 엔진 공개' },
        { year: '2025', title: '글로벌 어워드 수상', desc: '엔터프라이즈 멀티 워크스페이스 확장' },
        { year: '2026', title: 'AI 네이티브 v2.0', desc: '멀티모달 스펙 · 실시간 코드 변환 완성' },
        { year: '2027', title: '글로벌 50만 유저', desc: '아시아 · 북미 파트너십 확대' },
        { year: '2028', title: '오픈 에코시스템', desc: '커뮤니티 플러그인 마켓 런칭' },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="text-sm font-bold">{str(node, 'heading', '우리의 성장 발자취')}</div>
          <div
            className="mt-3 grid flex-1 gap-2.5"
            style={{ gridTemplateColumns: `repeat(${Math.min(4, count)}, minmax(0, 1fr))` }}
          >
            {steps.map((st, idx) => (
              <div
                key={st.year}
                className="flex flex-col justify-between rounded-lg border p-2.5"
                style={mutedStyle}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-extrabold" style={{ color: 'var(--bs-accent)' }}>
                    {st.year}
                  </span>
                  <span className="font-mono text-[9.5px] opacity-65">0{idx + 1}</span>
                </div>
                <div className="mt-2">
                  <div className="text-xs font-bold" style={{ color: 'var(--bs-text)' }}>
                    {st.title}
                  </div>
                  <div className="mt-0.5 text-[10px] leading-snug">{st.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'mkt-newsletter-hero': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-5" style={cardStyle}>
          <div className="flex items-center gap-2 text-[11px] font-semibold" style={{ color: 'var(--bs-accent)' }}>
            <Mail className="h-3.5 w-3.5" />
            <span>{str(node, 'meta', '54,200명 구독 중 · 스팸 없음 · 언제든 해지')}</span>
          </div>
          <div className="my-2 text-base font-extrabold leading-snug">
            {str(node, 'title', '매주 화요일 아침, 엄선된 프로덕트 인사이트를 보내드립니다')}
          </div>
          <div className="flex gap-2">
            <div
              className="flex h-9 flex-1 items-center rounded-md border px-3 text-xs"
              style={mutedStyle}
            >
              name@company.com
            </div>
            <button type="button" className="h-9 shrink-0 px-4 text-xs font-bold" style={accentStyle}>
              {str(node, 'cta', '무료 구독하기')}
            </button>
          </div>
        </div>
      );
    }

    case 'mkt-announcement-modal': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
              style={accentStyle}
            >
              <Tag className="h-3 w-3" />
              {str(node, 'badge', 'LIMITED OFFER · 30% OFF')}
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-warning)' }}>
              D-03 마감
            </span>
          </div>
          <div className="my-2">
            <div className="text-sm font-extrabold leading-snug">
              {str(node, 'title', '연간 플랜 전환 시 3개월 무료 혜택')}
            </div>
            <p className="mt-1 text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
              결제 단계에서 아래 프로모션 코드를 입력하면 즉시 할인이 적용됩니다.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div
              className="rounded-md border border-dashed px-3 py-1.5 font-mono text-xs font-bold"
              style={{ borderColor: 'var(--bs-accent)', color: 'var(--bs-accent)' }}
            >
              {str(node, 'code', 'ANNUAL30')}
            </div>
            <button type="button" className="flex-1 py-1.5 text-xs font-bold" style={accentStyle}>
              {str(node, 'cta', '혜택 바로 적용')}
            </button>
          </div>
        </div>
      );
    }

    case 'mkt-trust-guarantees': {
      const items = str(
        node,
        'items',
        '14일 100% 환불 보장,SOC2 엔터프라이즈 보안,당일 출고 · 무료 배송,365일 실시간 전담 지원',
      )
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 4);
      return (
        <div
          className="grid h-full w-full grid-cols-2 items-center gap-2.5 border p-3 @md:grid-cols-4"
          style={cardStyle}
        >
          {items.map((label, idx) => (
            <div key={idx} className="flex items-center gap-2 rounded-md border px-2.5 py-2" style={mutedStyle}>
              <ShieldCheck className="h-4 w-4 shrink-0" style={{ color: 'var(--bs-success)' }} />
              <span className="truncate text-[11px] font-semibold" style={{ color: 'var(--bs-text)' }}>
                {label}
              </span>
            </div>
          ))}
        </div>
      );
    }

    // ================= B. ADVANCED CHARTS & ANALYTICS (8) =================
    case 'chart-cohort-matrix': {
      const rows = [
        { label: '10월 4주', vals: [100, 68, 54, 49, 44, 41] },
        { label: '11월 1주', vals: [100, 72, 61, 55, 51, null] },
        { label: '11월 2주', vals: [100, 74, 63, 58, null, null] },
        { label: '11월 3주', vals: [100, 79, 67, null, null, null] },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold">{str(node, 'title', '신규 유저 코호트 리텐션 (%)')}</div>
              <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'subtitle', '최근 5주 가입자 기준')}
              </div>
            </div>
            <span className="font-mono text-[10px] font-bold" style={{ color: 'var(--bs-success)' }}>
              W4 평균 49.3%
            </span>
          </div>
          <div className="mt-2 space-y-1 font-mono text-[10px]">
            <div className="grid grid-cols-7 gap-1 text-center" style={{ color: 'var(--bs-text-muted)' }}>
              <span className="text-left">코호트</span>
              <span>W0</span>
              <span>W1</span>
              <span>W2</span>
              <span>W3</span>
              <span>W4</span>
              <span>W5</span>
            </div>
            {rows.map((r) => (
              <div key={r.label} className="grid grid-cols-7 items-center gap-1">
                <span className="truncate text-[9.5px] font-semibold">{r.label}</span>
                {r.vals.map((v, i) => (
                  <div
                    key={i}
                    className="flex h-6 items-center justify-center rounded text-[9.5px] font-bold"
                    style={
                      v === null
                        ? { background: 'var(--bs-surface-muted)', opacity: 0.35 }
                        : {
                            background: 'var(--bs-accent)',
                            opacity: Math.max(0.22, v / 100),
                            color: 'var(--bs-accent-fg)',
                          }
                    }
                  >
                    {v !== null ? `${v}%` : '-'}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'chart-waterfall': {
      const bars = [
        { label: '매출', y: 12, h: 78, color: 'var(--bs-accent)', val: '+184' },
        { label: '원가', y: 12, h: 28, color: 'var(--bs-destructive)', val: '-52' },
        { label: '인건비', y: 40, h: 22, color: 'var(--bs-destructive)', val: '-41' },
        { label: '마케팅', y: 62, h: 14, color: 'var(--bs-warning)', val: '-26' },
        { label: '순이익', y: 76, h: 14, color: 'var(--bs-success)', val: '65' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold">{str(node, 'title', '분기 영업이익 워터폴 (P&L)')}</div>
              <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'subtitle', '단위: 백만 원')}
              </div>
            </div>
            <span className="font-mono text-xs font-bold" style={{ color: 'var(--bs-success)' }}>
              이익률 35.3%
            </span>
          </div>
          <svg viewBox="0 0 320 112" className="mt-2 h-full w-full flex-1">
            {bars.map((b, idx) => {
              const x = 14 + idx * 61;
              return (
                <g key={b.label}>
                  <rect x={x} y={b.y} width={38} height={Math.max(14, b.h)} rx={4} fill={b.color} opacity={0.88} />
                  <text
                    x={x + 19}
                    y={Math.max(10, b.y - 3)}
                    textAnchor="middle"
                    fontSize="8.5"
                    fontWeight="700"
                    fill="var(--bs-text)"
                  >
                    {b.val}
                  </text>
                  <text
                    x={x + 19}
                    y={106}
                    textAnchor="middle"
                    fontSize="8.5"
                    fill="var(--bs-text-muted)"
                  >
                    {b.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      );
    }

    case 'chart-treemap': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold">{str(node, 'title', '카테고리별 매출 비중 (Treemap)')}</div>
            <span className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'subtitle', '상위 6개 세그먼트')}
            </span>
          </div>
          <div className="mt-2 grid flex-1 grid-cols-12 grid-rows-6 gap-1.5 text-[10px] font-bold">
            <div
              className="col-span-6 row-span-6 flex flex-col justify-between rounded-md p-2.5"
              style={accentStyle}
            >
              <span>Enterprise 구독</span>
              <span className="font-mono text-base">44%</span>
            </div>
            <div
              className="col-span-6 row-span-3 flex flex-col justify-between rounded-md border p-2"
              style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
            >
              <span>Pro 팀 플랜</span>
              <span className="font-mono text-sm" style={{ color: 'var(--bs-accent)' }}>
                26%
              </span>
            </div>
            <div
              className="col-span-3 row-span-3 flex flex-col justify-between rounded-md border p-2"
              style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
            >
              <span>API</span>
              <span className="font-mono">16%</span>
            </div>
            <div
              className="col-span-3 row-span-3 flex flex-col justify-between rounded-md border p-2"
              style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
            >
              <span>컨설팅</span>
              <span className="font-mono">14%</span>
            </div>
          </div>
        </div>
      );
    }

    case 'chart-goal-bullets': {
      const count = num(node, 'itemCount', 4, 2, 6);
      const goals = [
        { name: '신규 MRR 달성', val: 88, target: 80, text: '₩88M / ₩100M' },
        { name: '엔터프라이즈 계약', val: 72, target: 85, text: '18 / 25건' },
        { name: '고객 만족도 CSAT', val: 95, target: 90, text: '4.8 / 5.0' },
        { name: '이탈 방어율', val: 81, target: 75, text: '98.1%' },
        { name: '리드 전환율', val: 64, target: 70, text: '6.4%' },
        { name: '온보딩 완료율', val: 91, target: 85, text: '91%' },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '부서별 분기 목표 달성률')}</div>
          <div className="mt-2.5 flex-1 space-y-2.5">
            {goals.map((g) => (
              <div key={g.name} className="space-y-1">
                <div className="flex items-center justify-between text-[10.5px]">
                  <span className="font-semibold">{g.name}</span>
                  <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                    {g.text}
                  </span>
                </div>
                <div
                  className="relative h-2.5 w-full overflow-hidden rounded-full"
                  style={{ background: 'var(--bs-surface-muted)' }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${g.val}%`,
                      background: g.val >= g.target ? 'var(--bs-accent)' : 'var(--bs-warning)',
                    }}
                  />
                  <div
                    className="absolute top-0 bottom-0 w-0.5"
                    style={{ left: `${g.target}%`, background: 'var(--bs-text)' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'chart-stacked-bar': {
      const cols = [
        { m: '7월', a: 32, b: 22, c: 14 },
        { m: '8월', a: 38, b: 24, c: 16 },
        { m: '9월', a: 42, b: 28, c: 18 },
        { m: '10월', a: 48, b: 26, c: 20 },
        { m: '11월', a: 54, b: 30, c: 22 },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold">{str(node, 'title', '채널별 월간 유입 누적 추이')}</div>
              <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'subtitle', '오가닉 · 유료광고 · 추천')}
              </div>
            </div>
            <div className="flex items-center gap-2 text-[9.5px]">
              <span className="flex items-center gap-1">
                <i className="inline-block h-2 w-2 rounded-xs" style={{ background: 'var(--bs-accent)' }} />
                오가닉
              </span>
              <span className="flex items-center gap-1">
                <i className="inline-block h-2 w-2 rounded-xs" style={{ background: 'var(--bs-success)' }} />
                추천
              </span>
            </div>
          </div>
          <div className="mt-3 flex flex-1 items-end justify-around gap-3 pt-2">
            {cols.map((col) => (
              <div key={col.m} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div className="flex w-full max-w-[36px] flex-col overflow-hidden rounded-t-md">
                  <div style={{ height: `${col.c}px`, background: 'var(--bs-warning)', opacity: 0.75 }} />
                  <div style={{ height: `${col.b}px`, background: 'var(--bs-success)', opacity: 0.85 }} />
                  <div style={{ height: `${col.a}px`, background: 'var(--bs-accent)' }} />
                </div>
                <span className="font-mono text-[9.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {col.m}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'chart-sla-calendar': {
      const days = Array.from({ length: 42 }, (_, i) => {
        if (node.variant === 'degraded' && (i === 18 || i === 33)) return 'warn';
        if (i === 29) return 'minor';
        return 'ok';
      });
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--bs-success)' }} />
              <span className="text-xs font-bold">{str(node, 'title', 'API 게이트웨이 · 90일 가동률')}</span>
            </div>
            <span className="font-mono text-xs font-extrabold" style={{ color: 'var(--bs-success)' }}>
              {str(node, 'uptime', '99.98%')}
            </span>
          </div>
          <div className="my-2 grid grid-cols-14 gap-1">
            {days.map((st, idx) => (
              <div
                key={idx}
                className="h-4 rounded-[3px]"
                style={{
                  background:
                    st === 'warn'
                      ? 'var(--bs-destructive)'
                      : st === 'minor'
                        ? 'var(--bs-warning)'
                        : 'var(--bs-success)',
                  opacity: st === 'ok' ? 0.78 : 1,
                }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between font-mono text-[9.5px]" style={{ color: 'var(--bs-text-muted)' }}>
            <span>90일 전</span>
            <span>평균 응답 24ms · 무중단 배포</span>
            <span>오늘</span>
          </div>
        </div>
      );
    }

    case 'chart-metric-compare': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between text-xs font-bold">
            <span>{str(node, 'title', '순 신규 매출 비교')}</span>
            <span
              className="inline-flex items-center gap-0.5 rounded px-1.5 py-0.5 font-mono text-[10px]"
              style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }}
            >
              <TrendingUp className="h-3 w-3" />
              {str(node, 'delta', '+21.9%')}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-md border p-2.5" style={mutedStyle}>
              <div className="text-[10px]">이번 기간</div>
              <div className="mt-1 font-mono text-base font-extrabold" style={{ color: 'var(--bs-text)' }}>
                {str(node, 'currentValue', '₩148.2M')}
              </div>
            </div>
            <div className="rounded-md border p-2.5" style={mutedStyle}>
              <div className="text-[10px]">이전 기간</div>
              <div className="mt-1 font-mono text-base font-bold opacity-80">
                {str(node, 'prevValue', '₩121.6M')}
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'chart-geo-stats': {
      const count = num(node, 'itemCount', 5, 3, 6);
      const regions = (
        node.variant === 'korea'
          ? [
              { name: '서울 · 경기', pct: 58, val: '28.4K' },
              { name: '부산 · 경남', pct: 16, val: '7.8K' },
              { name: '대구 · 경북', pct: 10, val: '4.9K' },
              { name: '대전 · 충청', pct: 9, val: '4.4K' },
              { name: '제주 · 기타', pct: 7, val: '3.2K' },
              { name: '광주 · 전라', pct: 5, val: '2.1K' },
            ]
          : [
              { name: '대한민국 (KR)', pct: 46, val: '42.1K' },
              { name: '미국 (US)', pct: 24, val: '21.8K' },
              { name: '일본 (JP)', pct: 14, val: '12.9K' },
              { name: '싱가포르 (SG)', pct: 9, val: '8.2K' },
              { name: '독일 (DE)', pct: 7, val: '6.4K' },
              { name: '영국 (UK)', pct: 5, val: '4.5K' },
            ]
      ).slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'title', '지역별 활성 사용자 분포')}
            </span>
          </div>
          <div className="mt-2 flex-1 space-y-2">
            {regions.map((r) => (
              <div key={r.name} className="space-y-0.5">
                <div className="flex justify-between text-[10.5px]">
                  <span className="font-medium">{r.name}</span>
                  <span className="font-mono font-semibold">
                    {r.val} ({r.pct}%)
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ background: 'var(--bs-surface-muted)' }}>
                  <div className="h-full rounded-full" style={{ width: `${r.pct}%`, background: 'var(--bs-accent)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // ================= C. AUTH, FORMS & SYSTEM UTILITIES (6) =================
    case 'input-social-auth-stack': {
      const providers =
        node.variant === 'global'
          ? [
              { label: 'Google 계정으로 계속하기', bg: '#ffffff', fg: '#0f172a', border: 'var(--bs-border)' },
              { label: 'Apple 계정으로 계속하기', bg: '#111827', fg: '#ffffff', border: '#111827' },
              { label: 'GitHub 계정으로 계속하기', bg: '#24292f', fg: '#ffffff', border: '#24292f' },
            ]
          : [
              { label: '카카오로 3초 만에 시작하기', bg: '#FEE500', fg: '#191919', border: '#E5CD00' },
              { label: '네이버로 간편 로그인', bg: '#03C75A', fg: '#ffffff', border: '#02B351' },
              { label: 'Google 계정으로 계속하기', bg: 'var(--bs-surface)', fg: 'var(--bs-text)', border: 'var(--bs-border)' },
            ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="text-center text-xs font-bold">
            {str(node, 'caption', '3초 만에 간편하게 시작하세요')}
          </div>
          <div className="mt-2.5 flex-1 space-y-2">
            {providers.map((p) => (
              <button
                key={p.label}
                type="button"
                className="flex h-9 w-full items-center justify-center rounded-md border text-xs font-bold"
                style={{ background: p.bg, color: p.fg, borderColor: p.border }}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      );
    }

    case 'input-consent-checklist': {
      const items = [
        '[필수] 서비스 이용약관 동의',
        '[필수] 개인정보 수집 및 이용 동의',
        '[선택] 맞춤 혜택 · 마케팅 알림 수신',
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <button
            type="button"
            onClick={() => toggleCheck(99)}
            className="flex items-center gap-2 rounded-md border px-3 py-2 text-left text-xs font-bold"
            style={mutedStyle}
          >
            <span
              className="flex h-4 w-4 items-center justify-center rounded"
              style={accentStyle}
            >
              <Check className="h-3 w-3" />
            </span>
            <span style={{ color: 'var(--bs-text)' }}>{str(node, 'title', '약관 전체 동의')}</span>
          </button>
          <div className="mt-2.5 flex-1 space-y-2">
            {items.map((label, idx) => {
              const checked = checkedSet.has(idx);
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => toggleCheck(idx)}
                  className="flex w-full items-center justify-between text-left text-[11px]"
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="flex h-3.5 w-3.5 items-center justify-center rounded border"
                      style={
                        checked
                          ? { ...accentStyle, borderColor: 'var(--bs-accent)' }
                          : { borderColor: 'var(--bs-border)' }
                      }
                    >
                      {checked && <Check className="h-2.5 w-2.5" />}
                    </span>
                    <span>{label}</span>
                  </span>
                  <span className="underline opacity-65">보기</span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    case 'input-address-finder': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
            <span>{str(node, 'title', '배송지 정보 입력')}</span>
          </div>
          <div className="mt-2.5 space-y-2 text-xs">
            <div className="flex gap-2">
              <div className="flex h-8 flex-1 items-center rounded border px-2.5 font-mono text-[11px]" style={mutedStyle}>
                04782
              </div>
              <button type="button" className="h-8 shrink-0 px-3 text-[11px] font-bold" style={accentStyle}>
                우편번호 검색
              </button>
            </div>
            <div className="flex h-8 items-center rounded border px-2.5 text-[11px]" style={mutedStyle}>
              {str(node, 'address', '서울특별시 성동구 연무장길 42')}
            </div>
            <div className="flex h-8 items-center rounded border px-2.5 text-[11px] opacity-75" style={mutedStyle}>
              상세 주소 입력 (예: 4층 402호 · 문 앞 배송)
            </div>
          </div>
        </div>
      );
    }

    case 'input-wizard-form': {
      const steps = str(node, 'steps', '1. 계정 정보,2. 팀 설정,3. 완료')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-5" style={cardStyle}>
          <div>
            <div className="flex items-center gap-2">
              {steps.map((s, idx) => (
                <div
                  key={s}
                  className="flex-1 rounded-full px-2 py-1 text-center text-[10px] font-bold"
                  style={idx === stepIdx ? accentStyle : mutedStyle}
                >
                  {s}
                </div>
              ))}
            </div>
            <div className="mt-4 text-sm font-extrabold">{str(node, 'title', '새 워크스페이스 만들기')}</div>
            <div className="mt-3 space-y-2.5 text-xs">
              <div>
                <div className="mb-1 text-[10.5px] font-semibold">업무용 이메일</div>
                <div className="flex h-9 items-center rounded-md border px-3" style={mutedStyle}>
                  team@company.co.kr
                </div>
              </div>
              <div>
                <div className="mb-1 text-[10.5px] font-semibold">팀 / 브랜드 이름</div>
                <div className="flex h-9 items-center rounded-md border px-3" style={mutedStyle}>
                  Modu Product Studio
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => isPlayMode && setStepIdx((p) => Math.max(0, p - 1))}
              className="rounded-md border px-3.5 py-2 text-xs font-semibold"
              style={mutedStyle}
            >
              이전
            </button>
            <button
              type="button"
              onClick={() => isPlayMode && setStepIdx((p) => (p + 1) % steps.length)}
              className="px-4 py-2 text-xs font-bold"
              style={accentStyle}
            >
              {str(node, 'cta', '다음 단계로 →')}
            </button>
          </div>
        </div>
      );
    }

    case 'input-2fa-setup': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center gap-2 text-xs font-bold">
            <Lock className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
            <span>{str(node, 'title', '2단계 보안 인증(2FA) 활성화')}</span>
          </div>
          <div className="my-2.5 flex items-center gap-3">
            <div
              className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg border"
              style={{ background: '#ffffff', borderColor: 'var(--bs-border)', color: '#0f172a' }}
            >
              <QrCode className="h-16 w-16" />
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <div className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                Authenticator 앱으로 QR을 스캔하거나 아래 키를 입력하세요.
              </div>
              <div
                className="flex items-center justify-between rounded border px-2 py-1 font-mono text-[10.5px] font-bold"
                style={mutedStyle}
              >
                <span className="truncate">{str(node, 'secret', 'JBSW-Y3DP-EHPK-3PXP')}</span>
                <KeyRound className="h-3 w-3 shrink-0" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="grid flex-1 grid-cols-6 gap-1.5 font-mono text-xs font-bold">
              {['4', '8', '2', '9', '1', '0'].map((d, i) => (
                <div
                  key={i}
                  className="flex h-8 items-center justify-center rounded border"
                  style={mutedStyle}
                >
                  {d}
                </div>
              ))}
            </div>
            <button type="button" className="h-8 shrink-0 px-3 text-[11px] font-bold" style={accentStyle}>
              인증 완료
            </button>
          </div>
        </div>
      );
    }

    case 'overlay-success-receipt': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-5 text-center" style={cardStyle}>
          <div className="flex flex-col items-center">
            <div
              className="flex h-11 w-11 items-center justify-center rounded-full"
              style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }}
            >
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div className="mt-2.5 text-sm font-extrabold">
              {str(node, 'title', '결제가 성공적으로 완료되었습니다')}
            </div>
            <div className="mt-0.5 font-mono text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'orderNo', 'ORD-20261128-0492')}
            </div>
          </div>
          <div className="my-3 space-y-1.5 rounded-lg border p-3 text-left text-[11px]" style={mutedStyle}>
            <div className="flex justify-between">
              <span>결제 금액</span>
              <span className="font-mono font-bold" style={{ color: 'var(--bs-text)' }}>
                {str(node, 'amount', '₩128,000')}
              </span>
            </div>
            <div className="flex justify-between">
              <span>결제 수단</span>
              <span style={{ color: 'var(--bs-text)' }}>현대카드 · 일시불</span>
            </div>
            <div className="flex justify-between">
              <span>예정 일정</span>
              <span style={{ color: 'var(--bs-success)' }}>내일 새벽 도착 예정</span>
            </div>
          </div>
          <button type="button" className="w-full py-2 text-xs font-bold" style={accentStyle}>
            {str(node, 'cta', '주문 내역 확인하기')}
          </button>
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
