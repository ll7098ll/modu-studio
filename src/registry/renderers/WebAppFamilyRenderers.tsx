import {
  Activity,
  Bookmark,
  Bot,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Database,
  FileText,
  Film,
  Hash,
  Headphones,
  Inbox,
  Layers,
  Link2,
  Mail,
  MessageSquare,
  Mic,
  Monitor,
  MousePointer2,
  Palette,
  Paperclip,
  Pause,
  Play,
  Plus,
  Presentation,
  Send,
  Sliders,
  Smartphone,
  Sparkles,
  Star,
  StickyNote,
  Terminal,
  Volume2,
  Wand2,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';
import type { SandboxNode } from '@/types/studio';
import type { RendererContext } from './CoreFamilyRenderers';

const str = (node: SandboxNode, key: string, fb: string) =>
  typeof node.props[key] === 'string' && (node.props[key] as string).trim()
    ? (node.props[key] as string)
    : fb;

const num = (node: SandboxNode, key: string, fb: number, min = 1, max = 999) => {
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

export function WebAppFamilyRenderer({ node, isPlayMode }: RendererContext): ReactNode {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeTab, setActiveTab] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');

  switch (node.componentType) {
    // ================= ① 협업 · 메시징 · 캘린더 (6) =================
    case 'webapp-channel-chat': {
      const channel = str(node, 'channel', '# product-launch');
      const topic = str(node, 'topic', 'v2.4 출시 일정 및 실시간 디자인 QA 공유 채널');
      const online = num(node, 'onlineCount', 18);
      const msgs = [
        {
          user: '김서연',
          role: 'PM',
          time: '10:14',
          text: '오늘 오후 2시 배포 전 체크리스트 최종 업데이트했습니다. 결제 웹훅 재시도 케이스만 확인 부탁드려요!',
          reactions: ['✅ 6', '🚀 4'],
          thread: '답글 5개 · 마지막 10:21',
        },
        {
          user: '박도현',
          role: 'BE',
          time: '10:18',
          text: '스테이징 환경 1,000건 부하 테스트 통과했습니다. p95 응답속도 62ms 유지 중입니다.',
          reactions: ['🔥 8'],
          thread: '',
        },
        {
          user: '이지수',
          role: 'Design',
          time: '10:24',
          text: '모바일 바텀시트 간격 8px 정렬 패치 올렸어요. 프리뷰 링크 공유드립니다.',
          reactions: ['👀 3', '❤️ 5'],
          thread: '답글 2개 · 마지막 10:26',
        },
      ];
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={cardStyle}>
          <div
            className="flex items-center justify-between border-b px-4 py-2.5"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-extrabold">
                <Hash className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
                <span className="truncate">{channel.replace(/^#\s*/, '')}</span>
              </div>
              <div className="truncate text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                {topic}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2 text-[10.5px]">
              <span
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono font-semibold"
                style={mutedStyle}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ background: 'var(--bs-success)' }}
                />
                {online}명 접속
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-3 overflow-hidden p-4">
            {msgs.map((m) => (
              <div key={m.time} className="flex gap-2.5">
                <div
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10.5px] font-bold"
                  style={accentStyle}
                >
                  {m.user.slice(0, 1)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <span className="font-bold">{m.user}</span>
                    <span
                      className="rounded px-1.5 py-0.5 font-mono text-[9px] font-semibold"
                      style={mutedStyle}
                    >
                      {m.role}
                    </span>
                    <span
                      className="font-mono text-[10px]"
                      style={{ color: 'var(--bs-text-muted)' }}
                    >
                      {m.time}
                    </span>
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed">{m.text}</p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    {m.reactions.map((r) => (
                      <span
                        key={r}
                        className="rounded-full border px-2 py-0.5 text-[10px] font-semibold"
                        style={mutedStyle}
                      >
                        {r}
                      </span>
                    ))}
                    {m.thread && (
                      <span
                        className="ml-1 flex items-center gap-1 text-[10.5px] font-semibold"
                        style={{ color: 'var(--bs-accent)' }}
                      >
                        <MessageSquare className="h-3 w-3" />
                        {m.thread}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t p-3" style={{ borderColor: 'var(--bs-border)' }}>
            <div
              className="flex items-center justify-between rounded-lg border px-3 py-2 text-[11.5px]"
              style={mutedStyle}
            >
              <span className="truncate">{channel} 채널에 메시지 보내기 · /명령어 입력...</span>
              <div className="flex shrink-0 items-center gap-2">
                <Paperclip className="h-3.5 w-3.5" />
                <span className="rounded px-2 py-1 text-[10.5px] font-bold" style={accentStyle}>
                  <Send className="inline h-3 w-3" />
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'webapp-mail-list': {
      const title = str(node, 'title', '받은편지함 · 미확인 4');
      const filters = str(node, 'filter', '중요,AI 요약,첨부파일')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const isTriage = node.variant === 'triage';
      const items = isTriage
        ? [
            {
              tag: 'P0',
              from: 'PRO-412',
              subj: '결제 웹훅 재시도 실패 알림',
              time: '방금',
              unread: true,
            },
            {
              tag: 'PR',
              from: 'ENG-198',
              subj: '모바일 바텀시트 드래그 물리 개선',
              time: '12분',
              unread: true,
            },
            {
              tag: 'Design',
              from: 'DES-074',
              subj: '다크모드 카드 보더 토큰 리뷰',
              time: '1시간',
              unread: false,
            },
            {
              tag: 'Bug',
              from: 'PRO-399',
              subj: 'Safari 18 폰트 렌더링 간격 오차',
              time: '3시간',
              unread: false,
            },
            {
              tag: 'Spec',
              from: 'PM-082',
              subj: 'Q1 온보딩 체크리스트 A/B 기획',
              time: '어제',
              unread: false,
            },
          ]
        : [
            {
              tag: 'AI 요약',
              from: '김서연 · Acme',
              subj: 'Q4 엔터프라이즈 파일럿 일정 요청',
              time: '10:22',
              unread: true,
            },
            {
              tag: '중요',
              from: 'Stripe Billing',
              subj: '이번 달 정산 리포트가 발행되었습니다',
              time: '09:40',
              unread: true,
            },
            {
              tag: '디자인',
              from: '이지수',
              subj: '신규 대시보드 시안 2차 피드백 공유',
              time: '어제',
              unread: true,
            },
            {
              tag: '미팅',
              from: 'Cal.app',
              subj: '내일 14:00 프로덕트 커피챗 확정',
              time: '어제',
              unread: false,
            },
            {
              tag: '뉴스',
              from: 'Weekly Tech',
              subj: '2026 로컬 퍼스트 웹앱 아키텍처',
              time: '2일 전',
              unread: false,
            },
          ];
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={cardStyle}>
          <div className="border-b px-3.5 py-2.5" style={{ borderColor: 'var(--bs-border)' }}>
            <div className="flex items-center justify-between text-xs font-extrabold">
              <span className="flex items-center gap-1.5">
                <Inbox className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
                {title}
              </span>
              <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                ⌘K
              </span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {filters.slice(0, 3).map((f, i) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => isPlayMode && setActiveTab(i)}
                  className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                  style={activeTab === i ? accentStyle : mutedStyle}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex-1 divide-y overflow-hidden"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            {items.map((item, idx) => (
              <div
                key={item.subj}
                onClick={() => isPlayMode && setSelectedIdx(idx)}
                className="cursor-pointer px-3.5 py-2.5 transition"
                style={{
                  background: selectedIdx === idx ? 'var(--bs-surface-muted)' : 'transparent',
                  borderColor: 'var(--bs-border)',
                }}
              >
                <div className="flex items-center justify-between gap-1 text-[10.5px]">
                  <span className="flex items-center gap-1.5 font-bold">
                    {item.unread && (
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: 'var(--bs-accent)' }}
                      />
                    )}
                    {item.from}
                  </span>
                  <span
                    className="font-mono text-[9.5px]"
                    style={{ color: 'var(--bs-text-muted)' }}
                  >
                    {item.time}
                  </span>
                </div>
                <div className="mt-1 truncate text-[11px] font-semibold">{item.subj}</div>
                <div className="mt-1 flex items-center justify-between">
                  <span
                    className="rounded px-1.5 py-0.5 font-mono text-[9px] font-bold"
                    style={idx === 0 ? accentStyle : mutedStyle}
                  >
                    {item.tag}
                  </span>
                  <Star className="h-3 w-3" style={{ color: 'var(--bs-text-muted)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'webapp-mail-reader': {
      const subject = str(
        node,
        'subject',
        '[협업 제안] Q4 엔터프라이즈 파일럿 도입 일정 확인 요청',
      );
      const sender = str(node, 'sender', '김서연 · 프로덕트 리드 <sy.kim@acme.kr>');
      const summary = str(
        node,
        'summary',
        'AI 요약: 다음 주 화요일 14시 킥오프 미팅 확정 및 보안 체크리스트 송부 요청',
      );
      return (
        <div
          className="flex h-full w-full flex-col justify-between overflow-hidden border p-4"
          style={cardStyle}
        >
          <div>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div
                  className="flex items-center gap-1.5 text-[10px] font-bold"
                  style={{ color: 'var(--bs-accent)' }}
                >
                  <Mail className="h-3.5 w-3.5" /> 스레드 3개 · 중요 표시
                </div>
                <h3 className="mt-1 text-sm font-extrabold leading-snug">{subject}</h3>
                <div className="mt-1 text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {sender} · 오늘 오전 10:22
                </div>
              </div>
              <span className="shrink-0 rounded px-2 py-1 text-[10px] font-bold" style={mutedStyle}>
                보관 (E)
              </span>
            </div>

            <div
              className="mt-3 flex items-start gap-2 rounded-lg border px-3 py-2 text-[11px]"
              style={{ ...mutedStyle, borderColor: 'var(--bs-accent)' }}
            >
              <Sparkles
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: 'var(--bs-accent)' }}
              />
              <span style={{ color: 'var(--bs-text)' }}>{summary}</span>
            </div>

            <div className="mt-3 space-y-2 text-[11.5px] leading-relaxed">
              <p>
                안녕하세요 팀장님, 지난 데모 세션 이후 내부 보안팀 검토가 긍정적으로
                마무리되었습니다.
              </p>
              <p>
                다음 주 화요일(12/2) 오후 2시에 킥오프 미팅을 진행하고 싶습니다. 사전에 SOC2 보안
                체크리스트와 SSO 연동 가이드를 회신해 주시면 바로 계정 프로비저닝을 시작하겠습니다.
              </p>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-[10.5px] font-semibold"
                style={mutedStyle}
              >
                <Paperclip className="h-3 w-3" /> Acme_Pilot_Schedule.pdf (1.4MB)
              </span>
            </div>
          </div>

          <div className="mt-4 border-t pt-3" style={{ borderColor: 'var(--bs-border)' }}>
            <div className="mb-2 text-[10px] font-bold" style={{ color: 'var(--bs-text-muted)' }}>
              AI 원클릭 빠른 답장
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                '화요일 14시 확정 + 문서 첨부',
                '수요일 오전 대안 제안',
                '담당 엔지니어 CC 초대',
              ].map((chipLabel, idx) => (
                <button
                  key={chipLabel}
                  type="button"
                  className="rounded-full px-2.5 py-1 text-[10.5px] font-semibold"
                  style={idx === 0 ? accentStyle : mutedStyle}
                >
                  {chipLabel}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    case 'webapp-calendar-timegrid': {
      const title = str(node, 'title', '2026년 11월 4주차 · 집중 스케줄');
      const tz = str(node, 'timezone', 'KST (UTC+9)');
      const days = ['월 23', '화 24', '수 25', '목 26', '금 27'];
      const hours = ['09:00', '10:00', '11:00', '13:00', '14:00', '16:00'];
      const blocks = [
        { day: 0, row: 0, title: '주간 스프린트 킥오프', meta: '09:30 · Meet', accent: true },
        { day: 1, row: 1, title: '딥워크: 디자인 시스템', meta: '10:00 · 집중', accent: false },
        { day: 2, row: 2, title: '고객 인터뷰 #4', meta: '11:00 · Zoom', accent: true },
        { day: 3, row: 3, title: '제품 지표 리뷰', meta: '13:30 · 회의실 B', accent: false },
        { day: 4, row: 4, title: 'v2.4 데모 & 회고', meta: '14:00 · 전체', accent: true },
      ];
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border p-4" style={cardStyle}>
          <div className="flex items-center justify-between gap-2 pb-3">
            <div className="flex items-center gap-2 text-xs font-extrabold">
              <Calendar className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
              <span>{title}</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-[10px]">
              <span className="rounded px-2 py-0.5" style={mutedStyle}>
                {tz}
              </span>
              <span className="rounded px-2 py-0.5 font-bold" style={accentStyle}>
                + 타임블록
              </span>
            </div>
          </div>

          <div
            className="grid grid-cols-6 gap-1.5 border-b pb-2 text-center text-[10.5px] font-bold"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <span
              className="text-left font-mono text-[9.5px]"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              시간
            </span>
            {days.map((d, i) => (
              <span
                key={d}
                className="rounded py-0.5"
                style={i === 2 ? accentStyle : { color: 'var(--bs-text-muted)' }}
              >
                {d}
              </span>
            ))}
          </div>

          <div className="mt-2 grid flex-1 grid-cols-6 gap-1.5">
            {hours.map((h, rIdx) => (
              <div key={h} className="contents">
                <div className="font-mono text-[9.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {h}
                </div>
                {days.map((d, dIdx) => {
                  const found = blocks.find((b) => b.day === dIdx && b.row === rIdx);
                  return (
                    <div
                      key={`${h}-${d}`}
                      className="rounded border p-1.5 text-[9.5px]"
                      style={
                        found
                          ? found.accent
                            ? { ...accentStyle, borderColor: 'var(--bs-accent)' }
                            : { ...cardStyle, borderColor: 'var(--bs-accent)' }
                          : { ...mutedStyle, opacity: 0.6 }
                      }
                    >
                      {found ? (
                        <>
                          <div className="truncate font-bold">{found.title}</div>
                          <div className="truncate opacity-80">{found.meta}</div>
                        </>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'webapp-booking-slots': {
      const title = str(node, 'title', '30분 프로덕트 커피챗 · 데모 미팅');
      const slug = str(node, 'slug', 'cal.app/minsu/30min-demo');
      const duration = str(node, 'duration', '30분 · Google Meet 자동 생성');
      const slots = ['10:00', '10:30', '11:00', '14:00', '14:30', '15:30', '16:00', '17:00'];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <div
                className="flex items-center gap-1.5 text-[10.5px] font-bold"
                style={{ color: 'var(--bs-accent)' }}
              >
                <Link2 className="h-3.5 w-3.5" />
                {slug}
              </div>
              <h3 className="mt-1 text-sm font-extrabold">{title}</h3>
              <div
                className="mt-0.5 flex items-center gap-1.5 text-[11px]"
                style={{ color: 'var(--bs-text-muted)' }}
              >
                <Clock className="h-3 w-3" /> {duration}
              </div>
            </div>
            <span className="rounded px-2.5 py-1 text-[10.5px] font-bold" style={accentStyle}>
              링크 복사
            </span>
          </div>

          <div className="my-3 grid grid-cols-2 gap-2 @md:grid-cols-4">
            {slots.map((slot, i) => (
              <button
                key={slot}
                type="button"
                onClick={() => isPlayMode && setSelectedIdx(i)}
                className="rounded-md border py-2 font-mono text-xs font-bold transition"
                style={selectedIdx === i ? accentStyle : mutedStyle}
              >
                {slot}
              </button>
            ))}
          </div>

          <div
            className="flex items-center justify-between border-t pt-2.5 text-[10.5px]"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <span style={{ color: 'var(--bs-text-muted)' }}>
              Google · Apple 캘린더 충돌 자동 차단됨
            </span>
            <span className="font-bold" style={{ color: 'var(--bs-success)' }}>
              ● 예약 가능 (주간 14슬롯)
            </span>
          </div>
        </div>
      );
    }

    case 'webapp-thread-inspector': {
      const title = str(node, 'title', 'PRO-412 · 결제 웹훅 재시도');
      const status = str(node, 'status', '진행 중 (In Progress)');
      const priority = str(node, 'priority', '긴급 (Urgent)');
      const assignee = str(node, 'assignee', '박도현 · 백엔드');
      const rows = [
        { k: '상태', v: status },
        { k: '우선순위', v: priority },
        { k: '담당자', v: assignee },
        { k: '스프린트', v: 'Cycle 24 · 11월' },
        { k: '연결 PR', v: '#1284 (체크 통과)' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div>
            <div
              className="flex items-center justify-between text-[10px] font-bold"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              <span>세부 속성</span>
              <Sliders className="h-3.5 w-3.5" />
            </div>
            <div className="mt-2 text-xs font-extrabold leading-snug">{title}</div>
            <div className="mt-3 space-y-2">
              {rows.map((r) => (
                <div
                  key={r.k}
                  className="flex items-center justify-between rounded border px-2.5 py-2 text-[10.5px]"
                  style={mutedStyle}
                >
                  <span>{r.k}</span>
                  <span className="font-bold" style={{ color: 'var(--bs-text)' }}>
                    {r.v}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {['결제', '백엔드', 'v2.4'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full px-2 py-0.5 text-[10px] font-semibold"
                  style={mutedStyle}
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          <button type="button" className="mt-3 w-full py-2 text-xs font-bold" style={accentStyle}>
            상태 업데이트 · 완료 처리
          </button>
        </div>
      );
    }

    // ================= ② 크리에이티브 툴 · 에디터 · 노코드 빌더 (6) =================
    case 'webapp-whiteboard-canvas': {
      const title = str(node, 'title', 'Q1 서비스 플로우 브레인스토밍');
      const cursors = str(node, 'cursors', '지수,민호,현우')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const stickies = [
        { head: '핵심 문제', body: '첫 방문 30초 내 템플릿 탐색 이탈률 24% 개선', tag: '👍 9' },
        {
          head: '아이디어 A',
          body: '한 줄 입력 즉시 4안 시안 생성 온보딩 전면 배치',
          tag: '🔥 12',
        },
        { head: '아이디어 B', body: '3단 앱 쉘 프리셋 1클릭 전환 바 제공', tag: '✨ 7' },
        { head: '다음 액션', body: '프로토타입 테스트 5명 모집 (금요일까지)', tag: '✅ 4' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-extrabold">
              <StickyNote className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
              <span>{title}</span>
            </div>
            <div className="flex items-center gap-1">
              {cursors.slice(0, 3).map((c) => (
                <span
                  key={c}
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold"
                  style={mutedStyle}
                >
                  <MousePointer2 className="h-2.5 w-2.5" style={{ color: 'var(--bs-accent)' }} />
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div
            className="my-3 grid flex-1 grid-cols-2 gap-3 rounded-lg border border-dashed p-3.5"
            style={{ borderColor: 'var(--bs-border)', background: 'var(--bs-surface-muted)' }}
          >
            {stickies.map((st, idx) => (
              <div
                key={st.head}
                className="flex flex-col justify-between rounded-lg border p-3"
                style={{
                  ...cardStyle,
                  borderColor: idx === 1 ? 'var(--bs-accent)' : 'var(--bs-border)',
                }}
              >
                <div>
                  <span
                    className="font-mono text-[9.5px] font-bold"
                    style={{ color: 'var(--bs-accent)' }}
                  >
                    {st.head}
                  </span>
                  <p className="mt-1 text-[11px] font-semibold leading-snug">{st.body}</p>
                </div>
                <div
                  className="mt-2 flex items-center justify-between text-[10px]"
                  style={{ color: 'var(--bs-text-muted)' }}
                >
                  <span>{st.tag}</span>
                  <span>투표</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10.5px]">
            <div className="flex items-center gap-1.5">
              {['선택 V', '포스트잇 S', '도형 R', '화살표 L', '코멘트 C'].map((tool, i) => (
                <span
                  key={tool}
                  className="rounded px-2 py-1 font-mono text-[10px] font-semibold"
                  style={i === 1 ? accentStyle : mutedStyle}
                >
                  {tool}
                </span>
              ))}
            </div>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              100%
            </span>
          </div>
        </div>
      );
    }

    case 'webapp-form-canvas': {
      const title = str(node, 'title', '신규 온보딩 만족도 & 기능 우선순위 설문');
      const rate = str(node, 'completionRate', '84.2%');
      const questions = [
        {
          q: 'Q1. 주로 어떤 유형의 웹앱을 제작하시나요?',
          type: '단일 선택 · 필수',
          logic: '조건 분기 → Q3',
        },
        {
          q: 'Q2. 가장 자주 사용하는 프론트엔드 스택은?',
          type: '다중 선택 · 칩',
          logic: '기본 흐름',
        },
        {
          q: 'Q3. 현재 워크플로우에서 가장 아쉬운 점은?',
          type: '장문 입력 · AI 요약',
          logic: '제출 완료',
        },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between gap-2">
            <div>
              <span
                className="font-mono text-[9.5px] font-bold"
                style={{ color: 'var(--bs-accent)' }}
              >
                FORM CANVAS · AUTO-SAVED
              </span>
              <h3 className="mt-0.5 text-sm font-extrabold">{title}</h3>
            </div>
            <span
              className="rounded-full px-2.5 py-1 font-mono text-[10px] font-bold"
              style={accentStyle}
            >
              예상 완료율 {rate}
            </span>
          </div>

          <div className="my-3 flex-1 space-y-2.5">
            {questions.map((item, idx) => (
              <div
                key={item.q}
                onClick={() => isPlayMode && setSelectedIdx(idx)}
                className="cursor-pointer rounded-lg border p-3"
                style={{
                  ...mutedStyle,
                  borderColor: selectedIdx === idx ? 'var(--bs-accent)' : 'var(--bs-border)',
                  background: selectedIdx === idx ? 'var(--bs-surface)' : 'var(--bs-surface-muted)',
                }}
              >
                <div
                  className="flex items-center justify-between gap-2 text-[11.5px] font-bold"
                  style={{ color: 'var(--bs-text)' }}
                >
                  <span>{item.q}</span>
                  <span
                    className="shrink-0 font-mono text-[9.5px]"
                    style={{ color: 'var(--bs-accent)' }}
                  >
                    {item.logic}
                  </span>
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[10px]">
                  <span>{item.type}</span>
                  <span>드래그하여 순서 변경</span>
                </div>
              </div>
            ))}
          </div>

          <div
            className="flex items-center justify-between border-t pt-2.5 text-[11px]"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <span
              className="flex items-center gap-1 font-semibold"
              style={{ color: 'var(--bs-accent)' }}
            >
              <Plus className="h-3.5 w-3.5" /> 질문 블록 추가 (/)
            </span>
            <span className="rounded px-3 py-1 font-bold" style={accentStyle}>
              폼 게시 · 링크 공유
            </span>
          </div>
        </div>
      );
    }

    case 'webapp-video-timeline': {
      const project = str(node, 'project', '신제품_런칭_릴스_최종.mp4');
      const duration = str(node, 'duration', '00:42 / 01:15');
      const tracks = [
        { label: 'V1 영상', clips: ['인트로 0:08', '핵심 데모 0:24', 'CTA 클로징 0:18'] },
        { label: 'T1 자막', clips: ['AI 자동 자막 (한/영) · 14구간 동기화'] },
        { label: 'A1 음원', clips: ['Lo-Fi Beat 118bpm · 자동 덕킹 -12dB'] },
      ];
      return (
        <div
          className="flex h-full w-full flex-col justify-between border px-4 py-3"
          style={cardStyle}
        >
          <div className="flex items-center justify-between gap-2 text-[11px]">
            <div className="flex items-center gap-2 font-bold">
              <button
                type="button"
                onClick={() => isPlayMode && setPlaying((p) => !p)}
                className="flex h-6 w-6 items-center justify-center rounded-full"
                style={accentStyle}
              >
                {playing ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
              </button>
              <Film className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              <span>{project}</span>
            </div>
            <div className="flex items-center gap-3 font-mono text-[10.5px]">
              <span style={{ color: 'var(--bs-accent)' }}>{duration}</span>
              <span className="rounded px-2 py-0.5 font-semibold" style={mutedStyle}>
                분할 (B) · 자막 AI · 4K 60fps
              </span>
            </div>
          </div>

          <div className="mt-2 space-y-1.5">
            {tracks.map((tr, tIdx) => (
              <div key={tr.label} className="flex items-center gap-2">
                <span
                  className="w-16 shrink-0 font-mono text-[10px] font-bold"
                  style={{ color: 'var(--bs-text-muted)' }}
                >
                  {tr.label}
                </span>
                <div className="flex flex-1 gap-1.5">
                  {tr.clips.map((clip, cIdx) => (
                    <div
                      key={clip}
                      className="flex-1 truncate rounded border px-2.5 py-1 text-[10px] font-semibold"
                      style={
                        tIdx === 0 && cIdx === 1
                          ? { ...accentStyle, borderColor: 'var(--bs-accent)' }
                          : { ...mutedStyle, color: 'var(--bs-text)' }
                      }
                    >
                      {clip}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'webapp-slide-stage': {
      const slideTitle = str(node, 'slideTitle', '2026 Q4 프로덕트 성장 전략 & 로드맵');
      const slideIndex = str(node, 'slideIndex', '03 / 14');
      const subtitle = str(
        node,
        'subtitle',
        '월간 활성 워크스페이스 3.4배 성장과 AI 자동화 도입 성과',
      );
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between text-[11px]">
            <span className="flex items-center gap-1.5 font-bold">
              <Presentation className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              슬라이드 스테이지 (16:9)
            </span>
            <div className="flex items-center gap-2 font-mono text-[10px]">
              <span className="rounded px-2 py-0.5" style={mutedStyle}>
                {slideIndex}
              </span>
              <span className="rounded px-2 py-0.5 font-bold" style={accentStyle}>
                <Wand2 className="mr-1 inline h-3 w-3" /> AI 레이아웃 변환
              </span>
            </div>
          </div>

          <div
            className="my-3 flex flex-1 flex-col justify-between rounded-xl border p-6"
            style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
          >
            <div>
              <span
                className="font-mono text-[10px] font-extrabold"
                style={{ color: 'var(--bs-accent)' }}
              >
                EXECUTIVE SUMMARY · 2026
              </span>
              <h2 className="mt-2 text-lg font-extrabold tracking-tight">{slideTitle}</h2>
              <p
                className="mt-1.5 text-xs leading-relaxed"
                style={{ color: 'var(--bs-text-muted)' }}
              >
                {subtitle}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { k: '활성 팀', v: '14,200+' },
                { k: '순 매출 유지율', v: '128%' },
                { k: 'AI 자동 생성', v: '3.4x' },
              ].map((m) => (
                <div key={m.k} className="rounded-lg border p-3" style={cardStyle}>
                  <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                    {m.k}
                  </div>
                  <div
                    className="mt-1 font-mono text-base font-extrabold"
                    style={{ color: 'var(--bs-accent)' }}
                  >
                    {m.v}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="flex items-center justify-between text-[10.5px]"
            style={{ color: 'var(--bs-text-muted)' }}
          >
            <span>발표자 노트: 핵심 지표 3가지를 강조한 뒤 다음 분기 확장 계획으로 전환</span>
            <span className="font-semibold" style={{ color: 'var(--bs-text)' }}>
              발표 시작 (⌘⏎)
            </span>
          </div>
        </div>
      );
    }

    case 'webapp-inspector-panel': {
      const title = str(node, 'title', '선택 레이어 속성');
      const secA = str(node, 'sectionA', '크기 · 여백 (Auto)');
      const secB = str(node, 'sectionB', '채우기 · 테두리 · 반경');
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="space-y-3">
            <div
              className="flex items-center justify-between border-b pb-2"
              style={{ borderColor: 'var(--bs-border)' }}
            >
              <span className="flex items-center gap-1.5 text-xs font-extrabold">
                <Layers className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
                {title}
              </span>
              <span className="font-mono text-[9.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                AUTO
              </span>
            </div>

            <div>
              <div
                className="mb-1.5 text-[10px] font-bold"
                style={{ color: 'var(--bs-text-muted)' }}
              >
                {secA}
              </div>
              <div className="grid grid-cols-2 gap-1.5 font-mono text-[10.5px]">
                {[
                  ['W', '760'],
                  ['H', '480'],
                  ['Gap', '16px'],
                  ['Pad', '24px'],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex items-center justify-between rounded border px-2 py-1.5"
                    style={mutedStyle}
                  >
                    <span>{k}</span>
                    <span className="font-bold" style={{ color: 'var(--bs-text)' }}>
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div
                className="mb-1.5 text-[10px] font-bold"
                style={{ color: 'var(--bs-text-muted)' }}
              >
                {secB}
              </div>
              <div className="space-y-1.5 text-[10.5px]">
                <div
                  className="flex items-center justify-between rounded border px-2.5 py-1.5"
                  style={mutedStyle}
                >
                  <span>포인트 컬러</span>
                  <span
                    className="flex items-center gap-1.5 font-mono font-bold"
                    style={{ color: 'var(--bs-text)' }}
                  >
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ background: 'var(--bs-accent)' }}
                    />
                    Accent
                  </span>
                </div>
                <div
                  className="flex items-center justify-between rounded border px-2.5 py-1.5"
                  style={mutedStyle}
                >
                  <span>모서리 반경</span>
                  <span className="font-mono font-bold" style={{ color: 'var(--bs-text)' }}>
                    12px
                  </span>
                </div>
                <div
                  className="flex items-center justify-between rounded border px-2.5 py-1.5"
                  style={mutedStyle}
                >
                  <span>투명도 · 블러</span>
                  <span className="font-mono font-bold" style={{ color: 'var(--bs-text)' }}>
                    100% · 0px
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button type="button" className="w-full py-2 text-xs font-bold" style={accentStyle}>
            변경 사항 내보내기
          </button>
        </div>
      );
    }

    case 'webapp-token-palette': {
      const title = str(node, 'title', 'Core Brand Design Tokens v3.2');
      const format = str(node, 'format', 'CSS Variables / Tailwind v4');
      const tokens = [
        { name: '--color-accent', label: 'Primary Accent', bg: 'var(--bs-accent)' },
        { name: '--color-surface', label: 'Surface Card', bg: 'var(--bs-surface)' },
        { name: '--color-muted', label: 'Surface Muted', bg: 'var(--bs-surface-muted)' },
        { name: '--color-success', label: 'Success Signal', bg: 'var(--bs-success)' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-extrabold">
              <Palette className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
              {title}
            </span>
            <span
              className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold"
              style={mutedStyle}
            >
              {format}
            </span>
          </div>

          <div className="my-3 grid grid-cols-2 gap-2.5 @md:grid-cols-4">
            {tokens.map((tk) => (
              <div
                key={tk.name}
                className="overflow-hidden rounded-lg border"
                style={{ borderColor: 'var(--bs-border)' }}
              >
                <div
                  className="h-14 w-full border-b"
                  style={{ background: tk.bg, borderColor: 'var(--bs-border)' }}
                />
                <div className="p-2">
                  <div className="truncate font-mono text-[10px] font-bold">{tk.name}</div>
                  <div className="text-[9.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                    {tk.label}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-lg border p-3 font-mono text-[10.5px]" style={mutedStyle}>
            <div className="flex items-center justify-between pb-1.5">
              <span style={{ color: 'var(--bs-text)' }}>tokens.css</span>
              <span
                className="flex items-center gap-1 font-bold"
                style={{ color: 'var(--bs-accent)' }}
              >
                <Copy className="h-3 w-3" /> 복사
              </span>
            </div>
            <div style={{ color: 'var(--bs-text)' }}>
              @theme &#123; --radius-card: 12px; --font-sans: 'Pretendard'; &#125;
            </div>
          </div>
        </div>
      );
    }

    // ================= ③ AI 네이티브 앱 · 리서치 · 바이브코딩 (6) =================
    case 'webapp-vibe-preview': {
      const url = str(node, 'url', 'https://preview-8x2a.app.local/dashboard');
      const appTitle = str(node, 'appTitle', '생성된 실시간 구독 트래커 앱');
      const status = str(node, 'status', '빌드 완료 · 0 에러');
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={cardStyle}>
          <div
            className="flex items-center justify-between gap-2 border-b px-3 py-2"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => isPlayMode && setActiveTab(0)}
                className="rounded px-2 py-1 text-[10.5px] font-bold"
                style={activeTab === 0 ? accentStyle : mutedStyle}
              >
                프리뷰
              </button>
              <button
                type="button"
                onClick={() => isPlayMode && setActiveTab(1)}
                className="rounded px-2 py-1 text-[10.5px] font-bold"
                style={activeTab === 1 ? accentStyle : mutedStyle}
              >
                <Code2 className="mr-0.5 inline h-3 w-3" /> 코드
              </button>
            </div>
            <div
              className="min-w-0 flex-1 truncate rounded border px-2.5 py-1 font-mono text-[10px]"
              style={mutedStyle}
            >
              {url}
            </div>
            <div className="flex shrink-0 items-center gap-1">
              <button
                type="button"
                onClick={() => isPlayMode && setPreviewDevice('desktop')}
                className="rounded p-1"
                style={previewDevice === 'desktop' ? accentStyle : mutedStyle}
                aria-label="데스크톱"
              >
                <Monitor className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => isPlayMode && setPreviewDevice('mobile')}
                className="rounded p-1"
                style={previewDevice === 'mobile' ? accentStyle : mutedStyle}
                aria-label="모바일"
              >
                <Smartphone className="h-3 w-3" />
              </button>
            </div>
          </div>

          <div
            className="flex flex-1 flex-col justify-between p-4"
            style={{ background: 'var(--bs-surface-muted)' }}
          >
            {activeTab === 1 ? (
              <div
                className="flex-1 rounded-lg border p-3 font-mono text-[10.5px] leading-relaxed"
                style={cardStyle}
              >
                <div style={{ color: 'var(--bs-accent)' }}>{'// src/App.tsx — AI Generated'}</div>
                <div>export function SubscriptionApp() &#123;</div>
                <div className="pl-3">const [items] = useSubscriptions();</div>
                <div className="pl-3">return &lt;DashboardGrid data=&#123;items&#125; /&gt;;</div>
                <div>&#125;</div>
              </div>
            ) : (
              <div
                className={`mx-auto flex w-full flex-1 flex-col justify-between rounded-xl border p-4 ${
                  previewDevice === 'mobile' ? 'max-w-[260px]' : ''
                }`}
                style={cardStyle}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold">{appTitle}</span>
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[9.5px] font-bold"
                      style={accentStyle}
                    >
                      LIVE
                    </span>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-lg border p-2.5" style={mutedStyle}>
                      <div className="text-[10px]">월간 고정 지출</div>
                      <div
                        className="mt-1 font-mono text-sm font-extrabold"
                        style={{ color: 'var(--bs-text)' }}
                      >
                        ₩148,500
                      </div>
                    </div>
                    <div className="rounded-lg border p-2.5" style={mutedStyle}>
                      <div className="text-[10px]">절감 가능 구독</div>
                      <div
                        className="mt-1 font-mono text-sm font-extrabold"
                        style={{ color: 'var(--bs-success)' }}
                      >
                        ₩32,000
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5">
                  {[
                    'Notion Plus · ₩14,000/월',
                    'Figma Pro · ₩21,000/월',
                    'Claude Pro · ₩28,000/월',
                  ].map((row) => (
                    <div
                      key={row}
                      className="flex items-center justify-between rounded border px-2.5 py-1.5 text-[10.5px] font-semibold"
                      style={mutedStyle}
                    >
                      <span style={{ color: 'var(--bs-text)' }}>{row}</span>
                      <span style={{ color: 'var(--bs-accent)' }}>활성</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-3 flex items-center justify-between text-[10.5px]">
              <span
                className="flex items-center gap-1 font-mono font-semibold"
                style={{ color: 'var(--bs-success)' }}
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> {status}
              </span>
              <span className="rounded px-3 py-1 font-bold" style={accentStyle}>
                원클릭 배포
              </span>
            </div>
          </div>
        </div>
      );
    }

    case 'webapp-source-notebook': {
      const title = str(node, 'title', '리서치 소스 (5)');
      const audio = str(node, 'audioSummary', 'AI 팟캐스트 요약 (12:40)');
      const sources = [
        { name: '2026_SaaS_벤치마크.pdf', kind: 'PDF' },
        { name: '고객_인터뷰_녹취록.txt', kind: 'DOC' },
        { name: '경쟁사_요금제_분석.url', kind: 'WEB' },
        { name: '유튜브_키노트_세션', kind: 'YT' },
        { name: 'Q3_리텐션_코호트.csv', kind: 'CSV' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold">{title}</span>
              <span className="rounded px-1.5 py-0.5 text-[10px] font-bold" style={accentStyle}>
                + 추가
              </span>
            </div>
            <div className="mt-3 space-y-1.5">
              {sources.map((src) => (
                <div
                  key={src.name}
                  className="flex items-center justify-between gap-1.5 rounded border px-2 py-2 text-[10.5px]"
                  style={mutedStyle}
                >
                  <div className="flex min-w-0 items-center gap-1.5">
                    <Check className="h-3 w-3 shrink-0" style={{ color: 'var(--bs-accent)' }} />
                    <span className="truncate font-semibold" style={{ color: 'var(--bs-text)' }}>
                      {src.name}
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[9px] font-bold">{src.kind}</span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-3 rounded-lg border p-2.5"
            style={{ ...mutedStyle, borderColor: 'var(--bs-accent)' }}
          >
            <div
              className="flex items-center gap-1.5 text-[10.5px] font-bold"
              style={{ color: 'var(--bs-text)' }}
            >
              <Headphones className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
              {audio}
            </div>
            <button
              type="button"
              className="mt-2 w-full py-1.5 text-[10.5px] font-bold"
              style={accentStyle}
            >
              오디오 브리핑 재생
            </button>
          </div>
        </div>
      );
    }

    case 'webapp-audio-transcript': {
      const title = str(node, 'title', '주간 프로덕트 리뷰 미팅 · 42분 녹음');
      const speakers = str(node, 'speakers', '화자 3명 감지 · 한국어 99.2%');
      const lines = [
        {
          spk: '화자 A (PM)',
          time: '04:12',
          txt: '이번 스프린트 핵심 목표는 신규 웹앱 3단 쉘 전환율을 40%까지 끌어올리는 것입니다.',
        },
        {
          spk: '화자 B (디자인)',
          time: '05:08',
          txt: '좌측 패널과 우측 인스펙터 폭을 8px 배수로 통일해서 리사이즈 깨짐을 완전히 없앴습니다.',
        },
        {
          spk: '화자 C (개발)',
          time: '06:45',
          txt: '자동 품질 테스트에서 전체 템플릿 0 겹침 검증까지 연결해 두었습니다.',
        },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold">
                <Mic className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
                <span>{title}</span>
              </div>
              <span className="font-mono text-[10px]" style={{ color: 'var(--bs-success)' }}>
                {speakers}
              </span>
            </div>

            <div
              className="mt-3 flex h-12 items-end gap-1 rounded-lg border px-3 py-2"
              style={mutedStyle}
            >
              {[28, 52, 74, 40, 88, 62, 34, 92, 58, 46, 80, 68, 36, 72, 95, 50, 42, 78, 60, 44].map(
                (h, idx) => (
                  <span
                    key={idx}
                    className="flex-1 rounded-full"
                    style={{
                      height: `${h}%`,
                      background: idx < 9 ? 'var(--bs-accent)' : 'var(--bs-border)',
                    }}
                  />
                ),
              )}
            </div>

            <div className="mt-3 space-y-2.5">
              {lines.map((l) => (
                <div
                  key={l.time}
                  className="rounded-lg border p-2.5 text-[11px]"
                  style={mutedStyle}
                >
                  <div
                    className="flex items-center justify-between font-bold"
                    style={{ color: 'var(--bs-text)' }}
                  >
                    <span>{l.spk}</span>
                    <span className="font-mono text-[10px]" style={{ color: 'var(--bs-accent)' }}>
                      {l.time}
                    </span>
                  </div>
                  <p className="mt-1 leading-relaxed" style={{ color: 'var(--bs-text)' }}>
                    {l.txt}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-3 flex items-center justify-between border-t pt-2.5 text-[10.5px]"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <span style={{ color: 'var(--bs-text-muted)' }}>
              AI 추출 액션 아이템 3건 · 노션 동기화
            </span>
            <span className="font-bold" style={{ color: 'var(--bs-accent)' }}>
              요약 공유 →
            </span>
          </div>
        </div>
      );
    }

    case 'webapp-ai-doc-canvas': {
      const docTitle = str(node, 'docTitle', '2026 신규 기능 런칭 보도자료 초안');
      const tone = str(node, 'tone', '전문적 · 간결하게');
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div>
            <div
              className="flex items-center justify-between gap-2 border-b pb-2.5"
              style={{ borderColor: 'var(--bs-border)' }}
            >
              <span className="flex items-center gap-1.5 text-xs font-extrabold">
                <FileText className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
                {docTitle}
              </span>
              <span className="rounded-full px-2 py-0.5 text-[10px] font-bold" style={mutedStyle}>
                톤: {tone}
              </span>
            </div>

            <div className="mt-3 space-y-3 text-[11.5px] leading-relaxed">
              <p>
                차세대 모듈형 웹앱 워크스페이스는 기획자와 개발자가 아이디어를 즉시 실행 가능한
                화면으로 전환할 수 있도록 설계되었습니다.
              </p>
              <div
                className="rounded-lg border p-3"
                style={{ ...mutedStyle, borderColor: 'var(--bs-accent)' }}
              >
                <div className="flex items-center justify-between text-[10px] font-bold">
                  <span className="flex items-center gap-1" style={{ color: 'var(--bs-accent)' }}>
                    <Sparkles className="h-3 w-3" /> AI 문장 다듬기 제안
                  </span>
                  <span style={{ color: 'var(--bs-success)' }}>가독성 +28%</span>
                </div>
                <p className="mt-1.5 font-semibold" style={{ color: 'var(--bs-text)' }}>
                  "아이디어 한 줄에서 배포 가능한 웹앱 UI·스펙까지 — 단 3분 만에 팀 전체의 설계
                  속도를 4배 높입니다."
                </p>
                <div className="mt-2 flex gap-1.5">
                  <button
                    type="button"
                    className="px-2.5 py-1 text-[10px] font-bold"
                    style={accentStyle}
                  >
                    제안 수락
                  </button>
                  <button
                    type="button"
                    className="rounded border px-2.5 py-1 text-[10px] font-semibold"
                    style={cardStyle}
                  >
                    다시 쓰기
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div
            className="flex items-center justify-between border-t pt-2.5 font-mono text-[10px]"
            style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
          >
            <span>1,240자 · 예상 읽기 2분</span>
            <span>Markdown / DOCX 내보내기</span>
          </div>
        </div>
      );
    }

    case 'webapp-prompt-presets': {
      const title = str(node, 'title', '모델 · 프롬프트 프리셋');
      const model = str(node, 'model', 'Gemini 2.5 Pro · 128k');
      const presets = [
        '풀스택 React 앱 생성',
        'UI/UX 접근성 리뷰',
        'SQL 쿼리 최적화',
        '회의록 액션 추출',
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div>
            <div className="text-xs font-extrabold">{title}</div>
            <div
              className="mt-2 rounded-lg border px-2.5 py-2 font-mono text-[10.5px] font-bold"
              style={mutedStyle}
            >
              {model}
            </div>
            <div className="mt-3 space-y-1.5">
              {presets.map((p, idx) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => isPlayMode && setSelectedIdx(idx)}
                  className="flex w-full items-center justify-between rounded border px-2.5 py-2 text-left text-[10.5px] font-semibold"
                  style={selectedIdx === idx ? accentStyle : mutedStyle}
                >
                  <span className="truncate">{p}</span>
                  <Sparkles className="h-3 w-3 shrink-0" />
                </button>
              ))}
            </div>
          </div>
          <div
            className="space-y-1.5 border-t pt-2.5 font-mono text-[10px]"
            style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
          >
            <div className="flex justify-between">
              <span>Temperature</span>
              <span style={{ color: 'var(--bs-text)' }}>0.4</span>
            </div>
            <div className="flex justify-between">
              <span>Max Tokens</span>
              <span style={{ color: 'var(--bs-text)' }}>8,192</span>
            </div>
          </div>
        </div>
      );
    }

    case 'webapp-chatbot-simulator': {
      const botName = str(node, 'botName', '루나 AI 상담 에이전트');
      const rate = str(node, 'resolutionRate', '자동 해결률 87.4%');
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-xs font-extrabold">
              <Bot className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
              {botName}
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold"
              style={accentStyle}
            >
              {rate}
            </span>
          </div>

          <div className="my-3 flex-1 space-y-2 rounded-lg border p-3" style={mutedStyle}>
            <div
              className="ml-auto max-w-[78%] rounded-lg px-3 py-2 text-[11px] font-semibold"
              style={accentStyle}
            >
              팀 요금제에서 연간 결제로 바꾸면 할인율이 어떻게 되나요?
            </div>
            <div className="max-w-[84%] rounded-lg border px-3 py-2 text-[11px]" style={cardStyle}>
              <div className="font-bold" style={{ color: 'var(--bs-accent)' }}>
                {botName} · 근거 문서 2건
              </div>
              <p className="mt-1 leading-relaxed">
                연간 결제 전환 시 <strong>20% 즉시 할인</strong>이 적용되며, 남은 월간 결제 일수는
                자동 일할 차감됩니다. 바로 전환 도와드릴까요?
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10.5px]">
            <span style={{ color: 'var(--bs-text-muted)' }}>
              상담원 핸드오프 조건: 환불 · 장애 키워드
            </span>
            <span className="font-bold" style={{ color: 'var(--bs-accent)' }}>
              임베드 스크립트 복사
            </span>
          </div>
        </div>
      );
    }

    // ================= ④ 데이터 · 개발자 · 개인 생산성 유틸리티 (6) =================
    case 'webapp-notion-db': {
      const title = str(node, 'title', '제품 로드맵 & 콘텐츠 파이프라인 DB');
      const views = str(node, 'views', '전체 표,상태별 보드,월간 캘린더,갤러리')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const rows = [
        {
          name: '웹앱 3단 쉘 레이아웃 엔진',
          status: '진행 중',
          owner: '김민수',
          tag: 'Core',
          due: '11/30',
        },
        {
          name: 'AI 리서치 노트북 템플릿',
          status: '리뷰 중',
          owner: '이지수',
          tag: 'AI',
          due: '12/02',
        },
        {
          name: 'SQL 데이터 그리드 블록',
          status: '완료',
          owner: '박도현',
          tag: 'DevTools',
          due: '11/28',
        },
        {
          name: '모바일 PWA 반응형 페어',
          status: '예정',
          owner: '최유진',
          tag: 'Mobile',
          due: '12/05',
        },
      ];
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border p-4" style={cardStyle}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-extrabold">{title}</h3>
            <span className="rounded px-2.5 py-1 text-[10.5px] font-bold" style={accentStyle}>
              + 새 항목
            </span>
          </div>

          <div
            className="mt-2.5 flex items-center gap-1.5 border-b pb-2"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            {views.map((v, idx) => (
              <button
                key={v}
                type="button"
                onClick={() => isPlayMode && setActiveTab(idx)}
                className="rounded px-2.5 py-1 text-[10.5px] font-bold"
                style={activeTab === idx ? accentStyle : mutedStyle}
              >
                {v}
              </button>
            ))}
          </div>

          <div className="mt-2.5 flex-1 space-y-1.5">
            {rows.map((r) => (
              <div
                key={r.name}
                className="grid grid-cols-12 items-center gap-2 rounded-md border px-3 py-2 text-[11px]"
                style={mutedStyle}
              >
                <span className="col-span-5 truncate font-bold" style={{ color: 'var(--bs-text)' }}>
                  {r.name}
                </span>
                <span
                  className="col-span-2 rounded px-1.5 py-0.5 text-center text-[9.5px] font-bold"
                  style={cardStyle}
                >
                  {r.status}
                </span>
                <span className="col-span-2 truncate text-[10.5px]">{r.owner}</span>
                <span
                  className="col-span-2 font-mono text-[10px]"
                  style={{ color: 'var(--bs-accent)' }}
                >
                  {r.tag}
                </span>
                <span className="col-span-1 text-right font-mono text-[10px]">{r.due}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'webapp-sql-grid': {
      const tableName = str(node, 'tableName', 'public.subscriptions (4,820 rows)');
      const query = str(
        node,
        'query',
        'SELECT id, org_name, plan, mrr_krw, status FROM subscriptions ORDER BY mrr_krw DESC LIMIT 50;',
      );
      const rows = [
        ['sub_901', 'Acme Korea', 'Enterprise', '₩4,200,000', 'active'],
        ['sub_902', 'Nova Studio', 'Team Pro', '₩1,280,000', 'active'],
        ['sub_903', 'Orbit Labs', 'Team Pro', '₩960,000', 'trialing'],
        ['sub_904', 'Kite Works', 'Starter', '₩240,000', 'active'],
      ];
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border p-4" style={cardStyle}>
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 font-mono text-xs font-extrabold">
              <Database className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
              {tableName}
            </span>
            <span
              className="rounded px-2.5 py-1 font-mono text-[10.5px] font-bold"
              style={accentStyle}
            >
              ▶ Run SQL (⌘⏎)
            </span>
          </div>

          <div
            className="mt-2.5 rounded-lg border px-3 py-2 font-mono text-[10.5px]"
            style={mutedStyle}
          >
            <span style={{ color: 'var(--bs-text)' }}>{query}</span>
          </div>

          <div
            className="mt-3 flex-1 overflow-hidden rounded-lg border"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <div
              className="grid grid-cols-5 border-b px-3 py-1.5 font-mono text-[10px] font-bold"
              style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
            >
              <span>id (uuid)</span>
              <span>org_name</span>
              <span>plan</span>
              <span>mrr_krw</span>
              <span>status</span>
            </div>
            <div
              className="divide-y font-mono text-[10.5px]"
              style={{ borderColor: 'var(--bs-border)' }}
            >
              {rows.map((r) => (
                <div key={r[0]} className="grid grid-cols-5 px-3 py-2">
                  <span style={{ color: 'var(--bs-text-muted)' }}>{r[0]}</span>
                  <span className="truncate font-semibold">{r[1]}</span>
                  <span>{r[2]}</span>
                  <span style={{ color: 'var(--bs-accent)' }}>{r[3]}</span>
                  <span
                    style={{ color: r[4] === 'active' ? 'var(--bs-success)' : 'var(--bs-warning)' }}
                  >
                    {r[4]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    case 'webapp-api-client': {
      const method = str(node, 'method', 'POST');
      const endpoint = str(node, 'endpoint', 'https://api.service.dev/v2/workspaces/sync');
      const latency = str(node, 'latency', '200 OK · 84ms · 2.4KB');
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div>
            <div className="flex items-center gap-2">
              <span
                className="rounded px-2.5 py-1.5 font-mono text-[11px] font-extrabold"
                style={accentStyle}
              >
                {method}
              </span>
              <div
                className="min-w-0 flex-1 truncate rounded border px-3 py-1.5 font-mono text-[11px]"
                style={mutedStyle}
              >
                <span style={{ color: 'var(--bs-text)' }}>{endpoint}</span>
              </div>
              <span className="rounded px-3 py-1.5 text-[11px] font-bold" style={accentStyle}>
                Send
              </span>
            </div>

            <div className="mt-3 flex gap-1.5 text-[10.5px]">
              {['Params', 'Headers (3)', 'Body JSON', 'Auth Bearer'].map((tab, idx) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => isPlayMode && setActiveTab(idx)}
                  className="rounded px-2.5 py-1 font-semibold"
                  style={activeTab === idx ? accentStyle : mutedStyle}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="mt-3 grid gap-2.5 @md:grid-cols-2">
              <div className="rounded-lg border p-3 font-mono text-[10.5px]" style={mutedStyle}>
                <div className="mb-1 text-[9.5px] font-bold">REQUEST PAYLOAD</div>
                <div style={{ color: 'var(--bs-text)' }}>
                  &#123; "workspaceId": "ws_24k", "syncMode": "incremental", "notify": true &#125;
                </div>
              </div>
              <div className="rounded-lg border p-3 font-mono text-[10.5px]" style={mutedStyle}>
                <div className="mb-1 flex items-center justify-between text-[9.5px] font-bold">
                  <span>RESPONSE</span>
                  <span style={{ color: 'var(--bs-success)' }}>{latency}</span>
                </div>
                <div style={{ color: 'var(--bs-text)' }}>
                  &#123; "ok": true, "syncedRecords": 142, "traceId": "tr_9a8f" &#125;
                </div>
              </div>
            </div>
          </div>

          <div
            className="flex items-center justify-between border-t pt-2.5 font-mono text-[10px]"
            style={{ borderColor: 'var(--bs-border)', color: 'var(--bs-text-muted)' }}
          >
            <span>cURL · TypeScript fetch 코드 자동 복사</span>
            <span>환경: Production</span>
          </div>
        </div>
      );
    }

    case 'webapp-log-stream': {
      const query = str(node, 'query', 'service:checkout-api env:prod status:error');
      const errorRate = str(node, 'errorRate', '0.14% (최근 1시간 18건)');
      const logs = [
        {
          lvl: 'ERROR',
          time: '14:22:08',
          msg: 'WebhookTimeoutError: Stripe retry #3 exceeded 5000ms',
        },
        { lvl: 'WARN', time: '14:21:54', msg: 'Redis pool saturation 84% on ap-northeast-2a' },
        { lvl: 'INFO', time: '14:21:40', msg: 'POST /v2/orders 201 Created (48ms) trace=9f4a' },
        { lvl: 'ERROR', time: '14:20:11', msg: 'RateLimitExceeded: tenant=org_812 (1200 req/min)' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div>
            <div className="flex items-center justify-between gap-2">
              <div
                className="flex min-w-0 flex-1 items-center gap-2 rounded border px-2.5 py-1.5 font-mono text-[10.5px]"
                style={mutedStyle}
              >
                <Terminal className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--bs-accent)' }} />
                <span className="truncate" style={{ color: 'var(--bs-text)' }}>
                  {query}
                </span>
              </div>
              <span
                className="shrink-0 font-mono text-[10px] font-bold"
                style={{ color: 'var(--bs-destructive)' }}
              >
                <Activity className="mr-1 inline h-3 w-3" />
                {errorRate}
              </span>
            </div>

            <div
              className="mt-3 flex h-12 items-end gap-1 rounded border px-2.5 py-1.5"
              style={mutedStyle}
            >
              {[22, 30, 26, 42, 34, 86, 94, 48, 32, 28, 36, 44, 24, 30, 62, 38].map((h, i) => (
                <span
                  key={i}
                  className="flex-1 rounded-t"
                  style={{
                    height: `${h}%`,
                    background: h > 70 ? 'var(--bs-destructive)' : 'var(--bs-accent)',
                  }}
                />
              ))}
            </div>

            <div className="mt-3 space-y-1.5 font-mono text-[10px]">
              {logs.map((l) => (
                <div
                  key={l.time}
                  className="flex items-center gap-2 rounded border px-2.5 py-1.5"
                  style={mutedStyle}
                >
                  <span
                    className="w-12 shrink-0 font-extrabold"
                    style={{
                      color:
                        l.lvl === 'ERROR'
                          ? 'var(--bs-destructive)'
                          : l.lvl === 'WARN'
                            ? 'var(--bs-warning)'
                            : 'var(--bs-success)',
                    }}
                  >
                    {l.lvl}
                  </span>
                  <span className="shrink-0">{l.time}</span>
                  <span className="truncate" style={{ color: 'var(--bs-text)' }}>
                    {l.msg}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-2 flex items-center justify-between font-mono text-[10px]"
            style={{ color: 'var(--bs-text-muted)' }}
          >
            <span>실시간 스트리밍 활성 (Tail)</span>
            <span style={{ color: 'var(--bs-accent)' }}>스택 트레이스 열기 →</span>
          </div>
        </div>
      );
    }

    case 'webapp-pomodoro-timer': {
      const task = str(node, 'task', '디자인 시스템 v3 컴포넌트 명세 작성');
      const timer = str(node, 'timer', '18:42');
      const sessions = str(node, 'sessions', '오늘 4 / 6 세션 완료');
      const sounds = [
        { name: '빗소리 (Rain)', level: 72 },
        { name: '성수 카페 소음', level: 45 },
        { name: 'Lo-Fi 피아노', level: 60 },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-5" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span
              className="rounded-full px-2.5 py-0.5 text-[10.5px] font-bold"
              style={accentStyle}
            >
              DEEP FOCUS · 25분
            </span>
            <span className="font-mono text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
              {sessions}
            </span>
          </div>

          <div className="my-3 grid items-center gap-4 @md:grid-cols-2">
            <div
              className="flex flex-col items-center justify-center rounded-xl border p-5 text-center"
              style={mutedStyle}
            >
              <div
                className="font-mono text-4xl font-black tracking-tight"
                style={{ color: 'var(--bs-text)' }}
              >
                {timer}
              </div>
              <div className="mt-2 text-xs font-bold" style={{ color: 'var(--bs-text)' }}>
                {task}
              </div>
              <button
                type="button"
                onClick={() => isPlayMode && setPlaying((p) => !p)}
                className="mt-3 px-5 py-1.5 text-xs font-bold"
                style={accentStyle}
              >
                {playing ? '일시정지' : '집중 계속하기'}
              </button>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-extrabold">
                <Volume2 className="h-4 w-4" style={{ color: 'var(--bs-accent)' }} />
                앰비언트 사운드 믹서
              </div>
              {sounds.map((s) => (
                <div key={s.name} className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold">
                    <span>{s.name}</span>
                    <span className="font-mono" style={{ color: 'var(--bs-text-muted)' }}>
                      {s.level}%
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full" style={mutedStyle}>
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${s.level}%`, background: 'var(--bs-accent)' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    case 'webapp-bookmark-reader': {
      const title = str(node, 'title', 'Local-First 소프트웨어가 차세대 웹앱의 표준이 되는 이유');
      const source = str(node, 'source', 'inkandswitch.com · 읽는 시간 8분 · 하이라이트 4개');
      return (
        <div className="flex h-full w-full flex-col justify-between border p-5" style={cardStyle}>
          <div>
            <div className="flex items-center justify-between gap-2 text-[10.5px]">
              <span
                className="flex items-center gap-1.5 font-bold"
                style={{ color: 'var(--bs-accent)' }}
              >
                <Bookmark className="h-3.5 w-3.5" /> 읽기 목록 · 아카이브
              </span>
              <span className="font-mono" style={{ color: 'var(--bs-text-muted)' }}>
                진행률 64%
              </span>
            </div>
            <h3 className="mt-2 text-base font-extrabold leading-snug">{title}</h3>
            <div className="mt-1 text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
              {source}
            </div>

            <div
              className="mt-4 rounded-lg border-l-4 p-3 text-xs leading-relaxed"
              style={{
                background: 'var(--bs-surface-muted)',
                borderLeftColor: 'var(--bs-accent)',
                color: 'var(--bs-text)',
              }}
            >
              "네트워크 지연 없이 0ms로 반응하는 로컬 데이터베이스와 CRDT 동기화는 브라우저 웹앱을
              네이티브 데스크톱 소프트웨어 수준으로 끌어올립니다."
              <div
                className="mt-1.5 text-[10px] font-semibold"
                style={{ color: 'var(--bs-accent)' }}
              >
                메모: 우리 제품 IndexedDB 오프라인 우선 전략에 그대로 적용 가능
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {['#아키텍처', '#로컬퍼스트', '#웹앱UX', '#필독'].map((t) => (
                <span
                  key={t}
                  className="rounded-full px-2.5 py-0.5 text-[10px] font-semibold"
                  style={mutedStyle}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div
            className="flex items-center justify-between border-t pt-2.5 text-[10.5px]"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <span style={{ color: 'var(--bs-text-muted)' }}>
              Notion · Obsidian 하이라이트 자동 동기화
            </span>
            <span className="font-bold" style={{ color: 'var(--bs-accent)' }}>
              다 읽음 표시 ✓
            </span>
          </div>
        </div>
      );
    }

    default:
      return (
        <div
          className="flex h-full w-full items-center justify-center border p-3 text-xs"
          style={cardStyle}
        >
          {node.name}
        </div>
      );
  }
}
