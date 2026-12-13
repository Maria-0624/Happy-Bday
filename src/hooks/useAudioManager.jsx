import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { birthdayConfig } from '../config/birthdayConfig';

/**
 * CENTRAL AUDIO MANAGER
 * ---------------------
 * • One <audio> element per track, created once at module level – so React
 *   re-rendering can never restart or duplicate a song.
 * • Only ONE track can be active at a time: play(id) always silences the others.
 * • Everything starts from a click/tap handler, so browser autoplay rules are
 *   respected. If a browser still refuses, `blocked` becomes true and the
 *   music control shows a "tap to play" state.
 */

const elements = {}; // id -> HTMLAudioElement

function getElement(track) {
  if (!elements[track.id]) {
    const el = document.createElement('audio');
    el.preload = 'auto';
    el.loop = !!track.loop;
    el.volume = track.volume ?? 1;
    // Explicit type so every browser treats the .mpeg files as MP3 audio.
    const source = document.createElement('source');
    source.src = track.src;
    source.type = 'audio/mpeg';
    el.appendChild(source);
    elements[track.id] = el;
  }
  return elements[track.id];
}

const AudioContextValue = createContext(null);

export function AudioProvider({ children }) {
  const tracks = birthdayConfig.audio;
  const [currentId, setCurrentId] = useState(null); // track that is loaded (playing or paused)
  const [isPlaying, setIsPlaying] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const currentRef = useRef(null);

  const silenceOthers = useCallback((exceptId) => {
    Object.entries(elements).forEach(([id, el]) => {
      if (id !== exceptId) {
        el.pause();
        try {
          el.currentTime = 0;
        } catch (e) {
          /* not seekable yet – nothing to reset */
        }
      }
    });
  }, []);

  const play = useCallback(
    (id) => {
      const track = tracks[id];
      if (!track) return Promise.resolve(false);
      const el = getElement(track);
      silenceOthers(id);
      currentRef.current = id;
      setCurrentId(id);
      // Already playing this exact track? Leave it alone (no restart).
      if (!el.paused && !el.ended) return Promise.resolve(true);
      const attempt = el.play();
      if (attempt && typeof attempt.then === 'function') {
        return attempt
          .then(() => {
            setBlocked(false);
            return true;
          })
          .catch(() => {
            setBlocked(true);
            setIsPlaying(false);
            return false;
          });
      }
      return Promise.resolve(true);
    },
    [tracks, silenceOthers],
  );

  const pause = useCallback(() => {
    const id = currentRef.current;
    if (id && elements[id]) elements[id].pause();
  }, []);

  const resume = useCallback(() => {
    const id = currentRef.current;
    if (id) return play(id);
    return Promise.resolve(false);
  }, [play]);

  const toggle = useCallback(() => {
    const id = currentRef.current;
    if (!id) return;
    const el = elements[id];
    if (el && !el.paused) pause();
    else resume();
  }, [pause, resume]);

  /** Fully stops everything and rewinds (used when navigating away). */
  const stop = useCallback(() => {
    silenceOthers(null);
    currentRef.current = null;
    setCurrentId(null);
    setIsPlaying(false);
    setBlocked(false);
  }, [silenceOthers]);

  // Keep React state in sync with what the elements are really doing.
  useEffect(() => {
    const cleanups = Object.values(tracks).map((track) => {
      const el = getElement(track);
      const onPlay = () => currentRef.current === track.id && setIsPlaying(true);
      const onPause = () => currentRef.current === track.id && setIsPlaying(false);
      el.addEventListener('play', onPlay);
      el.addEventListener('playing', onPlay);
      el.addEventListener('pause', onPause);
      el.addEventListener('ended', onPause);
      return () => {
        el.removeEventListener('play', onPlay);
        el.removeEventListener('playing', onPlay);
        el.removeEventListener('pause', onPause);
        el.removeEventListener('ended', onPause);
      };
    });
    return () => {
      cleanups.forEach((fn) => fn());
      Object.values(elements).forEach((el) => el.pause());
    };
  }, [tracks]);

  const value = useMemo(
    () => ({
      currentId,
      isPlaying,
      blocked,
      currentLabel: currentId ? tracks[currentId].label : '',
      play,
      pause,
      resume,
      toggle,
      stop,
    }),
    [currentId, isPlaying, blocked, tracks, play, pause, resume, toggle, stop],
  );

  return <AudioContextValue.Provider value={value}>{children}</AudioContextValue.Provider>;
}

export function useAudio() {
  const ctx = useContext(AudioContextValue);
  if (!ctx) throw new Error('useAudio must be used inside <AudioProvider>');
  return ctx;
}
