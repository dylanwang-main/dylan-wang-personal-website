/**
 * Minimal straight-up section word at the bottom center — no wheel or circular
 * background overlaid on top of the photos.
 * - Click the word (or press Enter) to open that section.
 * - Left/right (or up/down) arrow keys step through sections in an infinite loop.
 * - A plain <nav> list mirrors all six sections for screen readers.
 */
import { useEffect } from 'react';
import { SECTIONS } from '../content/site';
import type { SectionId } from '../content/types';
import { Link } from '../router';

interface Props {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  onOpenSection: (section: SectionId) => void;
}

const N = SECTIONS.length;
const mod = (n: number, m: number) => ((n % m) + m) % m;
const idxOf = (id: SectionId) => Math.max(0, SECTIONS.findIndex((s) => s.id === id));

export function SectionWheel({ activeSection, onSelectSection, onOpenSection }: Props) {
  const activeIdx = idxOf(activeSection);
  const active = SECTIONS[activeIdx];

  // Arrow keys step cleanly through the loop; Enter opens the active section
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest?.('input, textarea, select, [role="dialog"]')) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        onSelectSection(SECTIONS[mod(activeIdx + 1, N)].id);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        onSelectSection(SECTIONS[mod(activeIdx - 1, N)].id);
      } else if (e.key === 'Enter') {
        if (el?.closest?.('a, button')) return;
        e.preventDefault();
        onOpenSection(active.id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIdx, active.id, onSelectSection, onOpenSection]);

  return (
    <>
      {/* Screen-reader mirror of all sections */}
      <nav aria-label="Sections" className="sr-only-dw">
        <ul>
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <Link to={s.path}>
                {s.label}: {s.blurb}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="sr-only-dw" aria-live="polite">
        {active.label}, section {activeIdx + 1} of {N}. Press Enter to open.
      </p>

      {/* Straight-up active section word only, with no wheel or backing overlaid on photos */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center sm:bottom-9">
        <Link
          key={active.id}
          to={active.path}
          className="wipe pointer-events-auto inline-flex min-h-11 items-center font-display text-3xl uppercase leading-none text-emerald decoration-orange decoration-2 underline-offset-8 hover:underline sm:text-4xl"
        >
          {active.label}
        </Link>
      </div>
    </>
  );
}
