import { Draft } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { NOW } from '../content/now';
import { sectionById } from '../content/site';
import { formatDate, usePageMeta } from '../lib/hooks';

export function NowPage() {
  const s = sectionById('now');
  usePageMeta('Now', `What Dylan is doing now. Updated ${formatDate(NOW.updated)}.`);

  return (
    <>
      <PageHeading
        title="Now"
        intro={
          <>
            <p className="m-0">{s.blurb}</p>
            <p className="mb-0 mt-4 text-base">
              Updated {formatDate(NOW.updated)} from {NOW.location}.
            </p>
          </>
        }
        aside={
          <MediaView media={{ alt: 'Placeholder art: a trolley', motif: 'trolley', tone: 'orange', animated: true }} res={760} aspect={1.6} />
        }
      />
      <div className="wrap mt-12 md:mt-16">
        <dl className="m-0">
          {NOW.entries.map((e, i) => (
            <div
              key={e.label}
              className={`grid gap-2 border-line py-6 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12 md:py-8 ${i ? 'border-t' : ''}`}
            >
              <dt className="t-item">{e.label}</dt>
              <dd className="m-0 max-w-2xl text-lg leading-relaxed">
                <Draft on={e.draft}>{e.text}</Draft>
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-card bg-paper-2 p-6">
            <h2 className="t-sub m-0">Not doing right now</h2>
            <ul className="mb-0 mt-4 list-disc space-y-2 pl-5 text-base text-ink-2 marker:text-orange">
              {NOW.notDoing.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-card border border-line p-6">
            <h2 className="t-sub m-0">What is a now page?</h2>
            <p className="mb-0 mt-4 text-base leading-relaxed text-ink-2">
              It says what you are focused on at this point in your life. The idea comes from Derek Sivers, and there's a
              directory of them at{' '}
              <a className="link-dw" href="https://nownownow.com" target="_blank" rel="noopener noreferrer">
                nownownow.com
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
