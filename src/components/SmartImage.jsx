import useImageStatus from '../hooks/useImageStatus';
import { Flower } from './FlowerDecoration';
import { HeartIcon } from './Decor';

/**
 * Shows your photo if the file exists; otherwise a tasteful pastel placeholder
 * (never a broken-image icon, never a fake photo).
 */
export default function SmartImage({ src, alt = '', className = '', hint, fit = 'cover', position = 'center', style }) {
  const status = useImageStatus(src);
  if (status === 'ok') {
    return (
      <img
        className={`smart-image ${className}`}
        src={src}
        alt={alt}
        loading="eager"
        decoding="async"
        draggable="false"
        style={{ objectFit: fit, objectPosition: position, ...style }}
      />
    );
  }
  const name = hint || (src ? src.split('/').slice(-2).join('/') : 'photo');
  return (
    <div className={`smart-image smart-image--placeholder ${status === 'loading' ? 'is-loading' : ''} ${className}`} style={style} role="img" aria-label={alt ? `${alt} (photo placeholder)` : 'Photo placeholder'}>
      <Flower kind="pink" size="34%" className="ph-flower ph-flower--a" />
      <Flower kind="blue" size="20%" className="ph-flower ph-flower--b" />
      <Flower kind="yellow" size="16%" className="ph-flower ph-flower--c" />
      <HeartIcon size="16%" className="ph-heart" />
      <span className="ph-text">{status === 'loading' ? '' : 'your photo goes here ♡'}</span>
      <span className="ph-file">{status === 'loading' ? '' : name}</span>
    </div>
  );
}
