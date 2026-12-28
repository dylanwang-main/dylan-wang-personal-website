import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Draft, DraftTag } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { NextUp } from '../components/NextUp';
import { BackLink, PageHeading } from '../components/PageShell';
import { Rise } from '../components/Rise';
import { Tile } from '../components/Tile';
import { LIFE, lifeBySlug } from '../content/life';
import { sectionById } from '../content/site';
import { useIsNarrow, usePageMeta, useReducedMotion } from '../lib/hooks';
import { NotFound } from './NotFound';

/** A photo wall. Two loose columns that slide past each other a little as you scroll. */
export function LifePage() {
  usePageMeta('Life', sectionById('life').blurb);
  const wall = useRef<HTMLDivElement>(null);
  const narrow = useIsNarrow();
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: wall, offset: ['start end', 'end start'] });
  const slide = useTransform(scrollYProgress, [0, 1], [110, -70]);
  const columns = [LIFE.filter((_, i) => i % 2 === 0), LIFE.filter((_, i) => i % 2 === 1)];

  return (
    <>
      <PageHeading title="Life" />
      <div ref={wall} className="wrap grid gap-x-6 gap-y-10 sm:grid-cols-[5fr_6fr] md:gap-x-10">
        {columns.map((sets, c) => (
          <motion.ul
            key={c}
            className="m-0 flex list-none flex-col gap-10 p-0 md:gap-16"
            style={{ y: c === 1 && !narrow && !reduced ? slide : 0 }}
          >
            {sets.map((l) => (
              <li key={l.slug}>
                <Tile to={`/life/${l.slug}`} media={l.cover} aspect={l.cover.aspect} title={l.title} mark={<DraftTag on={l.draft} />} />
              </li>
            ))}
          </motion.ul>
        ))}
      </div>
    </>
  );
}

export function LifeDetail({ slug }: { slug: string }) {
  const l = lifeBySlug(slug);
  usePageMeta(l ? l.title : 'Not found', l?.line);
  if (!l) return <NotFound />;
  const next = LIFE[(LIFE.indexOf(l) + 1) % LIFE.length];
  const photos = [l.cover, ...l.photos];

  return (
    <article>
      <div className="wrap pb-8 pt-6 md:pb-12 md:pt-10">
        <BackLink to="/life">Life</BackLink>
        <h1 tabIndex={-1} className="t-hero m-0 outline-none">
          <Rise text={l.title} />
        </h1>
        <p className="mb-0 mt-4 max-w-xl text-lg leading-relaxed text-ink-2">
          <Draft on={l.draft}>{l.line}</Draft> <span className="text-ink-3">{l.when}.</span>
        </p>
      </div>
      {/* Wide photos take the full width, tall ones pair up */}
      <div className="wrap grid grid-flow-dense grid-cols-2 gap-3 md:gap-6">
        {photos.map((m, i) => {
          const tall = (m.aspect ?? 0.8) < 1 && photos.length > 1;
          return <MediaView key={i} media={m} res={1600} aspect={tall ? 0.8 : 1.7} className={tall ? '' : 'col-span-2'} />;
        })}
      </div>
      <NextUp to={`/life/${next.slug}`} title={next.title} media={next.cover} />
    </article>
  );
}
