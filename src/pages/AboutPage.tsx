import { Blocks } from '../components/Blocks';
import { ButtonLink, Draft } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { ABOUT } from '../content/about';
import { site } from '../content/site';
import { usePageMeta } from '../lib/hooks';

export function AboutPage() {
  usePageMeta('About', site.oneLiner);
  return (
    <>
      <div className="wrap grid items-end gap-10 pt-10 md:grid-cols-2 md:gap-16 md:pt-16">
        <div className="md:order-2">
          <MediaView media={{ alt: 'Placeholder for a portrait of Dylan', motif: 'arch', tone: 'emerald' }} res={1100} aspect={0.85} />
        </div>
        <div>
          <h1 tabIndex={-1} className="t-hero wipe m-0 outline-none">{ABOUT.headline}</h1>
          <p className="mb-0 mt-6 max-w-md text-lg leading-relaxed text-ink-2">{ABOUT.intro[0]}</p>
          <div id="hello" className="mt-8 scroll-mt-28">
            <ButtonLink to={site.socials[0].href}>Say hi</ButtonLink>
          </div>
        </div>
      </div>

      <section aria-label="The story so far" className="wrap mt-16 md:mt-24">
        <ol className="m-0 grid list-none gap-x-6 gap-y-10 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT.chapters.map((c) => (
            <li key={c.title} className="border-t border-line pt-5">
              <h2 className="m-0 text-lg font-medium">{c.title}</h2>
              <p className="mb-4 mt-0 text-base text-ink-3">{c.when}</p>
              <Blocks blocks={c.body} small />
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="House rules" className="wrap mt-16 md:mt-24">
        <ul className="m-0 list-none p-0">
          {ABOUT.principles.map((p) => (
            <li key={p.title} className="t-section py-1">
              <Draft on={ABOUT.principlesDraft}>{p.title}</Draft>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
