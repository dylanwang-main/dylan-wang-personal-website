import { useMemo, useState } from 'react';
import { ButtonLink, DraftTag, FilterBar } from '../components/bits';
import { BackLink, PageHeading } from '../components/PageShell';
import { ProjectGallery } from '../components/ProjectGallery';
import { Tile } from '../components/Tile';
import { CONTENT, CONTENT_KIND_LABEL, contentBySlug } from '../content/content';
import { sectionById } from '../content/site';
import type { ContentItem } from '../content/types';
import { usePageMeta } from '../lib/hooks';
import { NotFound } from './NotFound';
import { NextUp } from './WorkPages';

export function ContentPage() {
  usePageMeta('Content', sectionById('content').blurb);
  const kinds = useMemo(() => Array.from(new Set(CONTENT.map((c) => c.kind))), []);
  const [kind, setKind] = useState<ContentItem['kind'] | 'all'>('all');
  const items = kind === 'all' ? CONTENT : CONTENT.filter((c) => c.kind === kind);

  return (
    <>
      <PageHeading title="Content" />
      <div className="wrap">
        <FilterBar
          label="Filter by kind"
          value={kind}
          onChange={setKind}
          options={[{ id: 'all' as const, label: 'All' }, ...kinds.map((k) => ({ id: k, label: CONTENT_KIND_LABEL[k] }))]}
        />
        <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-x-4 gap-y-10 p-0 md:grid-cols-3 md:gap-x-6 md:gap-y-14">
          {items.map((c) => (
            <li key={c.slug}>
              <Tile
                to={`/content/${c.slug}`}
                media={c.cover}
                title={
                  <>
                    {c.title}
                    <DraftTag on={c.draft} />
                  </>
                }
              />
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
      <ProjectGallery cover={c.cover} blocks={c.body}>
        <BackLink to="/content">Content</BackLink>
        <h1 tabIndex={-1} className="t-section wipe m-0 outline-none">
          {c.title}
          <DraftTag on={c.draft} />
        </h1>
        <p className="mb-0 mt-4 text-lg leading-relaxed text-ink-2">{c.summary}</p>
        {c.links?.length ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {c.links.map((l, i) => (
              <ButtonLink key={l.href} to={l.href} variant={i ? 'outline' : 'solid'}>
                {l.label}
              </ButtonLink>
            ))}
          </div>
        ) : null}
      </ProjectGallery>
      <NextUp to={`/content/${next.slug}`} title={next.title} media={next.cover} />
    </article>
  );
}
