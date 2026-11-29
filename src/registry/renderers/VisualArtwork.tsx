import type { ReactNode } from 'react';

export type HeroVisualKind =
  | 'dashboard'
  | 'mobile-app'
  | 'storefront'
  | 'booking'
  | 'editorial'
  | 'ai'
  | 'fintech'
  | 'health';

function hashIndex(text: string): number {
  let h = 0;
  for (let i = 0; i < text.length; i++) {
    h = (h * 31 + text.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

/**
 * Rich, theme-aware vector product showcase for Hero sections.
 * Replaces blank wireframe placeholder rectangles across all landing & domain templates.
 */
export function HeroVisualShowcase({
  kind = 'dashboard',
  eyebrow = 'LIVE PREVIEW',
  metric = '+34.8%',
}: {
  kind?: string;
  eyebrow?: string;
  metric?: string;
}): ReactNode {
  const k = kind as HeroVisualKind;

  if (k === 'mobile-app') {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl p-3">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            background:
              'radial-gradient(circle at 75% 25%, var(--bs-accent), transparent 65%), radial-gradient(circle at 20% 85%, var(--bs-accent), transparent 55%)',
          }}
        />
        {/* Sleek Phone Mockup */}
        <div
          className="relative z-10 flex h-full max-h-[270px] w-[168px] flex-col justify-between overflow-hidden rounded-[22px] border-2 p-3 shadow-md"
          style={{
            background: 'var(--bs-surface)',
            borderColor: 'var(--bs-border)',
            color: 'var(--bs-text)',
          }}
        >
          <div className="flex items-center justify-between text-[8px] font-bold opacity-60">
            <span>9:41</span>
            <span className="h-2.5 w-10 rounded-full bg-current opacity-20" />
            <span>5G</span>
          </div>
          <div
            className="mt-1.5 rounded-xl p-2.5"
            style={{ background: 'var(--bs-accent)', color: 'var(--bs-accent-fg)' }}
          >
            <div className="text-[8px] opacity-80">오늘의 요약</div>
            <div className="mt-0.5 font-mono text-sm font-black">{metric}</div>
          </div>
          <div className="my-1.5 space-y-1.5">
            {[78, 56, 92].map((w, i) => (
              <div
                key={i}
                className="flex items-center gap-1.5 rounded-lg border p-1.5"
                style={{ borderColor: 'var(--bs-border)', background: 'var(--bs-surface-muted)' }}
              >
                <span
                  className="h-4 w-4 shrink-0 rounded-md"
                  style={{ background: 'var(--bs-accent)', opacity: 0.25 + i * 0.22 }}
                />
                <div className="flex-1 space-y-1">
                  <div
                    className="h-1.5 rounded-full"
                    style={{ width: `${w}%`, background: 'var(--bs-text)', opacity: 0.65 }}
                  />
                  <div
                    className="h-1 w-1/2 rounded-full"
                    style={{ background: 'var(--bs-text-muted)', opacity: 0.45 }}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mx-auto h-1 w-12 rounded-full bg-current opacity-25" />
        </div>
      </div>
    );
  }

  if (k === 'storefront') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl p-3">
        <div
          className="absolute inset-0 opacity-12"
          style={{
            background: 'linear-gradient(135deg, var(--bs-accent) 0%, transparent 70%)',
          }}
        />
        <div className="relative z-10 grid flex-1 grid-cols-12 gap-2">
          <div
            className="col-span-7 flex flex-col justify-between overflow-hidden rounded-xl border p-3"
            style={{ background: 'var(--bs-surface)', borderColor: 'var(--bs-border)' }}
          >
            <div className="flex items-center justify-between">
              <span
                className="rounded-full px-2 py-0.5 text-[9px] font-bold"
                style={{ background: 'var(--bs-accent)', color: 'var(--bs-accent-fg)' }}
              >
                SIGNATURE
              </span>
              <span
                className="font-mono text-[9.5px] font-bold"
                style={{ color: 'var(--bs-warning)' }}
              >
                ★ 4.94
              </span>
            </div>
            <svg viewBox="0 0 180 110" className="my-1 h-24 w-full" aria-hidden="true">
              <defs>
                <linearGradient id="modu-store-glow" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="var(--bs-accent)" stopOpacity="0.32" />
                  <stop offset="100%" stopColor="var(--bs-accent)" stopOpacity="0.06" />
                </linearGradient>
              </defs>
              <circle cx="90" cy="58" r="44" fill="url(#modu-store-glow)" />
              <rect
                x="64"
                y="28"
                width="52"
                height="62"
                rx="14"
                fill="var(--bs-accent)"
                opacity="0.88"
              />
              <rect
                x="74"
                y="16"
                width="32"
                height="14"
                rx="4"
                fill="var(--bs-text)"
                opacity="0.8"
              />
              <rect
                x="73"
                y="46"
                width="34"
                height="22"
                rx="4"
                fill="var(--bs-surface)"
                opacity="0.95"
              />
              <line
                x1="80"
                y1="54"
                x2="100"
                y2="54"
                stroke="var(--bs-text)"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <line
                x1="83"
                y1="61"
                x2="97"
                y2="61"
                stroke="var(--bs-text-muted)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <div className="flex items-center justify-between text-[10px]">
              <span className="font-bold" style={{ color: 'var(--bs-text)' }}>
                베스트 컬렉션
              </span>
              <span className="font-mono font-extrabold" style={{ color: 'var(--bs-accent)' }}>
                ₩48,000
              </span>
            </div>
          </div>
          <div className="col-span-5 flex flex-col gap-2">
            <div
              className="flex flex-1 flex-col justify-between rounded-xl border p-2.5"
              style={{ background: 'var(--bs-surface)', borderColor: 'var(--bs-border)' }}
            >
              <span className="text-[9px] font-semibold" style={{ color: 'var(--bs-text-muted)' }}>
                재구매율
              </span>
              <div className="font-mono text-lg font-black" style={{ color: 'var(--bs-accent)' }}>
                92.4%
              </div>
              <div
                className="h-1.5 w-full overflow-hidden rounded-full"
                style={{ background: 'var(--bs-surface-muted)' }}
              >
                <div
                  className="h-full w-[92%] rounded-full"
                  style={{ background: 'var(--bs-accent)' }}
                />
              </div>
            </div>
            <div
              className="flex flex-1 flex-col justify-between rounded-xl border p-2.5"
              style={{ background: 'var(--bs-surface)', borderColor: 'var(--bs-border)' }}
            >
              <span className="text-[9px] font-semibold" style={{ color: 'var(--bs-text-muted)' }}>
                오늘 출고
              </span>
              <div className="text-[11px] font-bold" style={{ color: 'var(--bs-text)' }}>
                오후 4시 전 당일 발송
              </div>
              <span
                className="font-mono text-[9.5px] font-bold"
                style={{ color: 'var(--bs-success)' }}
              >
                ● 무료배송 진행 중
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (k === 'booking') {
    return (
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl p-3">
        <div
          className="relative z-10 flex flex-1 flex-col justify-between rounded-xl border p-3.5"
          style={{ background: 'var(--bs-surface)', borderColor: 'var(--bs-border)' }}
        >
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="text-[10px] font-semibold" style={{ color: 'var(--bs-text-muted)' }}>
                실시간 예약 현황
              </div>
              <div className="text-xs font-extrabold" style={{ color: 'var(--bs-text)' }}>
                오늘 바로 방문 · 예약 가능
              </div>
            </div>
            <span
              className="rounded-full px-2 py-0.5 text-[9.5px] font-bold"
              style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }}
            >
              ● 즉시 확정
            </span>
          </div>
          {/* Architectural interior / coffee / studio horizon art */}
          <svg viewBox="0 0 280 96" className="my-2 h-24 w-full rounded-lg" aria-hidden="true">
            <rect width="280" height="96" rx="10" fill="var(--bs-surface-muted)" />
            <circle cx="222" cy="28" r="26" fill="var(--bs-accent)" opacity="0.18" />
            <path
              d="M0,74 Q70,48 140,66 T280,58 L280,96 L0,96 Z"
              fill="var(--bs-accent)"
              opacity="0.16"
            />
            <rect
              x="20"
              y="22"
              width="110"
              height="54"
              rx="8"
              fill="var(--bs-surface)"
              stroke="var(--bs-border)"
            />
            <rect
              x="30"
              y="34"
              width="62"
              height="7"
              rx="3.5"
              fill="var(--bs-text)"
              opacity="0.78"
            />
            <rect
              x="30"
              y="47"
              width="84"
              height="5"
              rx="2.5"
              fill="var(--bs-text-muted)"
              opacity="0.45"
            />
            <rect x="30" y="58" width="46" height="10" rx="5" fill="var(--bs-accent)" />
            <rect
              x="148"
              y="34"
              width="112"
              height="42"
              rx="8"
              fill="var(--bs-surface)"
              stroke="var(--bs-border)"
            />
            <circle cx="168" cy="55" r="11" fill="var(--bs-accent)" opacity="0.22" />
            <circle cx="168" cy="55" r="5" fill="var(--bs-accent)" />
            <rect
              x="186"
              y="46"
              width="60"
              height="6"
              rx="3"
              fill="var(--bs-text)"
              opacity="0.72"
            />
            <rect
              x="186"
              y="57"
              width="44"
              height="5"
              rx="2.5"
              fill="var(--bs-text-muted)"
              opacity="0.45"
            />
          </svg>
          <div className="grid grid-cols-4 gap-1.5 font-mono text-[10px] font-bold">
            {['11:00', '13:30', '15:00', '17:30'].map((slot, i) => (
              <div
                key={slot}
                className="rounded-md border py-1.5 text-center"
                style={
                  i === 1
                    ? {
                        background: 'var(--bs-accent)',
                        color: 'var(--bs-accent-fg)',
                        borderColor: 'var(--bs-accent)',
                      }
                    : {
                        background: 'var(--bs-surface-muted)',
                        color: 'var(--bs-text)',
                        borderColor: 'var(--bs-border)',
                      }
                }
              >
                {slot}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (k === 'editorial') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border p-4"
        style={{ background: 'var(--bs-surface)', borderColor: 'var(--bs-border)' }}
      >
        <div
          className="flex items-center justify-between font-mono text-[9.5px]"
          style={{ color: 'var(--bs-text-muted)' }}
        >
          <span>ISSUE 04 · 2026</span>
          <span style={{ color: 'var(--bs-accent)' }}>SELECTED WORK</span>
        </div>
        <svg viewBox="0 0 260 130" className="my-1.5 h-32 w-full" aria-hidden="true">
          <rect x="0" y="0" width="260" height="130" rx="8" fill="var(--bs-surface-muted)" />
          <path
            d="M22,120 L22,58 A54,54 0 0,1 130,58 L130,120 Z"
            fill="var(--bs-accent)"
            opacity="0.88"
          />
          <circle
            cx="195"
            cy="52"
            r="34"
            fill="var(--bs-surface)"
            stroke="var(--bs-border)"
            strokeWidth="1.5"
          />
          <circle cx="195" cy="52" r="14" fill="var(--bs-accent)" opacity="0.3" />
          <line x1="150" y1="104" x2="240" y2="104" stroke="var(--bs-text)" strokeWidth="2.5" />
          <line
            x1="150"
            y1="114"
            x2="212"
            y2="114"
            stroke="var(--bs-text-muted)"
            strokeWidth="1.5"
          />
        </svg>
        <div className="flex items-center justify-between text-[10.5px]">
          <span className="font-bold" style={{ color: 'var(--bs-text)' }}>
            아카이브 큐레이션
          </span>
          <span className="font-mono text-[10px]" style={{ color: 'var(--bs-text-muted)' }}>
            01 / 12
          </span>
        </div>
      </div>
    );
  }

  if (k === 'ai') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border p-3.5"
        style={{ background: 'var(--bs-surface)', borderColor: 'var(--bs-border)' }}
      >
        <div className="flex items-center justify-between text-[10px]">
          <span className="font-mono font-bold" style={{ color: 'var(--bs-accent)' }}>
            ● AGENT PIPELINE
          </span>
          <span className="font-mono" style={{ color: 'var(--bs-success)' }}>
            99.4% 정확도
          </span>
        </div>
        <svg viewBox="0 0 280 110" className="my-1.5 h-28 w-full" aria-hidden="true">
          <path
            d="M58,55 C95,55 95,28 134,28 M58,55 C95,55 95,82 134,82 M194,28 C218,28 218,55 234,55 M194,82 C218,82 218,55 234,55"
            fill="none"
            stroke="var(--bs-accent)"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <rect
            x="8"
            y="38"
            width="52"
            height="34"
            rx="8"
            fill="var(--bs-surface-muted)"
            stroke="var(--bs-border)"
          />
          <rect
            x="132"
            y="12"
            width="64"
            height="32"
            rx="8"
            fill="var(--bs-accent)"
            opacity="0.16"
            stroke="var(--bs-accent)"
          />
          <rect
            x="132"
            y="66"
            width="64"
            height="32"
            rx="8"
            fill="var(--bs-surface-muted)"
            stroke="var(--bs-border)"
          />
          <rect x="232" y="38" width="42" height="34" rx="8" fill="var(--bs-accent)" />
          <circle cx="253" cy="55" r="7" fill="var(--bs-accent-fg)" opacity="0.9" />
        </svg>
        <div
          className="flex items-center justify-between rounded-lg border px-2.5 py-1.5 font-mono text-[10px]"
          style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
        >
          <span className="truncate" style={{ color: 'var(--bs-text)' }}>
            실시간 자동 추론 · 검증 완료
          </span>
          <span style={{ color: 'var(--bs-accent)' }}>140ms</span>
        </div>
      </div>
    );
  }

  if (k === 'health') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border p-3.5"
        style={{ background: 'var(--bs-surface)', borderColor: 'var(--bs-border)' }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[10.5px] font-bold" style={{ color: 'var(--bs-text)' }}>
            실시간 건강 모니터링
          </span>
          <span
            className="rounded-full px-2 py-0.5 font-mono text-[9.5px] font-bold"
            style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }}
          >
            정상 98점
          </span>
        </div>
        <svg viewBox="0 0 280 86" className="my-2 h-22 w-full" aria-hidden="true">
          <rect width="280" height="86" rx="8" fill="var(--bs-surface-muted)" />
          <polyline
            fill="none"
            stroke="var(--bs-accent)"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points="12,52 56,52 72,52 84,22 98,70 112,38 124,52 178,52 192,26 206,66 220,42 232,52 268,52"
          />
        </svg>
        <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[10px]">
          {[
            ['72 bpm', '심박수'],
            ['7.5h', '수면'],
            ['오늘 14:00', '비대면 진료'],
          ].map(([v, l]) => (
            <div
              key={l}
              className="rounded-md border py-1.5"
              style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
            >
              <div className="font-bold" style={{ color: 'var(--bs-text)' }}>
                {v}
              </div>
              <div className="text-[9px]" style={{ color: 'var(--bs-text-muted)' }}>
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Default: 'dashboard' / 'fintech' crisp live product analytics preview
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border p-3.5"
      style={{ background: 'var(--bs-surface)', borderColor: 'var(--bs-border)' }}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span
            className="ml-1 truncate font-mono text-[9.5px]"
            style={{ color: 'var(--bs-text-muted)' }}
          >
            {eyebrow.slice(0, 22)}
          </span>
        </div>
        <span
          className="shrink-0 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-bold"
          style={{ background: 'var(--bs-surface-muted)', color: 'var(--bs-success)' }}
        >
          {metric}
        </span>
      </div>
      <div className="my-2 grid grid-cols-3 gap-2">
        {[
          ['월 활성 지표', '28,420'],
          ['전환율', '6.42%'],
          ['응답 속도', '42ms'],
        ].map(([label, val], idx) => (
          <div
            key={label}
            className="rounded-lg border px-2 py-1.5"
            style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
          >
            <div className="truncate text-[9px]" style={{ color: 'var(--bs-text-muted)' }}>
              {label}
            </div>
            <div
              className="mt-0.5 font-mono text-xs font-extrabold"
              style={{ color: idx === 0 ? 'var(--bs-accent)' : 'var(--bs-text)' }}
            >
              {val}
            </div>
          </div>
        ))}
      </div>
      <div
        className="flex-1 overflow-hidden rounded-lg border p-2"
        style={{ background: 'var(--bs-surface-muted)', borderColor: 'var(--bs-border)' }}
      >
        <svg
          viewBox="0 0 280 78"
          preserveAspectRatio="none"
          className="h-full w-full"
          aria-hidden="true"
        >
          <line x1="0" y1="24" x2="280" y2="24" stroke="var(--bs-border)" strokeDasharray="3 3" />
          <line x1="0" y1="52" x2="280" y2="52" stroke="var(--bs-border)" strokeDasharray="3 3" />
          <path
            d="M0,64 C40,56 72,44 114,48 C156,52 192,26 232,20 C252,17 268,12 280,8 L280,78 L0,78 Z"
            fill="var(--bs-accent)"
            opacity="0.16"
          />
          <path
            d="M0,64 C40,56 72,44 114,48 C156,52 192,26 232,20 C252,17 268,12 280,8"
            fill="none"
            stroke="var(--bs-accent)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="232" cy="20" r="4" fill="var(--bs-accent)" />
        </svg>
      </div>
    </div>
  );
}

/**
 * Editorial studio-lit product vector artwork for e-commerce cards & grids.
 */
export function ProductVisualThumb({
  name,
  index = 0,
}: {
  name: string;
  index?: number;
}): ReactNode {
  const n = name.toLowerCase();
  const has = (...words: string[]) => words.some((w) => n.includes(w));
  const variant = has('램프', '조명', '라이트')
    ? 'lamp'
    : has('키보드', '스탠드', '노트북')
      ? 'desk'
      : has('헤드폰', '오디오', '이어')
        ? 'audio'
        : has('세럼', '크림', '뷰티', '앰플', '립', '틴트', '클렌징', '미스트', '선세럼', '향수')
          ? 'beauty'
          : has('코트', '니트', '셔츠', '자켓', '재킷', '원피스', '티셔츠', '후디', '팬츠')
            ? 'apparel'
            : has('백', '가방', '토트', '파우치', '지갑')
              ? 'bag'
              : has('부츠', '스니커', '로퍼', '슈즈', '구두')
                ? 'shoe'
                : has('원두', '드립', '커피', '머그', '라떼', '티 ')
                  ? 'coffee'
                  : has('디퓨저', '캔들', '와인', '오일', '보틀')
                    ? 'bottle'
                    : has('카드', '통장', '계좌')
                      ? 'card'
                      : has('티켓', '패스', '좌석', '석 ', 'r석', 's석')
                        ? 'ticket'
                        : has('전자책', '템플릿', '플래너', '노트', '가이드', '리포트', '책')
                          ? 'book'
                          : (['lamp', 'beauty', 'audio', 'desk', 'bag', 'bottle'] as const)[
                              (hashIndex(name) + index) % 6
                            ];

  return (
    <svg viewBox="0 0 180 120" className="h-full w-full" aria-hidden="true">
      <rect width="180" height="120" fill="var(--bs-surface-muted)" />
      <circle cx="132" cy="30" r="46" fill="var(--bs-accent)" opacity="0.1" />
      <ellipse cx="90" cy="98" rx="46" ry="8" fill="var(--bs-text)" opacity="0.08" />

      {variant === 'lamp' && (
        <g>
          <path d="M58,52 Q90,20 122,52 Z" fill="var(--bs-accent)" opacity="0.9" />
          <line
            x1="90"
            y1="52"
            x2="90"
            y2="90"
            stroke="var(--bs-text)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect x="68" y="88" width="44" height="8" rx="4" fill="var(--bs-text)" opacity="0.82" />
          <polygon points="62,52 118,52 132,88 48,88" fill="var(--bs-accent)" opacity="0.12" />
        </g>
      )}
      {variant === 'beauty' && (
        <g>
          <rect
            x="66"
            y="34"
            width="48"
            height="60"
            rx="12"
            fill="var(--bs-accent)"
            opacity="0.88"
          />
          <rect x="78" y="20" width="24" height="16" rx="4" fill="var(--bs-text)" opacity="0.8" />
          <rect
            x="75"
            y="50"
            width="30"
            height="24"
            rx="4"
            fill="var(--bs-surface)"
            opacity="0.95"
          />
          <line
            x1="81"
            y1="59"
            x2="99"
            y2="59"
            stroke="var(--bs-text)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="84"
            y1="66"
            x2="96"
            y2="66"
            stroke="var(--bs-text-muted)"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      )}
      {variant === 'audio' && (
        <g>
          <path
            d="M54,66 A36,36 0 0,1 126,66"
            fill="none"
            stroke="var(--bs-text)"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.85"
          />
          <rect x="44" y="58" width="18" height="32" rx="8" fill="var(--bs-accent)" />
          <rect x="118" y="58" width="18" height="32" rx="8" fill="var(--bs-accent)" />
        </g>
      )}
      {variant === 'desk' && (
        <g>
          <rect
            x="34"
            y="42"
            width="112"
            height="44"
            rx="8"
            fill="var(--bs-surface)"
            stroke="var(--bs-border)"
            strokeWidth="2"
          />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={44 + i * 15}
              y={52}
              width="11"
              height="9"
              rx="2"
              fill="var(--bs-text)"
              opacity="0.28"
            />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={48 + i * 16}
              y={66}
              width="12"
              height="9"
              rx="2"
              fill={i === 4 ? 'var(--bs-accent)' : 'var(--bs-text)'}
              opacity={i === 4 ? 0.95 : 0.25}
            />
          ))}
        </g>
      )}
      {variant === 'apparel' && (
        <g>
          <path
            d="M70,22 L58,28 L36,44 L46,62 L58,56 L58,98 L122,98 L122,56 L134,62 L144,44 L122,28 L110,22 Q90,38 70,22 Z"
            fill="var(--bs-accent)"
            opacity="0.88"
          />
          <path
            d="M70,22 Q90,38 110,22"
            fill="none"
            stroke="var(--bs-surface)"
            strokeWidth="3"
            opacity="0.8"
          />
          <line
            x1="90"
            y1="40"
            x2="90"
            y2="98"
            stroke="var(--bs-surface)"
            strokeWidth="2"
            opacity="0.35"
          />
        </g>
      )}
      {variant === 'bag' && (
        <g>
          <path
            d="M70,46 Q70,24 90,24 Q110,24 110,46"
            fill="none"
            stroke="var(--bs-text)"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.8"
          />
          <path d="M52,46 L128,46 L136,96 L44,96 Z" fill="var(--bs-accent)" opacity="0.88" />
          <rect
            x="82"
            y="58"
            width="16"
            height="10"
            rx="3"
            fill="var(--bs-surface)"
            opacity="0.9"
          />
        </g>
      )}
      {variant === 'shoe' && (
        <g>
          <path
            d="M52,40 L78,40 L80,66 Q104,68 130,78 Q140,84 138,94 L50,94 Z"
            fill="var(--bs-accent)"
            opacity="0.88"
          />
          <rect x="48" y="92" width="92" height="7" rx="3.5" fill="var(--bs-text)" opacity="0.8" />
          <line
            x1="56"
            y1="52"
            x2="76"
            y2="52"
            stroke="var(--bs-surface)"
            strokeWidth="2.5"
            opacity="0.6"
          />
        </g>
      )}
      {variant === 'coffee' && (
        <g>
          <path d="M60,44 L120,44 L114,96 L66,96 Z" fill="var(--bs-accent)" opacity="0.88" />
          <rect
            x="70"
            y="58"
            width="40"
            height="22"
            rx="4"
            fill="var(--bs-surface)"
            opacity="0.92"
          />
          <line
            x1="78"
            y1="66"
            x2="102"
            y2="66"
            stroke="var(--bs-text)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <line
            x1="82"
            y1="73"
            x2="98"
            y2="73"
            stroke="var(--bs-text-muted)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M58,44 L122,44 L118,34 L62,34 Z" fill="var(--bs-text)" opacity="0.75" />
        </g>
      )}
      {variant === 'bottle' && (
        <g>
          <rect x="82" y="18" width="16" height="18" rx="3" fill="var(--bs-text)" opacity="0.8" />
          <path
            d="M80,36 L100,36 L112,54 L112,96 L68,96 L68,54 Z"
            fill="var(--bs-accent)"
            opacity="0.85"
          />
          <rect
            x="74"
            y="62"
            width="32"
            height="20"
            rx="3"
            fill="var(--bs-surface)"
            opacity="0.92"
          />
          <line
            x1="128"
            y1="96"
            x2="128"
            y2="56"
            stroke="var(--bs-text)"
            strokeWidth="2"
            opacity="0.4"
          />
          <line
            x1="136"
            y1="96"
            x2="140"
            y2="52"
            stroke="var(--bs-text)"
            strokeWidth="2"
            opacity="0.4"
          />
        </g>
      )}
      {variant === 'card' && (
        <g>
          <rect
            x="40"
            y="34"
            width="100"
            height="62"
            rx="9"
            fill="var(--bs-text)"
            opacity="0.86"
            transform="rotate(-6 90 65)"
          />
          <rect
            x="46"
            y="30"
            width="100"
            height="62"
            rx="9"
            fill="var(--bs-accent)"
            opacity="0.92"
          />
          <rect
            x="58"
            y="46"
            width="18"
            height="13"
            rx="3"
            fill="var(--bs-surface)"
            opacity="0.8"
          />
          <line
            x1="58"
            y1="78"
            x2="112"
            y2="78"
            stroke="var(--bs-surface)"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      )}
      {variant === 'ticket' && (
        <g>
          <path
            d="M36,36 L144,36 L144,56 A9,9 0 0,0 144,74 L144,94 L36,94 L36,74 A9,9 0 0,0 36,56 Z"
            fill="var(--bs-accent)"
            opacity="0.88"
          />
          <line
            x1="110"
            y1="42"
            x2="110"
            y2="88"
            stroke="var(--bs-surface)"
            strokeWidth="2"
            strokeDasharray="4 4"
            opacity="0.8"
          />
          <rect
            x="50"
            y="52"
            width="46"
            height="7"
            rx="3.5"
            fill="var(--bs-surface)"
            opacity="0.9"
          />
          <rect
            x="50"
            y="66"
            width="30"
            height="5"
            rx="2.5"
            fill="var(--bs-surface)"
            opacity="0.6"
          />
        </g>
      )}
      {variant === 'book' && (
        <g>
          <rect
            x="56"
            y="22"
            width="68"
            height="78"
            rx="6"
            fill="var(--bs-accent)"
            opacity="0.88"
          />
          <rect x="56" y="22" width="10" height="78" rx="3" fill="var(--bs-text)" opacity="0.35" />
          <rect
            x="76"
            y="38"
            width="38"
            height="7"
            rx="3.5"
            fill="var(--bs-surface)"
            opacity="0.92"
          />
          <rect
            x="76"
            y="51"
            width="26"
            height="5"
            rx="2.5"
            fill="var(--bs-surface)"
            opacity="0.6"
          />
        </g>
      )}
    </svg>
  );
}

