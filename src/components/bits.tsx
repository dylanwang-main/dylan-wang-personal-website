/**
 * Small shared pieces: buttons, filters, facts, draft markers.
 */
import { ArrowUpRight } from 'lucide-react';
import { ReactNode } from 'react';
import { site } from '../content/site';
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
      className="t-label ml-3 inline-block align-middle font-sans normal-case text-ink-3"
      title="Draft: rewrite this in your own words"
    >
      <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-orange align-middle" />
      Draft
    </span>
  );
}

type Variant = 'solid' | 'outline';
const PILL = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-medium transition-colors';
const VARIANT: Record<Variant, string> = {
  solid: 'bg-emerald text-ivory hover:bg-emerald-deep',
  outline: 'border border-line text-ink hover:border-ink',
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

/** A row of plain text toggles for filtering a list */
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
    <div role="group" aria-label={label} className="flex flex-wrap gap-x-6 gap-y-1">
      {options.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={value === o.id}
          onClick={() => onChange(o.id)}
          className={`min-h-10 text-base font-medium transition-colors ${
            value === o.id ? 'text-ink underline decoration-orange decoration-2 underline-offset-8' : 'text-ink-3 hover:text-ink'
          }`}
        >
          {o.label}
          {o.count !== undefined && <span className="ml-2 tabular-nums opacity-70">{o.count}</span>}
        </button>
      ))}
    </div>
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
