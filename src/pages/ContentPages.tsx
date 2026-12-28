import { useMemo, useState } from 'react';
import { Blocks } from '../components/Blocks';
import { ButtonLink, DraftTag, Fact, FilterBar } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { CONTENT, CONTENT_KIND_LABEL, contentBySlug } from '../content/content';
import { sectionById, site } from '../content/site';
import type { ContentItem } from '../content/types';
import { usePageMeta } from '../lib/hooks';
import { Link } from '../router';
import { NotFound } from './NotFound';
import { NextUp } from './WorkPages';

const PLATFORM: Record<ContentItem['platform'], string> = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  youtube: 'YouTube',
  multi: 'Instagram and TikTok',
};

export function ContentPage() {
  const s = sectionById('content');
  usePageMeta('Content', s.blurb);
  const kinds = useMemo(() => Array.from(new Set(CONTENT.map((c) => c.kind))), []);
  const [kind, setKind] = useState<ContentItem['kind'] | 'all'>('all');
  const items = kind === 'all' ? CONTENT : CONTENT.filter((c) => c.kind === kind);

  return (
    <>
      <PageHeading
        title="Content"
        intro={
          <p className="m-0">
            {s.blurb} Everything goes on{' '}
            <a className="link-dw" href={site.socials[0].href} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>{' '}
            first. This is the director's cut, with notes.
          </p>
        }
      />
      <div className="wrap mt-12">
        <FilterBar
          label="Filter by kind"
          value={kind}
          onChange={setKind}
          options={[{ id: 'all' as const, label: 'All', count: CONTENT.length }, ...kinds.map((k) => ({ id: k, label: CONTENT_KIND_LABEL[k] }))]}
        />
        <ul className="m-0 mt-12 grid list-none gap-x-6 gap-y-12 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((c) => (
            <li key={c.slug}>
              <Link to={`/content/${c.slug}`} className="group block" data-cursor="view" data-cursor-label="Open">
                <MediaView media={c.cover} res={560} aspect={0.8} />
                <h2 className="t-item mb-0 mt-5 decoration-orange decoration-2 underline-offset-8 group-hover:underline">
                  {c.title}
                  <DraftTag on={c.draft} />
                </h2>
                <p className="mb-0 mt-2 text-base leading-relaxed text-ink-2">{c.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export function ContentDetail({ slug }: { slug: string }) {
  const c = contentBySlug(slug);
  usePageMeta(c ? c.title : 'Not found', c?.summary);
  if (!c) return <NotFound />;
  const next = CONTENT[(CONTENT.indexOf(c) + 1) % CONTENT.length];

  return (
    <article>
      <PageHeading
        back={{ to: '/content', label: 'All content' }}
        title={
          <>
            {c.title}
            <DraftTag on={c.draft} />
          </>
        }
        intro={
          <>
            <p className="m-0">{c.summary}</p>
            {c.links?.length ? (
              <div className="mt-8 flex flex-wrap gap-3">
                {c.links.map((l, i) => (
                  <ButtonLink key={l.href} to={l.href} variant={i ? 'outline' : 'solid'}>
                    {l.label}
                  </ButtonLink>
                ))}
              </div>
            ) : null}
          </>
        }
        aside={
          <div className="w-full max-w-[380px] md:justify-self-end">
            <MediaView media={c.cover} res={760} />
          </div>
        }
      />
      <div className="wrap mt-12 grid gap-12 md:mt-24 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <dl className="m-0 grid grid-cols-2 gap-6 self-start md:max-w-[280px] md:grid-cols-1">
          <Fact label="Kind">{CONTENT_KIND_LABEL[c.kind]}</Fact>
          <Fact label="When">{c.when}</Fact>
          <Fact label="Where">{PLATFORM[c.platform]}</Fact>
          <Fact label="What it’s about">{c.theme}</Fact>
        </dl>
        <div className="max-w-2xl">
          <Blocks blocks={c.body} />
        </div>
      </div>
      <NextUp to={`/content/${next.slug}`} title={next.title} />
    </article>
  );
}
