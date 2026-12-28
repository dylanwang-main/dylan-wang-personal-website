/** An image you can open, with a name under it. The building block for every list page. */
import { ReactNode } from 'react';
import type { Media } from '../content/types';
import { Link } from '../router';
import { MediaView } from './MediaView';

interface Props {
  to: string;
  media: Media;
  title: string;
  /** Sits after the title, like a draft marker */
  mark?: ReactNode;
  /** One line that appears under the title on hover or focus */
  line?: string;
  aspect?: number;
  delay?: number;
}

export function Tile({ to, media, title, mark, line, aspect = 0.8, delay }: Props) {
  return (
    <Link to={to} className="group relative block">
      <MediaView media={media} res={900} aspect={aspect} delay={delay} />
      <h2 className="m-0 mt-4 text-lg font-medium leading-snug">
        <span className="draw-line">{title}</span>
        {mark}
      </h2>
      {line && (
        <p className="absolute left-0 right-0 top-full m-0 mt-1 line-clamp-2 hidden max-w-lg translate-y-1 text-base text-ink-2 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:block">
          {line}
        </p>
      )}
    </Link>
  );
}
