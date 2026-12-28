/**
 * Routes. The home page (3D drift) is lazy-loaded; everything else is plain pages.
 */
import { motion } from 'motion/react';
import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { IndexMenu } from './components/IndexMenu';
import { Intro } from './components/Intro';
import { PageShell } from './components/PageShell';
import { AboutPage } from './pages/AboutPage';
import { ArchivePage } from './pages/ArchivePage';
import { ContentDetail, ContentPage } from './pages/ContentPages';
import { LifeDetail, LifePage } from './pages/LifePages';
import { ProjectDetail, ProjectsPage } from './pages/ProjectsPage';
import { ChangelogPage, NotFound } from './pages/MetaPages';
import { NowPage } from './pages/NowPage';
import { useReducedMotion } from './lib/hooks';
import { matchPath, navigate, usePath } from './router';

const loadHome = () => import('./drift/DriftHome');
const DriftHome = lazy(loadHome);

function Page({ path }: { path: string }) {
  let m: Record<string, string> | null;
  if (path === '/content') return <ContentPage />;
  if ((m = matchPath('/content/:slug', path))) return <ContentDetail slug={m.slug} />;
  if (path === '/projects') return <ProjectsPage />;
  if ((m = matchPath('/projects/:slug', path))) return <ProjectDetail slug={m.slug} />;
  if (path === '/life') return <LifePage />;
  if ((m = matchPath('/life/:slug', path))) return <LifeDetail slug={m.slug} />;
  if (path === '/archive') return <ArchivePage />;
  if (path === '/about') return <AboutPage />;
  if (path === '/now') return <NowPage />;
  if (path === '/changelog') return <ChangelogPage />;
  return <NotFound />;
}

/** Old or alternate URLs that should land somewhere useful */
const REDIRECTS: Record<string, string> = {
  '/uses': '/archive#gear',
  '/lab': '/projects',
  '/colophon': '/projects/this-website',
  '/work': '/projects',
  '/work/n10-dance-studios': '/projects/n10-dance-studios',
  '/work/client-funnel-sites': '/projects/sites-that-catch-the-click',
  '/content/japan-summer-2026': '/life/japan',
  '/content/yosemite': '/life/yosemite',
  '/videos': '/content',
  '/contact': '/about#hello',
};

function Splash() {
  return <div className="fixed inset-0 bg-paper" />;
}

export default function App() {
  const path = usePath();
  const lastPath = useRef(path);
  const reduced = useReducedMotion();
  const home = path === '/';
  const firstPath = useRef(path);
  // The opening plays when the site is loaded on the home page, not when you walk back to it
  const [intro] = useState(home && !reduced);
  const [homeOpened, setHomeOpened] = useState(home);
  if (home && !homeOpened) setHomeOpened(true);

  // Started on another page: fetch the 3D code in the background so home opens quickly
  useEffect(() => {
    if (home) return;
    const t = window.setTimeout(() => void loadHome().catch(() => {}), 2500);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce', reduced);
  }, [reduced]);

  /** Move keyboard and screen-reader focus to the new page's title */
  const onPage = () => {
    if (lastPath.current === path) return;
    lastPath.current = path;
    document.querySelector<HTMLElement>('main h1')?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (REDIRECTS[path]) navigate(REDIRECTS[path] + (REDIRECTS[path].includes('#') ? '' : window.location.hash), { replace: true });
  }, [path]);

  // Scroll to #hash targets on first load
  useEffect(() => {
    if (window.location.hash) {
      const id = decodeURIComponent(window.location.hash.slice(1));
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    }
  }, []);

  return (
    <>
      <IndexMenu />
      {intro && <Intro />}
      {/* Once opened, home stays alive underneath, so going back is instant */}
      {homeOpened && (
        <div className={reduced ? '' : `home-layer ${home ? '' : 'is-behind'}`} hidden={reduced && !home}>
          <Suspense fallback={<Splash />}>
            <DriftHome shown={home} />
          </Suspense>
        </div>
      )}
      {!home && (
        <motion.div
          className="relative z-10"
          initial={firstPath.current === path ? false : { opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.22 } }}
          onAnimationStart={onPage}
        >
          <PageShell path={path} onPage={onPage}>
            <Page path={path} />
          </PageShell>
        </motion.div>
      )}
    </>
  );
}
