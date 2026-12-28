import { Blocks } from '../components/Blocks';
import { ButtonLink, Draft, DraftTag } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { ABOUT } from '../content/about';
import { site } from '../content/site';
import { usePageMeta } from '../lib/hooks';

export function AboutPage() {
  usePageMeta('About', site.oneLiner);
  return (
    <>
      <PageHeading
        title={ABOUT.headline}
        intro={
          <div className="prose-dw">
            {ABOUT.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        }
        aside={
          <div className="w-full max-w-[420px] md:justify-self-end">
            <MediaView
              media={{ alt: 'Placeholder for a portrait of Dylan', motif: 'viewfinder', tone: 'orange', aspect: 0.8, animated: true }}
              res={760}
            />
          </div>
        }
      />

      <section aria-labelledby="chapters" className="wrap mt-12 md:mt-24">
        <h2 id="chapters" className="t-section m-0">
          The story so far
        </h2>
        <ol className="m-0 mt-8 list-none p-0">
          {ABOUT.chapters.map((c) => (
            <li key={c.title} className="grid gap-4 border-t border-line py-8 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12">
              <div>
                <h3 className="t-item m-0">{c.title}</h3>
                <p className="mb-0 mt-1 text-base text-ink-3">{c.when}</p>
              </div>
              <div className="max-w-2xl">
                <Blocks blocks={c.body} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="principles" className="wrap mt-12 md:mt-24">
        <div className="on-emerald rounded-card p-6 md:p-12">
          <h2 id="principles" className="t-section m-0">
            House rules
            <DraftTag on={ABOUT.principlesDraft} />
          </h2>
          <ul className="m-0 mt-8 grid list-none gap-x-12 gap-y-8 p-0 md:grid-cols-2">
            {ABOUT.principles.map((p) => (
              <li key={p.title} className="border-t border-line pt-6">
                <p className="t-sub m-0">
                  <Draft on={ABOUT.principlesDraft}>{p.title}</Draft>
                </p>
                <p className="mb-0 mt-2 text-base text-ink-2">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="hello" className="wrap mt-12 grid gap-6 md:mt-24 md:grid-cols-2 md:items-end md:gap-12">
        <h2 id="hello" className="t-section m-0 scroll-mt-28">
          Working on something?
        </h2>
        <div>
          <p className="m-0 max-w-lg text-lg leading-relaxed text-ink-2">{ABOUT.helpLine}</p>
          <div className="mt-6">
            <ButtonLink to="/now" variant="outline">
              See what I’m doing now
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
