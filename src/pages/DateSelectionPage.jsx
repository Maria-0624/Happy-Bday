import { useState } from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import DateOptionCard from '../components/DateOptionCard';
import NavigationButton from '../components/NavigationButton';
import { Backdrop, FloatingDecor } from '../components/Decor';
import { FlowerCluster } from '../components/FlowerDecoration';

/** PAGE 3 – three gift boxes; he opens one. The choice lives in App state (selectedDate). */
export default function DateSelectionPage({ selected, onSelect, onNext }) {
  const t = birthdayConfig.text.page3;
  return (
    <main className="page page--dates">
      <Backdrop variant="gradient" />
      <FloatingDecor hearts={9} petals={7} sparkles={5} seed={9} />
      <FlowerCluster variant="corner" className="dates__corner dates__corner--l" />
      <FlowerCluster variant="corner" className="dates__corner dates__corner--r" style={{ transform: 'scaleX(-1)' }} />
      <div className="dates">
        <h1 className="page-title page-title--big dates__title">{t.heading}</h1>
        <p className="dates__sub">{t.subheading}</p>
        <div className="dates__grid" role="group" aria-label="Choose one gift">
          {birthdayConfig.dateOptions.map((opt, i) => (
            <DateOptionCard
              key={opt.id}
              index={i}
              option={opt}
              photo={birthdayConfig.photos.page3[opt.image]}
              selected={selected === opt.id}
              onSelect={onSelect}
            />
          ))}
        </div>
        <div className="dates__next">
          {selected && <NavigationButton onClick={onNext}>{birthdayConfig.text.next}</NavigationButton>}
        </div>
      </div>
    </main>
  );
}
