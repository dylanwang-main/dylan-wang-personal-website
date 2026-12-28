/**
 * The calm version of the home page, for people who've asked their device for
 * reduced motion. Same cards, same sections, laid out as a still grid.
 */
import { ButtonLink } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { SECTIONS } from '../content/site';
import { Link } from '../router';
import type { DriftCard } from './cards';

export function ReducedMotionGrid({ cards }: { cards: DriftCard[] }) {
  return (
    <div className="wrap pb-24 pt-32">
      {SECTIONS.map((s) => (
        <section key={s.id} aria-labelledby={`still-${s.id}`} className="border-t border-line py-12 first:border-t-0">
          <div className="grid items-end gap-6 md:grid-cols-2">
            <div>
              <h2 id={`still-${s.id}`} className="t-hero m-0">
                {s.label}
              </h2>
              <p className="mb-0 mt-3 text-lg text-ink-2">{s.blurb}</p>
            </div>
            <div className="md:justify-self-end">
              <ButtonLink to={s.path}>Open {s.label}</ButtonLink>
            </div>
          </div>
          <ul className="m-0 mt-8 grid list-none grid-cols-2 gap-6 p-0 md:grid-cols-4">
            {cards
              .filter((c) => c.section === s.id)
              .map((c) => (
                <li key={c.id}>
                  <Link to={c.href} className="block" data-cursor="view" data-cursor-label="Open">
                    <MediaView media={{ ...c.media, animated: false }} res={420} aspect={0.8} />
                    <p className="mb-0 mt-3 text-base font-medium">{c.title}</p>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
