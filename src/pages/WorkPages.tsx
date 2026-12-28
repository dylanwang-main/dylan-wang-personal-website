import { ArrowRight } from 'lucide-react';
import { Blocks } from '../components/Blocks';
import { ButtonLink, DraftTag, Fact } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { Tile } from '../components/Tile';
import { sectionById } from '../content/site';
import { WORK, workBySlug } from '../content/work';
import { usePageMeta } from '../lib/hooks';
import { Link } from '../router';
import { NotFound } from './NotFound';

export function WorkPage() {
  usePageMeta('Work', sectionById('work').blurb);
  return (
    <>
      <PageHeading title="Work" />
      <ul className="wrap my-0 grid list-none gap-x-6 gap-y-12 md:grid-cols-2 md:gap-y-16">
        {WORK.map((w) => (
          <li key={w.slug}>
            <Tile
              to={`/work/${w.slug}`}
              media={w.cover}
              aspect={1.25}
              title={
                <>
                  {w.title}
                  <DraftTag on={w.draft} />
                </>
              }
            />
          </li>
        ))}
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
      <PageHeading
        back={{ to: '/work', label: 'Work' }}
        title={
          <>
            {w.title}
            <DraftTag on={w.draft} />
          </>
        }
      />
      <div className="wrap">
        <MediaView media={w.cover} res={1600} aspect={1.9} />
      </div>
      <div className="wrap mt-12 grid gap-12 md:mt-16 md:grid-cols-[minmax(0,8fr)_minmax(0,3fr)] md:gap-24">
        <div className="max-w-2xl">
          <p className="t-sub mb-8 mt-0">{w.hook}</p>
          <Blocks blocks={w.body} />
        </div>
        <aside>
          <dl className="m-0 grid grid-cols-2 gap-6 md:grid-cols-1">
            <Fact label="Role">{w.role}</Fact>
            <Fact label="When">{w.when}</Fact>
          </dl>
          {w.links?.map((l) => (
            <div key={l.href} className="mt-6">
              <ButtonLink to={l.href} variant="outline">
                {l.label}
              </ButtonLink>
            </div>
          ))}
        </aside>
      </div>
      <NextUp to={`/work/${next.slug}`} title={next.title} />
    </article>
  );
}

export function NextUp({ to, title }: { to: string; title: string }) {
  return (
    <div className="wrap mt-16 md:mt-24">
      <Link to={to} aria-label={`Next: ${title}`} className="group flex items-center justify-between gap-6 border-t border-line pt-8">
        <span className="t-section">{title}</span>
        <ArrowRight size={32} aria-hidden="true" className="shrink-0 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}
