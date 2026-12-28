/** An image you can open, with a name under it. The building block for every list page. */
import { ReactNode } from 'react';
import type { Media } from '../content/types';
import { Link } from '../router';
import { MediaView } from './MediaView';

export function Tile({ to, media, title, note, aspect = 0.8 }: { to: string; media: Media; title: ReactNode; note?: ReactNode; aspect?: number }) {
  return (
    <Link to={to} className="group block">
      <div className="overflow-hidden rounded-card">
        <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <MediaView media={media} res={800} aspect={aspect} />
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h2 className="m-0 text-lg font-medium leading-snug">{title}</h2>
        {note && <span className="shrink-0 text-base text-ink-3">{note}</span>}
      </div>
    </Link>
  );
}
