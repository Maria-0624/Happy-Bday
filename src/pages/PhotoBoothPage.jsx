import { birthdayConfig } from '../config/birthdayConfig';
import { useAudio } from '../hooks/useAudioManager';
import GiftBox from '../components/GiftBox';
import PhotoBooth from '../components/PhotoBooth';
import AnimatedDuck from '../components/AnimatedDuck';
import CatDuckMeme from '../components/CatDuckMeme';
import NavigationButton from '../components/NavigationButton';
import { Backdrop, FloatingDecor } from '../components/Decor';
import { Flower, FlowerCluster } from '../components/FlowerDecoration';

/** PAGE 2 – gift box that plays the song + six photos scrolling in a vertical photo booth */
export default function PhotoBoothPage({ onNext }) {
  const audio = useAudio();
  const t = birthdayConfig.text.page2;
  const eyesLoaded = audio.currentId === 'eyes';
  const playing = eyesLoaded && audio.isPlaying;

  const onGift = () => {
    if (!eyesLoaded) audio.play('eyes'); // also silences the birthday song
    else audio.toggle(); // pause / resume without restarting
  };

  const caption = !eyesLoaded ? t.giftCaption : playing ? t.giftCaptionPlaying : t.giftCaptionPaused;

  const handleNext = () => {
    audio.stop();
    onNext();
  };

  return (
    <main className="page page--booth">
      <Backdrop />
      <FloatingDecor hearts={8} petals={6} sparkles={5} seed={5} />
      <div className="booth-page">
        <h1 className="page-title">{t.title}</h1>
        <div className="booth-page__grid">
          <section className="booth-page__gift" aria-label="Gift with music">
            <div className="giftspot">
              <FlowerCluster variant="corner" className="giftspot__flowers giftspot__flowers--a" />
              <Flower kind="pink" size={34} className="giftspot__flower giftspot__flower--b" />
              <Flower kind="yellow" size={24} className="giftspot__flower giftspot__flower--c" />
              <div className="giftspot__box">
                <GiftBox
                  open={eyesLoaded}
                  colors={{ body: '#f7c6d3', lid: '#f4b2c4', ribbon: '#a9bf8a' }}
                  label={playing ? 'Pause the song' : eyesLoaded ? 'Resume the song' : 'Open the gift and play our song'}
                  onClick={onGift}
                  pressed={playing}
                />
                <div className={`notes ${playing ? 'is-on' : ''}`} aria-hidden="true">
                  <span>♪</span><span>♫</span><span>♡</span><span>♪</span><span>♡</span><span>♫</span>
                </div>
              </div>
              <div className="giftspot__duck">
                <AnimatedDuck mood={playing ? 'dancing' : 'happy'} size="100%" />
              </div>
            </div>
            <p className={`click-here ${eyesLoaded ? '' : 'is-pulsing'}`}>
              {caption}
            </p>
          </section>

          <section className="booth-page__booth" aria-label="Photo booth">
            <PhotoBooth photos={birthdayConfig.photos.page2} title="photo booth" />
          </section>

          <section className="booth-page__meme" aria-label="Cat and duck">
            <CatDuckMeme />
          </section>
        </div>

        <div className="booth-page__next">
          <NavigationButton onClick={handleNext}>{birthdayConfig.text.next}</NavigationButton>
        </div>
      </div>
    </main>
  );
}
