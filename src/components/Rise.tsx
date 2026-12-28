/** Small entrance pieces: letters that rise into a title, and a rule that draws itself. */
import { useRef } from 'react';
import { useSeen } from '../lib/hooks';

/** Screen readers get the plain text, everyone else gets the letters. */
export function Rise({ text, delay = 0, step = 22 }: { text: string; delay?: number; step?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeen(ref);
  let n = 0;
  return (
    <span ref={ref} className={seen ? 'rise is-in' : 'rise'}>
      <span className="sr-only-dw">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={w}>
            {w > 0 && ' '}
            <span className="rise-word">
              {Array.from(word).map((ch, c) => (
                <span key={c} className="rise-ch" style={{ animationDelay: `${delay + n++ * step}ms` }}>
                  {ch}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

export function Rule({ delay = 0 }: { delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeen(ref);
  return <span ref={ref} aria-hidden="true" className={`rule ${seen ? 'is-in' : ''}`} style={{ transitionDelay: `${delay}ms` }} />;
}
