/** Changelog and the 404 page. */
import { ButtonLink } from '../components/bits';
import { PageHeading } from '../components/PageShell';
import { CHANGELOG } from '../content/changelog';
import { formatDate, usePageMeta } from '../lib/hooks';

export function ChangelogPage() {
  usePageMeta('Changelog', 'Every meaningful change to this site.');
  return (
    <>
      <PageHeading title="Changelog" />
      <ol className="wrap mb-0 mt-6 list-none md:mt-12">
        {CHANGELOG.map((c) => (
          <li key={c.version} className="grid gap-4 border-t border-line py-12 first:border-t-0 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12">
            <div>
              <p className="t-section m-0">v{c.version}</p>
              <p className="mb-0 mt-1 text-base text-ink-3">{formatDate(c.date)}</p>
            </div>
            <div className="max-w-2xl">
              <h2 className="t-sub m-0">{c.title}</h2>
              <ul className="mb-0 mt-4 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-2 marker:text-orange">
                {c.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

export function NotFound() {
  usePageMeta('Not found');
  return (
    <PageHeading
      title="This one drifted off"
      intro={
        <>
          <p className="m-0">There’s no page at this address. It may have moved or been deleted.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink to="/">Go home</ButtonLink>
            <ButtonLink to="/archive" variant="outline">
              Browse the archive
            </ButtonLink>
          </div>
        </>
      }
    />
  );
}
