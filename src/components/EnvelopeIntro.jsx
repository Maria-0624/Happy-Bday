import { useEffect, useRef, useState } from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import { prefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import AnimatedDuck from './AnimatedDuck';
import { Backdrop, FloatingDecor, HeartIcon } from './Decor';
import { Flower, FlowerCluster } from './FlowerDecoration';

/**
 * Full-screen envelope.
 *  closed → flap (flap swings open) → card (letter slides out)
 *         → expand (letter fills the screen, birthday page revealed) → gone
 *
 * onOpenStart – fired the moment the seal is tapped (we start the birthday song here,
 *               which is a real user gesture so browsers allow the audio)
 * onReveal    – fired as the letter starts expanding (confetti + page content begin)
 */
export default function EnvelopeIntro({ onOpenStart, onReveal, onDone }) {
  const { flapMs, cardMs, expandMs } = birthdayConfig.animation.envelope;
  const [phase, setPhase] = useState('closed');
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (phase !== 'closed') return;
    const k = prefersReducedMotion() ? 0.15 : 1;
    const later = (fn, ms) => timers.current.push(setTimeout(fn, ms * k));
    if (onOpenStart) onOpenStart();
    setPhase('flap');
    later(() => setPhase('card'), flapMs);
    later(() => {
      setPhase('expand');
      if (onReveal) onReveal();
    }, flapMs + cardMs + 350);
    later(() => {
      setPhase('gone');
      if (onDone) onDone();
    }, flapMs + cardMs + 350 + expandMs);
  };

  if (phase === 'gone') return null;

  return (
    <div className={`intro intro--${phase}`} role="dialog" aria-label="A birthday envelope for you">
      <Backdrop />
      <FloatingDecor hearts={10} petals={8} sparkles={8} seed={3} />
      <FlowerCluster variant="corner" className="intro__corner intro__corner--tl" />
      <FlowerCluster variant="corner" className="intro__corner intro__corner--tr" style={{ transform: 'scaleX(-1)' }} />
      <FlowerCluster variant="corner" className="intro__corner intro__corner--bl" style={{ transform: 'scaleY(-1)' }} />
      <FlowerCluster variant="corner" className="intro__corner intro__corner--br" style={{ transform: 'scale(-1,-1)' }} />

      <div className="intro__stage">
        <div className="envelope">
          <div className="envelope__back" />
          <div className="envelope__card">
            <div className="envelope__card-inner">
              <Flower kind="pink" size={34} className="envelope__card-flower envelope__card-flower--a" />
              <Flower kind="blue" size={22} className="envelope__card-flower envelope__card-flower--b" />
              <span className="envelope__card-small">for my favourite person</span>
              <span className="envelope__card-title">Happy<br />Birthday</span>
              <span className="envelope__card-name">{birthdayConfig.person.nicknames[0]} ♡</span>
              <AnimatedDuck mood="birthday" size={74} className="envelope__card-duck" />
            </div>
          </div>
          <div className="envelope__pocket">
            <i className="envelope__pocket-l" />
            <i className="envelope__pocket-r" />
            <i className="envelope__pocket-b" />
          </div>
          <div className="envelope__flap">
            <div className="envelope__flap-front" />
          </div>
          <button type="button" className="envelope__seal" onClick={open} aria-label="Open the envelope">
            <svg viewBox="-34 -32 68 64" className="envelope__seal-heart" aria-hidden="true">
              <path d="M0 26 C -30 6 -36 -16 -18 -24 C -8 -29 0 -21 0 -16 C 0 -21 8 -29 18 -24 C 36 -16 30 6 0 26 Z" fill="#ee8fa9" stroke="#e0789a" strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M-22 -14 Q-18 -22 -9 -22" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".55" />
            </svg>
            <AnimatedDuck mood="happy" size="58%" animate={false} className="envelope__seal-duck" />
          </button>
          <p className="intro__hint">{birthdayConfig.envelope.openHint}</p>
          <HeartIcon size={16} className="envelope__spark envelope__spark--a" />
          <HeartIcon size={12} className="envelope__spark envelope__spark--b" fill="var(--c-pink)" />
        </div>
      </div>
    </div>
  );
}
