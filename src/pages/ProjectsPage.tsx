import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
import { ButtonLink, DraftTag, FilterBar } from '../components/bits';
import { NextUp } from '../components/NextUp';
import { BackLink, PageHeading } from '../components/PageShell';
import { ProjectGallery } from '../components/ProjectGallery';
import { Rise } from '../components/Rise';
import { Tile } from '../components/Tile';
import { PROJECTS, PROJECT_KIND_LABEL, STAGE_LABEL, projectBySlug } from '../content/projects';
import { sectionById } from '../content/site';
import type { ProjectItem, Stage } from '../content/types';
import { usePageMeta, useReducedMotion, useSeen } from '../lib/hooks';
import { NotFound } from './NotFound';

const GROWN: Record<Stage, number> = { seedling: 0.12, growing: 0.55, evergreen: 1, paused: 0.35 };

/** How far along something is: a line that grows to its stage */
function Growth({ stage }: { stage: Stage }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useSeen(ref);
  return (
    <div ref={ref} className="mt-8 max-w-[220px]">
      <span aria-hidden="true" className="relative block h-0.5 rounded-full bg-line">
        <span
          className={`absolute inset-y-0 left-0 w-full origin-left rounded-full transition-transform delay-300 duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] ${stage === 'paused' ? 'bg-ink-3' : 'bg-emerald'}`}
          style={{ transform: `scaleX(${seen ? GROWN[stage] : 0})` }}
        />
      </span>
      <p className="mb-0 mt-2 text-base text-ink-3">{STAGE_LABEL[stage]}</p>
    </div>
  );
}

const KINDS: ProjectItem['kind'][] = ['mine', 'client'];

export function ProjectsPage() {
  usePageMeta('Projects', sectionById('projects').blurb);
  const reduced = useReducedMotion();
  const [kind, setKind] = useState<ProjectItem['kind'] | 'all'>('all');
  const items = kind === 'all' ? PROJECTS : PROJECTS.filter((p) => p.kind === kind);

  return (
    <>
      <PageHeading title="Projects" />
      <div className="wrap">
        <FilterBar
          label="Filter by kind"
          value={kind}
          onChange={setKind}
          options={[{ id: 'all' as const, label: 'All' }, ...KINDS.map((k) => ({ id: k, label: PROJECT_KIND_LABEL[k] }))]}
        />
        {/* Wide and narrow trade places on each row */}
        <ul className="step-back m-0 mt-8 grid list-none gap-x-6 gap-y-12 p-0 md:grid-cols-12 md:gap-y-24 md:pb-8">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((p, i) => {
              const wide = i % 4 === 0 || i % 4 === 3;
              return (
                <motion.li
                  key={p.slug}
                  layout={reduced ? false : 'position'}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ layout: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
                  className={wide ? 'md:col-span-7' : 'md:col-span-5'}
                >
                  <Tile
                    to={`/projects/${p.slug}`}
                    media={p.cover}
                    aspect={wide ? 1.32 : 0.935}
                    title={p.title}
                    line={p.hook}
                    mark={<DraftTag on={p.draft} />}
                    delay={(i % 2) * 120}
                  />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>
    </>
  );
}

export function ProjectDetail({ slug }: { slug: string }) {
  const p = projectBySlug(slug);
  usePageMeta(p ? p.title : 'Not found', p?.hook);
  if (!p) return <NotFound />;
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];

  return (
    <article>
      <ProjectGallery cover={p.cover} blocks={p.body} aspect={1.25}>
        <BackLink to="/projects">Projects</BackLink>
        <h1 tabIndex={-1} className="t-section m-0 outline-none">
          <Rise text={p.title} />
          <DraftTag on={p.draft} />
        </h1>
        <p className="mb-0 mt-4 text-lg leading-relaxed text-ink-2">{p.hook}</p>
        {p.kind === 'mine' && <Growth stage={p.stage} />}
        {p.links?.length ? (
          <div className="mt-6 flex flex-wrap gap-3">
            {p.links.map((l) => (
              <ButtonLink key={l.href} to={l.href} variant="outline">
                {l.label}
              </ButtonLink>
            ))}
          </div>
        ) : null}
      </ProjectGallery>
      <NextUp to={`/projects/${next.slug}`} title={next.title} media={next.cover} />
    </article>
  );
}
