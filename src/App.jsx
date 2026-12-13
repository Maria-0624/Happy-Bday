import { useCallback, useEffect, useRef, useState } from 'react';
import { birthdayConfig } from './config/birthdayConfig';
import { AudioProvider } from './hooks/useAudioManager';
import { prefersReducedMotion } from './hooks/usePrefersReducedMotion';
import MusicController from './components/MusicController';
import BirthdayPage from './pages/BirthdayPage';
import PhotoBoothPage from './pages/PhotoBoothPage';
import DateSelectionPage from './pages/DateSelectionPage';
import SurprisePage from './pages/SurprisePage';
import FinalPage from './pages/FinalPage';

/**
 * Five stages, one page component each. `page` + `selectedDate` live here so
 * nothing resets between steps. Pages cross-fade (exit → enter) instead of reloading.
 */
const STORAGE_KEY = 'kamran-birthday-progress';

/** Progress survives a page refresh (it lives in this browser tab's sessionStorage). */
function loadProgress() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) || '{}');
    const page = Number.isInteger(saved.page) && saved.page >= 1 && saved.page <= 5 ? saved.page : 1;
    const validDate = birthdayConfig.dateOptions.some((o) => o.id === saved.selectedDate);
    return {
      page,
      selectedDate: validDate ? saved.selectedDate : null,
      letterOpened: !!saved.letterOpened,
      giftsRevealed: !!saved.giftsRevealed,
    };
  } catch (e) {
    return { page: 1, selectedDate: null, letterOpened: false, giftsRevealed: false };
  }
}

export default function App() {
  const [initial] = useState(loadProgress);
  const [page, setPage] = useState(initial.page);
  const [selectedDate, setSelectedDate] = useState(initial.selectedDate); // 'mall' | 'park' | 'restaurant'
  const [letterOpened, setLetterOpened] = useState(initial.letterOpened);
  const [giftsRevealed, setGiftsRevealed] = useState(initial.giftsRevealed);
  const [leaving, setLeaving] = useState(false);
  const [run, setRun] = useState(0); // bumps only when the whole experience is replayed
  const busy = useRef(false);
  const timer = useRef(null);

  const go = useCallback((next, after) => {
    if (busy.current) return;
    busy.current = true;
    setLeaving(true);
    const ms = prefersReducedMotion() ? 0 : birthdayConfig.animation.pageTransitionMs;
    timer.current = setTimeout(() => {
      if (after) after();
      setPage(next);
      window.scrollTo(0, 0);
      setLeaving(false);
      busy.current = false;
    }, ms);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ page, selectedDate, letterOpened, giftsRevealed }));
    } catch (e) {
      /* storage blocked – the site still works, it just can't remember */
    }
  }, [page, selectedDate, letterOpened, giftsRevealed]);

  const replay = () =>
    go(1, () => {
      setSelectedDate(null);
      setLetterOpened(false);
      setGiftsRevealed(false);
      setRun((r) => r + 1);
    });

  return (
    <AudioProvider>
      <div className={`app ${leaving ? 'is-leaving' : 'is-entering'}`} key={`${run}-${page}`}>
        {page === 1 && <BirthdayPage onNext={() => go(2)} skipIntro={letterOpened} onIntroOpened={() => setLetterOpened(true)} />}
        {page === 2 && <PhotoBoothPage onNext={() => go(3)} />}
        {page === 3 && <DateSelectionPage selected={selectedDate} onSelect={setSelectedDate} onNext={() => selectedDate && go(4)} />}
        {page === 4 && <SurprisePage selectedDate={selectedDate} onNext={() => go(5)} giftsRevealed={giftsRevealed} onGiftsRevealed={() => setGiftsRevealed(true)} />}
        {page === 5 && <FinalPage onReplay={replay} />}
      </div>
      <MusicController />
    </AudioProvider>
  );
}
