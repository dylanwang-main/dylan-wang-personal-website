/** Colophon, changelog, and the 404 page. */
import { ButtonLink } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { CHANGELOG } from '../content/changelog';
import { site } from '../content/site';
import { formatDate, usePageMeta } from '../lib/hooks';
import { ReactNode } from 'react';

const SWATCHES = [
  { name: 'Deep Emerald', hex: '#004D35', use: 'Leads. Backgrounds, cards, the home page.', cls: 'bg-emerald text-ivory' },
  { name: 'Warm Ivory', hex: '#F5F2E9', use: 'Supports. Reading pages and text on green.', cls: 'border border-line bg-ivory text-emerald' },
  { name: 'Burnt Orange', hex: '#E8793B', use: 'Accents. Buttons and a few small details.', cls: 'bg-orange text-orange-ink' },
];

const STACK = [
  ['Framework', 'React 19 + Vite'],
  ['3D', 'three.js through React Three Fiber'],
  ['Styling', 'Tailwind CSS'],
  ['Motion', 'Motion (formerly Framer Motion)'],
  ['Type', 'Anton and Geist'],
  ['Prototype', 'Google AI Studio'],
  ['Built with', 'Claude'],
  ['Footage', 'Blackmagic Camera app, DaVinci Resolve Studio'],
];

const INSPIRED = [
  { name: 'meech213.com', why: 'The tilted floating cards.', href: 'https://www.meech213.com/' },
  { name: 'zenjivz.com', why: 'A friend’s site. The numbered personal archive started here.', href: 'https://www.zenjivz.com/' },
  { name: 'jzhao.xyz', why: 'Sections as rooms you move between.', href: 'https://jzhao.xyz/' },
  { name: 'maggieappleton.com', why: 'Growth stages for unfinished things.', href: 'https://maggieappleton.com/garden' },
  { name: 'sive.rs/now', why: 'The now page.', href: 'https://sive.rs/now2' },
  { name: 'wattenberger.com', why: 'Leading with the question instead of the résumé bullet.', href: 'https://wattenberger.com/' },
  { name: 'stephango.com', why: 'Having a colophon at all.', href: 'https://stephango.com/' },
];

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-line py-12 first:border-t-0 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] md:gap-12">
      <h2 className="t-section m-0">{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export function ColophonPage() {
  usePageMeta('How it’s made', 'How this site is made.');
  return (
    <>
      <PageHeading title="How it’s made" intro={<p className="m-0">The colors, the type, the tools, and who this site borrows from.</p>} />
      <div className="wrap mt-6 md:mt-12">
        <Row title="Color">
          <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-[6fr_3fr_2fr]">
            {SWATCHES.map((s) => (
              <li key={s.hex} className={`flex min-h-56 flex-col justify-between rounded-card p-6 ${s.cls}`}>
                <span className="t-label">{s.hex}</span>
                <span>
                  <span className="block font-semibold">{s.name}</span>
                  <span className="mt-1 block text-sm">{s.use}</span>
                </span>
              </li>
            ))}
          </ul>
        </Row>
        <Row title="Type">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="t-hero m-0">Anton</p>
              <p className="mb-0 mt-2 text-base text-ink-2">Headlines, always uppercase.</p>
            </div>
            <div>
              <p className="m-0 text-[clamp(3rem,1.6rem+6vw,5rem)] font-semibold leading-[1.08] tracking-tight">Geist</p>
              <p className="mb-0 mt-2 text-base text-ink-2">Everything else.</p>
            </div>
          </div>
        </Row>
        <Row title="Tools">
          <dl className="m-0">
            {STACK.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-line py-3 text-base first:pt-0">
                <dt className="text-ink-3">{k}</dt>
                <dd className="m-0">{v}</dd>
              </div>
            ))}
          </dl>
        </Row>
        <Row title="Borrowed from">
          <ul className="m-0 list-none p-0">
            {INSPIRED.map((s) => (
              <li key={s.name} className="grid gap-1 border-b border-line py-3 text-base first:pt-0 sm:grid-cols-[14rem_1fr] sm:gap-4">
                <a className="link-dw justify-self-start font-medium" href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.name}
                </a>
                <span className="text-ink-2">{s.why}</span>
              </li>
            ))}
          </ul>
          <p className="mb-0 mt-8 text-base text-ink-2">{site.credit}.</p>
        </Row>
      </div>
    </>
  );
}

export function ChangelogPage() {
  usePageMeta('Changelog', 'Every meaningful change to this site.');
  return (
    <>
      <PageHeading title="Changelog" intro={<p className="m-0">Every meaningful change to this site, newest first.</p>} />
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
      aside={
        <div className="w-full max-w-[320px] md:justify-self-end">
          <MediaView media={{ alt: 'Placeholder art: waves', motif: 'waves', tone: 'orange', animated: true }} res={600} />
        </div>
      }
    />
  );
}
