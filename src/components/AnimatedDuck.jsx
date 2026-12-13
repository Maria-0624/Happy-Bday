/**
 * The one and only duck. Every page uses this component so the character
 * always looks the same – only the mood changes.
 *
 * moods: happy · blushing · heart · dancing · waving · sleeping · surprised
 *        flower · excited · birthday · crying
 *
 * Wing angles are "outward = positive" (degrees) with a scale, [angle, scale].
 */
const MOODS = {
  happy: { eyes: 'open', beak: 'smile', cheek: 0.8, wl: [10, 1], wr: [10, 1], motion: 'duck--bob', items: [] },
  blushing: { eyes: 'shy', beak: 'closed', cheek: 1, wl: [-66, 0.66], wr: [-66, 0.66], motion: 'duck--shy', items: ['blush'] },
  heart: { eyes: 'happy', beak: 'closed', cheek: 0.95, wl: [-50, 1.12], wr: [-50, 1.12], motion: 'duck--bob', items: ['heartHold'] },
  dancing: { eyes: 'happy', beak: 'smile', cheek: 0.85, wl: [140, 1], wr: [140, 1], motion: 'duck--dance', items: ['notes'] },
  waving: { eyes: 'open', beak: 'smile', cheek: 0.8, wl: [8, 1], wr: [152, 1], motion: 'duck--bob', waveRight: true, items: [] },
  sleeping: { eyes: 'closed', beak: 'closed', cheek: 0.55, wl: [4, 1], wr: [4, 1], motion: 'duck--sleep', items: ['zzz'] },
  surprised: { eyes: 'wide', beak: 'o', cheek: 0.45, wl: [38, 1], wr: [38, 1], motion: 'duck--jump', items: ['bang'] },
  flower: { eyes: 'happy', beak: 'closed', cheek: 0.9, wl: [10, 1], wr: [-38, 1], motion: 'duck--bob', items: ['flower'] },
  excited: { eyes: 'sparkle', beak: 'smile', cheek: 0.9, wl: [150, 1], wr: [150, 1], motion: 'duck--jump', items: ['sparkles'] },
  birthday: { eyes: 'happy', beak: 'smile', cheek: 0.9, wl: [118, 1], wr: [118, 1], motion: 'duck--dance', items: ['hat', 'confetti'] },
  crying: { eyes: 'cry', beak: 'frown', cheek: 0.6, wl: [8, 1], wr: [8, 1], motion: 'duck--sob', items: ['tears'] },
};

const WING = 'M0 0 C 16 2 24 22 14 46 C 9 56 -6 54 -10 40 C -14 24 -9 6 0 0 Z';

function Eyes({ kind }) {
  const L = 72;
  const R = 128;
  const y = 104;
  const arc = (cx, dy = 0, up = true) =>
    `M${cx - 10} ${y + 4 + dy} Q${cx} ${y + (up ? -10 : 14) + dy} ${cx + 10} ${y + 4 + dy}`;
  switch (kind) {
    case 'happy':
      return (
        <g className="d-line">
          <path d={arc(L)} />
          <path d={arc(R)} />
        </g>
      );
    case 'shy':
      return (
        <g className="d-line">
          <path d={arc(L, -2, false)} />
          <path d={arc(R, -2, false)} />
        </g>
      );
    case 'closed':
      return (
        <g className="d-line">
          <path d={arc(L, 0, false)} />
          <path d={arc(R, 0, false)} />
        </g>
      );
    case 'wide':
      return (
        <g>
          {[L, R].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy={y} r="12" className="d-sclera" />
              <circle cx={cx} cy={y + 1} r="5" className="d-ink" />
              <circle cx={cx - 1.5} cy={y - 1} r="1.6" fill="#fff" />
            </g>
          ))}
        </g>
      );
    case 'sparkle':
      return (
        <g>
          {[L, R].map((cx) => (
            <g key={cx}>
              <ellipse cx={cx} cy={y} rx="9" ry="11" className="d-ink" />
              <circle cx={cx - 3} cy={y - 4} r="3.4" fill="#fff" />
              <circle cx={cx + 3} cy={y + 4} r="1.8" fill="#fff" />
            </g>
          ))}
        </g>
      );
    case 'cry':
      return (
        <g className="d-line">
          <path d={arc(L, 2, true)} />
          <path d={arc(R, 2, true)} />
          <path d="M58 88 L84 95" strokeWidth="3.5" />
          <path d="M142 88 L116 95" strokeWidth="3.5" />
        </g>
      );
    default:
      return (
        <g>
          {[L, R].map((cx) => (
            <g key={cx}>
              <ellipse cx={cx} cy={y} rx="7" ry="9" className="d-ink" />
              <circle cx={cx - 2} cy={y - 3} r="2.4" fill="#fff" />
            </g>
          ))}
        </g>
      );
  }
}

