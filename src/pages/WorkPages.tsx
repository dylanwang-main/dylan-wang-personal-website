import { ButtonLink, DraftTag } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { BackLink, PageHeading } from '../components/PageShell';
import { Rise, Rule } from '../components/Rise';
import { ProjectGallery } from '../components/ProjectGallery';
import { Tile } from '../components/Tile';
import { sectionById } from '../content/site';
import type { Media } from '../content/types';
import { WORK, workBySlug } from '../content/work';
import { usePageMeta } from '../lib/hooks';
import { Link } from '../router';
import { NotFound } from './NotFound';

export function WorkPage() {
  usePageMeta('Work', sectionById('work').blurb);
  return (
    <>
      <PageHeading title="Work" />
      {/* Wide and narrow trade places on each row */}
      <ul className="step-back wrap my-0 grid list-none gap-x-6 gap-y-12 md:grid-cols-12 md:gap-y-24">
        {WORK.map((w, i) => {
          const wide = i % 4 === 0 || i % 4 === 3;
          return (
            <li key={w.slug} className={wide ? 'md:col-span-7' : 'md:col-span-5'}>
              <Tile
                to={`/work/${w.slug}`}
                media={w.cover}
                aspect={wide ? 1.32 : 0.935}
                title={w.title}
                line={w.hook}
                mark={<DraftTag on={w.draft} />}
                delay={(i % 2) * 120}
              />
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function WorkDetail({ slug }: { slug: string }) {
  const w = workBySlug(slug);
  usePageMeta(w ? w.title : 'Not found', w?.hook);
  if (!w) return <NotFound />;
  const next = WORK[(WORK.indexOf(w) + 1) % WORK.length];

  return (
    <article>
      <ProjectGallery cover={w.cover} blocks={w.body} aspect={1.25}>
        <BackLink to="/work">Work</BackLink>
        <h1 tabIndex={-1} className="t-section m-0 outline-none">
          <Rise text={w.title} />
          <DraftTag on={w.draft} />
        </h1>
        <p className="mb-0 mt-4 text-lg leading-relaxed text-ink-2">{w.hook}</p>
        {w.links?.map((l) => (
          <div key={l.href} className="mt-6">
            <ButtonLink to={l.href} variant="outline">
              {l.label}
            </ButtonLink>
          </div>
        ))}
      </ProjectGallery>
      <NextUp to={`/work/${next.slug}`} title={next.title} media={next.cover} />
    </article>
  );
}

/** Next project, with a small preview that shows on hover or focus (always on touch) */
export function NextUp({ to, title, media }: { to: string; title: string; media: Media }) {
  return (
    <div className="wrap mt-16 md:mt-24">
      <Rule />
      <Link to={to} aria-label={`Next: ${title}`} className="group flex min-h-36 items-center justify-between gap-6 pt-8">
        <span className="t-section transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-3">
          <Rise text={title} />
        </span>
        <span className="w-20 shrink-0 transition-opacity duration-300 md:w-24 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100">
          <MediaView media={{ ...media, alt: '' }} res={260} aspect={0.8} still />
        </span>
      </Link>
    </div>
  );
}
