import { useMemo } from 'react';
import { Flower } from './FlowerDecoration';
import { birthdayConfig } from '../config/birthdayConfig';

/** Tiny reusable bits: hearts, sparkles, floating ambience and the blurry blossom backdrop. */

export function HeartIcon({ size = 18, className = '', fill = 'var(--c-blush-deep)', style }) {
  return (
    <svg className={className} viewBox="-30 -26 60 56" style={{ width: size, height: size, ...style }} aria-hidden="true" focusable="false">
      <path
        d="M0 22 C -26 4 -32 -16 -16 -22 C -7 -26 0 -19 0 -15 C 0 -19 7 -26 16 -22 C 32 -16 26 4 0 22 Z"
        fill={fill}
      />
    </svg>
  );
}

export function SparkleIcon({ size = 18, className = '', fill = '#ffe27a', style }) {
  return (
    <svg className={className} viewBox="-12 -12 24 24" style={{ width: size, height: size, ...style }} aria-hidden="true" focusable="false">
      <path d="M0 -11 Q1.6 -1.6 11 0 Q1.6 1.6 0 11 Q-1.6 1.6 -11 0 Q-1.6 -1.6 0 -11 Z" fill={fill} stroke="#f0b53a" strokeWidth="1" strokeLinejoin="round" />
    </svg>
  );
}

/** deterministic pseudo-random so re-renders never reshuffle things */
function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** Hearts, little flowers and sparkles drifting upward (CSS only). */
export function FloatingDecor({ hearts, petals, sparkles = 6, seed = 7, className = '' }) {
  const cfg = birthdayConfig.animation.floating;
  const nh = hearts ?? cfg.hearts;
  const np = petals ?? cfg.petals;
  const items = useMemo(() => {
    const r = rng(seed * 97 + 13);
    const make = (type, n) =>
      Array.from({ length: n }, (_, i) => ({
        id: `${type}${i}`,
        type,
        left: r() * 100,
        size: type === 'sparkle' ? 10 + r() * 12 : type === 'petal' ? 16 + r() * 14 : 12 + r() * 18,
        dur: 11 + r() * 12,
        delay: -r() * 22,
        sway: 14 + r() * 26,
        kind: ['pink', 'white', 'blue', 'yellow'][Math.floor(r() * 4)],
        tone: ['var(--c-blush-deep)', 'var(--c-pink)', '#ffb3c6'][Math.floor(r() * 3)],
      }));
    return [...make('heart', nh), ...make('petal', np), ...make('sparkle', sparkles)];
  }, [nh, np, sparkles, seed]);
  return (
    <div className={`floating-decor ${className}`} aria-hidden="true">
      {items.map((it) => (
        <span
          key={it.id}
          className="floating-decor__item"
          style={{
            left: `${it.left}%`,
            '--dur': `${it.dur}s`,
            '--delay': `${it.delay}s`,
            '--sway': `${it.sway}px`,
          }}
        >
          {it.type === 'heart' && <HeartIcon size={it.size} fill={it.tone} />}
          {it.type === 'petal' && <Flower kind={it.kind} size={it.size} />}
          {it.type === 'sparkle' && <SparkleIcon size={it.size} />}
        </span>
      ))}
    </div>
  );
}

const BLOSSOMS = [
  { x: 6, y: 8, s: 190, k: 'pink' },
  { x: 62, y: 2, s: 150, k: 'pink' },
  { x: 86, y: 20, s: 210, k: 'white' },
  { x: 30, y: 30, s: 130, k: 'white' },
  { x: -4, y: 48, s: 220, k: 'pink' },
  { x: 54, y: 52, s: 170, k: 'pink' },
  { x: 88, y: 66, s: 160, k: 'white' },
  { x: 20, y: 78, s: 180, k: 'white' },
  { x: 70, y: 86, s: 200, k: 'pink' },
  { x: 42, y: 90, s: 120, k: 'pink' },
];

/** The soft, blurry blossom wallpaper from the reference page. */
export function Backdrop({ variant = 'blossom' }) {
  return (
    <div className={`backdrop backdrop--${variant}`} aria-hidden="true">
      {variant === 'blossom' &&
        BLOSSOMS.map((b, i) => (
          <span
            key={i}
            className="backdrop__blossom"
            style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.s, height: b.s, animationDelay: `${-i * 2.3}s` }}
          >
            <Flower kind={b.k} size="100%" rotate={i * 23} />
          </span>
        ))}
    </div>
  );
}
