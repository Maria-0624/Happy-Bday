import { useEffect, useState } from 'react';

/**
 * Tells you whether an image file really loads: 'loading' | 'ok' | 'missing'.
 * (A dev server answers missing files with an HTML page, which also counts as missing.)
 */
export default function useImageStatus(src) {
  const [status, setStatus] = useState('loading');
  useEffect(() => {
    if (!src) {
      setStatus('missing');
      return undefined;
    }
    let alive = true;
    setStatus('loading');
    const img = new Image();
    img.onload = () => alive && setStatus(img.naturalWidth > 0 ? 'ok' : 'missing');
    img.onerror = () => alive && setStatus('missing');
    img.src = src;
    return () => {
      alive = false;
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);
  return status;
}