/**
 * Stylized culinary & cafe vector artwork for F&B menu cards and kiosks.
 */
export function FoodVisualThumb({ name }: { name: string }): ReactNode {
  const n = name.toLowerCase();
  const isDrink =
    n.includes('라떼') ||
    n.includes('커피') ||
    n.includes('아메리카노') ||
    n.includes('에스프레소') ||
    n.includes('티') ||
    n.includes('음료') ||
    n.includes('원두');
  const isBakery =
    n.includes('크루아상') ||
    n.includes('빵') ||
    n.includes('케이크') ||
    n.includes('스콘') ||
    n.includes('쿠키');

  return (
    <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
      <rect width="80" height="80" rx="8" fill="var(--bs-surface-muted)" />
      <circle cx="58" cy="18" r="22" fill="var(--bs-accent)" opacity="0.14" />
      {isDrink ? (
        <g>
          <path d="M24,28 L54,28 L49,64 L29,64 Z" fill="var(--bs-accent)" opacity="0.88" />
          <rect
            x="22"
            y="24"
            width="34"
            height="6"
            rx="3"
            fill="var(--bs-surface)"
            stroke="var(--bs-border)"
          />
          <rect x="37" y="12" width="4" height="14" rx="2" fill="var(--bs-text)" opacity="0.65" />
          <circle cx="39" cy="46" r="6" fill="var(--bs-surface)" opacity="0.85" />
        </g>
      ) : isBakery ? (
        <g>
          <ellipse cx="40" cy="46" rx="24" ry="14" fill="var(--bs-accent)" opacity="0.88" />
          <path
            d="M24,44 Q40,28 56,44"
            fill="none"
            stroke="var(--bs-surface)"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M32,46 Q40,36 48,46"
            fill="none"
            stroke="var(--bs-surface)"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.7"
          />
        </g>
      ) : (
        <g>
          <circle
            cx="40"
            cy="42"
            r="22"
            fill="var(--bs-surface)"
            stroke="var(--bs-border)"
            strokeWidth="2"
          />
          <circle cx="40" cy="42" r="15" fill="var(--bs-accent)" opacity="0.22" />
          <path
            d="M28,44 Q36,30 44,42 T52,38"
            fill="none"
            stroke="var(--bs-accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="36" cy="39" r="3" fill="var(--bs-success)" opacity="0.85" />
          <circle cx="45" cy="44" r="2.5" fill="var(--bs-warning)" opacity="0.9" />
        </g>
      )}
    </svg>
  );
}

