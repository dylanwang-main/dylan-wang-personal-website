import { useMemo, useState } from 'react';
import { Draft, FilterBar } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { ARCHIVE, STATUS_LABEL, numberedArchive } from '../content/archive';
import { sectionById } from '../content/site';
import type { ArchiveStatus } from '../content/types';
import { usePageMeta } from '../lib/hooks';

const STATUS_STYLE: Record<ArchiveStatus, string> = {
  using: 'bg-emerald text-ivory',
  retired: 'bg-paper-2 text-ink-2',
  want: 'bg-orange text-orange-ink',
};
const STATUSES: ArchiveStatus[] = ['using', 'retired', 'want'];

export function ArchivePage() {
  const s = sectionById('archive');
  usePageMeta('Archive', s.blurb);
  const all = useMemo(() => numberedArchive(), []);
  const [status, setStatus] = useState<ArchiveStatus | 'all'>('all');

  return (
    <>
      <PageHeading
        title="Archive"
        intro={
          <p className="m-0">
            {s.blurb} Numbered so I can point at them. Retired stuff stays, because what you stopped using says as much as what
            you use.
          </p>
        }
      />
      <div className="wrap mt-12">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <FilterBar
            label="Filter by status"
            value={status}
            onChange={setStatus}
            options={[
              { id: 'all' as const, label: 'All', count: all.length },
              ...STATUSES.map((k) => ({ id: k, label: STATUS_LABEL[k], count: all.filter((x) => x.item.status === k).length })),
            ]}
          />
          <nav aria-label="Categories">
            <ul className="m-0 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-base">
              {ARCHIVE.map((c) => (
                <li key={c.slug}>
                  <a href={`#${c.slug}`} className="link-dw text-ink-2 hover:text-ink">
                    {c.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {ARCHIVE.map((c) => {
          const rows = all.filter((x) => x.category === c && (status === 'all' || x.item.status === status));
          if (!rows.length) return null;
          return (
            <section
              key={c.slug}
              id={c.slug}
              aria-labelledby={`h-${c.slug}`}
              className="mt-12 grid scroll-mt-24 gap-6 border-t border-line pt-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12"
            >
              <div className="flex items-start gap-6 md:sticky md:top-28 md:block md:self-start">
                <div className="w-24 shrink-0 md:w-40">
                  <MediaView media={{ alt: `Placeholder art for ${c.title}`, motif: c.motif, tone: c.tone }} res={320} aspect={1} />
                </div>
                <div>
                  <h2 id={`h-${c.slug}`} className="t-section m-0 md:mt-6">
                    {c.title}
                  </h2>
                  <p className="mb-0 mt-2 max-w-xs text-base text-ink-2">{c.blurb}</p>
                </div>
              </div>
              <ol className="m-0 list-none p-0">
                {rows.map(({ code, item }) => (
                  <li key={code} className="grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-start gap-x-3 border-b border-line py-5 first:pt-0">
                    <span className="pt-1 text-sm font-medium tabular-nums text-ink-3">{code}</span>
                    <div>
                      <h3 className="m-0 text-lg font-semibold leading-snug">
                        {item.link ? (
                          <a className="link-dw" href={item.link} target="_blank" rel="noopener noreferrer">
                            {item.name}
                          </a>
                        ) : (
                          <Draft on={item.draft}>{item.name}</Draft>
                        )}
                        {item.since && <span className="t-label ml-2 text-ink-3">since {item.since}</span>}
                      </h3>
                      <p className="mb-0 mt-1 text-base text-ink-2">{item.oneLiner}</p>
                    </div>
                    <span className={`t-label rounded-full px-3 py-1 ${STATUS_STYLE[item.status]}`}>{STATUS_LABEL[item.status]}</span>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
      </div>
    </>
  );
}
