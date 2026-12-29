import { site } from '../content/site';

/** Placeholder logo: the name with a tilted photo in the gap, like a still from the intro. Sized by font-size. */
export function Logo() {
  const [first, last] = site.name.split(' ');
  return (
    <span className="logo inline-flex items-center">
      <span className="sr-only-dw">{site.name}</span>
      <span aria-hidden="true">{first}</span>
      <span aria-hidden="true" className="logo-photo" />
      <span aria-hidden="true">{last}</span>
    </span>
  );
}