function Beak({ kind }) {
  if (kind === 'smile')
    return (
      <g>
        <path d="M88 113 Q100 104 112 113 Q109 127 100 127 Q91 127 88 113 Z" className="d-beak" />
        <path d="M94 119 Q100 124 106 119" className="d-line d-mouth" />
      </g>
    );
  if (kind === 'o')
    return (
      <g>
        <ellipse cx="100" cy="120" rx="8" ry="9" className="d-beak" />
        <ellipse cx="100" cy="121" rx="3.6" ry="4.4" fill="#c4533f" />
      </g>
    );
  if (kind === 'frown')
    return (
      <g className="duck__quiver">
        <path d="M89 118 Q100 108 111 118 Q106 126 100 126 Q94 126 89 118 Z" className="d-beak" />
        <path d="M94 124 Q100 119 106 124" className="d-line d-mouth" />
      </g>
    );
  return <path d="M88 114 Q100 105 112 114 Q108 128 100 128 Q92 128 88 114 Z" className="d-beak" />;
}

function Wing({ side, angle, scale, wave }) {
  const left = side === 'l';
  const t = left
    ? `translate(34 104) rotate(${angle}) scale(${scale})`
    : `translate(166 104) rotate(${-angle}) scale(${-scale} ${scale})`;
  return (
    <g transform={t}>
      <g className={wave ? 'duck__wave' : undefined}>
        <path d={WING} className="d-wing" />
      </g>
    </g>
  );
}

function Heart({ x, y, s = 1, className = '', fill = '#ff7fa0', stroke = '#e8648a' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className={className}>
        <path
          d="M0 18 C -22 2 -28 -14 -14 -20 C -6 -24 0 -18 0 -14 C 0 -18 6 -24 14 -20 C 28 -14 22 2 0 18 Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <ellipse cx="-11" cy="-11" rx="4" ry="2.6" fill="#fff" opacity=".7" transform="rotate(-30 -11 -11)" />
      </g>
    </g>
  );
}

function Sparkle({ x, y, s = 1, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path
        className="duck__twinkle"
        style={{ animationDelay: `${delay}s` }}
        d="M0 -10 Q1.5 -1.5 10 0 Q1.5 1.5 0 10 Q-1.5 1.5 -10 0 Q-1.5 -1.5 0 -10 Z"
        fill="#ffe27a"
        stroke="#f0b53a"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </g>
  );
}

function Items({ list, mood }) {
  return (
    <>
      {list.includes('blush') && (
        <g className="d-line" strokeWidth="2.6" stroke="#ee8fa9">
          <path d="M44 116 l5 8 M52 114 l5 8 M60 114 l4 8" />
          <path d="M156 116 l-5 8 M148 114 l-5 8 M140 114 l-4 8" />
        </g>
      )}
      {list.includes('zzz') && (
        <g className="duck__zzz" fontFamily="var(--font-hand)" fontWeight="700" fill="#8fb4d4">
          <text x="150" y="52" fontSize="28">z</text>
          <text x="166" y="30" fontSize="22" style={{ animationDelay: '.6s' }}>Z</text>
          <text x="180" y="8" fontSize="18" style={{ animationDelay: '1.2s' }}>z</text>
        </g>
      )}
      {list.includes('bang') && (
        <g fontFamily="var(--font-hand)" fontWeight="700" fill="#ee8fa9" fontSize="34">
          <text x="26" y="44" transform="rotate(-18 26 44)">!</text>
          <text x="168" y="44" transform="rotate(18 168 44)">!</text>
        </g>
      )}
      {list.includes('notes') && (
        <g fontFamily="var(--font-hand)" fontWeight="700" fontSize="30">
          <text className="duck__note" x="8" y="56" fill="#a9bf8a">♪</text>
          <text className="duck__note" x="176" y="50" fill="#ee8fa9" style={{ animationDelay: '.7s' }}>♫</text>
        </g>
      )}
      {list.includes('sparkles') && (
        <g>
          <Sparkle x={12} y={46} s={1.2} />
          <Sparkle x={188} y={40} s={1} delay={0.5} />
          <Sparkle x={176} y={150} s={0.8} delay={1} />
          <Sparkle x={22} y={150} s={0.7} delay={0.3} />
        </g>
      )}
      {list.includes('confetti') && (
        <g>
          <circle className="duck__twinkle" cx="30" cy="40" r="4" fill="#f4a9bc" />
          <rect className="duck__twinkle" x="166" y="30" width="9" height="5" rx="2" fill="#a9bf8a" style={{ animationDelay: '.4s' }} />
          <circle className="duck__twinkle" cx="188" cy="80" r="3.5" fill="#c3dbef" style={{ animationDelay: '.8s' }} />
          <rect className="duck__twinkle" x="8" y="86" width="9" height="5" rx="2" fill="#fff3bf" stroke="#f0b53a" strokeWidth="1" style={{ animationDelay: '1.1s' }} />
        </g>
      )}
      {list.includes('hat') && (
        <g transform="rotate(-10 100 40)">
          <path d="M100 -12 L74 42 L126 42 Z" fill="#f4a9bc" stroke="#ee8fa9" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M91 8 L112 14 M84 24 L118 30" stroke="#fff7ea" strokeWidth="4.5" strokeLinecap="round" />
          <ellipse cx="100" cy="43" rx="28" ry="5" fill="#a9bf8a" />
          <circle cx="100" cy="-13" r="7" fill="#fff3bf" stroke="#f0b53a" strokeWidth="2" />
        </g>
      )}
      {list.includes('tears') && (
        <g>
          <path className="duck__tear" d="M70 114 q-7 11 0 16 q7 -5 0 -16 Z" fill="#9fd0ee" stroke="#7bb8de" strokeWidth="1.5" />
          <path className="duck__tear" style={{ animationDelay: '.5s' }} d="M130 114 q-7 11 0 16 q7 -5 0 -16 Z" fill="#9fd0ee" stroke="#7bb8de" strokeWidth="1.5" />
          <path d="M68 112 Q66 130 62 152" stroke="#9fd0ee" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
          <path d="M132 112 Q134 130 138 152" stroke="#9fd0ee" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
        </g>
      )}
      {list.includes('flower') && mood === 'flower' && (
        <g className="duck__flower">
          <path d="M197 142 Q203 120 199 102" stroke="#8fae6a" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M200 124 q12 -6 16 4 q-10 8 -16 -4 Z" fill="#a9bf8a" />
          <g transform="translate(199 94)">
            {[0, 72, 144, 216, 288].map((r) => (
              <ellipse key={r} cx="0" cy="-12" rx="8" ry="11" transform={`rotate(${r})`} fill="#fbd9e1" stroke="#ee8fa9" strokeWidth="1.8" />
            ))}
            <circle r="6.5" fill="#ffe27a" stroke="#f0b53a" strokeWidth="1.6" />
          </g>
        </g>
      )}
    </>
  );
}