/**
 * Architectural stay & hospitality vector scenes for travel cards.
 */
export function StayVisualThumb({
  title,
  location,
}: {
  title: string;
  location: string;
}): ReactNode {
  const txt = `${title} ${location}`.toLowerCase();
  const isOcean =
    txt.includes('오션') ||
    txt.includes('제주') ||
    txt.includes('해변') ||
    txt.includes('서귀포') ||
    txt.includes('애월');
  const isCity =
    txt.includes('도쿄') ||
    txt.includes('서울') ||
    txt.includes('아오야마') ||
    txt.includes('호텔') ||
    txt.includes('시티');

  return (
    <svg
      viewBox="0 0 280 130"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="modu-sky-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--bs-accent)" stopOpacity="0.22" />
          <stop offset="100%" stopColor="var(--bs-surface-muted)" stopOpacity="1" />
        </linearGradient>
      </defs>
      <rect width="280" height="130" fill="url(#modu-sky-grad)" />
      {isOcean ? (
        <g>
          <circle cx="215" cy="38" r="22" fill="var(--bs-accent)" opacity="0.32" />
          <rect x="0" y="84" width="280" height="46" fill="var(--bs-accent)" opacity="0.2" />
          <path
            d="M0,96 Q70,88 140,96 T280,94"
            fill="none"
            stroke="var(--bs-surface)"
            strokeWidth="2"
            opacity="0.7"
          />
          {/* Modern coastal villa */}
          <rect
            x="34"
            y="48"
            width="116"
            height="44"
            rx="4"
            fill="var(--bs-surface)"
            stroke="var(--bs-border)"
          />
          <rect
            x="44"
            y="58"
            width="44"
            height="24"
            rx="2"
            fill="var(--bs-accent)"
            opacity="0.28"
          />
          <rect
            x="96"
            y="58"
            width="44"
            height="24"
            rx="2"
            fill="var(--bs-accent)"
            opacity="0.18"
          />
          <rect x="26" y="44" width="132" height="6" rx="2" fill="var(--bs-text)" opacity="0.82" />
        </g>
      ) : isCity ? (
        <g>
          <rect
            x="26"
            y="42"
            width="44"
            height="88"
            rx="3"
            fill="var(--bs-surface)"
            stroke="var(--bs-border)"
          />
          <rect
            x="80"
            y="24"
            width="60"
            height="106"
            rx="3"
            fill="var(--bs-surface)"
            stroke="var(--bs-border)"
          />
          <rect
            x="150"
            y="50"
            width="52"
            height="80"
            rx="3"
            fill="var(--bs-surface)"
            stroke="var(--bs-border)"
          />
          <rect
            x="212"
            y="34"
            width="46"
            height="96"
            rx="3"
            fill="var(--bs-accent)"
            opacity="0.22"
          />
          {[0, 1, 2, 3].map((r) => (
            <g key={r}>
              <rect
                x="92"
                y={36 + r * 18}
                width="14"
                height="9"
                rx="1.5"
                fill="var(--bs-accent)"
                opacity={r === 1 ? 0.85 : 0.25}
              />
              <rect
                x="114"
                y={36 + r * 18}
                width="14"
                height="9"
                rx="1.5"
                fill="var(--bs-accent)"
                opacity={r === 2 ? 0.8 : 0.2}
              />
            </g>
          ))}
        </g>
      ) : (
        <g>
          <polygon
            points="75,92 128,34 181,92"
            fill="var(--bs-surface)"
            stroke="var(--bs-border)"
            strokeWidth="2"
          />
          <polygon points="108,92 128,58 148,92" fill="var(--bs-accent)" opacity="0.35" />
          <circle cx="48" cy="78" r="20" fill="var(--bs-success)" opacity="0.22" />
          <circle cx="222" cy="76" r="24" fill="var(--bs-success)" opacity="0.2" />
          <rect x="0" y="92" width="280" height="38" fill="var(--bs-accent)" opacity="0.14" />
        </g>
      )}
    </svg>
  );
}

