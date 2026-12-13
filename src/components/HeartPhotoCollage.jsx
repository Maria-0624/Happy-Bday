import { useEffect, useId, useState } from 'react';

/**
 * Heart-shaped MOSAIC: 18 photo tiles of different sizes whose outer edge
 * forms a heart (layout traced from the reference image).
 *
 * Tiles are listed from most important (big centre tile) to smallest.
 * Photo N goes to tile N. If you only have, say, 8 photos, the remaining
 * tiles automatically re-use the photos that exist, so the heart is always full.
 */
const TILES = [
  [317, 164, 318, 378], //  1 big centre
  [107, 102, 203, 177], //  2 big left
  [642, 109, 205, 172], //  3 big right
  [181, 282, 129, 130], //  4 left lower
  [642, 288, 132, 130], //  5 right lower
  [418, 546, 118, 98], //   6 bottom centre
  [208, 16, 107, 82], //    7 top-left
  [644, 24, 106, 80], //    8 top-right
  [319, 76, 119, 80], //    9 inner left lobe
  [516, 76, 119, 80], //   10 inner right lobe
  [230, 419, 80, 80], //   11 left tip
  [642, 425, 80, 80], //   12 right tip
  [146, 47, 57, 50], //    13 small top-left
  [754, 53, 58, 52], //    14 small top-right
  [114, 282, 62, 62], //   15 small left
  [777, 288, 60, 58], //   16 small right
  [351, 546, 62, 60], //   17 bottom left
  [539, 546, 60, 60], //   18 bottom right
];

function useAvailable(list) {
  const [ok, setOk] = useState(null); // null = still checking
  const key = list.join('|');
  useEffect(() => {
    let alive = true;
    Promise.all(
      list.map(
        (src) =>
          new Promise((resolve) => {
            const img = new Image();
            img.onload = () => resolve(img.naturalWidth > 0);
            img.onerror = () => resolve(false);
            img.src = src;
          }),
      ),
    ).then((res) => alive && setOk(res));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return ok;
}

export default function HeartPhotoCollage({ photos = [], className = '' }) {
  const uid = useId().replace(/:/g, '');
  const ok = useAvailable(photos);
  const existing = ok ? photos.filter((_, i) => ok[i]) : [];

  const srcFor = (i) => {
    if (!ok) return null;
    if (ok[i]) return photos[i];
    return existing.length ? existing[i % existing.length] : null;
  };

  return (
    <div className={`collage ${className}`}>
      <svg
        className="collage__svg"
        viewBox="100 8 755 644"
        role="img"
        aria-label="A heart made of many photos of us"
      >
        <defs>
          {TILES.map(([x, y, w, h], i) => (
            <clipPath key={i} id={`${uid}-${i}`}>
              <rect x={x} y={y} width={w} height={h} rx="7" />
            </clipPath>
          ))}
        </defs>
        {TILES.map(([x, y, w, h], i) => {
          const src = srcFor(i);
          return (
            <g key={i} className="collage__tile" style={{ animationDelay: `${(i % 9) * 0.07}s` }}>
              <rect x={x} y={y} width={w} height={h} rx="7" fill={i % 2 ? '#fbd9e1' : '#e3ecd0'} />
              {src ? (
                <image
                  href={src}
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  preserveAspectRatio="xMidYMid slice"
                  clipPath={`url(#${uid}-${i})`}
                />
              ) : (
                <text x={x + w / 2} y={y + h / 2 + 6} textAnchor="middle" fontSize={Math.min(w, h) * 0.3} fill="#ee8fa9">♡</text>
              )}
              <rect x={x} y={y} width={w} height={h} rx="7" fill="none" stroke="#fffdf6" strokeWidth="5" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
