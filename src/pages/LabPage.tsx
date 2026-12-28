import { Plus } from 'lucide-react';
import { ButtonLink, DraftTag } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { LAB, STAGE_LABEL } from '../content/lab';
import { sectionById } from '../content/site';
import { usePageMeta } from '../lib/hooks';

export function LabPage() {
  usePageMeta('Lab', sectionById('lab').blurb);
  return (
    <>
      <PageHeading title="Lab" />
      <ul className="wrap my-0 grid list-none items-start gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {LAB.map((l) => (
          <li key={l.slug} id={l.slug} className="scroll-mt-24">
            <MediaView media={l.cover} res={800} aspect={1} />
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h2 className="m-0 text-lg font-medium leading-snug">
                {l.title}
                <DraftTag on={l.draft} />
              </h2>
              <span className="shrink-0 text-base text-ink-3">{STAGE_LABEL[l.stage]}</span>
            </div>
            <details className="group mt-1">
              <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-base text-ink-3 hover:text-ink [&::-webkit-details-marker]:hidden">
                <Plus size={16} aria-hidden="true" className="transition-transform group-open:rotate-45" />
                Notes
              </summary>
              <p className="mb-0 mt-2 text-base leading-relaxed">{l.summary}</p>
              <ul className="mb-0 mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-2 marker:text-ink-3">
                {l.notes.map((n) => (
                  <li key={n}>{n.startsWith('Fill in') ? <span className="draft-copy">{n}</span> : n}</li>
                ))}
              </ul>
              {l.links?.length ? (
                <div className="mt-5 flex flex-wrap gap-3">
                  {l.links.map((lk) => (
                    <ButtonLink key={lk.href} to={lk.href} variant="outline">
                      {lk.label}
                    </ButtonLink>
                  ))}
                </div>
              ) : null}
            </details>
          </li>
        ))}
      </ul>
    </>
  );
}
