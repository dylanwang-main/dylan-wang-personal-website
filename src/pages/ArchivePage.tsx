import { useEffect, useMemo, useState } from 'react';
import { Rise } from '../components/Rise';
import { Draft } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { ARCHIVE, STATUS_LABEL, numberedArchive } from '../content/archive';
import { sectionById } from '../content/site';
import { usePageMeta } from '../lib/hooks';

const fromHash = () => ARCHIVE.find((c) => `#${c.slug}` === window.location.hash) ?? ARCHIVE[0];

/** Pick a shelf by its picture, see what's on it. */
export function ArchivePage() {
  usePageMeta('Archive', sectionById('archive').blurb);
  const all = useMemo(() => numberedArchive(), []);
  const [shelf, setShelf] = useState(fromHash);

  useEffect(() => {
    const onHash = () => setShelf(fromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const pick = (slug: string) => {
    window.history.replaceState({}, '', `#${slug}`);
    setShelf(fromHash());
  };

  return (
    <>
      <PageHeading title="Archive" />
      <div className="wrap">
        <ul className="m-0 grid list-none grid-cols-3 gap-x-3 gap-y-5 p-0 md:grid-cols-9">
          {ARCHIVE.map((c, i) => {
            const on = c === shelf;
            return (
              <li key={c.slug}>
                <button type="button" aria-pressed={on} onClick={() => pick(c.slug)} className="group block w-full text-left">
                  <MediaView
                    media={{ alt: '', motif: c.motif, tone: c.tone }}
                    res={360}
                    aspect={0.8}
                    delay={i * 50}
                    className={`transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${on ? 'md:-translate-y-3' : 'opacity-45 group-hover:opacity-100 md:group-hover:-translate-y-1.5'}`}
                  />
                  <span className={`mt-2 block text-base ${on ? 'font-medium text-ink' : 'text-ink-3'}`}>
                    <span className={`draw-line ${on ? 'is-on' : ''}`}>{c.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <section aria-live="polite" className="mt-12 grid gap-6 md:mt-20 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12">
          <h2 className="t-section m-0">
            <Rise key={shelf.slug} text={shelf.title} />
          </h2>
          <ol key={shelf.slug} className="m-0 list-none p-0">
            {all
              .filter((x) => x.category === shelf)
              .map(({ code, item }, i) => (
                <li key={code} style={{ animationDelay: `${i * 45}ms` }} className="fade-up grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 border-b border-line py-5 first:pt-1">
                  <h3 className="m-0 text-lg font-medium leading-snug">
                    {item.link ? (
                      <a className="link-dw" href={item.link} target="_blank" rel="noopener noreferrer">
                        {item.name}
                      </a>
                    ) : (
                      <Draft on={item.draft}>{item.name}</Draft>
                    )}
                  </h3>
                  <span className="text-base text-ink-3">{STATUS_LABEL[item.status]}</span>
                  <p className="m-0 mt-0.5 text-base text-ink-3">{item.oneLiner}</p>
                </li>
              ))}
          </ol>
        </section>
      </div>
    </>
  );
}
