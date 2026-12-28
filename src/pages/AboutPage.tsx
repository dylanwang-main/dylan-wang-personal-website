import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { Blocks } from '../components/Blocks';
import { ButtonLink, DraftTag } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { Rise } from '../components/Rise';
import { ScrollFill } from '../components/ScrollFill';
import { ABOUT } from '../content/about';
import { site } from '../content/site';
import { usePageMeta, useReducedMotion } from '../lib/hooks';

/** The story as a line that draws itself while you scroll, one stop per chapter */
function Story() {
  const ref = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.6'] });
  const grown = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const drawn = reduced ? 1 : grown;
  return (
    <section id="story" aria-label="The story so far" className="wrap scroll-mt-28 mt-20 md:mt-32">
      <ol ref={ref} className="relative m-0 grid list-none gap-x-6 gap-y-10 p-0 pl-7 lg:grid-cols-3 lg:pl-0">
        <li aria-hidden="true" className="absolute bottom-0 left-[3px] top-2 w-px bg-line lg:hidden">
          <motion.span className="block h-full origin-top bg-emerald" style={{ scaleY: drawn }} />
        </li>
        <li aria-hidden="true" className="absolute inset-x-0 top-[3px] hidden h-px bg-line lg:block">
          <motion.span className="block h-full origin-left bg-emerald" style={{ scaleX: drawn }} />
        </li>
        {ABOUT.chapters.map((c) => (
          <li key={c.title} className="relative lg:pt-8">
            <span
              aria-hidden="true"
              className={`absolute -left-7 top-2 h-[7px] w-[7px] rounded-full lg:left-0 lg:top-0 ${c.title === 'Now' ? 'bg-orange' : 'bg-emerald'}`}
            />
            <h2 className="m-0 text-lg font-medium">{c.title}</h2>
            <p className="mb-4 mt-0 text-base text-ink-3">{c.when}</p>
            <Blocks blocks={c.body} small />
          </li>
        ))}
      </ol>
    </section>
  );
}

export function AboutPage() {
  usePageMeta('About', site.oneLiner);
  return (
    <>
      <div className="wrap grid items-end gap-10 pt-10 md:grid-cols-2 md:gap-16 md:pt-16">
        <div className="md:order-2">
          <MediaView media={{ alt: 'Placeholder for a portrait of Dylan', motif: 'arch', tone: 'emerald' }} res={1100} aspect={0.85} />
        </div>
        <div>
          <h1 tabIndex={-1} className="t-hero m-0 outline-none">
            <Rise text={ABOUT.headline} />
          </h1>
          <p className="mb-0 mt-6 max-w-md text-lg leading-relaxed text-ink-2">{ABOUT.intro[0]}</p>
          <div id="hello" className="mt-8 scroll-mt-28">
            <ButtonLink to={site.socials[0].href}>Say hi</ButtonLink>
          </div>
        </div>
      </div>

      <div className="wrap mt-20 md:mt-40">
        <ScrollFill
          text={ABOUT.intro[1]}
          className="m-0 max-w-4xl text-[clamp(1.5rem,1.1rem+1.8vw,2.5rem)] font-medium leading-[1.3] tracking-tight"
        />
      </div>

      <Story />

      <section aria-label="House rules" className="wrap mt-20 md:mt-32">
        <ul className="step-back m-0 list-none p-0">
          {ABOUT.principles.map((p, i) => (
            <li key={p.title} className="t-section py-1">
              <Rise text={p.title} step={12} />
              {i === 0 && <DraftTag on={ABOUT.principlesDraft} />}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
