import { Draft } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { NOW } from '../content/now';
import { formatDate, usePageMeta } from '../lib/hooks';

export function NowPage() {
  usePageMeta('Now', `What Dylan is doing now. Updated ${formatDate(NOW.updated)}.`);
  return (
    <>
      <PageHeading title="Now" />
      <div className="wrap">
        <MediaView media={{ alt: 'Placeholder for a recent photo', motif: 'sun', tone: 'emerald' }} res={1600} aspect={2.2} />
        <dl className="mb-0 mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {NOW.entries.map((e) => (
            <div key={e.label}>
              <dt className="text-lg font-medium">{e.label}</dt>
              <dd className="m-0 mt-1 text-base leading-relaxed text-ink-2">
                <Draft on={e.draft}>{e.text}</Draft>
              </dd>
            </div>
          ))}
        </dl>
        <p className="mb-0 mt-12 text-base text-ink-3">
          Updated {formatDate(NOW.updated)}.{' '}
          <a className="link-dw" href="https://nownownow.com" target="_blank" rel="noopener noreferrer">
            What’s a now page?
          </a>
        </p>
      </div>
    </>
  );
}
