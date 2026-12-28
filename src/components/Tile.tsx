/** An image you can open, with a name under it. The building block for every list page. */
import { ReactNode } from 'react';
import type { Media } from '../content/types';
import { Link } from '../router';
import { MediaView } from './MediaView';

export function Tile({ to, media, title, note, aspect = 0.8 }: { to: string; media: Media; title: ReactNode; note?: ReactNode; aspect?: number }) {
  return (
    <Link to={to} className="group block">
      <MediaView media={media} res={800} aspect={aspect} />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h2 className="m-0 text-lg font-medium leading-snug underline decoration-transparent decoration-2 underline-offset-8 transition-colors duration-200 group-hover:decoration-orange">{title}</h2>
        {note && <span className="shrink-0 text-base text-ink-3">{note}</span>}
      </div>
    </Link>
  );
}
