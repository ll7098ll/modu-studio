/**
 * Flat illustration set for the reference template.
 * Every fill reads the template palette (--t-art-*), so one drawing follows any mood.
 */

const A = 'fill-[var(--t-art-a)]';
const B = 'fill-[var(--t-art-b)]';
const C = 'fill-[var(--t-art-c)]';
const INK = 'fill-[var(--t-art-ink)]';

function Bean({
  x,
  y,
  rotate = 0,
  scale = 1,
}: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <ellipse rx="17" ry="11.5" className={INK} />
      <path
        d="M-13 2 C-5 -7 5 7 13 -2"
        fill="none"
        strokeWidth="2.4"
        strokeLinecap="round"
        style={{ stroke: 'var(--t-art-a)' }}
      />
    </g>
  );
}

/** Hero: pour-over dripper on a glass server, a cup, and a few beans. */
export function PourOverArt() {
  return (
    <svg
      viewBox="0 0 520 560"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <circle cx="330" cy="226" r="196" className={A} />
      <circle cx="92" cy="118" r="42" className={C} />
      <rect x="0" y="434" width="520" height="126" className={B} />

      {/* steam */}
      <g fill="none" strokeWidth="7" strokeLinecap="round" stroke="#fff" opacity="0.85">
        <path d="M236 166 c-16 -18 16 -32 0 -52 s16 -32 0 -50" />
        <path d="M270 150 c-16 -18 16 -32 0 -52 s16 -32 0 -50" />
        <path d="M304 166 c-16 -18 16 -32 0 -52 s16 -32 0 -50" />
      </g>

      {/* dripper */}
      <path d="M196 204 H344 L314 290 H226 Z" fill="#fff" />
      <g strokeWidth="3" strokeLinecap="round" style={{ stroke: 'var(--t-art-d)' }}>
        <path d="M232 214 L246 280" />
        <path d="M270 214 V280" />
        <path d="M308 214 L294 280" />
      </g>
      <rect x="184" y="192" width="172" height="16" rx="8" className={B} />
      <rect x="204" y="288" width="132" height="14" rx="7" className={INK} />

      {/* glass server */}
      <path
        d="M222 302 H318 L352 410 A18 18 0 0 1 335 434 H205 A18 18 0 0 1 188 410 Z"
        fill="#fff"
        opacity="0.92"
      />
      <path
        d="M200 372 H340 L352 410 A18 18 0 0 1 335 434 H205 A18 18 0 0 1 188 410 Z"
        className={INK}
      />
      <circle cx="270" cy="330" r="5.5" className={INK} />
      <path
        d="M238 316 L226 356"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* cup */}
      <path
        d="M474 386 h10 a16 16 0 0 1 0 32 h-12"
        fill="none"
        stroke="#fff"
        strokeWidth="10"
        strokeLinecap="round"
      />
      <path d="M388 372 h88 v28 a34 34 0 0 1 -34 34 h-20 a34 34 0 0 1 -34 -34 z" fill="#fff" />
      <rect x="388" y="372" width="88" height="11" className={INK} />

      <Bean x={452} y={500} rotate={-12} scale={0.85} />
      <Bean x={404} y={522} rotate={28} scale={0.8} />
      <Bean x={236} y={508} rotate={-34} scale={0.85} />
    </svg>
  );
}

export type MenuArtKind = 'latte' | 'drip' | 'coldbrew' | 'cake';

/** Menu tiles: one simple object per card, centered on a tinted tile. */
export function MenuArt({ kind }: { kind: MenuArtKind }) {
  return (
    <svg viewBox="0 0 240 300" className="h-full w-full" aria-hidden="true">
      {kind === 'latte' && (
        <>
          <rect x="188" y="138" width="38" height="24" rx="12" fill="#fff" />
          <circle cx="120" cy="150" r="98" fill="#fff" opacity="0.6" />
          <circle cx="120" cy="150" r="76" fill="#fff" />
          <circle cx="120" cy="150" r="63" className={A} />
          <path
            d="M120 182 c-32 -24 -42 -42 -27 -57 c10 -10 23 -4 27 7 c4 -11 17 -17 27 -7 c15 15 5 33 -27 57 z"
            fill="#fff"
            opacity="0.95"
          />
        </>
      )}
      {kind === 'drip' && (
        <>
          <rect x="188" y="138" width="38" height="24" rx="12" fill="#fff" />
          <circle cx="120" cy="150" r="98" fill="#fff" opacity="0.6" />
          <circle cx="120" cy="150" r="76" fill="#fff" />
          <circle cx="120" cy="150" r="63" className={INK} />
          <path
            d="M82 134 a44 44 0 0 1 42 -28"
            fill="none"
            stroke="#fff"
            strokeWidth="6"
            strokeLinecap="round"
            opacity="0.28"
          />
          <Bean x={196} y={236} rotate={-20} scale={0.8} />
          <Bean x={46} y={70} rotate={30} scale={0.7} />
        </>
      )}
      {kind === 'coldbrew' && (
        <>
          <rect
            x="132"
            y="34"
            width="9"
            height="150"
            rx="4.5"
            className={B}
            transform="rotate(10 136 110)"
          />
          <path
            d="M74 66 h92 l-11 182 a12 12 0 0 1 -12 11 h-46 a12 12 0 0 1 -12 -11 z"
            fill="#fff"
            opacity="0.6"
          />
          <path
            d="M77 112 h86 l-8.5 136 a12 12 0 0 1 -12 11 h-45 a12 12 0 0 1 -12 -11 z"
            className={INK}
            opacity="0.92"
          />
          <rect
            x="92"
            y="124"
            width="32"
            height="32"
            rx="7"
            fill="#fff"
            opacity="0.4"
            transform="rotate(-12 108 140)"
          />
          <rect
            x="122"
            y="150"
            width="30"
            height="30"
            rx="7"
            fill="#fff"
            opacity="0.3"
            transform="rotate(16 137 165)"
          />
          <rect
            x="96"
            y="176"
            width="26"
            height="26"
            rx="6"
            fill="#fff"
            opacity="0.22"
            transform="rotate(8 109 189)"
          />
        </>
      )}
      {kind === 'cake' && (
        <>
          <circle cx="120" cy="158" r="98" fill="#fff" opacity="0.75" />
          <path d="M62 168 L176 152 L176 196 L62 212 Z" className={A} />
          <path d="M62 168 L160 112 L176 152 Z" className={INK} />
          <path d="M62 190 L176 174" fill="none" stroke="#fff" strokeWidth="3" opacity="0.5" />
          <rect
            x="146"
            y="226"
            width="66"
            height="7"
            rx="3.5"
            className={B}
            transform="rotate(-18 179 229)"
          />
        </>
      )}
    </svg>
  );
}

