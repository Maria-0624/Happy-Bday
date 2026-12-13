import { useEffect, useState } from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import SurpriseQuestion from '../components/SurpriseQuestion';
import AnimatedDuck from '../components/AnimatedDuck';
import GiftBox from '../components/GiftBox';
import NavigationButton from '../components/NavigationButton';
import Confetti from '../components/Confetti';
import { Backdrop, FloatingDecor } from '../components/Decor';
import { FlowerCluster } from '../components/FlowerDecoration';
import { prefersReducedMotion } from '../hooks/usePrefersReducedMotion';

/** PAGE 4 – blushing duck question → (No: try again) → Yes: celebration → BAZINGA */
export default function SurprisePage({ selectedDate, onNext, giftsRevealed = false, onGiftsRevealed }) {
  const t = birthdayConfig.text.page4;
  const [stage, setStage] = useState(giftsRevealed ? 'bazinga' : 'ask'); // ask | no | celebrate | bazinga
  const picked = birthdayConfig.dateOptions.find((o) => o.id === selectedDate);

  useEffect(() => {
    if (stage === 'bazinga' && onGiftsRevealed) onGiftsRevealed();
    if (stage !== 'celebrate') return undefined;
    const id = setTimeout(() => setStage('bazinga'), prefersReducedMotion() ? 300 : 1900);
    return () => clearTimeout(id);
  }, [stage]);

  return (
    <main className={`page page--surprise page--surprise-${stage === 'bazinga' ? 'bazinga' : 'ask'}`}>
      <Backdrop variant="gradient" />
      <FloatingDecor hearts={stage === 'bazinga' ? 16 : 10} petals={6} sparkles={6} seed={stage === 'bazinga' ? 21 : 17} />
      <FlowerCluster variant="corner" className="surprise__corner surprise__corner--tl" />
      <FlowerCluster variant="corner" className="surprise__corner surprise__corner--br" style={{ transform: 'scale(-1,-1)' }} />

      {stage !== 'bazinga' ? (
        <SurpriseQuestion
          key="ask"
          status={stage}
          onYes={() => setStage('celebrate')}
          onNo={() => setStage('no')}
          onRetry={() => setStage('ask')}
        />
      ) : (
        <section className="bazinga" key="bazinga">
          <Confetti seed={8} perSide={22} durationMs={3600} />
          <div className="bazinga__duck-row">
            <div className="bazinga__gift bazinga__gift--l">
              <GiftBox as="div" open colors={{ body: '#f7c6d3', lid: '#f4b2c4', ribbon: '#a9bf8a' }} burst={false} />
            </div>
            <div className="bazinga__duck">
              <AnimatedDuck mood="excited" size="100%" label="An excited duck" />
            </div>
            <div className="bazinga__gift bazinga__gift--r">
              <GiftBox as="div" open colors={{ body: '#cfe3f3', lid: '#b9d6ee', ribbon: '#f4a9bc' }} burst={false} />
            </div>
          </div>
          <h1 className="bazinga__title">{t.bazinga}</h1>
          <p className="bazinga__sub">{t.meetMe}</p>
          {picked && (
            <p className="bazinga__chip">
              {birthdayConfig.text.page3.chosenChip} <strong>{picked.title}</strong>
            </p>
          )}
          <NavigationButton onClick={onNext}>{birthdayConfig.text.next}</NavigationButton>
        </section>
      )}
    </main>
  );
}
