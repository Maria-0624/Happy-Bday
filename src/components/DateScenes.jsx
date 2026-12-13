import AnimatedDuck, { DuckCouple } from './AnimatedDuck';
import { Flower } from './FlowerDecoration';
import { HeartIcon, SparkleIcon } from './Decor';

const Svg = ({ children, vb = '0 0 60 70', size = 54, className = '' }) => (
  <svg className={`scene__icon ${className}`} viewBox={vb} style={{ width: size, height: 'auto' }} aria-hidden="true" focusable="false">
    {children}
  </svg>
);

export const ShoppingBag = ({ color = '#f4a9bc', size }) => (
  <Svg size={size}>
    <path d="M20 24 C 20 6 40 6 40 24" fill="none" stroke="#e0789a" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M8 24 H52 L56 64 Q56 67 53 67 H7 Q4 67 4 64 Z" fill={color} stroke="#e0789a" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M30 56 C 20 48 20 40 26 40 C 28 40 30 42 30 43 C 30 42 32 40 34 40 C 40 40 40 48 30 56 Z" fill="#fff7ea" />
  </Svg>
);
export const Ball = ({ size }) => (
  <Svg vb="0 0 60 60" size={size}>
    <circle cx="30" cy="30" r="24" fill="#fff7ea" stroke="#9bbfe0" strokeWidth="2.4" />
    <path d="M30 6 C 18 16 18 44 30 54 C 42 44 42 16 30 6 Z" fill="#f4a9bc" opacity=".85" />
    <path d="M7 24 Q30 34 53 24 L53 36 Q30 46 7 36 Z" fill="#c3dbef" opacity=".9" />
    <circle cx="30" cy="30" r="24" fill="none" stroke="#9bbfe0" strokeWidth="2.4" />
  </Svg>
);
export const Cupcake = ({ size }) => (
  <Svg vb="0 0 60 70" size={size}>
    <path d="M12 38 H48 L43 64 Q42 67 39 67 H21 Q18 67 17 64 Z" fill="#a9bf8a" stroke="#8fae6a" strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M16 40 Q10 30 20 28 Q18 18 30 18 Q42 18 40 28 Q50 30 44 40 Z" fill="#fbc3d1" stroke="#ee8fa9" strokeWidth="2.2" strokeLinejoin="round" />
    <circle cx="30" cy="13" r="5" fill="#ee6f8f" stroke="#d9567a" strokeWidth="1.6" />
  </Svg>
);
export const Boba = ({ size }) => (
  <Svg vb="0 0 60 76" size={size}>
    <path d="M34 4 L38 22" stroke="#a9bf8a" strokeWidth="4" strokeLinecap="round" />
    <path d="M10 22 H50 L45 68 Q44 72 40 72 H20 Q16 72 15 68 Z" fill="#fde4ea" stroke="#ee8fa9" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M8 22 H52" stroke="#ee8fa9" strokeWidth="3.4" strokeLinecap="round" />
    <g fill="#7a5a4a">
      <circle cx="21" cy="62" r="3.6" /><circle cx="29" cy="64" r="3.6" /><circle cx="37" cy="62" r="3.6" />
      <circle cx="25" cy="56" r="3.6" /><circle cx="33" cy="57" r="3.6" />
    </g>
  </Svg>
);
export const PizzaSlice = ({ size }) => (
  <Svg vb="0 0 60 66" size={size}>
    <path d="M6 12 Q30 2 54 12 L30 62 Z" fill="#ffe680" stroke="#f0b53a" strokeWidth="2.4" strokeLinejoin="round" />
    <path d="M6 12 Q30 2 54 12" fill="none" stroke="#e8a35a" strokeWidth="6" strokeLinecap="round" />
    <g fill="#ee8f8f"><circle cx="22" cy="24" r="4.4" /><circle cx="37" cy="26" r="4.4" /><circle cx="30" cy="42" r="4.4" /></g>
  </Svg>
);
const Sun = () => (
  <svg className="scene__sun" viewBox="0 0 80 80" aria-hidden="true" focusable="false">
    <circle cx="40" cy="40" r="22" fill="#ffd9a0" />
    <circle cx="40" cy="40" r="30" fill="none" stroke="#ffd9a0" strokeWidth="3" strokeDasharray="3 9" strokeLinecap="round" opacity=".8" />
  </svg>
);

/** Little illustrated strip that appears when a date gift is opened. */
export default function DateScene({ scene }) {
  if (scene === 'mall')
    return (
      <div className="scene scene--mall" aria-hidden="true">
        <ShoppingBag color="#f4a9bc" />
        <AnimatedDuck mood="happy" size={74} />
        <ShoppingBag color="#cfe0b6" />
        <HeartIcon size={16} className="scene__float scene__float--a" />
        <HeartIcon size={12} className="scene__float scene__float--b" fill="var(--c-pink)" />
        <SparkleIcon size={14} className="scene__float scene__float--c" />
      </div>
    );
  if (scene === 'park')
    return (
      <div className="scene scene--park" aria-hidden="true">
        <Sun />
        <Flower kind="yellow" size={22} className="scene__flower scene__flower--a" />
        <Flower kind="pink" size={20} className="scene__flower scene__flower--b" />
        <Ball size={34} />
        <DuckCouple size={118} />
        <Flower kind="blue" size={18} className="scene__flower scene__flower--c" />
      </div>
    );
  return (
    <div className="scene scene--treat" aria-hidden="true">
      <Cupcake size={36} />
      <AnimatedDuck mood="excited" size={72} />
      <Boba size={32} />
      <PizzaSlice size={36} />
      <ShoppingBag color="#c3dbef" size={34} />
      <Flower kind="pink" size={20} className="scene__flower scene__flower--a" />
      <Flower kind="yellow" size={16} className="scene__flower scene__flower--b" />
    </div>
  );
}
