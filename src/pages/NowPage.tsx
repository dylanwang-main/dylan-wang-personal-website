import { Draft } from '../components/bits';
import { PageHeading } from '../components/PageShell';
import { Rule } from '../components/Rise';
import { Sky } from '../components/Sky';
import { NOW } from '../content/now';
import { formatDate, usePageMeta } from '../lib/hooks';

export function NowPage() {
  usePageMeta('Now', `What Dylan is doing now. Updated ${formatDate(NOW.updated)}.`);
  return (
    <>
      <PageHeading title="Now" />
      <div className="wrap">
        <Sky />
        <dl className="mb-0 mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {NOW.entries.map((e, i) => (
            <div key={e.label}>
              <Rule delay={(i % 4) * 120} />
              <dt className="mt-4 text-lg font-medium">{e.label}</dt>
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
