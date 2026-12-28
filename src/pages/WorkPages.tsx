import { ArrowRight } from 'lucide-react';
import { Blocks } from '../components/Blocks';
import { ButtonLink, DraftTag, Fact, Tag } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { sectionById } from '../content/site';
import { WORK, workBySlug } from '../content/work';
import { usePageMeta } from '../lib/hooks';
import { Link } from '../router';
import { NotFound } from './NotFound';

const STATUS: Record<string, string> = { ongoing: 'Ongoing', shipped: 'Done', paused: 'Paused' };

export function WorkPage() {
  const s = sectionById('work');
  usePageMeta('Work', s.blurb);
  return (
    <>
      <PageHeading title="Work" intro={<p className="m-0">{s.blurb} Each one starts with the question it was trying to answer.</p>} />
      <ul className="wrap my-0 list-none pt-4 md:pt-12">
        {WORK.map((w) => (
          <li key={w.slug} className="border-t border-line first:border-t-0">
            <Link
              to={`/work/${w.slug}`}
              data-cursor="view"
              data-cursor-label="Read"
              className="group grid items-center gap-6 py-8 md:grid-cols-2 md:gap-12 md:py-12"
            >
              <MediaView media={w.cover} res={720} aspect={1.4} />
              <div>
                <h2 className="t-section m-0">
                  {w.title}
                  <DraftTag on={w.draft} />
                </h2>
                <p className="mb-0 mt-4 max-w-lg text-lg leading-relaxed text-ink-2">{w.hook}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {w.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                <p className="mb-0 mt-8 inline-flex items-center gap-2 text-base font-semibold underline decoration-orange decoration-2 underline-offset-8">
                  Read the story
                  <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <p className="wrap my-0 text-base text-ink-3">Looking for a résumé? That lives on my other site. This one is the long version.</p>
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
        back={{ to: '/work', label: 'All work' }}
        title={
          <>
            {w.title}
            <DraftTag on={w.draft} />
          </>
        }
        intro={<p className="m-0">{w.hook}</p>}
        aside={<MediaView media={w.cover} res={900} aspect={1.1} />}
      />
      <div className="wrap mt-12 grid gap-12 md:mt-24 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <aside className="md:sticky md:top-28 md:self-start">
          <dl className="m-0 grid grid-cols-2 gap-6 md:max-w-[280px] md:grid-cols-1">
            <Fact label="Role">{w.role}</Fact>
            <Fact label="When">{w.when}</Fact>
            {w.status && <Fact label="Status">{STATUS[w.status]}</Fact>}
          </dl>
          {w.links?.length ? (
            <div className="mt-8 flex flex-wrap gap-3">
              {w.links.map((l) => (
                <ButtonLink key={l.href} to={l.href} variant="outline">
                  {l.label}
                </ButtonLink>
              ))}
            </div>
          ) : null}
        </aside>
        <div className="max-w-2xl">
          <Blocks blocks={w.body} />
        </div>
      </div>
      <NextUp to={`/work/${next.slug}`} title={next.title} />
    </article>
  );
}

export function NextUp({ to, title }: { to: string; title: string }) {
  return (
    <div className="wrap mt-12 md:mt-24">
      <Link
        to={to}
        className="group flex items-center justify-between gap-6 rounded-card border border-line p-6 transition-colors hover:border-emerald hover:bg-emerald hover:text-ivory md:p-12"
      >
        <span>
          <span className="block text-base font-medium">Up next</span>
          <span className="t-section mt-2 block">{title}</span>
        </span>
        <ArrowRight size={32} aria-hidden="true" className="shrink-0" />
      </Link>
    </div>
  );
}
