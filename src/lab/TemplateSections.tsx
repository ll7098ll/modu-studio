import { ArrowRight, Car, Check, Clock, Coffee, MapPin, Phone, Star } from 'lucide-react';
import { type CSSProperties, createContext, type ReactNode, useContext } from 'react';
import { MapArt, MenuArt, type MenuArtKind, PourOverArt, RoasteryArt } from './artwork';
import type { SectionState } from './model';

/* --------------------------------------------------------------------------
   Reference template: "소월 로스터리" café introduction page (1280px artboard).
   Quality bar this draft sets for every template:
   - real type scale (68 / 42 / 19 / 16, nothing under 14px)
   - full-bleed bands with a light → tint → dark rhythm instead of boxed cards
   - height follows content (no fixed-height voids)
   - Korean word-keeping line breaks + balanced headlines
   - illustration in every image slot, recolored by the palette
   -------------------------------------------------------------------------- */

interface TemplateEditContextValue {
  editable: boolean;
  onText?: (sectionId: string, key: string, value: string) => void;
}

export const TemplateEditContext = createContext<TemplateEditContextValue>({ editable: false });

interface TextProps {
  s: SectionState;
  /** text key inside the section */
  k: string;
  /** default copy */
  d: string;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p' | 'div';
  className?: string;
}

/** Click-to-edit text. Commits on blur / Enter; an emptied field falls back to its default. */
function T({ s, k, d, as: Tag = 'span', className = '' }: TextProps) {
  const { editable, onText } = useContext(TemplateEditContext);
  const value = s.texts[k] ?? d;
  if (!editable) return <Tag className={className}>{value}</Tag>;
  return (
    <Tag
      className={`${className} tpl-editable`}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onBlur={(e) => {
        // biome-ignore lint/performance/useDomNodeTextContent: innerText keeps the line breaks typed with Shift+Enter
        const next = e.currentTarget.innerText.replace(/\n+$/, '');
        if (next.trim() === '') {
          e.currentTarget.textContent = d;
          if (s.texts[k] !== undefined) onText?.(s.id, k, d);
          return;
        }
        if (next !== value) onText?.(s.id, k, next);
      }}
      onKeyDown={(e) => {
        if ((e.key === 'Enter' && !e.shiftKey) || e.key === 'Escape') {
          e.preventDefault();
          e.currentTarget.blur();
        }
      }}
    >
      {value}
    </Tag>
  );
}

function Band({
  s,
  children,
  pad = true,
}: {
  s: SectionState;
  children: ReactNode;
  pad?: boolean;
}) {
  const style = {
    '--s-title': `${s.titleSize}px`,
    paddingBlock: pad ? s.padY : undefined,
  } as CSSProperties;
  return (
    <section className="tpl-sec" data-tone={s.tone} style={style}>
      {children}
    </section>
  );
}

function Stars() {
  return (
    <span className="inline-flex gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className="h-[18px] w-[18px] fill-[var(--t-accent)] text-[var(--t-accent)]" />
      ))}
    </span>
  );
}

function Kicker({ s, k, d }: { s: SectionState; k: string; d: string }) {
  return (
    <div className="mb-5 inline-flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.01em]">
      <span className="h-2 w-2 rounded-full bg-[var(--t-accent)]" />
      <T s={s} k={k} d={d} />
    </div>
  );
}

const PRIMARY_BTN =
  'inline-flex h-[60px] items-center gap-2 rounded-full bg-[var(--t-accent)] px-8 text-[18px] font-semibold tracking-[-0.01em] text-[var(--t-accent-ink)]';
const GHOST_BTN =
  'inline-flex h-[60px] items-center gap-2 rounded-full border-[1.5px] border-[var(--s-line)] px-7 text-[18px] font-semibold tracking-[-0.01em]';

/* ------------------------------- 맨 위 메뉴 ------------------------------- */
function NavSection({ s }: { s: SectionState }) {
  return (
    <Band s={s} pad={false}>
      <div className="mx-auto flex h-[88px] w-[1120px] items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--t-accent)] text-[var(--t-accent-ink)]">
            <Coffee className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <T
            s={s}
            k="brand"
            d="소월 로스터리"
            className="text-[22px] font-bold tracking-[-0.03em]"
          />
        </div>
        <nav className="flex items-center gap-10 text-[16px] font-medium text-[var(--s-soft)]">
          <T s={s} k="l1" d="메뉴" />
          <T s={s} k="l2" d="원두 이야기" />
          <T s={s} k="l3" d="손님 후기" />
          <T s={s} k="l4" d="오시는 길" />
        </nav>
        {s.parts.cta ? (
          <span className="inline-flex h-12 items-center rounded-full bg-[var(--s-ink)] px-6 text-[15px] font-semibold text-[var(--s-bg)]">
            <T s={s} k="cta" d="자리 예약" />
          </span>
        ) : (
          <span className="w-[1px]" />
        )}
      </div>
    </Band>
  );
}

