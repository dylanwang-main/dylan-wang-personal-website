/**
 * Shows a Media item: a real image or looping clip when `src` is set,
 * otherwise the generated placeholder.
 */
import { useEffect, useRef } from 'react';
import type { Media } from '../content/types';
import { drawArt } from '../lib/art';
import { watchBend } from '../lib/bend';
import { useInView, useReducedMotion, useSeen } from '../lib/hooks';

interface Props {
  media: Media;
  /** Drawing resolution for generated art */
  res?: number;
  className?: string;
  /** Show the caption under the image */
  showCaption?: boolean;
  /** Override the aspect ratio */
  aspect?: number;
  /** Small previews: no reveal, no bend */
  still?: boolean;
  /** Milliseconds to wait before revealing, to stagger a row */
  delay?: number;
}

export function ArtCanvas({
  media,
  res = 480,
  aspect,
  play = true,
}: {
  media: Media;
  res?: number;
  aspect?: number;
  /** Draws itself in the first time this turns true */
  play?: boolean | 'instant';
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const a = aspect ?? media.aspect ?? 0.8;
  const m = aspect ? { ...media, aspect } : media;

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    c.width = res;
    c.height = Math.round(res / a);
    if (play === 'instant') return drawArt(c, m);
    drawArt(c, m, 0);
    if (!play) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.max(0, Math.min(1, (now - start) / 1500));
      drawArt(c, m, p);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [media.alt, media.motif, media.tone, res, a, play]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={media.alt}
      className="block h-auto w-full"
      style={{ aspectRatio: String(a) }}
    />
  );
}

function RealVideo({ media, aspect }: { media: Media; aspect: number }) {
  const ref = useRef<HTMLVideoElement>(null);
  const inView = useInView(ref, '0px');
  const reduced = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (inView && !reduced) v.play().catch(() => {});
    else v.pause();
  }, [inView, reduced]);
  return (
    <video
      ref={ref}
      src={media.src}
      poster={media.poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={media.alt}
      className="block h-full w-full object-cover"
      style={{ aspectRatio: String(aspect) }}
    />
  );
}

export function MediaView({ media, res, className = '', showCaption, aspect, still, delay = 0 }: Props) {
  const box = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const pan = useRef<HTMLDivElement>(null);
  const seen = useSeen(box);
  const reduced = useReducedMotion();
  const calm = still || reduced;

  useEffect(() => {
    if (calm || !frame.current || !pan.current) return;
    return watchBend(frame.current, pan.current);
  }, [calm]);

  const a = aspect ?? media.aspect ?? 0.8;
  let inner;
  if (media.src && media.kind === 'video') inner = <RealVideo media={media} aspect={a} />;
  else if (media.src)
    inner = (
      <img
        src={media.src}
        alt={media.alt}
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-cover"
        style={{ aspectRatio: String(a) }}
      />
    );
  else inner = <ArtCanvas media={media} res={res} aspect={aspect} play={calm ? 'instant' : seen} />;

  return (
    <figure ref={box} className={`m-0 ${className}`}>
      <div className={calm ? '' : `reveal ${seen ? 'is-in' : ''}`} style={{ transitionDelay: `${delay}ms` }}>
        <div ref={frame} className="overflow-hidden rounded-card bg-paper-2">
          <div ref={pan}>{inner}</div>
        </div>
      </div>
      {showCaption && media.caption && <figcaption className="t-label mt-2 text-ink-3">{media.caption}</figcaption>}
    </figure>
  );
}