/** Story: a bag of beans, a scoop, and leaves. */
export function RoasteryArt() {
  return (
    <svg
      viewBox="0 0 520 480"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <circle cx="176" cy="196" r="158" className={A} />
      <path d="M58 452 c0 -66 42 -108 98 -118 c0 66 -42 108 -98 118 z" className={C} />
      <path d="M150 462 c-6 -46 16 -84 56 -98 c8 46 -14 84 -56 98 z" className={C} opacity="0.7" />

      <rect x="184" y="118" width="166" height="34" rx="7" className={B} />
      <path
        d="M190 148 h154 l14 44 v206 a16 16 0 0 1 -16 16 h-150 a16 16 0 0 1 -16 -16 v-206 z"
        className={INK}
      />
      <rect x="212" y="232" width="110" height="118" rx="12" fill="#fff" />
      <rect x="230" y="254" width="74" height="11" rx="5.5" className={INK} />
      <rect x="230" y="276" width="48" height="9" rx="4.5" className={B} />
      <Bean x={267} y={320} rotate={-20} scale={0.95} />

      <rect x="440" y="388" width="70" height="13" rx="6.5" fill="#fff" />
      <ellipse cx="408" cy="396" rx="50" ry="23" fill="#fff" />
      <Bean x={392} y={390} rotate={14} scale={0.8} />
      <Bean x={422} y={398} rotate={-30} scale={0.8} />
      <Bean x={452} y={444} rotate={40} scale={0.85} />
      <Bean x={386} y={448} rotate={-10} scale={0.85} />
    </svg>
  );
}

/** Visit: abstract neighbourhood map with a pin. Follows the section tone (--s-*). */
export function MapArt({ label }: { label: string }) {
  return (
    <svg
      viewBox="0 0 560 400"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="560" height="400" className="fill-[var(--s-surface)]" />
      <g className="fill-[var(--s-ink)]" opacity="0.07">
        <rect x="24" y="24" width="150" height="96" rx="14" />
        <rect x="198" y="24" width="120" height="96" rx="14" />
        <rect x="24" y="146" width="96" height="110" rx="14" />
        <rect x="144" y="146" width="174" height="110" rx="14" />
        <rect x="24" y="282" width="196" height="94" rx="14" />
        <rect x="244" y="282" width="118" height="94" rx="14" />
        <rect x="452" y="40" width="88" height="140" rx="14" />
        <rect x="462" y="220" width="78" height="156" rx="14" />
      </g>
      <path
        d="M400 -20 C372 90 430 170 396 260 S380 380 410 430"
        fill="none"
        strokeWidth="34"
        strokeLinecap="round"
        style={{ stroke: 'var(--t-art-c)' }}
        opacity="0.45"
      />
      <g
        fill="none"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="2 14"
        style={{ stroke: 'var(--s-ink)' }}
        opacity="0.3"
      >
        <path d="M0 133 H340" />
        <path d="M131 270 V400" />
      </g>
      <circle cx="232" cy="200" r="40" className={B} opacity="0.22" />
      <path
        d="M232 228 c-22 -26 -30 -40 -30 -54 a30 30 0 0 1 60 0 c0 14 -8 28 -30 54 z"
        className={B}
      />
      <circle cx="232" cy="174" r="10" fill="#fff" />
      <g transform="translate(276 156)">
        <rect width="142" height="38" rx="19" fill="#fff" />
        <text x="71" y="24.5" textAnchor="middle" fontSize="15" fontWeight="600" fill="#221a15">
          {label}
        </text>
      </g>
    </svg>
  );
}
