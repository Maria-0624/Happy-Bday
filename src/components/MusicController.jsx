import { useAudio } from '../hooks/useAudioManager';

/** Small floating control: pause / resume / stop the song that is currently loaded. */
export default function MusicController() {
  const { currentId, isPlaying, blocked, currentLabel, toggle, stop } = useAudio();
  if (!currentId) return null;
  const state = blocked ? 'Tap to play' : isPlaying ? 'Now playing' : 'Paused';
  return (
    <div className={`music ${isPlaying ? 'is-playing' : ''}`} role="group" aria-label="Music controls">
      <span className="music__eq" aria-hidden="true">
        <i /><i /><i /><i />
      </span>
      <span className="music__text">
        <span className="music__state">{state}</span>
        <span className="music__title">{currentLabel}</span>
      </span>
      <button type="button" className="music__btn" onClick={toggle} aria-label={isPlaying ? 'Pause music' : 'Play music'}>
        {isPlaying ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4.2" height="14" rx="1.4" /><rect x="13.8" y="5" width="4.2" height="14" rx="1.4" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5 L19 12 L8 18.5 Z" strokeLinejoin="round" /></svg>
        )}
      </button>
      <button type="button" className="music__btn music__btn--stop" onClick={stop} aria-label="Stop music">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2.4" /></svg>
      </button>
    </div>
  );
}
