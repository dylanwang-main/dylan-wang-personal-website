/**
 * Layout for every inner page: a quiet header, a big title, lots of room,
 * and a one-line footer.
 */
import { ArrowLeft, Menu } from 'lucide-react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { ReactNode, useState } from 'react';
import { SECTIONS, site } from '../content/site';
import { Link } from '../router';
import { indexMenu } from './IndexMenu';
import { Rise } from './Rise';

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
  // Steps out of the way while you read down, comes back when you head up
  const { scrollY } = useScroll();
  const [away, setAway] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => {
    const d = y - (scrollY.getPrevious() ?? 0);
    if (y < 120) setAway(false);
    else if (Math.abs(d) > 4) setAway(d > 0);
  });

  return (
    <header
      className={`sticky top-0 z-40 bg-paper transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] focus-within:translate-y-0 ${away ? '-translate-y-full' : ''}`}
    >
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
                    className={`relative inline-flex min-h-11 items-center text-base font-medium transition-colors ${
                      active ? 'text-ink' : 'text-ink-3 hover:text-ink'
                    }`}
                  >
                    {s.label}
                    {active && (
                      <motion.span
                        layoutId="nav-line"
                        className="absolute inset-x-0 bottom-1.5 h-0.5 bg-orange"
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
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
    <footer className="wrap pb-6 pt-10 md:pt-16">
      <div className="text-base">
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
      {/* The name, as wide as the page */}
      <div className="mt-4 [container-type:inline-size]">
        <Link to="/" aria-label="Back to the home page" className="block whitespace-nowrap font-display text-[21cqw] uppercase leading-[1.1] text-emerald">
          <Rise text={site.name} step={45} />
        </Link>
      </div>
    </footer>
  );
}

export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="mb-4 group inline-flex min-h-11 items-center gap-2 self-start text-base text-ink-3 hover:text-ink">
      <ArrowLeft size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1" />
      {children}
    </Link>
  );
}

/** Page title, with an optional short line under it */
export function PageHeading({ title, intro }: { title: string; intro?: ReactNode }) {
  return (
    <div className="wrap pb-10 pt-10 md:pb-16 md:pt-20">
      <h1 tabIndex={-1} className="t-hero m-0 outline-none">
        <Rise text={title} />
      </h1>
      {intro && <div className="mt-5 max-w-xl text-lg leading-relaxed text-ink-2">{intro}</div>}
    </div>
  );
}

/** The header stays put between pages, so only the page itself changes */
export function PageShell({ path, onPage, children }: { path: string; onPage: () => void; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <a
        href="#main"
        className="sr-only-dw focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-emerald focus:px-5 focus:py-3 focus:text-ivory"
      >
        Skip to content
      </a>
      <SiteHeader path={path} />
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={path}
          className="flex flex-1 flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.3 } }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          onAnimationStart={onPage}
        >
          <main id="main" className="flex-1 pb-12 md:pb-24">
            {children}
          </main>
          <SiteFooter />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
