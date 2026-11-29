import {
  Activity,
  ArrowRight,
  ArrowUpDown,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Flame,
  GitBranch,
  Heart,
  Home,
  Lamp,
  Lock,
  MapPin,
  Pause,
  Pill,
  Plane,
  Play,
  Plus,
  Send,
  ShieldCheck,
  SkipBack,
  SkipForward,
  Sparkles,
  Star,
  Thermometer,
  Wind,
} from 'lucide-react';
import { type ReactNode, useState } from 'react';
import type { SandboxNode } from '@/types/studio';
import type { RendererContext } from './CoreFamilyRenderers';
import { isPartHidden } from '../parts';
import { EditorialMediaArt, FoodVisualThumb, StayVisualThumb } from './VisualArtwork';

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

export function IndustryFamilyRenderer({ node, isPlayMode }: RendererContext): ReactNode {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [toggledSet, setToggledSet] = useState<Set<number>>(() => new Set([0, 2]));
  const [flipped, setFlipped] = useState(node.variant === 'back');
  const [playing, setPlaying] = useState(true);

  const toggleInSet = (i: number) => {
    if (!isPlayMode) return;
    setToggledSet((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  switch (node.componentType) {
    // ================= HEALTHCARE =================
    case 'health-vitals-card': {
      const itemCount = Math.max(2, Math.min(6, Math.round(Number(node.props.itemCount ?? 4))));
      const vitals = [
        { label: '심박수', val: '72', unit: 'bpm', ok: true, Icon: Heart },
        { label: '혈압', val: '118/76', unit: 'mmHg', ok: true, Icon: Activity },
        { label: '수면', val: '7.4', unit: '시간', ok: true, Icon: Clock },
        { label: '걸음수', val: '8,420', unit: '보', ok: node.variant !== 'alert', Icon: Flame },
        { label: '체온', val: '36.5', unit: '°C', ok: true, Icon: Thermometer },
        { label: '산소포화도', val: '99', unit: '%', ok: true, Icon: ShieldCheck },
      ].slice(0, itemCount);
      const gridCols = node.bounds.width <= 480 ? 2 : itemCount <= 4 ? itemCount : 3;
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3" style={cardStyle}>
          <div className="flex items-center justify-between text-xs font-bold">
            <span>{str(node, 'title', '오늘의 바이탈 요약')}</span>
            <span
              className="shrink-0 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-semibold"
              style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }}
            >
              정상 범위
            </span>
          </div>
          <div
            className="mt-2 grid flex-1 gap-2"
            style={{ gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))` }}
          >
            {vitals.map((v) => (
              <div
                key={v.label}
                className="flex min-w-0 flex-col justify-between rounded-md border p-2"
                style={mutedStyle}
              >
                <div className="flex items-center justify-between gap-1 text-[10px]">
                  <span className="truncate">{v.label}</span>
                  <v.Icon
                    className="h-3 w-3 shrink-0"
                    style={{ color: v.ok ? 'var(--bs-accent)' : 'var(--bs-warning)' }}
                  />
                </div>
                <div className="mt-1 flex items-baseline gap-1 overflow-hidden whitespace-nowrap">
                  <span className="font-mono text-sm font-bold" style={{ color: 'var(--bs-text)' }}>
                    {v.val}
                  </span>
                  <span className="truncate text-[9.5px]">{v.unit}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'health-doctor-card': {
      const slots = str(node, 'slots', '10:30,14:00,16:30')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                style={accentStyle}
              >
                DR
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs font-bold">
                  {str(node, 'doctorName', '이서연 전문의')}
                </div>
                <div className="truncate text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {str(node, 'specialty', '내과 · 서울메디컬클리닉')}
                </div>
                <div
                  className="mt-0.5 flex items-center gap-1 text-[10px]"
                  style={{ color: 'var(--bs-warning)' }}
                >
                  <Star className="h-3 w-3 fill-current" /> <strong>4.95</strong>
                  <span style={{ color: 'var(--bs-text-muted)' }}>(312건)</span>
                </div>
              </div>
            </div>
            {node.variant === 'telehealth' && (
              <span
                className="shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-semibold"
                style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-accent)' }}
              >
                비대면
              </span>
            )}
          </div>
          <div className="flex items-center gap-1.5">
            {slots.map((s, i) => (
              <button
                key={s}
                type="button"
                onClick={() => isPlayMode && setSelectedIdx(i)}
                className="flex-1 rounded border py-1 font-mono text-[10.5px] font-semibold"
                style={i === selectedIdx ? accentStyle : mutedStyle}
              >
                {s}
              </button>
            ))}
          </div>
          <button type="button" className="w-full py-1.5 text-xs font-semibold" style={accentStyle}>
            진료 예약하기
          </button>
        </div>
      );
    }

    case 'health-medication-tracker': {
      const meds = [
        { time: '08:00 아침', name: '비타민 D 2000IU · 오메가3' },
        { time: '13:00 점심', name: '혈압약 5mg (식후 30분)' },
        { time: '21:00 저녁', name: '마그네슘 400mg' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1.5">
              <Pill className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />{' '}
              {str(node, 'title', '오늘의 복약 체크')}
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-success)' }}>
              {toggledSet.size}/3 완료
            </span>
          </div>
          <div className="mt-2 space-y-1.5">
            {meds.map((m, i) => {
              const done = toggledSet.has(i);
              return (
                <button
                  key={m.time}
                  type="button"
                  onClick={() => toggleInSet(i)}
                  className="flex w-full items-center justify-between rounded-md border px-2.5 py-2 text-left text-xs"
                  style={{
                    borderColor: 'var(--bs-border)',
                    background: done ? 'var(--bs-surface-muted)' : 'transparent',
                  }}
                >
                  <div className="min-w-0">
                    <div
                      className="font-mono text-[10px]"
                      style={{ color: 'var(--bs-text-muted)' }}
                    >
                      {m.time}
                    </div>
                    <div
                      className={`truncate font-medium ${done ? 'line-through opacity-65' : ''}`}
                    >
                      {m.name}
                    </div>
                  </div>
                  <CheckCircle2
                    className="h-4 w-4 shrink-0"
                    style={{ color: done ? 'var(--bs-success)' : 'var(--bs-border)' }}
                  />
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    case 'health-symptom-checker': {
      const chips = str(node, 'symptoms', '발열,기침,두통,근육통,소화불량')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div>
            <div className="text-xs font-bold">{str(node, 'title', '어디가 불편하신가요?')}</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {chips.map((c, i) => {
                const on = toggledSet.has(i);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleInSet(i)}
                    className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
                    style={on ? accentStyle : mutedStyle}
                  >
                    {c}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="rounded-md border p-2.5 text-[11px]" style={mutedStyle}>
            <div className="font-semibold" style={{ color: 'var(--bs-text)' }}>
              권장 진료과: 가정의학과 · 내과
            </div>
            <div className="mt-0.5 text-[10px]">
              고열이 48시간 이상 지속 시 즉시 진료를 권장합니다.
            </div>
          </div>
        </div>
      );
    }

    // ================= TRAVEL & MOBILITY =================
    case 'travel-flight-card':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold">{str(node, 'airline', '대한항공 KE703')}</span>
            <span
              className="rounded px-1.5 py-0.5 text-[10px] font-semibold"
              style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-accent)' }}
            >
              {node.variant === 'roundtrip' ? '왕복 · 위탁수하물 포함' : '직항 · 2시간 25분'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-3">
            <div>
              <div className="font-mono text-lg font-extrabold">{str(node, 'depart', '09:20')}</div>
              <div className="font-mono text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'from', 'ICN')}
              </div>
            </div>
            <div className="flex flex-1 flex-col items-center gap-1">
              <div className="flex w-full items-center gap-1.5">
                <div className="h-px flex-1" style={{ background: 'var(--bs-border)' }} />
                <Plane className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
                <div className="h-px flex-1" style={{ background: 'var(--bs-border)' }} />
              </div>
              <span className="text-[9.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                직항
              </span>
            </div>
            <div className="text-right">
              <div className="font-mono text-lg font-extrabold">{str(node, 'arrive', '11:45')}</div>
              <div className="font-mono text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'to', 'NRT')}
              </div>
            </div>
            <div className="border-l pl-3 text-right" style={{ borderColor: 'var(--bs-border)' }}>
              <div
                className="font-mono text-sm font-extrabold"
                style={{ color: 'var(--bs-accent)' }}
              >
                {str(node, 'price', '₩342,000')}
              </div>
              <div className="text-[9.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                성인 1인
              </div>
            </div>
          </div>
        </div>
      );

    case 'travel-hotel-card': {
      const title = str(node, 'title', '성산 오션뷰 스테이');
      const location = str(node, 'location', '제주 서귀포시 · 해변 도보 3분');
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={cardStyle}>
          <div className="relative h-[48%] w-full overflow-hidden" style={mutedStyle}>
            <StayVisualThumb title={title} location={location} />
            {node.variant === 'badge' && (
              <span
                className="absolute top-2 left-2 rounded-full px-2 py-0.5 text-[9.5px] font-bold shadow-xs"
                style={accentStyle}
              >
                슈퍼호스트
              </span>
            )}
            <span
              className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full"
              style={{ background: 'var(--bs-surface)', color: 'var(--bs-text)' }}
            >
              <Heart className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between p-3">
            <div>
              <div className="flex items-center justify-between gap-1 text-xs font-bold">
                <span className="truncate">{title}</span>
                <span className="flex shrink-0 items-center gap-0.5 text-[10.5px]">
                  <Star className="h-3 w-3 fill-current" style={{ color: 'var(--bs-warning)' }} />{' '}
                  4.94
                </span>
              </div>
              <div
                className="mt-0.5 truncate text-[10.5px]"
                style={{ color: 'var(--bs-text-muted)' }}
              >
                {location}
              </div>
            </div>
            <div
              className="flex items-center justify-between border-t pt-2"
              style={{ borderColor: 'var(--bs-border)' }}
            >
              <span className="font-mono text-xs font-extrabold">
                {str(node, 'price', '₩185,000 / 박')}
              </span>
              <span className="rounded px-2 py-1 text-[10px] font-semibold" style={accentStyle}>
                예약
              </span>
            </div>
          </div>
        </div>
      );
    }

    case 'travel-itinerary-timeline': {
      const title = str(node, 'title', 'Day 1 · 제주 애월 & 협재 해안 코스');
      const isJeju = title.includes('제주') || title.includes('애월') || title.includes('서귀포');
      const stops = isJeju
        ? [
            { time: '10:30', place: '애월 한담 해안산책로', note: '오션뷰 카페 모닝 커피' },
            { time: '13:00', place: '협재 해수욕장 · 비양도 뷰', note: '해물 라면 & 로컬 브런치' },
            { time: '16:00', place: '오설록 티 뮤지엄 · 녹차밭', note: '사전 예약 QR 입장권 포함' },
          ]
        : [
            { time: '10:00', place: '시부야 스카이 전망대', note: 'QR 사전예약 완료' },
            { time: '13:00', place: '오모테산도 브런치 카페', note: '도보 14분 이동' },
            { time: '16:30', place: '네즈 미술관 & 정원', note: '입장권 포함' },
          ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
            <span>{title}</span>
          </div>
          <div
            className="mt-2 space-y-2.5 border-l-2 pl-3"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            {stops.map((st) => (
              <div key={st.time} className="relative">
                <span
                  className="absolute -left-[19px] top-1 h-2.5 w-2.5 rounded-full"
                  style={{ background: 'var(--bs-accent)' }}
                />
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span>{st.place}</span>
                  <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                    {st.time}
                  </span>
                </div>
                <div className="text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {st.note}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'mobility-ride-tracker':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-extrabold" style={{ color: 'var(--bs-accent)' }}>
                {str(node, 'eta', '3분 후 도착 예정')}
              </div>
              <div className="text-[11px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'driver', '박민수 기사님 · ★ 4.97')}
              </div>
            </div>
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg"
              style={mutedStyle}
            >
              <Car className="h-5 w-5" style={{ color: 'var(--bs-text)' }} />
            </div>
          </div>
          <div
            className="flex items-center justify-between rounded-md border px-3 py-2"
            style={mutedStyle}
          >
            <span className="font-mono text-xs font-bold" style={{ color: 'var(--bs-text)' }}>
              {str(node, 'plate', '서울 34바 8291')}
            </span>
            <span className="text-[10.5px]">아이오닉 5 · 화이트</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <button
              type="button"
              className="rounded border py-1.5"
              style={{ borderColor: 'var(--bs-border)' }}
            >
              안심 메시지 공유
            </button>
            <button type="button" className="py-1.5" style={accentStyle}>
              기사님께 전화
            </button>
          </div>
        </div>
      );

    // ================= FOOD & LOCAL =================
    case 'food-menu-card': {
      const menuName = str(node, 'name', '트러플 버섯 크림 파스타');
      return (
        <div
          className="flex h-full w-full items-center justify-between gap-3 border p-3"
          style={cardStyle}
        >
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-1">
            <div className="flex items-center gap-1.5">
              <span
                className="shrink-0 rounded px-1.5 py-0.5 text-[9px] font-bold"
                style={accentStyle}
              >
                {node.variant === 'spicy' ? '매콤' : '인기'}
              </span>
              <span className="truncate text-xs font-bold">{menuName}</span>
            </div>
            <p className="line-clamp-2 text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'desc', '신선한 제철 재료로 주문 즉시 정성껏 준비하는 시그니처 메뉴')}
            </p>
            <div className="font-mono text-xs font-extrabold" style={{ color: 'var(--bs-accent)' }}>
              {str(node, 'price', '₩18,900')}
            </div>
          </div>
          <div
            className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <FoodVisualThumb name={menuName} />
            <span
              className="absolute right-1 bottom-1 flex h-5 w-5 items-center justify-center rounded-full shadow-xs"
              style={accentStyle}
            >
              <Plus className="h-3 w-3" />
            </span>
          </div>
        </div>
      );
    }

    case 'food-store-header':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="truncate text-base font-extrabold">
                {str(node, 'storeName', '소월 로스터리')}
              </div>
              <div
                className="mt-0.5 truncate text-[11px]"
                style={{ color: 'var(--bs-text-muted)' }}
              >
                {str(node, 'meta', '★ 4.9 (1,240) · 픽업 10분 · 오늘 21:00까지 영업')}
              </div>
            </div>
            <span
              className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-bold"
              style={accentStyle}
            >
              영업중
            </span>
          </div>
          <div
            className="flex items-center justify-between gap-2 rounded-md border px-3 py-2 text-[11px]"
            style={mutedStyle}
          >
            <span className="truncate font-semibold" style={{ color: 'var(--bs-accent)' }}>
              첫 주문 3,000원 즉시 할인 쿠폰 발급 중
            </span>
            <span className="shrink-0 font-bold underline">쿠폰 받기</span>
          </div>
        </div>
      );

    case 'food-nutrition-panel': {
      const macros = [
        { name: '탄수화물', val: '158g', pct: 64, color: 'var(--bs-accent)' },
        { name: '단백질', val: '112g', pct: 82, color: 'var(--bs-success)' },
        { name: '지방', val: '42g', pct: 48, color: 'var(--bs-warning)' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold">{str(node, 'title', '오늘 섭취 칼로리')}</span>
            <span className="font-mono text-xs font-bold" style={{ color: 'var(--bs-accent)' }}>
              {str(node, 'kcal', '1,420 / 2,000 kcal')}
            </span>
          </div>
          <div className="space-y-2">
            {macros.map((m) => (
              <div key={m.name} className="space-y-0.5 text-[10.5px]">
                <div className="flex justify-between">
                  <span>{m.name}</span>
                  <span className="font-mono font-semibold">{m.val}</span>
                </div>
                <div
                  className="h-2 w-full overflow-hidden rounded-full"
                  style={{ background: 'var(--bs-surface-muted)' }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${m.pct}%`, background: m.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'food-table-reservation':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '테이블 예약하기')}</div>
          <div className="grid grid-cols-3 gap-1.5 text-[11px]">
            {['2명', '오늘 (금)', '19:30'].map((pill) => (
              <div
                key={pill}
                className="flex items-center justify-center rounded border py-1.5 font-semibold"
                style={mutedStyle}
              >
                {pill}
              </div>
            ))}
          </div>
          <div className="flex gap-1.5 text-[10.5px]">
            {['18:30', '19:00', '19:30', '20:00'].map((t, i) => (
              <button
                key={t}
                type="button"
                onClick={() => isPlayMode && setSelectedIdx(i)}
                className="flex-1 rounded border py-1 font-mono font-semibold"
                style={i === selectedIdx ? accentStyle : { borderColor: 'var(--bs-border)' }}
              >
                {t}
              </button>
            ))}
          </div>
          <button type="button" className="w-full py-2 text-xs font-bold" style={accentStyle}>
            {str(node, 'cta', '예약 확정 (무료)')}
          </button>
        </div>
      );

    // ================= DEVOPS & DEVELOPER TOOLS =================
    case 'dev-deployment-list': {
      const itemCount = Math.max(1, Math.min(6, Math.round(Number(node.props.itemCount ?? 3))));
      const deploys = [
        {
          env: 'Production',
          branch: 'main',
          msg: 'feat: shadcn/ui 67 primitives & swapper',
          time: '2분 전',
          ok: true,
        },
        {
          env: 'Preview',
          branch: 'feat/swap-ui',
          msg: 'fix: floating quick-bar ruler clamp',
          time: '18분 전',
          ok: true,
        },
        {
          env: 'Preview',
          branch: 'exp/webgl',
          msg: 'chore: shader canvas prototype',
          time: '1시간 전',
          ok: false,
        },
        {
          env: 'Staging',
          branch: 'release/v3',
          msg: 'feat: multi-screen flow & codegen',
          time: '3시간 전',
          ok: true,
        },
        {
          env: 'Production',
          branch: 'main',
          msg: 'perf: memoize xy-cut layout tree',
          time: '어제',
          ok: true,
        },
        {
          env: 'Preview',
          branch: 'fix/a11y',
          msg: 'a11y: auto-fix WCAG contrast contrast',
          time: '2일 전',
          ok: true,
        },
      ].slice(0, itemCount);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between text-xs font-bold">
            <span>{str(node, 'title', '최근 배포 (Deployments)')}</span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-success)' }}>
              ● Ready
            </span>
          </div>
          <div className="mt-2 divide-y" style={{ borderColor: 'var(--bs-border)' }}>
            {deploys.map((d) => (
              <div
                key={d.msg}
                className="flex items-center justify-between gap-2 py-2 text-[11px]"
                style={{ borderColor: 'var(--bs-border)' }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ background: d.ok ? 'var(--bs-success)' : 'var(--bs-destructive)' }}
                    />
                    <span className="font-semibold">{d.env}</span>
                    <span
                      className="flex items-center gap-0.5 rounded px-1 font-mono text-[9.5px]"
                      style={mutedStyle}
                    >
                      <GitBranch className="h-2.5 w-2.5" /> {d.branch}
                    </span>
                  </div>
                  <div
                    className="mt-0.5 truncate text-[10.5px]"
                    style={{ color: 'var(--bs-text-muted)' }}
                  >
                    {d.msg}
                  </div>
                </div>
                <span
                  className="shrink-0 font-mono text-[10px]"
                  style={{ color: 'var(--bs-text-muted)' }}
                >
                  {d.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'dev-code-diff':
      return (
        <div
          className="flex h-full w-full flex-col overflow-hidden border font-mono text-[10.5px]"
          style={cardStyle}
        >
          <div
            className="flex items-center justify-between border-b px-3 py-1.5 text-[10px]"
            style={{ ...mutedStyle, borderRadius: 0 }}
          >
            <span className="font-semibold" style={{ color: 'var(--bs-text)' }}>
              {str(node, 'filePath', 'src/engines/prompt/compiler.ts')}
            </span>
            <span>
              <span style={{ color: 'var(--bs-success)' }}>+14</span>{' '}
              <span style={{ color: 'var(--bs-destructive)' }}>-3</span>
            </span>
          </div>
          <div className="flex-1 space-y-0.5 p-2 leading-relaxed">
            <div className="px-1.5 opacity-70">41 const tokens = buildDesignTokens(project);</div>
            <div
              className="rounded px-1.5"
              style={{ background: 'rgba(220,38,38,0.14)', color: 'var(--bs-destructive)' }}
            >
              -42 return renderLegacySpec(tokens);
            </div>
            <div
              className="rounded px-1.5"
              style={{ background: 'rgba(22,163,74,0.14)', color: 'var(--bs-success)' }}
            >
              +42 const diff = extractStyleOverrides(nodes);
            </div>
            <div
              className="rounded px-1.5"
              style={{ background: 'rgba(22,163,74,0.14)', color: 'var(--bs-success)' }}
            >
              +43 return compileMultimodalSpec(tokens, diff);
            </div>
          </div>
        </div>
      );

    case 'dev-api-playground':
      return (
        <div className="flex h-full w-full flex-col gap-2 border p-3" style={cardStyle}>
          <div className="flex items-center gap-1.5">
            <span className="rounded px-2 py-1 font-mono text-[10px] font-bold" style={accentStyle}>
              {node.variant === 'get' ? 'GET' : 'POST'}
            </span>
            <div
              className="flex-1 truncate rounded border px-2.5 py-1 font-mono text-[11px]"
              style={mutedStyle}
            >
              {str(node, 'endpoint', '/api/v2/blueprints/compile')}
            </div>
            <span
              className="flex items-center gap-1 rounded px-2.5 py-1 text-[11px] font-bold"
              style={accentStyle}
            >
              <Send className="h-3 w-3" /> Send
            </span>
          </div>
          <div
            className="flex-1 overflow-hidden rounded border p-2.5 font-mono text-[10px]"
            style={mutedStyle}
          >
            <div className="mb-1 flex justify-between">
              <span style={{ color: 'var(--bs-success)' }}>200 OK · 42ms</span>
              <span>application/json</span>
            </div>
            <pre className="m-0 whitespace-pre-wrap" style={{ color: 'var(--bs-text)' }}>
              {`{ "status": "ok", "components": 262, "tokens": 1840 }`}
            </pre>
          </div>
        </div>
      );

    case 'dev-service-health': {
      const svcs = [
        { name: 'Core API Gateway', ms: '24ms', up: '99.99%' },
        { name: 'PostgreSQL Primary', ms: '8ms', up: '99.98%' },
        { name: 'Realtime WebSocket', ms: '31ms', up: '99.95%' },
        { name: 'Edge Asset CDN', ms: '12ms', up: '100.0%' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" style={{ color: 'var(--bs-success)' }} />{' '}
              {str(node, 'title', '시스템 인프라 상태 (99.98%)')}
            </span>
          </div>
          <div className="mt-2 space-y-1.5">
            {svcs.map((s) => (
              <div
                key={s.name}
                className="flex items-center justify-between rounded border px-2.5 py-1.5 text-[11px]"
                style={{ borderColor: 'var(--bs-border)' }}
              >
                <span className="flex items-center gap-1.5 font-medium">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: 'var(--bs-success)' }}
                  />{' '}
                  {s.name}
                </span>
                <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {s.ms} · {s.up}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // ================= EDTECH =================
    case 'edu-quiz-card': {
      const opts = str(node, 'options', '3.0 : 1,4.5 : 1,7.0 : 1,2.0 : 1')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div>
            <div
              className="flex items-center justify-between text-[10px] font-semibold"
              style={{ color: 'var(--bs-accent)' }}
            >
              <span>QUIZ 03 / 10</span>
              <span>접근성 핵심 개념</span>
            </div>
            <div className="mt-1 text-xs font-bold leading-snug">
              {str(node, 'question', 'WCAG 2.1 AA 최소 명도 대비율은?')}
            </div>
          </div>
          <div className="space-y-1.5">
            {opts.map((o, i) => (
              <button
                key={o}
                type="button"
                onClick={() => isPlayMode && setSelectedIdx(i)}
                className="flex w-full items-center justify-between rounded-md border px-3 py-1.5 text-left text-xs font-medium"
                style={
                  i === selectedIdx
                    ? { borderColor: 'var(--bs-accent)', background: 'var(--bs-surface-muted)' }
                    : { borderColor: 'var(--bs-border)' }
                }
              >
                <span>
                  {i + 1}. {o}
                </span>
                {i === selectedIdx && (
                  <Check className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
                )}
              </button>
            ))}
          </div>
        </div>
      );
    }

    case 'edu-flashcard':
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-4 text-center"
          style={cardStyle}
        >
          <div
            className="flex items-center justify-between text-[10px]"
            style={{ color: 'var(--bs-text-muted)' }}
          >
            <span>UX 용어 덱</span>
            <button
              type="button"
              onClick={() => isPlayMode && setFlipped((f) => !f)}
              className="font-semibold underline"
            >
              {flipped ? '앞면 보기' : '정답 뒤집기'}
            </button>
          </div>
          <div className="my-2">
            {flipped ? (
              <p className="text-xs leading-relaxed">
                {str(node, 'answer', '핵심 기능만 먼저 노출하는 UX 원칙')}
              </p>
            ) : (
              <div className="text-base font-extrabold">
                {str(node, 'term', 'Progressive Disclosure')}
              </div>
            )}
          </div>
          <div className="grid grid-cols-3 gap-1.5 text-[10.5px] font-semibold">
            <span
              className="rounded border py-1"
              style={{ borderColor: 'var(--bs-destructive)', color: 'var(--bs-destructive)' }}
            >
              다시
            </span>
            <span className="rounded border py-1" style={{ borderColor: 'var(--bs-border)' }}>
              보통
            </span>
            <span className="rounded py-1" style={accentStyle}>
              쉬움
            </span>
          </div>
        </div>
      );

    case 'edu-progress-banner':
      return (
        <div
          className={`flex h-full w-full justify-between gap-3 border p-3.5 ${
            node.bounds.width <= 480 ? 'flex-col items-start' : 'items-center gap-4'
          }`}
          style={cardStyle}
        >
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-1.5 text-sm font-extrabold">
              <Flame className="h-4 w-4 shrink-0" style={{ color: 'var(--bs-warning)' }} />
              <span className="whitespace-nowrap">{str(node, 'streak', '14일 연속 학습 중!')}</span>
            </div>
            <div
              className="whitespace-nowrap font-mono text-[11px]"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              {str(node, 'xp', '2,450 XP · Lv.12')}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-1">
            {['월', '화', '수', '목', '금', '토', '일'].map((d, i) => (
              <div
                key={d}
                className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold"
                style={i < 5 ? accentStyle : mutedStyle}
              >
                {d}
              </div>
            ))}
          </div>
        </div>
      );

    case 'edu-assignment-list': {
      const itemCount = Math.max(1, Math.min(6, Math.round(Number(node.props.itemCount ?? 3))));
      const items = [
        { name: '디자인 시스템 토큰 설계 과제', due: 'D-2', done: false },
        { name: '사용성 테스트 리포트 제출', due: '제출 완료', done: true },
        { name: '모바일 네비게이션 프로토타입', due: 'D-5', done: false },
        { name: '접근성 WCAG 명도 대비 검증', due: 'D-7', done: false },
        { name: '인터랙션 플로우 다이어그램', due: '제출 완료', done: true },
        { name: '최종 컴포넌트 핸드오프 발표', due: 'D-12', done: false },
      ].slice(0, itemCount);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <BookOpen className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />{' '}
            {str(node, 'title', '이번 주 제출 과제')}
          </div>
          <div className="mt-2 space-y-1.5">
            {items.map((it) => (
              <div
                key={it.name}
                className="flex items-center justify-between rounded border px-2.5 py-2 text-[11px]"
                style={{ borderColor: 'var(--bs-border)' }}
              >
                <span className="truncate font-medium">{it.name}</span>
                <span
                  className="shrink-0 rounded px-1.5 py-0.5 font-mono text-[9.5px] font-bold"
                  style={
                    it.done
                      ? { background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }
                      : accentStyle
                  }
                >
                  {it.due}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // ================= REAL ESTATE =================
    case 'estate-property-card':
      return (
        <div className="flex h-full w-full flex-col overflow-hidden border" style={cardStyle}>
          <div className="relative flex h-[46%] items-center justify-center" style={mutedStyle}>
            <Building2 className="h-8 w-8 opacity-40" />
            <span
              className="absolute top-2 left-2 rounded px-2 py-0.5 text-[9.5px] font-bold"
              style={accentStyle}
            >
              {node.variant === 'rent' ? '전세' : '추천 매물'}
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-between p-3">
            <div>
              <div className="text-sm font-extrabold" style={{ color: 'var(--bs-accent)' }}>
                {str(node, 'price', '매매 14억 5,000')}
              </div>
              <div className="mt-0.5 truncate text-xs font-bold">
                {str(node, 'title', '성수 트리마제 리버뷰 84㎡')}
              </div>
              <div
                className="mt-0.5 truncate text-[10.5px]"
                style={{ color: 'var(--bs-text-muted)' }}
              >
                {str(node, 'specs', '방 3 · 욕실 2 · 18층')}
              </div>
            </div>
            <div className="flex gap-1 text-[9.5px]">
              <span className="rounded px-1.5 py-0.5" style={mutedStyle}>
                역세권
              </span>
              <span className="rounded px-1.5 py-0.5" style={mutedStyle}>
                한강뷰
              </span>
              <span className="rounded px-1.5 py-0.5" style={mutedStyle}>
                즉시입주
              </span>
            </div>
          </div>
        </div>
      );

    case 'estate-mortgage-calc':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '예상 월 상환액 계산')}</div>
          <div className="rounded-md border p-2.5 text-center" style={mutedStyle}>
            <div className="text-[10px]">예상 월 납입금</div>
            <div
              className="mt-0.5 font-mono text-lg font-extrabold"
              style={{ color: 'var(--bs-accent)' }}
            >
              {str(node, 'monthly', '₩2,140,000 / 월')}
            </div>
            <div className="text-[10px]">{str(node, 'rate', '연 3.85% · 30년')}</div>
          </div>
          <div className="space-y-1.5 text-[10.5px]">
            <div className="flex justify-between">
              <span>대출 원금</span>
              <span className="font-mono font-bold">₩450,000,000</span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full"
              style={{ background: 'var(--bs-surface-muted)' }}
            >
              <div
                className="h-full w-2/3 rounded-full"
                style={{ background: 'var(--bs-accent)' }}
              />
            </div>
          </div>
        </div>
      );

    case 'estate-floorplan-preview':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between text-xs font-bold">
            <span>{str(node, 'title', '84A 확장형 평면도 (34평)')}</span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'area', '전용 84.9㎡')}
            </span>
          </div>
          <div
            className="mt-2 grid flex-1 grid-cols-3 grid-rows-2 gap-1 rounded border p-1.5 font-mono text-[9.5px]"
            style={{ borderColor: 'var(--bs-border)', background: 'var(--bs-surface-muted)' }}
          >
            <div className="flex items-center justify-center rounded border" style={cardStyle}>
              침실 1 (3.6×4.2m)
            </div>
            <div
              className="col-span-2 flex items-center justify-center rounded border font-bold"
              style={{ ...cardStyle, borderColor: 'var(--bs-accent)' }}
            >
              거실 Living (4.8×5.1m)
            </div>
            <div className="flex items-center justify-center rounded border" style={cardStyle}>
              침실 2
            </div>
            <div className="flex items-center justify-center rounded border" style={cardStyle}>
              주방/식당
            </div>
            <div className="flex items-center justify-center rounded border" style={cardStyle}>
              욕실/드레스룸
            </div>
          </div>
        </div>
      );

    // ================= TRADING & CRYPTO =================
    case 'trade-orderbook': {
      const asks = [
        ['135,100,000', '0.42', 78],
        ['135,000,000', '0.28', 52],
        ['134,900,000', '0.15', 30],
      ] as const;
      const bids = [
        ['134,800,000', '0.64', 86],
        ['134,700,000', '0.35', 48],
        ['134,600,000', '0.22', 32],
      ] as const;
      return (
        <div
          className="flex h-full w-full flex-col justify-between border p-3 font-mono text-[10.5px]"
          style={cardStyle}
        >
          <div className="flex items-center justify-between font-sans text-xs font-bold">
            <span>{str(node, 'symbol', 'BTC / KRW')}</span>
            <span style={{ color: 'var(--bs-success)' }}>+2.84%</span>
          </div>
          <div className="space-y-0.5">
            {asks.map(([p, q, w]) => (
              <div key={p} className="relative flex justify-between px-1.5 py-0.5">
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 rounded-xs"
                  style={{ width: `${w}%`, background: 'rgba(220,38,38,0.14)' }}
                />
                <span style={{ color: 'var(--bs-destructive)' }}>{p}</span>
                <span>{q}</span>
              </div>
            ))}
          </div>
          <div
            className="my-1 border-y py-1 text-center text-sm font-extrabold"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            ₩{str(node, 'price', '134,820,000')}
          </div>
          <div className="space-y-0.5">
            {bids.map(([p, q, w]) => (
              <div key={p} className="relative flex justify-between px-1.5 py-0.5">
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 rounded-xs"
                  style={{ width: `${w}%`, background: 'rgba(22,163,74,0.14)' }}
                />
                <span style={{ color: 'var(--bs-success)' }}>{p}</span>
                <span>{q}</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'trade-swap-widget':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="space-y-1.5">
            <div className="rounded-md border p-2.5" style={mutedStyle}>
              <div className="text-[10px]">보내는 자산</div>
              <div
                className="mt-0.5 font-mono text-sm font-extrabold"
                style={{ color: 'var(--bs-text)' }}
              >
                {str(node, 'fromAmt', '1,000 USD')}
              </div>
            </div>
            <div className="flex justify-center -my-1">
              <span
                className="flex h-6 w-6 items-center justify-center rounded-full border"
                style={cardStyle}
              >
                <ArrowUpDown className="h-3 w-3" style={{ color: 'var(--bs-accent)' }} />
              </span>
            </div>
            <div className="rounded-md border p-2.5" style={mutedStyle}>
              <div className="text-[10px]">받는 자산 (수수료 0%)</div>
              <div
                className="mt-0.5 font-mono text-sm font-extrabold"
                style={{ color: 'var(--bs-accent)' }}
              >
                {str(node, 'toAmt', '1,342,500 KRW')}
              </div>
            </div>
          </div>
          <button type="button" className="mt-2 w-full py-2 text-xs font-bold" style={accentStyle}>
            {str(node, 'cta', '우대 환율로 즉시 환전')}
          </button>
        </div>
      );

    case 'trade-portfolio-alloc': {
      const segs = [
        { name: '미국 주식', pct: 48, color: 'var(--bs-accent)' },
        { name: '국내 주식', pct: 24, color: 'var(--bs-success)' },
        { name: '채권/ETF', pct: 18, color: 'var(--bs-warning)' },
        { name: '현금성', pct: 10, color: 'var(--bs-border)' },
      ];
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-baseline justify-between">
            <span className="text-xs font-bold">{str(node, 'title', '총 투자 자산 비중')}</span>
            <span
              className="font-mono text-xs font-extrabold"
              style={{ color: 'var(--bs-success)' }}
            >
              {str(node, 'total', '₩148,500,000 (+12.4%)')}
            </span>
          </div>
          <div className="flex h-4 w-full overflow-hidden rounded-full">
            {segs.map((s) => (
              <div key={s.name} style={{ width: `${s.pct}%`, background: s.color }} />
            ))}
          </div>
          <div className="grid grid-cols-2 @[340px]:grid-cols-4 gap-2 text-[10.5px]">
            {segs.map((s) => (
              <div key={s.name} className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 shrink-0 rounded-xs" style={{ background: s.color }} />
                <span className="truncate">{s.name}</span>
                <span className="font-mono font-bold">{s.pct}%</span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // ================= CRM & HR =================
    case 'crm-deal-card':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="truncate text-xs font-bold">
                {str(node, 'company', '넥스트클라우드 엔터프라이즈')}
              </div>
              <div
                className="mt-0.5 font-mono text-sm font-extrabold"
                style={{ color: 'var(--bs-accent)' }}
              >
                {str(node, 'amount', '₩68,000,000 / 년')}
              </div>
            </div>
            <Briefcase className="h-4 w-4 shrink-0 opacity-50" />
          </div>
          <div className="space-y-1">
            <div
              className="flex justify-between text-[10px]"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              <span>{str(node, 'stage', '계약 검토 · 85%')}</span>
              <span>마감 D-4</span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full"
              style={{ background: 'var(--bs-surface-muted)' }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: node.variant === 'hot' ? '85%' : '50%',
                  background: 'var(--bs-success)',
                }}
              />
            </div>
          </div>
        </div>
      );

    case 'crm-customer-360':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-bold">
                {str(node, 'customer', '주식회사 아틀라스랩')}
              </div>
              <div className="text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                Enterprise Annual · 42 좌석
              </div>
            </div>
            <span
              className="rounded-full px-2 py-0.5 text-[10px] font-bold"
              style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }}
            >
              {str(node, 'health', '92 / 100')}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded border p-2" style={mutedStyle}>
              <div className="text-[9.5px]">누적 LTV</div>
              <div className="font-mono text-sm font-extrabold" style={{ color: 'var(--bs-text)' }}>
                {str(node, 'ltv', '₩142M')}
              </div>
            </div>
            <div className="rounded border p-2" style={mutedStyle}>
              <div className="text-[9.5px]">열린 티켓</div>
              <div
                className="font-mono text-sm font-extrabold"
                style={{ color: 'var(--bs-accent)' }}
              >
                1건
              </div>
            </div>
          </div>
          <div className="text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
            최근 활동: 어제 SSO 연동 문의 답변 완료
          </div>
        </div>
      );

    case 'hr-candidate-card': {
      const skills = str(node, 'skills', 'React,TypeScript,Design System')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                style={accentStyle}
              >
                HW
              </div>
              <div className="min-w-0">
                <div className="truncate text-xs font-bold">{str(node, 'name', '정현우')}</div>
                <div className="truncate text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {str(node, 'role', 'Senior Frontend · 7년차')}
                </div>
              </div>
            </div>
            <span
              className="shrink-0 rounded-full px-2 py-0.5 text-[9.5px] font-semibold"
              style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-accent)' }}
            >
              2차 면접
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {skills.map((sk) => (
              <span
                key={sk}
                className="rounded px-2 py-0.5 font-mono text-[9.5px]"
                style={mutedStyle}
              >
                {sk}
              </span>
            ))}
          </div>
          <div
            className="flex items-center justify-between border-t pt-2 text-[10.5px]"
            style={{ borderColor: 'var(--bs-border)' }}
          >
            <span className="flex items-center gap-0.5 font-semibold">
              <Star className="h-3 w-3 fill-current" style={{ color: 'var(--bs-warning)' }} /> 4.8 /
              5.0
            </span>
            <span className="font-semibold" style={{ color: 'var(--bs-accent)' }}>
              평가서 보기 →
            </span>
          </div>
        </div>
      );
    }

    case 'hr-attendance-widget':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" style={{ color: 'var(--bs-success)' }} /> 근무 중
            </span>
            <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
              09:02 출근
            </span>
          </div>
          <div className="font-mono text-2xl font-extrabold tracking-tight">
            {str(node, 'elapsed', '06:42:18')}
          </div>
          <div className="space-y-1.5">
            <div className="text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
              {str(node, 'weekly', '주간 누적 34.5 / 40시간')}
            </div>
            <button type="button" className="w-full py-1.5 text-xs font-bold" style={accentStyle}>
              퇴근 기록하기
            </button>
          </div>
        </div>
      );

    // ================= MEDIA, IOT & MARKETING ALTERNATIVES =================
    case 'media-music-player':
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="flex items-center gap-3">
            <div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-xs font-bold"
              style={accentStyle}
            >
              <Sparkles className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-bold">
                {str(node, 'title', 'Midnight Lo-Fi Sessions')}
              </div>
              <div className="truncate text-[10.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                {str(node, 'artist', 'Design Radio · Ep. 42')}
              </div>
            </div>
          </div>
          <div className="space-y-1">
            <div
              className="h-1.5 w-full overflow-hidden rounded-full"
              style={{ background: 'var(--bs-surface-muted)' }}
            >
              <div
                className="h-full w-3/5 rounded-full"
                style={{ background: 'var(--bs-accent)' }}
              />
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="font-mono text-[9.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                02:14
              </span>
              <div className="flex items-center gap-3">
                <SkipBack className="h-3.5 w-3.5" />
                <button
                  type="button"
                  onClick={() => isPlayMode && setPlaying((p) => !p)}
                  className="flex h-7 w-7 items-center justify-center rounded-full"
                  style={accentStyle}
                >
                  {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </button>
                <SkipForward className="h-3.5 w-3.5" />
              </div>
              <span className="font-mono text-[9.5px]" style={{ color: 'var(--bs-text-muted)' }}>
                03:48
              </span>
            </div>
          </div>
        </div>
      );

    case 'media-episode-list': {
      const itemCount = Math.max(1, Math.min(6, Math.round(Number(node.props.itemCount ?? 3))));
      const tracks = [
        { num: '01', name: '디자인 시스템의 미래', dur: '18:24', active: true },
        { num: '02', name: 'AI 에이전트 UX 패턴 10선', dur: '24:10', active: false },
        { num: '03', name: '마이크로 인터랙션 물리 법칙', dur: '15:42', active: false },
        { num: '04', name: '멀티 스크린 앱 플로우 설계', dur: '21:05', active: false },
        { num: '05', name: '접근성과 가독성의 과학', dur: '16:30', active: false },
        { num: '06', name: '디자인에서 프로덕션 코드까지', dur: '19:48', active: false },
      ].slice(0, itemCount);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3.5" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '추천 플레이리스트')}</div>
          <div className="mt-2 space-y-1.5">
            {tracks.map((t) => (
              <div
                key={t.num}
                className="flex items-center justify-between rounded-md px-2.5 py-2 text-xs"
                style={t.active ? mutedStyle : undefined}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className="font-mono text-[10px]"
                    style={{ color: t.active ? 'var(--bs-accent)' : 'var(--bs-text-muted)' }}
                  >
                    {t.num}
                  </span>
                  <span
                    className="truncate font-medium"
                    style={{ color: t.active ? 'var(--bs-accent)' : 'var(--bs-text)' }}
                  >
                    {t.name}
                  </span>
                </div>
                <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
                  {t.dur}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    case 'iot-thermostat-dial':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-between border p-3.5 text-center"
          style={cardStyle}
        >
          <div className="flex w-full items-center justify-between text-xs font-bold">
            <span>{str(node, 'room', '거실 에어컨')}</span>
            <Thermometer className="h-3.5 w-3.5" style={{ color: 'var(--bs-accent)' }} />
          </div>
          <div
            className="flex h-28 w-28 flex-col items-center justify-center rounded-full border-4"
            style={{
              borderColor: node.variant === 'heat' ? 'var(--bs-warning)' : 'var(--bs-accent)',
              background: 'var(--bs-surface-muted)',
            }}
          >
            <span className="font-mono text-2xl font-extrabold">
              {str(node, 'targetTemp', '23°C')}
            </span>
            <span className="text-[9.5px]" style={{ color: 'var(--bs-text-muted)' }}>
              실내 25°C · 습도 46%
            </span>
          </div>
          <div className="flex w-full gap-1.5 text-[10px] font-semibold">
            {['냉방', '제습', '자동'].map((m, i) => (
              <span
                key={m}
                className="flex-1 rounded py-1"
                style={i === 0 ? accentStyle : mutedStyle}
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      );

    case 'iot-device-grid': {
      const itemCount = Math.max(2, Math.min(6, Math.round(Number(node.props.itemCount ?? 4))));
      const devices = [
        { name: '거실 조명', state: '켜짐 · 80%', Icon: Lamp },
        { name: '공기청정기', state: '자동 · 좋음', Icon: Wind },
        { name: '현관 도어락', state: '잠김', Icon: Lock },
        { name: '귀가 모드', state: '대기 중', Icon: Home },
        { name: '안방 온도조절', state: '23°C · 쾌적', Icon: Thermometer },
        { name: '보안 카메라', state: '녹화 중', Icon: ShieldCheck },
      ].slice(0, itemCount);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-3" style={cardStyle}>
          <div className="text-xs font-bold">{str(node, 'title', '홈 기기 제어')}</div>
          <div
            className="mt-2 grid flex-1 gap-2"
            style={{ gridTemplateColumns: `repeat(${itemCount >= 5 ? 3 : 2}, minmax(0, 1fr))` }}
          >
            {devices.map((d, i) => {
              const on = toggledSet.has(i);
              return (
                <button
                  key={d.name}
                  type="button"
                  onClick={() => toggleInSet(i)}
                  className="flex flex-col justify-between rounded-lg border p-2 text-left"
                  style={on ? accentStyle : mutedStyle}
                >
                  <d.Icon className="h-4 w-4" />
                  <div>
                    <div className="text-[11px] font-bold">{d.name}</div>
                    <div className="text-[9.5px] opacity-80">{d.state}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      );
    }

    case 'mkt-hero-centered':
      return (
        <div
          className="flex h-full w-full flex-col items-center justify-center gap-3 border px-8 py-6 text-center"
          style={cardStyle}
        >
          {!isPartHidden(node, 'eyebrow') && (
            <span
              className="rounded-full border px-3 py-1 font-mono text-[10px] font-bold"
              style={{ ...mutedStyle, color: 'var(--bs-accent)' }}
            >
              {str(node, 'eyebrow', 'NEW RELEASE · 2026')}
            </span>
          )}
          <h1 className="max-w-2xl text-2xl @[640px]:text-3xl font-extrabold leading-tight tracking-tight">
            {str(node, 'headline', '복잡한 과정 없이 핵심 경험을 하나로 완성하세요')}
          </h1>
          {!isPartHidden(node, 'subcopy') && (
            <p
              className="max-w-xl text-xs leading-relaxed"
              style={{ color: 'var(--bs-text-muted)' }}
            >
              {str(
                node,
                'subtitle',
                str(
                  node,
                  'subcopy',
                  '직관적인 인터페이스와 실시간 자동화로 더 나은 디지털 경험을 제공합니다.',
                ),
              )}
            </p>
          )}
          <div className="mt-1 flex items-center gap-2.5">
            <span
              className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold"
              style={accentStyle}
            >
              {str(node, 'primaryCta', str(node, 'ctaPrimary', '무료로 시작하기'))}{' '}
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            {!isPartHidden(node, 'ctaSecondary') && (
              <span
                className="rounded border px-4 py-2 text-xs font-semibold"
                style={{ borderColor: 'var(--bs-border)' }}
              >
                {str(node, 'secondaryCta', str(node, 'ctaSecondary', '라이브 데모 보기'))}
              </span>
            )}
          </div>
        </div>
      );

    case 'mkt-bento-editorial': {
      const cardCount = Math.max(1, Math.min(4, Math.round(Number(node.props.cardCount ?? 3))));
      const customPosts = str(node, 'posts', '')
        .split(';')
        .map((entry) => entry.split('|').map((s) => s.trim()))
        .filter((p) => p.length >= 2 && p[1])
        .map(([tag, title, read]) => ({ tag, title, read: read ?? '' }));
      const posts = (
        customPosts.length > 0
          ? customPosts
          : [
              {
                tag: 'BRAND STORY',
                title: '브랜드 아이덴티티를 완성하는 공간과 디테일',
                read: '5분 읽기',
              },
              {
                tag: 'INSIGHT',
                title: '고객 경험을 바꾸는 2026 디지털 트렌드 리포트',
                read: '7분 읽기',
              },
              {
                tag: 'CASE STUDY',
                title: '데이터로 증명한 서비스 전환율 34% 개선기',
                read: '4분 읽기',
              },
              {
                tag: 'CULTURE',
                title: '최고의 프로덕트 팀이 협업하고 의사결정하는 법',
                read: '6분 읽기',
              },
            ]
      ).slice(0, cardCount);
      return (
        <div className="flex h-full w-full flex-col justify-between border p-4" style={cardStyle}>
          <div className="flex items-center justify-between">
            <span className="text-sm font-extrabold">
              {str(node, 'title', '최신 프로덕트 인사이트')}
            </span>
            <span className="text-[11px] font-semibold" style={{ color: 'var(--bs-accent)' }}>
              전체 보기 →
            </span>
          </div>
          <div
            className="mt-3 grid flex-1 gap-3"
            style={{ gridTemplateColumns: `repeat(${posts.length}, minmax(0, 1fr))` }}
          >
            {posts.map((p, idx) => (
              <div
                key={p.title}
                className="flex flex-col justify-between overflow-hidden rounded-lg border p-2.5"
                style={{ borderColor: 'var(--bs-border)' }}
              >
                <div className="min-h-16 flex-1 overflow-hidden rounded" style={mutedStyle}>
                  <EditorialMediaArt seed={idx} />
                </div>
                <div className="mt-2 space-y-1">
                  <div
                    className="font-mono text-[9px] font-bold"
                    style={{ color: 'var(--bs-accent)' }}
                  >
                    {p.tag}
                  </div>
                  <div className="line-clamp-2 text-xs font-bold leading-snug">{p.title}</div>
                  <div
                    className="flex items-center gap-1 text-[10px]"
                    style={{ color: 'var(--bs-text-muted)' }}
                  >
                    <Calendar className="h-2.5 w-2.5" /> {p.read}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
