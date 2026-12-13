/** Pink bubblegum doodle: a wrapped stick of gum plus a glossy bubble. (Bubble-gum inspired, original art.) */
export default function BubbleGum({ size = 120, className = '' }) {
  return (
    <svg className={`bubblegum ${className}`} viewBox="0 0 140 110" style={{ width: size, height: 'auto' }} aria-hidden="true" focusable="false">
      {/* wrapped gum */}
      <g transform="rotate(-14 50 72)">
        <path d="M6 66 L22 56 L22 88 L6 78 Q10 72 6 66 Z" fill="#f29bb8" stroke="#e0789a" strokeWidth="2" strokeLinejoin="round" />
        <path d="M94 56 L110 66 Q106 72 110 78 L94 88 Z" fill="#f29bb8" stroke="#e0789a" strokeWidth="2" strokeLinejoin="round" />
        <rect x="20" y="54" width="76" height="36" rx="6" fill="#ff8fb3" stroke="#e0789a" strokeWidth="2" />
        <rect x="20" y="64" width="76" height="12" fill="#fff7ea" opacity=".92" />
        <text x="58" y="74" textAnchor="middle" fontFamily="var(--font-hand)" fontWeight="700" fontSize="12" fill="#e0789a">bubble gum</text>
        <path d="M26 58 H90" stroke="#fff" strokeWidth="2" opacity=".5" strokeLinecap="round" />
      </g>
      {/* bubble */}
      <g className="bubblegum__bubble">
        <circle cx="96" cy="36" r="26" fill="#ffb3cb" stroke="#f08aab" strokeWidth="2.5" />
        <ellipse cx="86" cy="26" rx="8" ry="5" fill="#fff" opacity=".75" transform="rotate(-35 86 26)" />
        <circle cx="106" cy="46" r="2.6" fill="#fff" opacity=".6" />
      </g>
      <path d="M72 58 Q80 62 78 70" stroke="#f08aab" strokeWidth="3" fill="none" strokeLinecap="round" />
      <g fill="#ffd1dc" stroke="#f08aab" strokeWidth="1.4">
        <circle cx="128" cy="14" r="3" />
        <circle cx="136" cy="30" r="2" />
      </g>
    </svg>
  );
}
