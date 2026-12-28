/**
 * The opening. The name rises, a window opens through the middle of it, and the
 * window grows into the site while the camera flies past every section to About.
 * It also hides the loading: it won't open until every photo is ready to draw.
 * Plays on each full load of the home page. Any scroll, tap, or key skips it.
 */
import { useEffect, useRef, useState } from 'react';
import { site } from '../content/site';
import { BootPhase, boot, onBoot, setBoot } from '../lib/boot';

const NAME_MS = 1050; // long enough to read the name
const WINDOW_MS = 850;
const OPEN_MS = 750;
const GIVE_UP_MS = 6000; // slow connection: open anyway, the rest loads in the background

function Letters({ word, from }: { word: string; from: number }) {
  return (
    <span className="intro-word">
      {Array.from(word).map((ch, i) => (
        <span key={i} style={{ animationDelay: `${60 + (from + i) * 38}ms` }}>
          {ch}
        </span>
      ))}
    </span>
  );
}

export function Intro() {
  const [phase, setPhase] = useState<BootPhase>('name');
  const [skipped, setSkipped] = useState(false);
  const [lettered, setLettered] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let started = Infinity;
    let gone = false;
    let timer = 0;
    let wantsSkip = false;
    let left = false;

    const go = (next: BootPhase) => {
      setBoot({ phase: next });
      setPhase(next);
    };
    const leave = () => {
      if (left) return;
      left = true;
      window.clearTimeout(timer);
      document.documentElement.classList.remove('boot');
      if (wantsSkip) return finish();
      go('window');
      timer = window.setTimeout(() => {
        go('open');
        timer = window.setTimeout(() => go('done'), OPEN_MS);
      }, WINDOW_MS);
    };
    const finish = () => {
      window.clearTimeout(timer);
      setBoot({ skipped: true });
      setSkipped(true);
      setBoot({ phase: 'done' });
      timer = window.setTimeout(() => setPhase('done'), 260);
    };
    const check = () => {
      if (bar.current) bar.current.style.transform = `scaleX(${boot.progress})`;
      if (left || boot.progress < 1 || started === Infinity) return;
      window.clearTimeout(timer);
      timer = window.setTimeout(leave, wantsSkip ? 0 : Math.max(0, NAME_MS - (performance.now() - started)));
    };
    const skip = (e: Event) => {
      if (boot.phase === 'done' || wantsSkip) return;
      if (e instanceof KeyboardEvent && (e.metaKey || e.ctrlKey || e.altKey || e.key === 'Shift')) return;
      wantsSkip = true;
      if (left) finish();
      else check();
    };

    go('name');
    // Wait for the headline font, so the letters never flash in a fallback
    const font = document.fonts?.load('1em Anton').catch(() => {});
    Promise.race([font, new Promise((r) => setTimeout(r, 900))]).then(() => {
      if (gone) return;
      started = performance.now();
      setLettered(true);
      check();
    });
    const off = onBoot(check);
    const giveUp = window.setTimeout(leave, GIVE_UP_MS);
    check();
    const events = ['wheel', 'touchmove', 'pointerdown', 'keydown'];
    events.forEach((n) => window.addEventListener(n, skip, { passive: true }));
    return () => {
      gone = true;
      off();
      window.clearTimeout(timer);
      window.clearTimeout(giveUp);
      events.forEach((n) => window.removeEventListener(n, skip));
      document.documentElement.classList.remove('boot');
      if (boot.phase !== 'done') setBoot({ phase: 'done' });
    };
  }, []);

  if (phase === 'done') return null;
  const [first, last] = site.name.split(' ');
  return (
    <div className={`intro is-${phase} ${skipped ? 'is-skipped' : ''}`} aria-hidden="true">
      <div className="intro-cover" />
      {lettered && (
        <>
          <div className="intro-first">
            <Letters word={first} from={0} />
          </div>
          <div className="intro-last">
            <Letters word={last} from={first.length} />
          </div>
        </>
      )}
      <div className="intro-bar">
        <span ref={bar} />
      </div>
    </div>
  );
}
