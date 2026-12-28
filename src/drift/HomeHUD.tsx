/** Everything flat on top of the 3D home page. Kept to a name, a menu, and one button. */
import { MenuButton } from '../components/PageShell';
import { site, type SectionDef } from '../content/site';
import { Link } from '../router';

export function HomeHUD({ section, isTouch, showHint }: { section?: SectionDef; isTouch: boolean; showHint: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 select-none">
      <div className="absolute inset-x-0 top-0 flex items-start justify-between px-5 pt-5 sm:px-10 sm:pt-8">
        <h1 className="m-0 font-display text-2xl font-normal uppercase leading-none">
          <Link to="/about" className="pointer-events-auto -my-2.5 inline-flex min-h-11 items-center text-emerald">
            {site.name}
          </Link>
        </h1>
        <MenuButton className="pointer-events-auto -mt-2.5" />
      </div>

      {section && (
        <>
          <p
            className="absolute bottom-8 left-10 m-0 hidden max-w-[260px] text-sm text-ink-3 transition-opacity duration-500 lg:block"
            style={{ opacity: showHint ? 1 : 0 }}
          >
            {isTouch ? 'Swipe or turn the wheel' : 'Scroll or turn the wheel'}
          </p>
          <Link
            to={section.path}
            className="pointer-events-auto absolute bottom-4 left-1/2 inline-flex min-h-11 min-w-20 -translate-x-1/2 items-center justify-center text-base font-medium text-emerald underline decoration-orange decoration-2 underline-offset-8 hover:decoration-emerald sm:bottom-10"
          >
            Open<span className="sr-only-dw"> {section.label}</span>
          </Link>
        </>
      )}
    </div>
  );
}