/**
 * Curated atmospheric editorial artwork for galleries, carousels, and media blocks.
 */
export function EditorialMediaArt({
  seed = 0,
  label,
}: {
  seed?: number;
  label?: string;
}): ReactNode {
  const idx = Math.abs(seed) % 3;
  return (
    <div className="relative h-full w-full overflow-hidden">
      <svg
        viewBox="0 0 320 180"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
        aria-hidden="true"
      >
        <rect width="320" height="180" fill="var(--bs-surface-muted)" />
        {idx === 0 && (
          <g>
            <circle cx="248" cy="48" r="76" fill="var(--bs-accent)" opacity="0.16" />
            <path
              d="M0,148 Q95,88 184,128 T320,94 L320,180 L0,180 Z"
              fill="var(--bs-accent)"
              opacity="0.22"
            />
            <rect
              x="28"
              y="34"
              width="128"
              height="86"
              rx="12"
              fill="var(--bs-surface)"
              stroke="var(--bs-border)"
            />
            <circle cx="64" cy="68" r="16" fill="var(--bs-accent)" opacity="0.85" />
            <rect x="92" y="56" width="48" height="8" rx="4" fill="var(--bs-text)" opacity="0.7" />
            <rect
              x="92"
              y="70"
              width="34"
              height="6"
              rx="3"
              fill="var(--bs-text-muted)"
              opacity="0.45"
            />
            <rect x="44" y="96" width="96" height="10" rx="5" fill="var(--bs-surface-muted)" />
          </g>
        )}
        {idx === 1 && (
          <g>
            <rect
              x="24"
              y="24"
              width="110"
              height="132"
              rx="14"
              fill="var(--bs-accent)"
              opacity="0.82"
            />
            <circle cx="79" cy="90" r="30" fill="var(--bs-surface)" opacity="0.9" />
            <rect
              x="154"
              y="24"
              width="142"
              height="58"
              rx="12"
              fill="var(--bs-surface)"
              stroke="var(--bs-border)"
            />
            <rect
              x="154"
              y="96"
              width="142"
              height="60"
              rx="12"
              fill="var(--bs-surface)"
              stroke="var(--bs-border)"
            />
            <line
              x1="170"
              y1="48"
              x2="256"
              y2="48"
              stroke="var(--bs-text)"
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.7"
            />
            <line
              x1="170"
              y1="62"
              x2="226"
              y2="62"
              stroke="var(--bs-text-muted)"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.5"
            />
            <rect
              x="170"
              y="114"
              width="108"
              height="24"
              rx="6"
              fill="var(--bs-accent)"
              opacity="0.18"
            />
          </g>
        )}
        {idx === 2 && (
          <g>
            <path
              d="M40,180 L40,78 A68,68 0 0,1 176,78 L176,180 Z"
              fill="var(--bs-accent)"
              opacity="0.25"
            />
            <circle
              cx="230"
              cy="76"
              r="46"
              fill="var(--bs-surface)"
              stroke="var(--bs-border)"
              strokeWidth="2"
            />
            <circle cx="230" cy="76" r="22" fill="var(--bs-accent)" opacity="0.85" />
          </g>
        )}
      </svg>
      {label && (
        <span
          className="absolute bottom-2.5 left-2.5 rounded-md border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-xs"
          style={{
            background: 'var(--bs-surface)',
            borderColor: 'var(--bs-border)',
            color: 'var(--bs-text)',
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
