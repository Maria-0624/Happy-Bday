import { birthdayConfig } from '../config/birthdayConfig';
import AnimatedDuck from './AnimatedDuck';
import BubbleGum from './BubbleGum';
import { FlowerCluster } from './FlowerDecoration';
import { HeartIcon } from './Decor';
import NavigationButton from './NavigationButton';

/** The exact birthday letter on cream stationery, with duck + bubblegum perched on the edges. */
export default function BirthdayLetter({ onNext }) {
  return (
    <article className="letter" aria-label="Birthday letter">
      <div className="letter__duck"><AnimatedDuck mood="waving" size={92} /></div>
      <div className="letter__gum"><BubbleGum size={128} /></div>
      <div className="letter__paper">
        <FlowerCluster variant="corner" className="letter__corner letter__corner--tl" />
        <FlowerCluster variant="corner" mirror className="letter__corner letter__corner--br" style={{ transform: 'scale(-1,-1)' }} />
        <HeartIcon size={14} className="letter__heart letter__heart--a" />
        <HeartIcon size={10} className="letter__heart letter__heart--b" fill="var(--c-pink)" />
        <div className="letter__text">
          {birthdayConfig.letter.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
        <div className="letter__actions">
          <NavigationButton onClick={onNext}>{birthdayConfig.text.next}</NavigationButton>
        </div>
      </div>
    </article>
  );
}
