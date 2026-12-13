import SmartImage from './SmartImage';
import AnimatedDuck from './AnimatedDuck';
import { Flower } from './FlowerDecoration';
import { HeartIcon } from './Decor';

/**
 * Vertical photo booth. The six photos scroll upward forever.
 * The strip is rendered twice and the track slides exactly -50%, so the loop
 * point is invisible (no jump, no flicker). Edges fade out with a CSS mask.
 */
export default function PhotoBooth({ photos = [], title = 'photo booth' }) {
  const frame = (src, i, set) => (
    <figure className="booth__frame" key={`${set}-${i}`}>
      <div className="booth__photo">
        <SmartImage src={src} alt={set === 0 ? `Photo ${i + 1} of us` : ''} hint={`page2/photo-${i + 1}.jpg`} />
      </div>
      <span className={`booth__charm booth__charm--${i % 2 ? 'r' : 'l'}`} aria-hidden="true">
        {i % 3 === 0 && <AnimatedDuck mood={i % 2 ? 'blushing' : 'happy'} size={44} animate={false} />}
        {i % 3 === 1 && <Flower kind={i % 2 ? 'pink' : 'blue'} size={34} />}
        {i % 3 === 2 && <HeartIcon size={26} />}
      </span>
    </figure>
  );
  return (
    <div className="booth">
      <div className="booth__sign">
        <span>{title}</span>
        <HeartIcon size={14} />
      </div>
      <div className="booth__shell">
        <div className="booth__window">
          <div className="booth__track">
            {[0, 1].map((set) => (
              <div className="booth__set" key={set} aria-hidden={set === 1 ? 'true' : undefined}>
                {photos.map((p, i) => frame(p, i, set))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="booth__curtain" aria-hidden="true" />
    </div>
  );
}
