import { Flower } from './FlowerDecoration';
import AnimatedDuck from './AnimatedDuck';
import { birthdayConfig } from '../config/birthdayConfig';

/** The "Next ♡" button: sage / pink blob, bouncing, with a flower and a peeking duck. */
export default function NavigationButton({ children, onClick, variant = 'sage', duck = true, bounce = true, className = '', disabled = false }) {
  return (
    <span className={`nav-btn-wrap ${bounce ? 'is-bouncing' : ''} ${className}`}>
      {duck && (
        <span className="nav-btn__duck" aria-hidden="true">
          <AnimatedDuck mood="happy" size={50} animate={false} />
        </span>
      )}
      <button type="button" className={`nav-btn nav-btn--${variant}`} onClick={onClick} disabled={disabled}>
        <span className="nav-btn__label">{children ?? birthdayConfig.text.next}</span>
      </button>
      <Flower kind="pink" size={26} className="nav-btn__flower" />
      <Flower kind="yellow" size={16} className="nav-btn__flower nav-btn__flower--b" />
    </span>
  );
}
