/**
 * The menu: a full-screen menu that lists every section. It's the escape hatch
 * for anyone who doesn't want to spin the wheel, and the main nav on phones.
 * Opens with the Menu button, "/" or ⌘K / Ctrl+K. Escape closes it.
 */
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { SECTIONS, site } from '../content/site';
import { Link, usePath } from '../router';

let open = false;
const subs = new Set<() => void>();
const emit = () => subs.forEach((s) => s());
export const indexMenu = {
  open() {
    open = true;
    emit();
  },
  close() {
    open = false;
    emit();
  },
  toggle() {
    open = !open;
    emit();
  },
};
const useOpen = () =>
  useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => open,
    () => false
  );

export function IndexMenu() {
  const isOpen = useOpen();
  const path = usePath();
  const firstLink = useRef<HTMLAnchorElement>(null);

  // Close on route change
  useEffect(() => {
    indexMenu.close();
  }, [path]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable);
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault();
        indexMenu.toggle();
      } else if (e.key === 'Escape' && open) {
        indexMenu.close();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (isOpen) requestAnimationFrame(() => firstLink.current?.focus());
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          data-no-drift-scroll="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="on-emerald fixed inset-0 z-[80] overflow-y-auto"
          onWheel={(e) => e.stopPropagation()}
        >
          <div className="wrap flex min-h-full flex-col pb-10">
            <div className="flex h-[72px] items-center justify-between">
              <Link to="/" onClick={() => indexMenu.close()} className="font-display text-2xl uppercase leading-none">
                {site.name}
              </Link>
              <button
                type="button"
                onClick={() => indexMenu.close()}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-ink/50 px-5 text-base font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                <X size={18} aria-hidden="true" />
                Close
              </button>
            </div>

            <nav aria-label="All sections" className="mt-6 flex-1 md:mt-10">
              <ul className="m-0 list-none p-0">
                {SECTIONS.map((s, i) => {
                  const here = path.startsWith(s.path);
                  return (
                    <li key={s.id} className="border-t border-line last:border-b">
                      <Link
                        ref={i === 0 ? firstLink : undefined}
                        to={s.path}
                        onClick={() => indexMenu.close()}
                        aria-current={here ? 'page' : undefined}
                        className="group grid items-center gap-x-12 gap-y-1 py-3 md:grid-cols-2"
                      >
                        <span className={`t-section transition-colors group-hover:text-orange ${here ? 'text-orange' : ''}`}>{s.label}</span>
                        <span className="text-base text-ink-2">{s.blurb}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <ul className="m-0 mt-8 flex list-none flex-wrap gap-x-6 gap-y-1 p-0 text-base">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1 text-ink-2 hover:text-ink">
                    {s.label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
