import { birthdayConfig } from '../config/birthdayConfig';
import HeartPhotoCollage from '../components/HeartPhotoCollage';
import AnimatedDuck, { DuckCouple } from '../components/AnimatedDuck';
import { Backdrop, FloatingDecor, SparkleIcon } from '../components/Decor';
import { Flower, FlowerCluster } from '../components/FlowerDecoration';

/** PAGE 5 – thank you + the heart-shaped photo collage */
export default function FinalPage({ onReplay }) {
  const t = birthdayConfig.text.page5;
  return (
    <main className="page page--final">
      <Backdrop />
      <FloatingDecor hearts={16} petals={10} sparkles={9} seed={31} />
      <FlowerCluster variant="corner" className="final__corner final__corner--tl" />
      <FlowerCluster variant="corner" className="final__corner final__corner--tr" style={{ transform: 'scaleX(-1)' }} />
      <div className="final">
        <h1 className="final__heading">{t.heading}</h1>
        <p className="final__sub">{t.subtitle}</p>
        <div className="final__stage">
          <div className="final__duck final__duck--l"><AnimatedDuck mood="waving" size="100%" /></div>
          <div className="final__collage">
            <HeartPhotoCollage photos={birthdayConfig.photos.page5} />
            <Flower kind="pink" size={46} className="final__flower final__flower--a" />
            <Flower kind="yellow" size={30} className="final__flower final__flower--b" />
            <Flower kind="blue" size={34} className="final__flower final__flower--c" />
            <Flower kind="white" size={38} className="final__flower final__flower--d" />
            <SparkleIcon size={22} className="final__sparkle final__sparkle--a" />
            <SparkleIcon size={16} className="final__sparkle final__sparkle--b" />
          </div>
          <div className="final__duck final__duck--r"><AnimatedDuck mood="heart" size="100%" flip /></div>
        </div>
        <div className="final__couple"><DuckCouple size={170} /></div>
        <button type="button" className="text-btn" onClick={onReplay}>{t.replay}</button>
      </div>
    </main>
  );
}
