import { useEffect, useMemo, useState } from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion';
import { HeartIcon, SparkleIcon } from './Decor';
import { Flower } from './FlowerDecoration';

const COLORS = ['#f4a9bc', '#fbd9e1', '#a9bf8a', '#fff3bf', '#c3dbef', '#ffd1dc', '#d8e6b8'];
const SHAPES = ['rect', 'rect', 'dot', 'heart', 'flower', 'sparkle'];

/**
 * Soft pastel confetti that shoots in from BOTH the left and right screen edges.
 * Each piece = outer layer (sideways travel) + inner layer (arc up and fall) + spin.
 */
export default function Confetti({ active = true, perSide, durationMs, seed = 1, onDone }) {
  const cfg = birthdayConfig.animation.confetti;
  const reduced = usePrefersReducedMotion();
  const [alive, setAlive] = useState(true);
  const small = typeof window !== 'undefined' && window.innerWidth < 640;
  const count = Math.round((perSide ?? cfg.perSide) * (small ? 0.6 : 1));
  const total = durationMs ?? cfg.durationMs;

  const pieces = useMemo(() => {
    let s = seed * 9301 + 49297;
    const r = () => {
      s = (s * 9301 + 49297) % 233280;
      return s / 233280;
    };
    const out = [];
    ['left', 'right'].forEach((side) => {
      for (let i = 0; i < count; i += 1) {
        out.push({
          id: `${side}${i}`,
          side,
          shape: SHAPES[Math.floor(r() * SHAPES.length)],
          color: COLORS[Math.floor(r() * COLORS.length)],
          startY: 18 + r() * 55, // % of viewport height the piece leaves the edge
          reach: 22 + r() * 48, // vw travelled sideways
          peak: 6 + r() * 26, // vh rise
          fall: 62 + r() * 38, // vh total fall
          dur: 2.6 + r() * 2.4,
          delay: r() * 0.9,
          spin: (r() > 0.5 ? 1 : -1) * (240 + r() * 600),
          size: 9 + r() * 12,
        });
      }
    });
    return out;
  }, [count, seed]);

  useEffect(() => {
    if (!active) return undefined;
    setAlive(true);
    const t = setTimeout(() => {
      setAlive(false);
      if (onDone) onDone();
    }, total + 1200);
    return () => clearTimeout(t);
  }, [active, total, onDone]);

  if (!active || !alive || reduced) return null;

  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`confetti__x confetti__x--${p.side}`}
          style={{
            top: `${p.startY}%`,
            '--reach': `${p.reach}vw`,
            '--dur': `${p.dur}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          <span
            className="confetti__y"
            style={{ '--peak': `-${p.peak}vh`, '--fall': `${p.fall}vh`, '--dur': `${p.dur}s`, animationDelay: `${p.delay}s` }}
          >
            <span className="confetti__spin" style={{ '--spin': `${p.spin}deg`, '--dur': `${p.dur}s`, animationDelay: `${p.delay}s` }}>
              {p.shape === 'rect' && <i className="confetti__rect" style={{ background: p.color, width: p.size * 0.55, height: p.size }} />}
              {p.shape === 'dot' && <i className="confetti__dot" style={{ background: p.color, width: p.size * 0.7, height: p.size * 0.7 }} />}
              {p.shape === 'heart' && <HeartIcon size={p.size * 1.3} fill={p.color === '#fff3bf' ? '#f4a9bc' : p.color} />}
              {p.shape === 'flower' && <Flower kind={['pink', 'white', 'blue', 'yellow'][Math.floor(p.size) % 4]} size={p.size * 1.5} />}
              {p.shape === 'sparkle' && <SparkleIcon size={p.size * 1.3} />}
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
