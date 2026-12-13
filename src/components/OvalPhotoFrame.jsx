import SmartImage from './SmartImage';
import { FlowerCluster, Flower } from './FlowerDecoration';
import { HeartIcon } from './Decor';

/** Vertical oval photo frame with pink / blue / yellow flowers down BOTH sides. */
export default function OvalPhotoFrame({ src, alt = 'Us', tag = 'us ♡', className = '' }) {
  return (
    <figure className={`oval ${className}`}>
      <FlowerCluster variant="side" className="oval__flowers oval__flowers--l" />
      <FlowerCluster variant="side" mirror className="oval__flowers oval__flowers--r" />
      <div className="oval__frame">
        <div className="oval__ring">
          <div className="oval__photo">
            <SmartImage src={src} alt={alt} hint="page1/couple-main.jpg" />
          </div>
        </div>
        <span className="oval__tape oval__tape--a" />
        <span className="oval__tape oval__tape--b" />
      </div>
      <figcaption className="oval__tag">{tag}</figcaption>
      <HeartIcon size={20} className="oval__heart oval__heart--a" />
      <HeartIcon size={14} className="oval__heart oval__heart--b" fill="var(--c-pink)" />
      <HeartIcon size={16} className="oval__heart oval__heart--c" />
      <Flower kind="white" size={26} className="oval__float oval__float--a" />
      <Flower kind="yellow" size={20} className="oval__float oval__float--b" />
      <Flower kind="blue" size={22} className="oval__float oval__float--c" />
    </figure>
  );
}
