import { Plus } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useId, useRef, useState } from 'react';
import { ButtonLink, DraftTag } from '../components/bits';
import { MediaView } from '../components/MediaView';
import { PageHeading } from '../components/PageShell';
import { PROJECTS, STAGE_LABEL } from '../content/projects';
import { sectionById } from '../content/site';
import type { ProjectItem, Stage } from '../content/types';
import { usePageMeta, useReducedMotion, useSeen } from '../lib/hooks';

const GROWN: Record<Stage, number> = { seedling: 0.12, growing: 0.55, evergreen: 1, paused: 0.35 };

/** How far along something is: a line that grows to its stage */
function Growth({ stage }: { stage: Stage }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useSeen(ref);
  return (
    <span ref={ref} aria-hidden="true" className="relative mt-3 block h-0.5 rounded-full bg-line">
      <span
        className={`absolute inset-y-0 left-0 w-full origin-left rounded-full transition-transform delay-300 duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] ${stage === 'paused' ? 'bg-ink-3' : 'bg-emerald'}`}
        style={{ transform: `scaleX(${seen ? GROWN[stage] : 0})` }}
      />
    </span>
  );
}

function Entry({ item: l, delay }: { item: ProjectItem; delay: number }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const id = useId();
  return (
    <li id={l.slug} className="scroll-mt-24">
      <MediaView media={l.cover} res={800} aspect={1} delay={delay} />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h2 className="m-0 text-lg font-medium leading-snug">
          {l.title}
          <DraftTag on={l.draft} />
        </h2>
        <span className="shrink-0 text-base text-ink-3">{STAGE_LABEL[l.stage]}</span>
      </div>
      <Growth stage={l.stage} />
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className="mt-1 flex min-h-11 w-full items-center gap-1.5 text-left text-base text-ink-3 hover:text-ink"
      >
        <Plus size={16} aria-hidden="true" className={`transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
        Notes<span className="sr-only-dw"> on {l.title}</span>
      </button>
      <div id={id}>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <p className="mb-0 mt-2 text-base leading-relaxed">{l.summary}</p>
              <ul className="mb-0 mt-3 list-disc space-y-2 pl-5 text-base leading-relaxed text-ink-2 marker:text-orange">
                {l.notes.map((n) => (
                  <li key={n}>{n.startsWith('Fill in') ? <span className="draft-copy">{n}</span> : n}</li>
                ))}
              </ul>
              {l.links?.length ? (
                <div className="mt-5 flex flex-wrap gap-3 pb-1">
                  {l.links.map((lk) => (
                    <ButtonLink key={lk.href} to={lk.href} variant="outline">
                      {lk.label}
                    </ButtonLink>
                  ))}
                </div>
              ) : null}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </li>
  );
}

export function ProjectsPage() {
  usePageMeta('Projects', sectionById('projects').blurb);
  return (
    <>
      <PageHeading title="Projects" />
      <ul className="wrap my-0 grid list-none items-start gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((l, i) => (
          <Entry key={l.slug} item={l} delay={(i % 3) * 100} />
        ))}
      </ul>
    </>
  );
}
