/** Renders long-form entry bodies (paragraphs, headings, lists, media rows). */
import type { Block } from '../content/types';
import { Draft } from './bits';
import { MediaView } from './MediaView';

export function Blocks({ blocks, small }: { blocks: Block[]; small?: boolean }) {
  return (
    <div className={`prose-dw text-ink-2 ${small ? 'text-base' : 'text-lg'}`}>
      {blocks.map((b, i) => {
        switch (b.type) {
          case 'p':
            return (
              <p key={i}>
                <Draft on={b.draft}>{b.text}</Draft>
              </p>
            );
          case 'h':
            return (
              <h2 key={i} className="t-sub mb-3 mt-10 text-ink">
                {b.text}
              </h2>
            );
          case 'quote':
            return (
              <blockquote key={i} className="my-10">
                <p className="t-item">
                  <Draft on>{b.text}</Draft>
                </p>
                {b.cite && (
                  <cite className="t-label not-italic text-ink-3">
                    {b.cite}
                  </cite>
                )}
              </blockquote>
            );
          case 'list':
            return (
              <ul key={i} className="my-4 list-disc space-y-2 pl-5 marker:text-orange">
                {b.items.map((item, j) => (
                  <li key={j} className="pl-1 leading-relaxed">
                    <Draft on={b.draft}>{item}</Draft>
                  </li>
                ))}
              </ul>
            );
          case 'media':
            return (
              <div
                key={i}
                className={`my-10 grid gap-4 ${b.media.length === 1 ? '' : b.media.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}
              >
                {b.media.map((m, j) => (
                  <MediaView key={j} media={m} res={640} showCaption />
                ))}
              </div>
            );
          case 'note':
            return (
              <p key={i} className="my-6 rounded-card bg-paper-2 px-5 py-4 text-ink-2">
                {b.text}
              </p>
            );
        }
      })}
    </div>
  );
}