/* ------------------------------ 첫인상 소개 ------------------------------- */
function HeroSection({ s }: { s: SectionState }) {
  const centered = s.variant === 'centered';

  const copy = (
    <div className={centered ? 'flex flex-col items-center text-center' : ''}>
      {s.parts.eyebrow && (
        <div
          className="mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-[15px] font-semibold"
          style={{ background: 'color-mix(in srgb, var(--t-accent) 13%, transparent)' }}
        >
          <span className="h-2 w-2 rounded-full bg-[var(--t-accent)]" />
          <T s={s} k="eyebrow" d="성수동 · 매일 아침 직접 볶아요" />
        </div>
      )}
      <T s={s} k="title" as="h1" d={'오늘 볶은 원두로\n내리는 한 잔'} className="tpl-display" />
      <T
        s={s}
        k="sub"
        as="p"
        d="산지에서 직접 고른 생두를 매일 아침 조금씩 볶습니다. 갓 볶은 향 그대로, 천천히 내려 드릴게요."
        className={`tpl-lead mt-6 ${centered ? 'max-w-[600px]' : 'max-w-[480px]'}`}
      />
      <div className="mt-10 flex items-center gap-3">
        <span className={PRIMARY_BTN}>
          <T s={s} k="cta1" d="자리 예약하기" />
          <ArrowRight className="h-5 w-5" strokeWidth={2.4} />
        </span>
        {s.parts.secondary && (
          <span className={GHOST_BTN}>
            <T s={s} k="cta2" d="메뉴 보기" />
          </span>
        )}
      </div>
      {s.parts.trust && (
        <div className="mt-9 flex items-center gap-4 text-[15px] text-[var(--s-soft)]">
          <span className="inline-flex items-center gap-2">
            <Stars />
            <b className="font-semibold text-[var(--s-ink)]">4.9</b>
            <T s={s} k="trust1" d="리뷰 1,284개" />
          </span>
          <span className="h-4 w-px bg-[var(--s-line)]" />
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2e9e6b]" />
            <T s={s} k="trust2" d="지금 영업 중 · 21시까지" />
          </span>
        </div>
      )}
    </div>
  );

  const art = (
    <div className={`relative ${centered ? 'mt-14 w-[760px]' : ''}`}>
      <div
        className={`overflow-hidden rounded-[40px] bg-[var(--t-art-d)] ${centered ? 'h-[420px]' : 'h-[540px]'}`}
      >
        <PourOverArt />
      </div>
      {s.parts.floatCard && (
        <div className="absolute bottom-9 -left-16 w-[252px] rounded-[22px] bg-[var(--t-surface)] p-5 text-left text-[var(--t-ink)] shadow-[0_18px_44px_rgba(0,0,0,0.16)]">
          <T
            s={s}
            k="cardLabel"
            as="div"
            d="오늘의 원두"
            className="text-[13.5px] font-semibold text-[var(--t-accent)]"
          />
          <T
            s={s}
            k="cardTitle"
            as="div"
            d="에티오피아 구지 G1"
            className="mt-1 text-[19px] font-bold tracking-[-0.02em]"
          />
          <div className="mt-3 flex gap-1.5">
            {['복숭아', '자스민', '꿀'].map((note) => (
              <span
                key={note}
                className="rounded-full bg-[var(--t-tint)] px-2.5 py-1 text-[13.5px] font-medium"
              >
                {note}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <Band s={s}>
      {centered ? (
        <div className="mx-auto flex w-[1120px] flex-col items-center">
          {copy}
          {art}
        </div>
      ) : (
        <div className="mx-auto grid w-[1120px] grid-cols-[1fr_500px] items-center gap-20">
          {copy}
          {art}
        </div>
      )}
    </Band>
  );
}

/* ---------------------------- 숫자로 자랑하기 ----------------------------- */
function StatsSection({ s }: { s: SectionState }) {
  const items = [
    { n: '매일 아침', l: '그날 볶은 원두만 사용해요' },
    { n: '12종', l: '직접 고른 싱글 오리진' },
    { n: '2017년부터', l: '성수동 한자리에서' },
  ];
  return (
    <Band s={s}>
      <div className="mx-auto grid w-[1120px] grid-cols-3">
        {items.map((it, i) => (
          <div key={it.n} className={`px-10 ${i > 0 ? 'border-l border-[var(--s-line)]' : 'pl-0'}`}>
            <T
              s={s}
              k={`n${i}`}
              as="div"
              d={it.n}
              className="text-[length:var(--s-title)] leading-[1.1] font-bold tracking-[-0.035em]"
            />
            <T
              s={s}
              k={`l${i}`}
              as="div"
              d={it.l}
              className="mt-3 text-[17px] text-[var(--s-soft)]"
            />
          </div>
        ))}
      </div>
    </Band>
  );
}

/* ------------------------------- 대표 메뉴 -------------------------------- */
const MENU_ITEMS: Array<{
  art: MenuArtKind;
  bg: string;
  name: string;
  desc: string;
  price: string;
}> = [
  {
    art: 'latte',
    bg: 'var(--t-art-d)',
    name: '소월 라떼',
    desc: '고소한 우유에 직접 만든 바닐라 시럽 한 스푼',
    price: '6,000원',
  },
  {
    art: 'drip',
    bg: 'var(--t-art-a)',
    name: '핸드드립',
    desc: '오늘 볶은 싱글 오리진을 한 잔씩 천천히',
    price: '7,000원',
  },
  {
    art: 'coldbrew',
    bg: 'color-mix(in srgb, var(--t-art-c) 34%, var(--t-bg))',
    name: '콜드브루',
    desc: '18시간 저온으로 우려 깔끔하고 진하게',
    price: '5,500원',
  },
  {
    art: 'cake',
    bg: 'var(--t-art-d)',
    name: '바스크 치즈케이크',
    desc: '매일 아침 매장에서 굽는 꾸덕한 한 조각',
    price: '7,500원',
  },
];

function MenuSection({ s }: { s: SectionState }) {
  return (
    <Band s={s}>
      <div className="mx-auto w-[1120px]">
        <div className="mb-12 flex items-end justify-between gap-10">
          <div>
            <T s={s} k="title" as="h2" d="가장 많이 찾는 메뉴" className="tpl-h2" />
            <T
              s={s}
              k="sub"
              as="p"
              d="처음 오셨다면 이 네 가지부터 드셔 보세요."
              className="tpl-lead mt-3"
            />
          </div>
          {s.parts.more && (
            <span className="inline-flex shrink-0 items-center gap-1.5 border-b-2 border-[var(--s-ink)] pb-1 text-[17px] font-semibold">
              <T s={s} k="more" d="전체 메뉴 보기" />
              <ArrowRight className="h-[18px] w-[18px]" strokeWidth={2.4} />
            </span>
          )}
        </div>
        <div className="grid grid-cols-4 gap-6">
          {MENU_ITEMS.map((m, i) => (
            <div key={m.name}>
              <div
                className="aspect-[4/5] overflow-hidden rounded-[28px]"
                style={{ background: m.bg }}
              >
                <MenuArt kind={m.art} />
              </div>
              <T
                s={s}
                k={`name${i}`}
                as="h3"
                d={m.name}
                className="mt-5 text-[21px] font-bold tracking-[-0.025em]"
              />
              {s.parts.desc && (
                <T
                  s={s}
                  k={`desc${i}`}
                  as="p"
                  d={m.desc}
                  className="mt-1.5 text-[15.5px] leading-[1.55] text-[var(--s-soft)]"
                />
              )}
              {s.parts.price && (
                <T
                  s={s}
                  k={`price${i}`}
                  as="div"
                  d={m.price}
                  className="mt-3 text-[17px] font-semibold"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </Band>
  );
}

/* ------------------------------ 가게 이야기 ------------------------------- */
function StorySection({ s }: { s: SectionState }) {
  const artRight = s.variant === 'art-right';
  const checks = [
    '산지 농장과 직접 거래한 스페셜티 생두',
    '주문량만큼만 볶아 2주 안에 모두 소진',
    '취향을 말씀해 주시면 원두를 골라 드려요',
  ];
  const art = (
    <div className="relative">
      <div className="h-[480px] overflow-hidden rounded-[40px] bg-[var(--s-surface)]">
        <RoasteryArt />
      </div>
      {s.parts.badge && (
        <div className="absolute -top-7 -right-7 flex h-[116px] w-[116px] rotate-[-8deg] flex-col items-center justify-center rounded-full bg-[var(--t-accent)] text-[var(--t-accent-ink)] shadow-[0_10px_24px_rgba(0,0,0,0.16)]">
          <span className="text-[14px] font-medium">since</span>
          <T
            s={s}
            k="year"
            d="2017"
            className="text-[28px] leading-none font-bold tracking-[-0.03em]"
          />
        </div>
      )}
    </div>
  );
  const copy = (
    <div>
      <Kicker s={s} k="kicker" d="원두 이야기" />
      <T s={s} k="title" as="h2" d={'생두를 고르는 일부터\n한 잔이 되기까지'} className="tpl-h2" />
      <T
        s={s}
        k="sub"
        as="p"
        d="좋은 커피는 좋은 생두에서 시작한다고 믿어요. 그래서 고르는 일도, 볶는 일도, 내리는 일도 직접 합니다."
        className="tpl-lead mt-5 max-w-[500px]"
      />
      {s.parts.checks && (
        <ul className="mt-9 space-y-4">
          {checks.map((c, i) => (
            <li
              key={c}
              className="flex items-start gap-3.5 text-[18px] font-medium tracking-[-0.01em]"
            >
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--t-accent)] text-[var(--t-accent-ink)]">
                <Check className="h-4 w-4" strokeWidth={3} />
              </span>
              <T s={s} k={`check${i}`} d={c} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
  return (
    <Band s={s}>
      <div
        className={`mx-auto grid w-[1120px] items-center gap-24 ${artRight ? 'grid-cols-[1fr_500px]' : 'grid-cols-[500px_1fr]'}`}
      >
        {artRight ? copy : art}
        {artRight ? art : copy}
      </div>
    </Band>
  );
}

/* ------------------------------- 손님 후기 -------------------------------- */
function ReviewsSection({ s }: { s: SectionState }) {
  const reviews = [
    {
      q: '핸드드립을 시키면 원두 설명을 정말 친절하게 해 주세요. 커피를 잘 몰라도 고르기 쉬웠어요.',
      who: '김*연',
    },
    { q: '주말마다 원두 사러 와요. 봉투에 볶은 날짜가 적혀 있어서 믿고 삽니다.', who: '박*호' },
    { q: '조용해서 작업하기 좋고, 치즈케이크는 꼭 드세요. 다음 주에 또 갈 거예요.', who: '이*진' },
  ];
  return (
    <Band s={s}>
      <div className="mx-auto w-[1120px]">
        <div className="mb-12 text-center">
          <T s={s} k="title" as="h2" d="먼저 다녀간 분들의 이야기" className="tpl-h2" />
          <T s={s} k="sub" as="p" d="리뷰 1,284개 · 평균 4.9점" className="tpl-lead mt-3" />
        </div>
        <div className="grid grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <figure
              key={r.who}
              className="flex flex-col rounded-[28px] border border-[var(--s-line)] bg-[var(--s-surface)] p-9"
            >
              {s.parts.rating && <Stars />}
              <T
                s={s}
                k={`q${i}`}
                as="p"
                d={r.q}
                className={`grow text-[18px] leading-[1.68] font-medium tracking-[-0.01em] ${s.parts.rating ? 'mt-5' : ''}`}
              />
              <figcaption className="mt-8 flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--t-art-a)] text-[16px] font-bold text-[var(--t-art-ink)]">
                  {r.who.slice(0, 1)}
                </span>
                <span>
                  <T s={s} k={`who${i}`} as="div" d={r.who} className="text-[16px] font-semibold" />
                  {s.parts.source && (
                    <div className="text-[14px] text-[var(--s-soft)]">
                      네이버 플레이스 방문자 리뷰
                    </div>
                  )}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </Band>
  );
}

/* --------------------------- 오시는 길 · 예약 ----------------------------- */
function VisitSection({ s }: { s: SectionState }) {
  const rows = [
    { icon: MapPin, label: '주소', value: '서울 성동구 연무장길 00, 1층' },
    { icon: Clock, label: '영업시간', value: '매일 08:00 – 21:00 (마지막 주문 20:30)' },
    { icon: Car, label: '주차', value: '건물 뒤 공영주차장을 이용해 주세요' },
  ];
  return (
    <Band s={s}>
      <div
        className={`mx-auto grid w-[1120px] items-center gap-20 ${s.parts.map ? 'grid-cols-[1fr_540px]' : 'grid-cols-1'}`}
      >
        <div>
          <Kicker s={s} k="kicker" d="오시는 길" />
          <T s={s} k="title" as="h2" d={'성수역 3번 출구에서\n걸어서 4분'} className="tpl-h2" />
          <ul className="mt-9 space-y-5">
            {rows.map((r, i) => (
              <li key={r.label} className="flex items-center gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--s-line)]">
                  <r.icon className="h-[22px] w-[22px]" strokeWidth={1.9} />
                </span>
                <span>
                  <div className="text-[14px] text-[var(--s-soft)]">{r.label}</div>
                  <T
                    s={s}
                    k={`row${i}`}
                    as="div"
                    d={r.value}
                    className="text-[18px] font-medium tracking-[-0.01em]"
                  />
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex items-center gap-3">
            <span className={PRIMARY_BTN}>
              <T s={s} k="cta1" d="자리 예약하기" />
              <ArrowRight className="h-5 w-5" strokeWidth={2.4} />
            </span>
            {s.parts.call && (
              <span className={GHOST_BTN}>
                <Phone className="h-[18px] w-[18px]" strokeWidth={2.2} />
                <T s={s} k="cta2" d="전화하기" />
              </span>
            )}
          </div>
        </div>
        {s.parts.map && (
          <div className="h-[440px] overflow-hidden rounded-[36px]">
            <MapArt label="소월 로스터리" />
          </div>
        )}
      </div>
    </Band>
  );
}

/* ------------------------------ 맨 아래 정보 ------------------------------ */
function FooterSection({ s }: { s: SectionState }) {
  const cols = [
    { h: '둘러보기', items: ['메뉴', '원두 이야기', '손님 후기'] },
    { h: '이용 안내', items: ['자리 예약', '단체 주문', '원두 정기배송'] },
    { h: '문의', items: ['02-000-0000', 'hello@sowol.example', '카카오톡 채널'] },
  ];
  return (
    <Band s={s}>
      <div className="mx-auto w-[1120px]">
        <div className="flex justify-between gap-16">
          <div className="max-w-[320px]">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--t-accent)] text-[var(--t-accent-ink)]">
                <Coffee className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <T
                s={s}
                k="brand"
                d="소월 로스터리"
                className="text-[22px] font-bold tracking-[-0.03em]"
              />
            </div>
            <T
              s={s}
              k="tagline"
              as="p"
              d="매일 아침 직접 볶는 성수동 로스터리 카페"
              className="mt-4 text-[16px] text-[var(--s-soft)]"
            />
            {s.parts.sns && (
              <div className="mt-6 flex gap-2">
                {['인스타그램', '블로그', '카카오맵'].map((n) => (
                  <span
                    key={n}
                    className="rounded-full border border-[var(--s-line)] px-3.5 py-1.5 text-[14px] font-medium"
                  >
                    {n}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="flex gap-20">
            {cols.map((c) => (
              <div key={c.h}>
                <div className="text-[15px] font-semibold">{c.h}</div>
                <ul className="mt-4 space-y-2.5 text-[16px] text-[var(--s-soft)]">
                  {c.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 flex justify-between gap-6 border-t border-[var(--s-line)] pt-6 text-[14px] text-[var(--s-soft)]">
          {s.parts.biz ? (
            <T s={s} k="biz" d="상호 소월 로스터리 · 대표 홍길동 · 사업자등록번호 000-00-00000" />
          ) : (
            <span />
          )}
          <span>© 2026 소월 로스터리</span>
        </div>
      </div>
    </Band>
  );
}

export function RenderSection({ s }: { s: SectionState }) {
  switch (s.kind) {
    case 'nav':
      return <NavSection s={s} />;
    case 'hero':
      return <HeroSection s={s} />;
    case 'stats':
      return <StatsSection s={s} />;
    case 'menu':
      return <MenuSection s={s} />;
    case 'story':
      return <StorySection s={s} />;
    case 'reviews':
      return <ReviewsSection s={s} />;
    case 'visit':
      return <VisitSection s={s} />;
    case 'footer':
      return <FooterSection s={s} />;
  }
}
