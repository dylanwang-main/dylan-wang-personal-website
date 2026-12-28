/**
 * Layout for every inner page: a quiet header, a big title, lots of room,
 * and a one-line footer.
 */
import { ArrowLeft, Menu } from 'lucide-react';
import { ReactNode } from 'react';
import { SECTIONS, site } from '../content/site';
import { Link } from '../router';
import { indexMenu } from './IndexMenu';

export function MenuButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => indexMenu.open()}
      aria-haspopup="dialog"
      className={`inline-flex min-h-11 items-center gap-2 text-base font-medium text-ink ${className}`}
    >
      <Menu size={18} aria-hidden="true" />
      Menu
    </button>
  );
}

export function SiteHeader({ path }: { path: string }) {
  return (
    <header className="sticky bg-paper top-0 z-40">
      <div className="wrap flex h-[72px] items-center justify-between">
        <Link to="/" className="inline-flex min-h-11 items-center font-display text-2xl uppercase leading-none" aria-label={`${site.name}, home`}>
          {site.name}
        </Link>
        <nav aria-label="Sections" className="hidden md:block">
          <ul className="m-0 flex list-none gap-7 p-0">
            {SECTIONS.map((s) => {
              const active = path === s.path || path.startsWith(s.path + '/');
              return (
                <li key={s.id}>
                  <Link
                    to={s.path}
                    aria-current={active ? 'page' : undefined}
                    className={`inline-flex min-h-11 items-center text-base font-medium transition-colors ${
                      active ? 'text-ink underline decoration-orange decoration-2 underline-offset-8' : 'text-ink-3 hover:text-ink'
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
    <footer className="wrap">
      <div className="flex flex-col gap-4 border-t border-line py-10 text-base sm:flex-row sm:items-center sm:justify-between">
        <span className="font-display uppercase">{site.name}</span>
        <ul className="m-0 flex list-none flex-wrap gap-x-6 p-0">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-ink-2 hover:text-ink">
                {s.label}
              </a>
            </li>
          ))}
          {site.email && (
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center text-ink-2 hover:text-ink">
                Email
              </a>
            </li>
          )}
          <li>
            <Link to="/colophon" className="inline-flex min-h-11 items-center text-ink-2 hover:text-ink">
              How it’s made
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
}

export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="mb-4 inline-flex min-h-11 items-center gap-2 self-start text-base text-ink-3 hover:text-ink">
      <ArrowLeft size={18} aria-hidden="true" />
      {children}
    </Link>
  );
}

/** Page title, with an optional short line under it */
export function PageHeading({ title, intro }: { title: ReactNode; intro?: ReactNode }) {
  return (
    <div className="wrap pb-10 pt-10 md:pb-16 md:pt-20">
      <h1 tabIndex={-1} className="t-hero wipe m-0 outline-none">
        {title}
      </h1>
      {intro && <div className="mt-5 max-w-xl text-lg leading-relaxed text-ink-2">{intro}</div>}
    </div>
  );
}

export function PageShell({ path, children }: { path: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <a
        href="#main"
        className="sr-only-dw focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-emerald focus:px-5 focus:py-3 focus:text-ivory"
      >
        Skip to content
      </a>
      <SiteHeader path={path} />
      <main id="main" className="flex-1 pb-12 md:pb-24">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
