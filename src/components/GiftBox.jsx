import { HeartIcon, SparkleIcon } from './Decor';

function Bow() {
  return (
    <svg className="gift__bow" viewBox="0 0 80 50" aria-hidden="true" focusable="false">
      <path d="M40 34 C 20 46 4 38 6 22 C 8 8 28 8 40 34 Z" className="gift__bow-loop" />
      <path d="M40 34 C 60 46 76 38 74 22 C 72 8 52 8 40 34 Z" className="gift__bow-loop" />
      <path d="M40 34 C 30 30 22 20 18 16 M40 34 C 50 30 58 20 62 16" className="gift__bow-fold" />
      <ellipse cx="40" cy="30" rx="8" ry="7" className="gift__bow-loop" />
    </svg>
  );
}

/**
 * A rectangular gift box. Colours come from props (or CSS defaults).
 * `children` are tucked INSIDE the box and rise out of it when `open`.
 */
export default function GiftBox({
  open = false,
  onClick,
  colors,
  label = 'Gift box',
  className = '',
  children,
  pressed,
  as = 'button',
  burst = true,
}) {
  const style = colors
    ? { '--gb-body': colors.body, '--gb-lid': colors.lid, '--gb-ribbon': colors.ribbon }
    : undefined;
  const Tag = as;
  const props = as === 'button' ? { type: 'button', onClick, 'aria-label': label, 'aria-pressed': pressed } : {};
  return (
    <Tag className={`gift ${open ? 'is-open' : ''} ${className}`} style={style} {...props}>
      <span className="gift__shadow" />
      <span className="gift__inside">{children}</span>
      <span className="gift__body">
        <i className="gift__ribbon" />
        <i className="gift__dots" />
      </span>
      <span className="gift__lid">
        <i className="gift__ribbon" />
        <Bow />
      </span>
      {burst && (
        <span className="gift__burst" aria-hidden="true">
          <SparkleIcon size={16} className="b1" />
          <HeartIcon size={14} className="b2" />
          <SparkleIcon size={12} className="b3" />
          <HeartIcon size={16} className="b4" />
          <SparkleIcon size={14} className="b5" />
          <HeartIcon size={12} className="b6" />
        </span>
      )}
    </Tag>
  );
}
