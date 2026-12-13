import { birthdayConfig } from '../config/birthdayConfig';
import AnimatedDuck from './AnimatedDuck';
import { HeartIcon, SparkleIcon } from './Decor';
import Confetti from './Confetti';

/**
 * "Do you want to see your gifts?"
 * status: 'ask' (blushing duck) · 'no' (crying duck + try again) · 'celebrate' (duck party, then parent moves on)
 */
export default function SurpriseQuestion({ status = 'ask', onYes, onNo, onRetry }) {
  const t = birthdayConfig.text.page4;
  const mood = status === 'no' ? 'crying' : status === 'celebrate' ? 'excited' : 'blushing';
  const hearts = Array.from({ length: 7 }, (_, i) => i);
  const burst = Array.from({ length: 16 }, (_, i) => i);
  return (
    <section className={`ask ask--${status}`} aria-live="polite">
      <div className="ask__duck-wrap">
        {hearts.map((i) => (
          <HeartIcon key={i} size={14 + (i % 3) * 6} className={`ask__heart ask__heart--${i}`} fill={i % 2 ? 'var(--c-pink)' : 'var(--c-blush-deep)'} />
        ))}
        {status === 'celebrate' &&
          burst.map((i) => (
            <span key={i} className="ask__burst" style={{ '--a': `${(360 / burst.length) * i}deg`, animationDelay: `${(i % 4) * 0.05}s` }}>
              {i % 2 ? <HeartIcon size={20} /> : <SparkleIcon size={20} />}
            </span>
          ))}
        <AnimatedDuck mood={mood} size="100%" className="ask__duck" label={status === 'no' ? 'A sad crying duck' : 'A shy blushing duck'} />
      </div>

      {status === 'no' ? (
        <>
          <h1 className="ask__heading ask__heading--no">{t.noMessage}</h1>
          <button type="button" className="pill-btn pill-btn--yes" onClick={onRetry}>{t.tryAgain}</button>
        </>
      ) : (
        <>
          <h1 className="ask__heading">{t.heading}</h1>
          <p className="ask__question">{t.question}</p>
          <div className="ask__buttons">
            <button type="button" className="pill-btn pill-btn--yes" onClick={onYes} disabled={status === 'celebrate'}>{t.yes}</button>
            <button type="button" className="pill-btn pill-btn--no" onClick={onNo} disabled={status === 'celebrate'}>{t.no}</button>
          </div>
        </>
      )}
      {status === 'celebrate' && <Confetti seed={11} perSide={20} durationMs={1800} />}
    </section>
  );
}
