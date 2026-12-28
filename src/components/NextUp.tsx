import type { Media } from '../content/types';
import { Link } from '../router';
import { MediaView } from './MediaView';
import { Rise, Rule } from './Rise';

/** Next page in the set, with a small preview that shows on hover or focus (always on touch) */
export function NextUp({ to, title, media }: { to: string; title: string; media: Media }) {
  return (
    <div className="wrap mt-16 md:mt-24">
      <Rule />
      <Link to={to} aria-label={`Next: ${title}`} className="group flex min-h-36 items-center justify-between gap-6 pt-8">
        <span className="t-section transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-x-3">
          <Rise text={title} />
        </span>
        <span className="w-20 shrink-0 transition-opacity duration-300 md:w-24 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100">
          <MediaView media={{ ...media, alt: '' }} res={260} aspect={0.8} still />
        </span>
      </Link>
    </div>
  );
}
