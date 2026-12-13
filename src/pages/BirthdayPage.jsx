import { useState } from 'react';
import { birthdayConfig } from '../config/birthdayConfig';
import { useAudio } from '../hooks/useAudioManager';
import EnvelopeIntro from '../components/EnvelopeIntro';
import OvalPhotoFrame from '../components/OvalPhotoFrame';
import BirthdayLetter from '../components/BirthdayLetter';
import Confetti from '../components/Confetti';
import { Backdrop, FloatingDecor } from '../components/Decor';

/** PAGE 1 – envelope → confetti → oval photo + the letter */
export default function BirthdayPage({ onNext, skipIntro = false, onIntroOpened }) {
  const audio = useAudio();
  // after a page refresh we go straight to the letter (no envelope, no confetti)
  const [revealed, setRevealed] = useState(skipIntro);
  const [introGone, setIntroGone] = useState(skipIntro);
  const [confetti, setConfetti] = useState(false);

  const handleNext = () => {
    audio.stop(); // birthday song ends here
    onNext();
  };

  return (
    <main className="page page--birthday">
      <Backdrop />
      {revealed && <FloatingDecor hearts={10} petals={8} sparkles={7} seed={2} />}
      {!introGone && (
        <EnvelopeIntro
          onOpenStart={() => audio.play('birthday')}
          onReveal={() => {
            setRevealed(true);
            setConfetti(true);
            if (onIntroOpened) onIntroOpened();
          }}
          onDone={() => setIntroGone(true)}
        />
      )}
      {revealed && (
        <>
          {confetti && <Confetti seed={4} />}
          <div className="birthday">
            <h1 className="birthday__heading">{birthdayConfig.heading}</h1>
            <div className="birthday__grid">
              <div className="birthday__photo">
                <OvalPhotoFrame src={birthdayConfig.photos.page1.main} alt={`${birthdayConfig.person.name} and me`} />
              </div>
              <div className="birthday__letter">
                <BirthdayLetter onNext={handleNext} />
              </div>
            </div>
          </div>
        </>
      )}
    </main>
  );
}