export default function AnimatedDuck({
  mood = 'happy',
  size = 160,
  tone = 'yellow',
  flip = false,
  animate = true,
  className = '',
  label,
  style,
}) {
  const m = MOODS[mood] || MOODS.happy;
    const cheekOpacity = m.cheek;
  const s = typeof size === 'number' ? `${size}px` : size;
  return (
    <svg
      className={`duck duck--${tone} ${className}`}
      viewBox="-14 -20 232 232"
      style={{ width: s, height: 'auto', aspectRatio: '1 / 1', transform: flip ? 'scaleX(-1)' : undefined, ...style }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <ellipse cx="100" cy="184" rx="58" ry="8" className="d-shadow" />
      <g className={`duck__figure ${animate ? m.motion : ''}`}>
        {/* feet */}
        <ellipse cx="76" cy="178" rx="16" ry="8" className="d-foot" />
        <ellipse cx="124" cy="178" rx="16" ry="8" className="d-foot" />
        <g className="duck__body">
          {/* tuft */}
          <path d="M96 38 C 93 26 86 20 80 22 M102 36 C 104 22 112 16 119 18 M100 36 C 100 24 103 14 99 8" className="d-line d-tuft" />
          {/* body */}
          <path
            d="M100 34 C 150 34 180 70 180 112 C 180 154 148 178 100 178 C 52 178 20 154 20 112 C 20 70 50 34 100 34 Z"
            className="d-body"
          />
          <ellipse cx="100" cy="146" rx="42" ry="26" className="d-belly" />
          {/* face */}
          <ellipse cx="50" cy="123" rx="14" ry="8.5" className="d-cheek" style={{ opacity: cheekOpacity }} />
          <ellipse cx="150" cy="123" rx="14" ry="8.5" className="d-cheek" style={{ opacity: cheekOpacity }} />
          <Eyes kind={m.eyes} />
          <Beak kind={m.beak} />
          {m.items.includes('heartHold') && <Heart x={100} y={146} s={1.25} className="duck__heartbeat" />}
          <Wing side="l" angle={m.wl[0]} scale={m.wl[1]} />
          <Wing side="r" angle={m.wr[0]} scale={m.wr[1]} wave={m.waveRight} />
        </g>
        <Items list={m.items} mood={mood} />
      </g>
    </svg>
  );
}

/** Two ducks – one yellow, one cream – cuddled together with a little heart. */
export function DuckCouple({ size = 220, className = '' }) {
  const each = typeof size === 'number' ? size * 0.62 : size;
  return (
    <div className={`duck-couple ${className}`} style={{ width: typeof size === 'number' ? `${size}px` : size }}>
      <AnimatedDuck mood="happy" size="58%" className="duck-couple__a" />
      <svg className="duck-couple__heart" viewBox="-30 -30 60 60" aria-hidden="true">
        <path
          d="M0 18 C -22 2 -28 -14 -14 -20 C -6 -24 0 -18 0 -14 C 0 -18 6 -24 14 -20 C 28 -14 22 2 0 18 Z"
          fill="#ff9db4"
          stroke="#ee8fa9"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
      <AnimatedDuck mood="blushing" size="58%" tone="cream" flip className="duck-couple__b" />
    </div>
  );
}
