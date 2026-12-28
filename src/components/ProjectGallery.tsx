/**
 * The body of a project page: title held on the left while a column of large
 * images scrolls past on the right, with a small counter. Words come after.
 */
import { ReactNode, useEffect, useRef, useState } from 'react';
import type { Block, Media } from '../content/types';
import { Blocks } from './Blocks';
import { MediaView } from './MediaView';

export function ProjectGallery({ cover, blocks, children, aspect }: { cover: Media; blocks: Block[]; children: ReactNode; aspect?: number }) {
  const images = [cover, ...blocks.flatMap((b) => (b.type === 'media' ? b.media : []))];
  const words = blocks.filter((b) => b.type !== 'media');
  const list = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setAt(items.indexOf(e.target))),
      { rootMargin: '-45% 0px -45% 0px' }
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, [cover]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="wrap grid gap-8 pt-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12 md:pt-10">
      <div className="md:sticky md:top-28 md:flex md:h-[calc(100dvh-10rem)] md:flex-col md:self-start">
        {children}
        {images.length > 1 && (
          <p className="mb-0 mt-auto hidden text-base tabular-nums text-ink-3 md:block" aria-hidden="true">
            <span key={at} className="wipe inline-block">
              {pad(at + 1)}
            </span>{' '}
            / {pad(images.length)}
          </p>
        )}
      </div>
      <div>
        <div ref={list} className="grid gap-4 md:gap-6">
          {images.map((m, i) => (
            <MediaView key={i} media={m} res={1400} aspect={i ? undefined : aspect} />
          ))}
        </div>
        <div className="mt-12 max-w-2xl md:mt-16">
          <Blocks blocks={words} />
        </div>
      </div>
    </div>
  );
}
