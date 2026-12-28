import { useState } from 'react';
import { ButtonLink, DraftTag, FilterBar, StageBadge, Tag } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { LAB, STAGE_LABEL } from '../content/lab';
import { sectionById } from '../content/site';
import type { Stage } from '../content/types';
import { formatDate, usePageMeta } from '../lib/hooks';

const STAGE_HELP: Record<Stage, string> = {
  seedling: 'Just an idea or a first sketch',
  growing: 'Actively working on it',
  evergreen: 'Done enough that I use it every day',
  paused: 'Parked, might come back',
};

export function LabPage() {
  const s = sectionById('lab');
  usePageMeta('Lab', s.blurb);
  const [stage, setStage] = useState<Stage | 'all'>('all');
  const stages = (Object.keys(STAGE_HELP) as Stage[]).filter((k) => LAB.some((l) => l.stage === k));
  const items = stage === 'all' ? LAB : LAB.filter((l) => l.stage === stage);

  return (
    <>
      <PageHeading
        title="Lab"
        intro={<p className="m-0">{s.blurb} Everything here has a growth stage, so you know how seriously to take it.</p>}
      />
      <div className="wrap mt-12">
        <FilterBar
          label="Filter by stage"
          value={stage}
          onChange={setStage}
          options={[{ id: 'all' as const, label: 'All', count: LAB.length }, ...stages.map((k) => ({ id: k, label: STAGE_LABEL[k] }))]}
        />
        <p className="mb-0 mt-4 min-h-6 text-base text-ink-2" aria-live="polite">
          {stage === 'all' ? 'Pick a stage to see what it means.' : `${STAGE_HELP[stage]}.`}
        </p>

        <ul className="m-0 mt-8 list-none p-0">
          {items.map((l) => (
            <li key={l.slug} id={l.slug} className="grid scroll-mt-24 gap-8 border-t border-line py-12 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12">
              <div className="max-w-[320px]">
                <MediaView media={l.cover} res={560} aspect={1} />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <StageBadge stage={l.stage} />
                  <span className="t-label text-ink-3">Updated {formatDate(l.updated)}</span>
                </div>
                <h2 className="t-section mb-0 mt-4">
                  {l.title}
                  <DraftTag on={l.draft} />
                </h2>
                <p className="mb-0 mt-3 max-w-2xl text-lg leading-relaxed text-ink-2">{l.summary}</p>
                <ul className="mb-0 mt-6 max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed marker:text-orange">
                  {l.notes.map((n) => (
                    <li key={n} className="pl-1">
                      {n.startsWith('Fill in') ? <span className="draft-copy">{n}</span> : n}
                    </li>
                  ))}
                </ul>
                {l.next && (
                  <p className="mb-0 mt-6 max-w-2xl rounded-card bg-paper-2 p-6 text-base">
                    <span className="font-semibold">Next: </span>
                    {l.next}
                  </p>
                )}
                <div className="mt-6 flex flex-wrap gap-2">
                  {l.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                {l.links?.length ? (
                  <div className="mt-6 flex flex-wrap gap-3">
                    {l.links.map((lk) => (
                      <ButtonLink key={lk.href} to={lk.href} variant="outline">
                        {lk.label}
                      </ButtonLink>
                    ))}
                  </div>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
