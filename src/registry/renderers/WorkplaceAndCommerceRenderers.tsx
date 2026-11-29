import {
  Activity,
  Bell,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  FileSpreadsheet,
  FileText,
  Folder,
  Heart,
  MapPin,
  MessageSquare,
  Phone,
  PiggyBank,
  Plug,
  Radio,
  ShoppingBag,
  Sparkles,
  Star,
  Target,
  Truck,
  Users,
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

export function WorkplaceAndCommerceRenderer({ node, isPlayMode }: RendererContext): ReactNode {
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(2);
  const [leaveType, setLeaveType] = useState(0);
  const [connectedApps, setConnectedApps] = useState<Set<number>>(() => new Set([0, 1, 3]));

  const toggleApp = (idx: number) => {
    if (!isPlayMode) return;
    setConnectedApps((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  switch (node.componentType) {
    // ================= D. WORKPLACE, HR, DOCS & OPS (12) =================
    case 'saas-approval-flow': {
      const approved = node.variant === 'approved';
      const steps = [
        { role: '기안', name: '김도현', status: 'done' },
        { role: '팀장 검토', name: '이서연', status: 'done' },
        { role: '최종 승인', name: '박대표', status: approved ? 'done' : 'active' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="truncate text-xs font-bold">
                {str(node, 'title', '신규 클라우드 서버 증설 품의서')}
              </div>
              <div className="mt-0.5 text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'requester', '김도현 · 인프라팀')}
              </div>
            </div>
            <span
              className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold"
              style={{
                background: 'var(--bs-surface-muted)',
                color: approved ? 'var(--bs-success)' : 'var(--bs-warning)',
              }}
            >
              {approved ? '승인 완료' : '결재 대기'}
            </span>
          </div>
          <div className="my-2 grid grid-cols-3 gap-2">
            {steps.map((s) => (
              <div key={s.role} className="rounded-md border p-2 text-center" style={mutedStyle}>
                <div className="text-[9.5px]">{s.role}</div>
                <div className="mt-0.5 text-xs font-bold" style={{ color: 'var(--bs-text)' }}>
                  {s.name}
                </div>
                <div
                  className="mt-1 text-[9.5px] font-semibold"
                  style={{
                    color: s.status === 'done' ? 'var(--bs-success)' : 'var(--bs-accent)',
                  }}
                >
                  {s.status === 'done' ? '✓ 승인' : '● 검토 중'}
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" className="rounded-md border px-3 py-1 text-[11px] font-semibold" style={mutedStyle}>
              반려
            </button>
            <button type="button" className="px-3.5 py-1 text-[11px] font-bold" style={accentStyle}>
              승인하기
            </button>
          </div>
        </div>
      );
    }

    case 'saas-leave-request': {
      const types = ['연차', '오전 반차', '오후 반차', '병가'];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <Calendar className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'title', '연차 · 휴가 신청')}
            </span>
            <span className="font-mono text-[11px] font-bold" style={{ color: 'var(--bs-accent)' }}>
              잔여 {str(node, 'remaining', '11.5일')}
            </span>
          </div>
          <div className="mt-2 grid grid-cols-4 gap-1.5">
            {types.map((t, i) => (
              <button
                key={t}
                type="button"
                onClick={() => isPlayMode && setLeaveType(i)}
                className="rounded-md border py-1.5 text-[10.5px] font-semibold"
                style={i === leaveType ? accentStyle : mutedStyle}
              >
                {t}
              </button>
            ))}
          </div>
          <div className="my-2 grid grid-cols-2 gap-2 text-[11px]">
            <div className="rounded border px-2.5 py-1.5 font-mono" style={mutedStyle}>
              2026.12.04 (금)
            </div>
            <div className="rounded border px-2.5 py-1.5 font-mono" style={mutedStyle}>
              1.0일 차감
            </div>
          </div>
          <button type="button" className="w-full py-2 text-xs font-bold" style={accentStyle}>
            {str(node, 'cta', '결재 요청하기')}
          </button>
        </div>
      );
    }

    case 'saas-okr-tracker': {
      const count = num(node, 'itemCount', 3, 2, 5);
      const krs = [
        { label: 'KR1. 엔터프라이즈 데모 신청 월 120건 달성', pct: 84, owner: '서연' },
        { label: 'KR2. 셀프 온보딩 완료율 45% → 72% 개선', pct: 76, owner: '준혁' },
        { label: 'KR3. 고객 NPS 점수 68 이상 유지', pct: 62, owner: '하은' },
        { label: 'KR4. API 평균 응답속도 120ms 이하', pct: 91, owner: '민재' },
        { label: 'KR5. 연간 플랜 업그레이드 35건', pct: 54, owner: '도윤' },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4 shrink-0" style={{ color: 'var(--bs-accent)' }} />
              <div className="text-xs font-extrabold leading-snug">
                {str(node, 'objective', 'Q4 엔터프라이즈 신규 고객 전환율 2배 달성')}
              </div>
            </div>
            <span
              className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
              style={accentStyle}
            >
              {Number(node.props.progress ?? 74)}%
            </span>
          </div>
          <div className="mt-3 flex-1 space-y-2">
            {krs.map((kr) => (
              <div key={kr.label} className="rounded-md border p-2" style={mutedStyle}>
                <div className="flex items-center justify-between gap-2 text-[10.5px]">
                  <span className="truncate font-semibold" style={{ color: 'var(--bs-text)' }}>
                    {kr.label}
                  </span>
                  <span className="shrink-0 font-mono font-bold">{kr.pct}%</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full" style={{ background: 'var(--bs-surface)' }}>
                  <div className="h-full rounded-full" style={{ width: `${kr.pct}%`, background: 'var(--bs-accent)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'saas-meeting-notes': {
      const count = num(node, 'itemCount', 4, 2, 6);
      const actions = [
        { text: '모바일 체크아웃 UX 시안 최종 리뷰', owner: '김서연', done: true },
        { text: '결제 API 타임아웃 재시도 로직 반영', owner: '박준혁', done: true },
        { text: '12월 프로모션 배너 카피 확정', owner: '이하은', done: false },
        { text: '고객 인터뷰 5건 일정 확정', owner: '정유나', done: false },
        { text: '디자인 토큰 다크모드 검수', owner: '최민재', done: false },
        { text: '릴리즈 노트 초안 작성', owner: '한도윤', done: false },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div className="truncate text-xs font-bold">
              {str(node, 'title', '주간 프로덕트 디자인 싱크 · 11/28')}
            </div>
            <span className="flex items-center gap-1 text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              <Users className="h-3 w-3" /> 4명 참석
            </span>
          </div>
          <div className="mt-2.5 flex-1 space-y-1.5">
            {actions.map((a) => (
              <div
                key={a.text}
                className="flex items-center justify-between gap-2 rounded-md border px-2.5 py-1.5 text-[11px]"
                style={mutedStyle}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <CheckCircle2
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: a.done ? 'var(--bs-success)' : 'var(--bs-text-muted)' }}
                  />
                  <span className={`truncate ${a.done ? 'line-through opacity-65' : ''}`} style={{ color: 'var(--bs-text)' }}>
                    {a.text}
                  </span>
                </span>
                <span className="shrink-0 rounded px-1.5 py-0.5 text-[9.5px] font-semibold" style={{ background: 'var(--bs-surface)' }}>
                  @{a.owner}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'saas-file-manager': {
      const count = num(node, 'itemCount', 6, 2, 8);
      const files = [
        { name: '2026_브랜드가이드', meta: '폴더 · 24개 항목', kind: 'folder' },
        { name: 'Q4_매출리포트.xlsx', meta: '2.4 MB · 10분 전', kind: 'sheet' },
        { name: '랜딩시안_v3.fig', meta: '18.2 MB · 1시간 전', kind: 'doc' },
        { name: '제품소개서_KR.pdf', meta: '6.8 MB · 어제', kind: 'doc' },
        { name: '고객인터뷰_요약', meta: '폴더 · 12개 항목', kind: 'folder' },
        { name: '계약서_표준양식.docx', meta: '480 KB · 2일 전', kind: 'doc' },
        { name: '마케팅_에셋팩', meta: '폴더 · 48개 항목', kind: 'folder' },
        { name: 'API_명세서.md', meta: '92 KB · 3일 전', kind: 'doc' },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">{str(node, 'title', '팀 공유 드라이브 · 최근 파일')}</span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              142 GB / 500 GB
            </span>
          </div>
          <div className="mt-2.5 grid flex-1 grid-cols-2 gap-2 @md:grid-cols-3">
            {files.map((f) => (
              <div
                key={f.name}
                className="flex items-center gap-2.5 rounded-lg border p-2.5"
                style={mutedStyle}
              >
                {f.kind === 'folder' ? (
                  <Folder className="h-5 w-5 shrink-0" style={{ color: 'var(--bs-accent)' }} />
                ) : f.kind === 'sheet' ? (
                  <FileSpreadsheet className="h-5 w-5 shrink-0" style={{ color: 'var(--bs-success)' }} />
                ) : (
                  <FileText className="h-5 w-5 shrink-0" style={{ color: 'var(--bs-text-muted)' }} />
                )}
                <div className="min-w-0">
                  <div className="truncate text-[11px] font-bold" style={{ color: 'var(--bs-text)' }}>
                    {f.name}
                  </div>
                  <div className="truncate text-[9.5px]">{f.meta}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'saas-changelog-feed': {
      const count = num(node, 'itemCount', 3, 2, 5);
      const releases = [
        { ver: 'v2.5.0', tag: 'NEW', title: '멀티 레이아웃 쉘 & 태블릿 키오스크 템플릿 추가', date: '2026.11.28' },
        { ver: 'v2.4.2', tag: 'IMPROVED', title: 'OKLCH 이미지 색상 추출 속도 3배 개선', date: '2026.11.14' },
        { ver: 'v2.4.0', tag: 'NEW', title: '멀티스크린 플로우 자동 배선 엔진 출시', date: '2026.10.29' },
        { ver: 'v2.3.5', tag: 'FIXED', title: '모바일 반응형 변환 시 헤더 여백 정교화', date: '2026.10.12' },
        { ver: 'v2.3.0', tag: 'NEW', title: 'React + Tailwind 스타터 코드 내보내기 지원', date: '2026.09.30' },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '최근 제품 업데이트 (Changelog)')}</div>
          <div className="mt-2.5 flex-1 space-y-2">
            {releases.map((r) => (
              <div key={r.ver} className="flex items-start justify-between gap-3 rounded-md border p-2.5" style={mutedStyle}>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-[10.5px] font-extrabold" style={{ color: 'var(--bs-text)' }}>
                      {r.ver}
                    </span>
                    <span className="rounded px-1.5 py-0.5 font-mono text-[9px] font-bold" style={accentStyle}>
                      {r.tag}
                    </span>
                  </div>
                  <div className="mt-1 truncate text-[11px] font-medium" style={{ color: 'var(--bs-text)' }}>
                    {r.title}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-[10px]">{r.date}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'saas-usage-quota': {
      const meters = [
        { label: 'API 요청', used: '820K / 1M', pct: 82 },
        { label: '스토리지', used: '34.2 / 50 GB', pct: 68 },
        { label: '팀 좌석', used: '9 / 10석', pct: 90 },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">{str(node, 'title', '이번 달 리소스 사용량')}</span>
            <span className="rounded px-2 py-0.5 text-[10px] font-bold" style={accentStyle}>
              {str(node, 'plan', 'Pro 플랜')}
            </span>
          </div>
          <div className="mt-2.5 space-y-2.5">
            {meters.map((m) => (
              <div key={m.label} className="space-y-1">
                <div className="flex justify-between text-[10.5px]">
                  <span>{m.label}</span>
                  <span className="font-mono font-semibold">{m.used}</span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: 'var(--bs-surface-muted)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${m.pct}%`,
                      background: m.pct >= 88 ? 'var(--bs-warning)' : 'var(--bs-accent)',
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'saas-live-activity': {
      const count = num(node, 'itemCount', 4, 2, 6);
      const logs = [
        { user: '김서연', action: '대시보드 시안 v4 승인', time: '방금 전' },
        { user: '박준혁', action: 'prod-kr 리전 배포 완료', time: '4분 전' },
        { user: '토스페이먼츠', action: 'Enterprise 연간 결제 완료', time: '18분 전' },
        { user: '이하은', action: 'FAQ 섹션 카피 업데이트', time: '32분 전' },
        { user: '최민재', action: '웹훅 엔드포인트 연결', time: '1시간 전' },
        { user: '정유나', action: '신규 유저 리서치 첨부', time: '2시간 전' },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <Activity className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
            <span>{str(node, 'title', '실시간 워크스페이스 활동')}</span>
          </div>
          <div className="mt-2.5 flex-1 space-y-2">
            {logs.map((l, idx) => (
              <div key={idx} className="flex items-center justify-between gap-2 text-[11px]">
                <div className="min-w-0 truncate">
                  <strong className="mr-1">{l.user}</strong>
                  <span style={{ color: 'var(--bs-text-muted)' }}>{l.action}</span>
                </div>
                <span className="shrink-0 font-mono text-[9.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {l.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'saas-doc-callout-wiki': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center gap-2 text-sm font-extrabold">
            <BookOpen className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
            <span>{str(node, 'title', '빠른 시작: 인증 토큰 발급 및 연동 가이드')}</span>
          </div>
          <div className="my-2.5 flex items-start gap-2.5 rounded-lg border p-3 text-[11px]" style={mutedStyle}>
            <Sparkles className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--bs-accent)' }} />
            <span style={{ color: 'var(--bs-text)' }}>
              {str(node, 'callout', '프로덕션 환경에서는 반드시 서버 측 환경변수(.env)에 API 키를 보관하세요.')}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-md border px-3 py-1.5 font-mono text-[10.5px]" style={mutedStyle}>
            <span>▸ Authorization: Bearer api_live_sk_98a2...</span>
            <span style={{ color: 'var(--bs-accent)' }}>토글 펼치기</span>
          </div>
        </div>
      );
    }

    case 'saas-invoice-preview': {
      const paid = node.variant !== 'due';
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start justify-between">
            <div>
              <div className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                INVOICE · {str(node, 'invoiceNo', 'INV-2026-1128')}
              </div>
              <div className="mt-0.5 text-sm font-extrabold">{str(node, 'company', '(주)모두스튜디오')}</div>
            </div>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-bold"
              style={{
                background: 'var(--bs-surface-muted)',
                color: paid ? 'var(--bs-success)' : 'var(--bs-warning)',
              }}
            >
              {paid ? '결제 완료' : '입금 대기'}
            </span>
          </div>
          <div className="my-2.5 space-y-1.5 border-y py-2.5 text-[11px]" style={{ borderColor: 'var(--bs-border)' }}>
            <div className="flex justify-between">
              <span>Enterprise 연간 라이선스 (20석)</span>
              <span className="font-mono">₩2,400,000</span>
            </div>
            <div className="flex justify-between" style={{ color: 'var(--bs-text-muted)' }}>
              <span>부가가치세 (VAT 10%)</span>
              <span className="font-mono">₩240,000</span>
            </div>
            <div className="flex justify-between pt-1 text-xs font-extrabold">
              <span>총 청구 금액</span>
              <span className="font-mono" style={{ color: 'var(--bs-accent)' }}>
                {str(node, 'total', '₩2,640,000')}
              </span>
            </div>
          </div>
          <button type="button" className="w-full py-1.5 text-[11px] font-bold" style={accentStyle}>
            세금계산서 PDF 다운로드
          </button>
        </div>
      );
    }

    case 'saas-support-ticket': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold">
              <span
                className="rounded px-1.5 py-0.5 text-[9.5px] text-white"
                style={{ background: node.variant === 'urgent' ? 'var(--bs-destructive)' : 'var(--bs-accent)' }}
              >
                {node.variant === 'urgent' ? 'P1 긴급' : '일반'}
              </span>
              {str(node, 'ticketId', '#CS-4821')}
            </span>
            <span className="flex items-center gap-1 font-mono text-[10px] font-semibold" style={{ color: 'var(--bs-warning)' }}>
              <Clock className="h-3 w-3" />
              {str(node, 'sla', '응답 마감 18분 남음')}
            </span>
          </div>
          <div className="my-2">
            <div className="text-xs font-bold leading-snug">
              {str(node, 'subject', '엔터프라이즈 SSO 로그인 시 리다이렉트 오류 문의')}
            </div>
            <p className="mt-1 rounded-md border p-2 text-[10.5px] leading-relaxed" style={mutedStyle}>
              SAML 메타데이터 업데이트 이후 사내 Okta 로그인 시 콜백 URL 불일치 경고가 발생합니다.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-8 flex-1 items-center gap-1.5 rounded border px-2.5 text-[11px]" style={mutedStyle}>
              <MessageSquare className="h-3 w-3" /> 빠른 답변 입력...
            </div>
            <button type="button" className="h-8 px-3 text-[11px] font-bold" style={accentStyle}>
              답변 전송
            </button>
          </div>
        </div>
      );
    }

    case 'saas-integration-grid': {
      const count = num(node, 'itemCount', 6, 3, 6);
      const apps = [
        { name: 'Slack', desc: '실시간 알림 · 결재' },
        { name: 'Notion', desc: '문서 양방향 동기화' },
        { name: 'GitHub', desc: 'PR · 배포 트리거' },
        { name: 'Figma', desc: '디자인 토큰 임포트' },
        { name: 'Jira', desc: '이슈 상태 자동화' },
        { name: 'Google Calendar', desc: '예약 일정 연동' },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-bold">
              <Plug className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'heading', '외부 툴 원클릭 연동')}
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-success)' }}>
              {connectedApps.size}개 연결됨
            </span>
          </div>
          <div className="mt-2.5 grid flex-1 grid-cols-2 gap-2 @md:grid-cols-3">
            {apps.map((app, i) => {
              const on = connectedApps.has(i);
              return (
                <button
                  key={app.name}
                  type="button"
                  onClick={() => toggleApp(i)}
                  className="flex items-center justify-between gap-2 rounded-lg border p-2.5 text-left"
                  style={mutedStyle}
                >
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-bold" style={{ color: 'var(--bs-text)' }}>
                      {app.name}
                    </div>
                    <div className="truncate text-[9.5px]">{app.desc}</div>
                  </div>
                  <span
                    className="h-4 w-7 shrink-0 rounded-full p-0.5 transition"
                    style={{ background: on ? 'var(--bs-accent)' : 'var(--bs-border)' }}
                  >
                    <span
                      className={`block h-3 w-3 rounded-full bg-white transition-transform ${on ? 'translate-x-3' : ''}`}
                    />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    // ================= E. COMMERCE, LOCAL & FINTECH EXPANSION (12) =================
    case 'commerce-variant-picker': {
      const swatches = ['#18181b', '#8b5e3c', '#334155', '#d6d3d1'];
      const sizes = str(node, 'sizes', 'XS,S,M,L,XL')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-xs font-bold">{str(node, 'productName', '미니멀 울 블렌드 코트')}</div>
              <div className="mt-0.5 font-mono text-sm font-extrabold" style={{ color: 'var(--bs-accent)' }}>
                {str(node, 'price', '₩248,000')}
              </div>
            </div>
            <span className="rounded px-1.5 py-0.5 text-[9.5px] font-semibold" style={mutedStyle}>
              재고 4개 남음
            </span>
          </div>
          <div className="my-2 space-y-2">
            <div className="flex items-center gap-2">
              <span className="text-[10.5px] font-semibold">컬러</span>
              {swatches.map((hex, i) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => isPlayMode && setSelectedColor(i)}
                  aria-label={`컬러 ${i + 1}`}
                  className="h-5 w-5 rounded-full border-2"
                  style={{
                    background: hex,
                    borderColor: selectedColor === i ? 'var(--bs-accent)' : 'var(--bs-border)',
                  }}
                />
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {sizes.map((sz, i) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => isPlayMode && setSelectedSize(i)}
                  className="rounded-md border px-2.5 py-1 font-mono text-[10.5px] font-bold"
                  style={selectedSize === i ? accentStyle : mutedStyle}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
          <button type="button" className="w-full py-2 text-xs font-bold" style={accentStyle}>
            {str(node, 'cta', '장바구니 담기')}
          </button>
        </div>
      );
    }

    case 'commerce-free-shipping-bar': {
      const pct = node.variant === 'unlocked' ? 100 : Number(node.props.percent ?? 76);
      return (
        <div className="flex h-full w-full flex-col justify-center gap-2 border px-4 py-2.5" style={cardStyle}>
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              {str(node, 'message', '₩12,000 더 담으면 오늘 출발 무료배송!')}
            </span>
            <span className="font-mono text-[11px] font-bold" style={{ color: 'var(--bs-accent)' }}>
              {pct}%
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: 'var(--bs-surface-muted)' }}>
            <div
              className="h-full rounded-full"
              style={{ width: `${pct}%`, background: pct >= 100 ? 'var(--bs-success)' : 'var(--bs-accent)' }}
            />
          </div>
        </div>
      );
    }

    case 'commerce-loyalty-card': {
      const stamps = Math.min(10, Math.max(0, Number(node.props.stamps ?? 7)));
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-extrabold">{str(node, 'title', 'GOLD 멤버십 · 스탬프 적립')}</div>
              <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                10개 적립 시 무료 아메리카노 쿠폰 자동 발급
              </div>
            </div>
            <div className="font-mono text-sm font-extrabold" style={{ color: 'var(--bs-accent)' }}>
              {str(node, 'points', '14,250 P')}
            </div>
          </div>
          <div className="mt-2 grid grid-cols-5 gap-1.5">
            {Array.from({ length: 10 }, (_, i) => (
              <div
                key={i}
                className="flex h-8 items-center justify-center rounded-full border text-[10px] font-bold"
                style={i < stamps ? accentStyle : mutedStyle}
              >
                {i < stamps ? <Check className="h-3.5 w-3.5" /> : i + 1}
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'commerce-live-stream': {
      return (
        <div
          className="relative flex h-full w-full flex-col justify-between overflow-hidden border p-3.5 text-white"
          style={{
            background: 'linear-gradient(155deg, #1e293b 0%, #0f172a 65%, #1c1917 100%)',
            borderColor: 'var(--bs-border)',
            borderRadius: 'var(--bs-radius-md)',
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-extrabold">
              <Radio className="h-3 w-3" /> LIVE
            </span>
            <span className="rounded-full bg-black/50 px-2 py-0.5 font-mono text-[10px]">
              {str(node, 'viewers', '12.4K 시청 중')}
            </span>
          </div>
          <div className="my-auto space-y-1.5 py-3">
            <div className="text-sm font-extrabold leading-snug">
              {str(node, 'title', '[단독 특가] 성수 팝업 신상 라이브 쇼케이스')}
            </div>
            <div className="space-y-1 text-[10.5px] text-white/85">
              <div className="rounded bg-black/35 px-2 py-1">김지민: 오늘 방송 한정 쿠폰 적용되나요?</div>
              <div className="rounded bg-black/35 px-2 py-1">박서준: 방금 2세트 바로 결제했어요 🔥</div>
            </div>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-lg bg-white/95 p-2.5 text-slate-900">
            <div className="min-w-0">
              <div className="text-[9.5px] font-bold text-rose-600">방송 중 35% 특가</div>
              <div className="truncate text-xs font-extrabold">
                {str(node, 'product', '시그니처 앰플 1+1 · ₩34,000')}
              </div>
            </div>
            <button type="button" className="shrink-0 rounded-md px-3 py-1.5 text-[11px] font-bold" style={accentStyle}>
              구매
            </button>
          </div>
        </div>
      );
    }

    case 'commerce-spec-compare': {
      const count = num(node, 'itemCount', 3, 2, 3);
      const items = [
        { name: 'Air Lite 13', price: '₩1,390,000', score: '4.8', spec1: '1.15kg', spec2: '18시간' },
        { name: 'Studio Pro 14', price: '₩2,190,000', score: '4.9', spec1: '1.45kg', spec2: '22시간', rec: true },
        { name: 'Ultra Max 16', price: '₩3,290,000', score: '4.9', spec1: '1.95kg', spec2: '24시간' },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '인기 모델 핵심 스펙 비교')}</div>
          <div
            className="mt-2.5 grid flex-1 gap-2.5"
            style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
          >
            {items.map((it) => (
              <div
                key={it.name}
                className="flex flex-col justify-between rounded-lg border p-3"
                style={
                  it.rec
                    ? { ...cardStyle, borderColor: 'var(--bs-accent)' }
                    : mutedStyle
                }
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold" style={{ color: 'var(--bs-text)' }}>
                      {it.name}
                    </span>
                    <span className="flex items-center gap-0.5 text-[10px] font-bold">
                      <Star className="h-3 w-3 fill-current" style={{ color: 'var(--bs-warning)' }} />
                      {it.score}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-sm font-extrabold" style={{ color: 'var(--bs-accent)' }}>
                    {it.price}
                  </div>
                </div>
                <div className="mt-2 space-y-1 border-t pt-2 text-[10.5px]" style={{ borderColor: 'var(--bs-border)' }}>
                  <div className="flex justify-between">
                    <span>무게</span>
                    <strong style={{ color: 'var(--bs-text)' }}>{it.spec1}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>배터리</span>
                    <strong style={{ color: 'var(--bs-text)' }}>{it.spec2}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'commerce-waiting-ticket': {
      const ready = node.variant === 'ready';
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4 text-center" style={cardStyle}>
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold">{str(node, 'storeName', '소월 로스터리 성수본점')}</span>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-bold"
              style={{
                background: 'var(--bs-surface-muted)',
                color: ready ? 'var(--bs-success)' : 'var(--bs-accent)',
              }}
            >
              {ready ? '입장 호출!' : '원격 줄서기'}
            </span>
          </div>
          <div className="my-2 rounded-xl border py-3" style={mutedStyle}>
            <div className="text-[10px]">내 대기번호</div>
            <div className="font-mono text-3xl font-black" style={{ color: 'var(--bs-accent)' }}>
              {str(node, 'ticketNo', '#14')}
            </div>
            <div className="mt-1 text-xs font-semibold" style={{ color: 'var(--bs-text)' }}>
              {str(node, 'ahead', '내 앞 3팀 · 약 12분')}
            </div>
          </div>
          <div className="flex gap-2">
            <button type="button" className="flex-1 rounded-md border py-1.5 text-[11px] font-semibold" style={mutedStyle}>
              순서 미루기
            </button>
            <button type="button" className="flex flex-1 items-center justify-center gap-1 py-1.5 text-[11px] font-bold" style={accentStyle}>
              <Bell className="h-3 w-3" /> 입장 알림 ON
            </button>
          </div>
        </div>
      );
    }

    case 'commerce-store-hours-map': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">매장 운영 · 오시는 길</span>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-bold"
              style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }}
            >
              ● 지금 영업 중
            </span>
          </div>
          <div className="my-2 space-y-1.5 text-[11px]">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" style={{ color: 'var(--bs-accent)' }} />
              <span>{str(node, 'address', '서울 성동구 성수이로 78, 1층 (성수역 3번 출구 210m)')}</span>
            </div>
            <div className="flex items-center gap-2" style={{ color: 'var(--bs-text-muted)' }}>
              <Clock className="h-3.5 w-3.5 shrink-0" />
              <span>{str(node, 'hours', '매일 10:00 - 21:00 (라스트오더 20:30)')}</span>
            </div>
            <div className="flex items-center gap-2" style={{ color: 'var(--bs-text-muted)' }}>
              <Phone className="h-3.5 w-3.5 shrink-0" />
              <span className="font-mono">{str(node, 'phone', '02-462-8840')}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button type="button" className="rounded-md border py-1.5 text-[11px] font-semibold" style={mutedStyle}>
              전화 걸기
            </button>
            <button type="button" className="py-1.5 text-[11px] font-bold" style={accentStyle}>
              지도 길찾기
            </button>
          </div>
        </div>
      );
    }

    case 'commerce-wishlist-bar': {
      const count = num(node, 'itemCount', 4, 2, 5);
      const items = [
        { name: '세라믹 머그 세트', price: '₩32,000', drop: '-15%' },
        { name: '린넨 테이블 매트', price: '₩24,000', drop: '인기' },
        { name: '아르크 데스크 램프', price: '₩128,000', drop: '-20%' },
        { name: '월넛 노트북 스탠드', price: '₩68,000', drop: '신상' },
        { name: '디퓨저 기프트 박스', price: '₩45,000', drop: '-10%' },
      ].slice(0, count);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '최근 본 상품 · 가격 인하 알림')}</div>
          <div
            className="mt-2 grid flex-1 gap-2"
            style={{ gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }}
          >
            {items.map((it) => (
              <div key={it.name} className="flex flex-col justify-between rounded-md border p-2" style={mutedStyle}>
                <div className="flex items-center justify-between">
                  <span className="rounded px-1.5 py-0.5 font-mono text-[9px] font-bold" style={accentStyle}>
                    {it.drop}
                  </span>
                  <Heart className="h-3.5 w-3.5" style={{ color: 'var(--bs-destructive)' }} />
                </div>
                <div className="mt-2">
                  <div className="truncate text-[10.5px] font-bold" style={{ color: 'var(--bs-text)' }}>
                    {it.name}
                  </div>
                  <div className="font-mono text-[10.5px] font-semibold">{it.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'fintech-budget-ring': {
      const cats = [
        { name: '식비 · 카페', val: '₩480,000', pct: 68 },
        { name: '쇼핑 · 리빙', val: '₩410,000', pct: 55 },
        { name: '교통 · 구독', val: '₩350,000', pct: 42 },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold">{str(node, 'title', '11월 예산 관리')}</div>
              <div className="font-mono text-base font-extrabold" style={{ color: 'var(--bs-accent)' }}>
                {str(node, 'spent', '₩1,240,000')}
                <span className="ml-1 text-[10.5px] font-normal" style={{ color: 'var(--bs-text-muted)' }}>
                  / {str(node, 'limit', '₩1,800,000')}
                </span>
              </div>
            </div>
            <span className="rounded-full px-2.5 py-1 font-mono text-xs font-extrabold" style={mutedStyle}>
              69%
            </span>
          </div>
          <div className="mt-2.5 space-y-2">
            {cats.map((c) => (
              <div key={c.name} className="space-y-1">
                <div className="flex justify-between text-[10.5px]">
                  <span>{c.name}</span>
                  <span className="font-mono font-semibold">{c.val}</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ background: 'var(--bs-surface-muted)' }}>
                  <div className="h-full rounded-full" style={{ width: `${c.pct}%`, background: 'var(--bs-accent)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'fintech-savings-goal': {
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <PiggyBank className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
              <span className="text-xs font-bold">{str(node, 'title', '유럽 여행 비상금 파킹통장')}</span>
            </div>
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
              style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }}
            >
              {str(node, 'rate', '연 3.4%')}
            </span>
          </div>
          <div>
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-lg font-extrabold">{str(node, 'current', '₩3,450,000')}</span>
              <span className="font-mono text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                목표 {str(node, 'target', '₩5,000,000')}
              </span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full" style={{ background: 'var(--bs-surface-muted)' }}>
              <div className="h-full w-[69%] rounded-full" style={{ background: 'var(--bs-accent)' }} />
            </div>
          </div>
          <div className="text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
            매주 월요일 ₩100,000 자동 모으기 진행 중
          </div>
        </div>
      );
    }

    case 'fintech-split-bill': {
      const people = [
        { name: '나 (정산자)', paid: true },
        { name: '김서연', paid: true },
        { name: '박준혁', paid: false },
        { name: '이하은', paid: false },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold">{str(node, 'title', '성수 팀 회식 1/N 정산')}</div>
            <div className="font-mono text-xs font-extrabold" style={{ color: 'var(--bs-accent)' }}>
              인당 {str(node, 'perPerson', '₩46,000')}
            </div>
          </div>
          <div className="my-2 grid grid-cols-2 gap-1.5">
            {people.map((p) => (
              <div key={p.name} className="flex items-center justify-between rounded border px-2 py-1.5 text-[10.5px]" style={mutedStyle}>
                <span style={{ color: 'var(--bs-text)' }}>{p.name}</span>
                <span style={{ color: p.paid ? 'var(--bs-success)' : 'var(--bs-warning)' }}>
                  {p.paid ? '완료' : '대기'}
                </span>
              </div>
            ))}
          </div>
          <button type="button" className="w-full py-1.5 text-xs font-bold" style={accentStyle}>
            미입금 2명에게 정산 알림 보내기
          </button>
        </div>
      );
    }

    case 'commerce-kiosk-order-tray': {
      const isVerticalRail = node.bounds.height > node.bounds.width * 0.75;
      const summary = str(node, 'itemSummary', '아이스 아메리카노 외 2건');
      const total = str(node, 'total', '₩16,500');
      const cta = str(node, 'cta', '카드 결제하기');

      if (isVerticalRail) {
        const orderLines = [
          { name: '시그니처 라떼 (ICE)', opt: '오트밀크 · 연하게', qty: 1, price: '₩6,000' },
          { name: '아이스 아메리카노', opt: '산미 원두 · 샷추가', qty: 1, price: '₩5,000' },
          { name: '버터 크루아상', opt: '데워주기', qty: 1, price: '₩5,500' },
        ];
        return (
          <div
            className="flex h-full w-full flex-col justify-between gap-3 border p-4"
            style={cardStyle}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={mutedStyle}
                  >
                    <ShoppingBag className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
                  </div>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-extrabold">담은 주문 내역</div>
                    <div
                      className="truncate text-[10px]"
                      style={{ color: 'var(--bs-text-muted)' }}
                    >
                      {summary}
                    </div>
                  </div>
                </div>
                <span
                  className="shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold"
                  style={mutedStyle}
                >
                  매장 식사
                </span>
              </div>

              <div className="grid grid-cols-2 gap-1.5 text-[10.5px] font-bold">
                <div className="rounded-md py-1.5 text-center" style={accentStyle}>
                  매장 식사
                </div>
                <div className="rounded-md border py-1.5 text-center" style={mutedStyle}>
                  포장 (할인 -₩500)
                </div>
              </div>
            </div>

            <div className="flex-1 space-y-2 overflow-hidden">
              {orderLines.map((line) => (
                <div
                  key={line.name}
                  className="flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2"
                  style={mutedStyle}
                >
                  <div className="min-w-0">
                    <div
                      className="truncate text-[11px] font-bold"
                      style={{ color: 'var(--bs-text)' }}
                    >
                      {line.name}
                    </div>
                    <div className="truncate text-[9.5px]">{line.opt}</div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div
                      className="font-mono text-[11px] font-bold"
                      style={{ color: 'var(--bs-text)' }}
                    >
                      {line.price}
                    </div>
                    <div className="text-[9.5px]">수량 {line.qty}</div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="space-y-2.5 border-t pt-3"
              style={{ borderColor: 'var(--bs-border)' }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                  총 결제 금액
                </span>
                <span
                  className="font-mono text-lg font-black whitespace-nowrap"
                  style={{ color: 'var(--bs-accent)' }}
                >
                  {total}
                </span>
              </div>
              <button
                type="button"
                className="flex w-full items-center justify-center gap-2 whitespace-nowrap px-4 py-2.5 text-xs font-extrabold"
                style={accentStyle}
              >
                <CreditCard className="h-4 w-4 shrink-0" />
                <span>{cta}</span>
              </button>
            </div>
          </div>
        );
      }

      return (
        <div
          className="flex h-full w-full items-center justify-between gap-3 border px-4 py-3"
          style={cardStyle}
        >
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
              style={mutedStyle}
            >
              <ShoppingBag className="h-5 w-5" style={{ color: 'var(--bs-accent)' }} />
            </div>
            <div className="min-w-0">
              <div className="truncate text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                담은 주문 내역 (매장 식사)
              </div>
              <div className="truncate text-sm font-extrabold">{summary}</div>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <div className="text-right">
              <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                총 결제 금액
              </div>
              <div
                className="font-mono text-lg font-black whitespace-nowrap"
                style={{ color: 'var(--bs-accent)' }}
              >
                {total}
              </div>
            </div>
            <button
              type="button"
              className="flex shrink-0 items-center gap-2 whitespace-nowrap px-4 py-2.5 text-xs font-extrabold"
              style={accentStyle}
            >
              <CreditCard className="h-4 w-4 shrink-0" />
              <span>{cta}</span>
            </button>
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
