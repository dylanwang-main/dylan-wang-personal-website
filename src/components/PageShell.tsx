/**
 * Layout for every inner page: emerald header and title band, ivory body,
 * and an emerald footer that ends with a way to say hi.
 */
import { ArrowLeft, ArrowUpRight, Menu } from 'lucide-react';
import { ReactNode } from 'react';
import { NOW } from '../content/now';
import { SECTIONS, site } from '../content/site';
import { Link, usePath } from '../router';
import { ButtonLink } from './bits';
import { indexMenu } from './IndexMenu';

export function MenuButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => indexMenu.open()}
      aria-haspopup="dialog"
      className={`inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/50 px-5 text-base font-medium text-ink transition-colors hover:bg-ink hover:text-paper ${className}`}
    >
      <Menu size={18} aria-hidden="true" />
      Menu
    </button>
  );
}

export function SiteHeader() {
  const path = usePath();
  return (
    <header className="on-emerald sticky top-0 z-40">
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link to="/" className="font-display text-2xl uppercase leading-none" aria-label={`${site.name}, home`}>
          {site.name}
        </Link>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="m-0 flex list-none gap-1 p-0">
            {SECTIONS.map((s) => {
              const active = path === s.path || path.startsWith(s.path + '/');
              return (
                <li key={s.id}>
                  <Link
                    to={s.path}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex min-h-10 items-center rounded-full px-4 text-base font-medium transition-colors ${
                      active ? 'bg-ivory text-emerald' : 'text-ink-2 hover:bg-emerald-lift hover:text-ink'
                    }`}
                  >
                    {s.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <MenuButton className="md:hidden" />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="on-emerald">
      <div className="wrap py-12 md:py-24">
        <div className="grid gap-12 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <p className="t-hero m-0">Say hi</p>
            <p className="mb-0 mt-4 max-w-md text-base leading-relaxed text-ink-2">
              The fastest way to reach me is a DM on Instagram{site.email ? ', and email works too' : ''}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to={site.socials[0].href}>Message me</ButtonLink>
              {site.email && (
                <ButtonLink to={`mailto:${site.email}`} variant="outline">
                  {site.email}
                </ButtonLink>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-8 text-base">
            <div>
              <p className="m-0 font-semibold">Follow along</p>
              <ul className="m-0 mt-3 list-none p-0">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center gap-1 text-ink-2 hover:text-ink"
                    >
                      {s.label}
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="m-0 font-semibold">This site</p>
              <ul className="m-0 mt-3 list-none p-0">
                {[
                  ['/', 'Home'],
                  ['/colophon', 'How it’s made'],
                  ['/changelog', 'Changelog'],
                ].map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className="inline-flex min-h-9 items-center text-ink-2 hover:text-ink">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="t-label mt-12 flex flex-col justify-between gap-2 border-t border-line pt-6 text-ink-3 sm:flex-row md:mt-24">
          <span>
            © {new Date().getFullYear()} {site.name}, {site.location}
          </span>
          <Link to="/now" className="hover:text-ink">
            Right now: {NOW.currently}
          </Link>
        </div>
      </div>
    </footer>
  );
}

/** Emerald title band. Title on the left, intro or a picture on the right. */
export function PageHeading({
  title,
  intro,
  aside,
  back,
}: {
  title: ReactNode;
  intro?: ReactNode;
  /** Replaces the right column (the intro then sits under the title) */
  aside?: ReactNode;
  back?: { to: string; label: string };
}) {
  return (
    <div className="on-emerald">
      <div className="wrap pb-12 pt-8 md:pb-24 md:pt-16">
        {back && (
          <Link to={back.to} className="mb-8 inline-flex min-h-10 items-center gap-2 text-base font-medium text-ink-2 hover:text-ink">
            <ArrowLeft size={18} aria-hidden="true" />
            {back.label}
          </Link>
        )}
        <div
          className={`grid gap-6 md:gap-12 ${aside ? 'md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] md:items-center' : 'md:grid-cols-2 md:items-end'}`}
        >
          <div>
            <h1 className="t-hero m-0">{title}</h1>
            {aside && intro && <div className="mt-6 max-w-xl text-lg leading-relaxed text-ink-2">{intro}</div>}
          </div>
          {aside ?? (intro && <div className="max-w-xl text-lg leading-relaxed text-ink-2 md:justify-self-end">{intro}</div>)}
        </div>
      </div>
    </div>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <a
        href="#main"
        className="sr-only-dw focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-orange focus:px-5 focus:py-3 focus:text-orange-ink"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="flex-1 pb-12 md:pb-24">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
