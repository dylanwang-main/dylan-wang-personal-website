/** Everything flat on top of the 3D home page: who this is, where you are, and the way in. */
import { ArrowRight } from 'lucide-react';
import { pill } from '../components/bits';
import { MenuButton } from '../components/PageShell';
import { site, type SectionDef } from '../content/site';
import { Link } from '../router';

export function HomeHUD({ section, isTouch, showHint }: { section?: SectionDef; isTouch: boolean; showHint: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10 select-none">
      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-6 px-5 pt-4 sm:px-10 sm:pt-7">
        <div className="max-w-[330px]">
          <h1 className="m-0 font-display text-[28px] font-normal uppercase leading-tight sm:text-[32px]">
            <Link to="/about" className="pointer-events-auto">
              {site.name}
            </Link>
          </h1>
          <p className="mb-0 mt-1 hidden text-base leading-normal text-ink-2 sm:block">{site.oneLiner}</p>
        </div>
        <MenuButton className="pointer-events-auto bg-paper" />
      </div>

      {section && (
        <div className="absolute inset-x-5 bottom-[172px] flex flex-col items-center gap-4 text-center sm:inset-x-auto sm:bottom-10 sm:left-10 sm:w-[270px] sm:items-start sm:text-left">
          <p key={section.id} className="m-0 animate-[dw-fade-up_.35s_ease-out] text-base font-medium leading-normal" aria-hidden="true">
            {section.blurb}
          </p>
          <Link to={section.path} className={`${pill()} pointer-events-auto`}>
            Open {section.label}
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      )}

      <div className="absolute bottom-10 right-10 hidden w-[230px] text-right text-base leading-normal text-ink-2 lg:block [@media(max-height:760px)]:hidden">
        <p className="m-0 transition-opacity duration-500" style={{ opacity: showHint ? 1 : 0 }}>
          {isTouch ? 'Swipe to fly through, or turn the wheel.' : 'Scroll to fly through, or turn the wheel.'}
        </p>
      </div>
    </div>
  );
}
