/**
 * Small shared pieces: buttons, tags, filters, stage badges, draft markers.
 */
import { ArrowUpRight, LucideIcon, Pause, Repeat, Sprout, TreeDeciduous } from 'lucide-react';
import { ReactNode } from 'react';
import { STAGE_LABEL } from '../content/lab';
import { site } from '../content/site';
import type { Stage } from '../content/types';
import { Link } from '../router';

/** Wraps copy that still needs Dylan's own words */
export function Draft({ on, children }: { on?: boolean; children: ReactNode }) {
  if (!on || !site.showDraftMarkers) return <>{children}</>;
  return (
    <span className="draft-copy" title="Draft: rewrite this in your own words (content files, draft: true)">
      {children}
    </span>
  );
}

export function DraftTag({ on }: { on?: boolean }) {
  if (!on || !site.showDraftMarkers) return null;
  return (
    <span
      className="t-label ml-3 inline-block rounded-full bg-orange px-2.5 py-0.5 align-middle font-sans normal-case text-orange-ink"
      title="Draft: rewrite this in your own words"
    >
      Draft
    </span>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="t-label inline-block rounded-full border border-line px-3 py-1 text-ink-2">{children}</span>;
}

type Variant = 'solid' | 'outline';
const PILL = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-medium transition-colors';
const VARIANT: Record<Variant, string> = {
  solid: 'bg-orange text-orange-ink hover:bg-ivory hover:text-emerald',
  outline: 'border border-ink/50 text-ink hover:border-ink hover:bg-ink hover:text-paper',
};
export const pill = (v: Variant = 'solid') => `${PILL} ${VARIANT[v]}`;

/** Pill link. Outside links open in a new tab and get an arrow. */
export function ButtonLink({ to, variant, children }: { to: string; variant?: Variant; children: ReactNode }) {
  if (!to.startsWith('/'))
    return (
      <a href={to} target={to.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer" className={pill(variant)}>
        {children}
        <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    );
  return (
    <Link to={to} className={pill(variant)}>
      {children}
    </Link>
  );
}

/** A row of pill toggles for filtering a list */
export function FilterBar<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`min-h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
            value === o.id ? 'border-emerald bg-emerald text-ivory' : 'border-line text-ink-2 hover:border-ink hover:text-ink'
          }`}
        >
          {o.label}
          {o.count !== undefined && <span className="ml-2 tabular-nums opacity-70">{o.count}</span>}
        </button>
      ))}
    </div>
  );
}

const STAGE_ICON: Record<Stage, LucideIcon> = {
  seedling: Sprout,
  growing: Repeat,
  evergreen: TreeDeciduous,
  paused: Pause,
};

export function StageBadge({ stage }: { stage: Stage }) {
  const Icon = STAGE_ICON[stage];
  return (
    <span className={`t-label inline-flex items-center gap-1.5 rounded-full px-3 py-1 ${stage === 'growing' ? 'bg-emerald text-ivory' : 'bg-paper-2 text-ink'}`}>
      <Icon size={14} aria-hidden="true" />
      {STAGE_LABEL[stage]}
    </span>
  );
}

/** A labelled fact, used in the side columns */
export function Fact({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-line pt-3">
      <dt className="t-label text-ink-3">{label}</dt>
      <dd className="m-0 mt-1 text-base text-ink">{children}</dd>
    </div>
  );
}
