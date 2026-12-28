/** Canvas text can't wait for CSS fonts on its own, so the 3D scene asks for Anton first. */
import { useEffect, useState } from 'react';

let ready = false;

export function useDisplayFont() {
  const [ok, setOk] = useState(ready);
  useEffect(() => {
    if (ready) return;
    let alive = true;
    const done = () => {
      ready = true;
      if (alive) setOk(true);
    };
    // Don't hold the page up if the font fails or is slow
    const t = window.setTimeout(done, 2500);
    document.fonts.load('400 64px Anton').then(done, done);
    return () => {
      alive = false;
      window.clearTimeout(t);
    };
  }, []);
  return ok;
}
