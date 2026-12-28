/**
 * ============================================================================
 * SITE SETTINGS. Start here.
 * ============================================================================
 * Everything personal lives in /src/content. Edit the text, swap media, ship.
 *
 * Draft markers: anything with `draft: true` gets a dashed orange underline and a
 * small "draft" tag while `showDraftMarkers` is true. That's your to-do list
 * of copy to rewrite in your own words. Flip it to false before launch.
 */
import { SectionId } from './types';

export const site = {
  name: 'Dylan Wang',
  shortName: 'dylan',
  /** Shown in the bottom-left corner and the footer */
  location: 'San Diego, CA',
  /** Plain-language one-liner used on the home page and in search results */
  oneLiner:
    "I make short videos, study data science at UC San Diego, and keep a running list of things I'm into.",
  /** Leave empty to hide email everywhere. Instagram DMs work as the default contact. */
  email: '',
  socials: [
    { label: 'Instagram', handle: '@dylanwang.main', href: 'https://instagram.com/dylanwang.main' },
    { label: 'TikTok', handle: '@dylanwang_main', href: 'https://www.tiktok.com/@dylanwang_main' },
    { label: 'YouTube', handle: '@dylanwang_main', href: 'https://www.youtube.com/@dylanwang_main' },
    { label: 'LinkedIn', handle: 'dylanzhwang', href: 'https://www.linkedin.com/in/dylanzhwang' },
    { label: 'GitHub', handle: 'dylanwang-main', href: 'https://github.com/dylanwang-main' },
  ],
  /** Set when the site has its real domain (used for sitemap and social cards) */
  url: 'https://dylan-wang-personal-website.vercel.app',
  showDraftMarkers: true,
};

export interface SectionDef {
  id: SectionId;
  label: string;
  path: string;
  blurb: string;
}

/** The six stops on the home page, in order. The site opens on the first one. */
export const SECTIONS: SectionDef[] = [
  {
    id: 'about',
    label: 'About',
    path: '/about',
    blurb: 'Where I came from, what I care about, how to reach me.',
  },
  {
    id: 'content',
    label: 'Content',
    path: '/content',
    blurb: 'The videos I make, and the stories behind them.',
  },
  {
    id: 'projects',
    label: 'Projects',
    path: '/projects',
    blurb: 'Client work and my own builds. Some shipped, some still half-built.',
  },
  {
    id: 'life',
    label: 'Life',
    path: '/life',
    blurb: 'Trips, climbing, San Diego, the cat. Mostly photos.',
  },
  {
    id: 'archive',
    label: 'Archive',
    path: '/archive',
    blurb: 'A numbered list of things I use, used to use, or want to try.',
  },
  {
    id: 'now',
    label: 'Now',
    path: '/now',
    blurb: "What I'd tell a friend I hadn't seen in a year.",
  },
];

export const sectionById = (id: SectionId) => SECTIONS.find((s) => s.id === id)!;
