/**
 * Hand-drawn style flowers, leaves and ready-made clusters.
 * <Flower kind="pink|white|blue|yellow" />
 * <FlowerCluster variant="corner|side|row" />
 */
const PALETTE = {
  pink: { petal: '#fbc3d1', edge: '#ee8fa9', centre: '#ffe27a', n: 5, rx: 9, ry: 13, cy: -11 },
  white: { petal: '#fffaf4', edge: '#f0c9d3', centre: '#ffd96b', n: 5, rx: 9, ry: 13, cy: -11 },
  blue: { petal: '#cfe3f4', edge: '#9bbfe0', centre: '#fff3bf', n: 6, rx: 6.5, ry: 11, cy: -9 },
  yellow: { petal: '#ffe680', edge: '#f0b53a', centre: '#f4a35a', n: 8, rx: 4.6, ry: 9, cy: -8 },
};

export function Flower({ kind = 'pink', size = 40, rotate = 0, className = '', style }) {
  const p = PALETTE[kind] || PALETTE.pink;
  const angles = Array.from({ length: p.n }, (_, i) => (360 / p.n) * i);
  return (
    <svg
      className={`flower ${className}`}
      viewBox="-26 -26 52 52"
      style={{ width: size, height: size, transform: rotate ? `rotate(${rotate}deg)` : undefined, ...style }}
      aria-hidden="true"
      focusable="false"
    >
      {angles.map((a) => (
        <ellipse key={a} cx="0" cy={p.cy} rx={p.rx} ry={p.ry} transform={`rotate(${a})`} fill={p.petal} stroke={p.edge} strokeWidth="1.4" />
      ))}
      <circle r={kind === 'yellow' ? 5.2 : 4.6} fill={p.centre} stroke={p.edge} strokeWidth="1.2" />
    </svg>
  );
}

export function Leaf({ size = 30, rotate = 0, className = '', style }) {
  return (
    <svg
      className={`leaf ${className}`}
      viewBox="0 0 30 50"
      style={{ width: size, height: 'auto', transform: `rotate(${rotate}deg)`, ...style }}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M15 48 C 2 34 2 14 15 2 C 28 14 28 34 15 48 Z" fill="#a9bf8a" stroke="#8fae6a" strokeWidth="1.4" />
      <path d="M15 46 L15 10" stroke="#8fae6a" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/* x / y / size in % of the cluster box */
const CLUSTERS = {
  corner: {
    ratio: '1 / 1',
    leaves: [
      { x: 38, y: 62, s: 22, r: -40 },
      { x: 62, y: 38, s: 22, r: 50 },
      { x: 14, y: 52, s: 18, r: -80 },
      { x: 52, y: 14, s: 18, r: 100 },
    ],
    flowers: [
      { k: 'pink', x: 28, y: 30, s: 46, r: 10 },
      { k: 'white', x: 58, y: 62, s: 34, r: 30 },
      { k: 'blue', x: 12, y: 74, s: 24, r: 0 },
      { k: 'yellow', x: 74, y: 16, s: 22, r: 0 },
      { k: 'blue', x: 48, y: 48, s: 18, r: 12 },
    ],
  },
  side: {
    ratio: '1 / 3.2',
    leaves: [
      { x: 28, y: 18, s: 34, r: -30 },
      { x: 72, y: 42, s: 34, r: 40 },
      { x: 30, y: 66, s: 34, r: -40 },
      { x: 70, y: 88, s: 30, r: 30 },
    ],
    flowers: [
      { k: 'pink', x: 50, y: 10, s: 62, r: 0 },
      { k: 'blue', x: 26, y: 30, s: 36, r: 20 },
      { k: 'white', x: 62, y: 38, s: 46, r: 14 },
      { k: 'yellow', x: 30, y: 52, s: 34, r: 0 },
      { k: 'pink', x: 58, y: 64, s: 52, r: -10 },
      { k: 'blue', x: 34, y: 80, s: 34, r: 0 },
      { k: 'yellow', x: 66, y: 90, s: 30, r: 0 },
    ],
  },
  row: {
    ratio: '5 / 1',
    leaves: [
      { x: 14, y: 56, s: 4.2, r: 80 },
      { x: 38, y: 44, s: 4.2, r: -80 },
      { x: 62, y: 56, s: 4.2, r: 80 },
      { x: 86, y: 44, s: 4.2, r: -80 },
    ],
    flowers: [
      { k: 'pink', x: 8, y: 50, s: 8, r: 0 },
      { k: 'blue', x: 24, y: 40, s: 5, r: 0 },
      { k: 'white', x: 38, y: 55, s: 7, r: 20 },
      { k: 'yellow', x: 52, y: 42, s: 5, r: 0 },
      { k: 'pink', x: 68, y: 52, s: 8, r: 0 },
      { k: 'blue', x: 80, y: 42, s: 5, r: 0 },
      { k: 'yellow', x: 92, y: 54, s: 6, r: 0 },
    ],
  },
};

export function FlowerCluster({ variant = 'corner', className = '', style, mirror = false, sway = true }) {
  const c = CLUSTERS[variant] || CLUSTERS.corner;
  const wide = variant === 'row';
  return (
    <div
      className={`flower-cluster flower-cluster--${variant} ${sway ? 'is-swaying' : ''} ${className}`}
      style={{ aspectRatio: c.ratio, transform: mirror ? 'scaleX(-1)' : undefined, ...style }}
      aria-hidden="true"
    >
      {c.leaves.map((l, i) => (
        <span key={`l${i}`} className="flower-cluster__item" style={{ left: `${l.x}%`, top: `${l.y}%`, width: `${wide ? l.s : l.s}%` }}>
          <Leaf size="100%" rotate={l.r} />
        </span>
      ))}
      {c.flowers.map((f, i) => (
        <span
          key={`f${i}`}
          className="flower-cluster__item flower-cluster__flower"
          style={{ left: `${f.x}%`, top: `${f.y}%`, width: `${f.s}%`, animationDelay: `${(i % 5) * 0.5}s` }}
        >
          <Flower kind={f.k} size="100%" rotate={f.r} />
        </span>
      ))}
    </div>
  );
}

export default FlowerCluster;
