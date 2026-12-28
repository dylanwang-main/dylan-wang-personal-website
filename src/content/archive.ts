/**
 * ARCHIVE: a numbered list of things I use, used to use, or want to try.
 *   using   = in rotation right now
 *   retired = loved it, moved on (honesty makes the list believable)
 *   want    = haven't tried yet (an "antilibrary")
 *
 * Items marked draft: true are prompts. Replace them with your real picks.
 * Numbers are assigned automatically in the order below, so reorder freely.
 */
import { ArchiveCategory } from './types';

export const ARCHIVE: ArchiveCategory[] = [
  {
    slug: 'gear',
    title: 'Gear',
    blurb: 'What I shoot and edit with. Kept small on purpose.',
    motif: 'viewfinder',
    tone: 'emerald',
    items: [
      { name: 'iPhone 16 Pro Max', oneLiner: 'Films everything. No log, no rig.', status: 'using' },
      { name: 'DJI Mic Mini', oneLiner: 'Small enough that I actually bring it.', status: 'using' },
      { name: 'DaVinci Resolve Studio', oneLiner: 'Where every video gets cut.', status: 'using' },
      { name: 'Sony WH-1000XM4', oneLiner: 'Headphones for editing and the bus.', status: 'using' },
      { name: 'Evolv Kronos', oneLiner: 'Climbing shoes.', status: 'using' },
      { name: 'Fill in: the gear you want next', oneLiner: 'The thing on your wishlist.', status: 'want', draft: true },
    ],
  },
  {
    slug: 'tools',
    title: 'Tools',
    blurb: 'Software that holds my life together.',
    motif: 'notebook',
    tone: 'ivory',
    items: [
      { name: 'Reel Vault', oneLiner: 'Every video idea and every reel worth studying.', status: 'using', link: '/projects/reel-vault' },
      { name: 'Notion', oneLiner: 'Scripts. One blank page per video.', status: 'using' },
      { name: 'ClickUp', oneLiner: 'Three spaces: Academics, Business, Personal.', status: 'using' },
      { name: 'Claude', oneLiner: 'Planning, and building this site with me.', status: 'using' },
      { name: 'Google AI Studio', oneLiner: 'Where the 3D drift on the home page was first prototyped.', status: 'retired' },
      { name: 'WordPress + Elementor', oneLiner: 'What the N10 Dance Studios site runs on.', status: 'using' },
    ],
  },
  {
    slug: 'places',
    title: 'Places',
    blurb: 'Where I have been lately, and how I got there.',
    motif: 'trolley',
    tone: 'ivory',
    items: [
      { name: 'Japan', oneLiner: 'Group trip, summer 2026. Still editing the footage.', status: 'retired', since: '2026' },
      { name: 'Yosemite', oneLiner: 'Hiking with two friends, summer 2026.', status: 'retired', since: '2026' },
      { name: 'UC San Diego', oneLiner: 'Where I spend most days now.', status: 'using', since: '2026' },
      { name: 'The bus and the trolley', oneLiner: 'No car. Learning San Diego one route at a time.', status: 'using' },
      { name: 'Fill in: a place you want to go next', oneLiner: 'And what you would film there.', status: 'want', draft: true },
    ],
  },
  {
    slug: 'clothing',
    title: 'Clothing',
    blurb: 'What I actually wear most weeks.',
    motif: 'arch',
    tone: 'ivory',
    items: [
      { name: 'Fill in: the piece you wear the most', oneLiner: 'Why it never leaves the rotation.', status: 'using', draft: true },
      { name: 'Fill in: a brand you keep coming back to', oneLiner: 'One sentence on why.', status: 'using', draft: true },
      { name: 'Fill in: something you are saving up for', oneLiner: 'The next one.', status: 'want', draft: true },
    ],
  },
  {
    slug: 'fragrance',
    title: 'Fragrance',
    blurb: 'Notes, seasons, and the one that gets compliments.',
    motif: 'sun',
    tone: 'ivory',
    items: [
      { name: 'Fill in: your signature', oneLiner: 'When you wear it, and what it smells like to you.', status: 'using', draft: true },
      { name: 'Fill in: a retired favorite', oneLiner: 'Why you stopped.', status: 'retired', draft: true },
      { name: 'Fill in: a want', oneLiner: 'The one you keep testing at the store.', status: 'want', draft: true },
    ],
  },
  {
    slug: 'watching',
    title: 'Watching',
    blurb: 'Films, shows, and creators I learn from.',
    motif: 'timeline',
    tone: 'emerald',
    items: [
      { name: 'Fill in: a movie you rewatch', oneLiner: 'What you notice every time.', status: 'using', draft: true },
      { name: 'Landen Levine', oneLiner: 'Short documentary style. The creator I study most.', status: 'using' },
      { name: 'Casey Neistat', oneLiner: 'Still the reference for making a day feel like a story.', status: 'using', draft: true },
      { name: 'Fill in: on the list', oneLiner: 'Haven’t watched it yet.', status: 'want', draft: true },
    ],
  },
  {
    slug: 'listening',
    title: 'Listening',
    blurb: 'Albums, artists, and what I edit to.',
    motif: 'record',
    tone: 'emerald',
    items: [
      { name: 'Synthwave and vaporwave', oneLiner: 'For focus.', status: 'using' },
      { name: 'Rap, hip hop, and house', oneLiner: 'For lifting and driving.', status: 'using' },
      { name: 'Fill in: one album or playlist for each', oneLiner: 'Add a link so people can press play.', status: 'using', draft: true },
      { name: 'Fill in: an artist you found this year', oneLiner: 'Where you heard them first.', status: 'using', draft: true },
    ],
  },
  {
    slug: 'reading',
    title: 'Reading',
    blurb: 'Books, newsletters, and Substacks.',
    motif: 'notebook',
    tone: 'ivory',
    items: [
      { name: 'Fill in: a book that changed how you work', oneLiner: 'The one idea you kept.', status: 'retired', draft: true },
      { name: 'Fill in: a newsletter you actually open', oneLiner: 'Why it earns the open.', status: 'using', draft: true },
      { name: 'Fill in: to read', oneLiner: 'Sitting on the desk.', status: 'want', draft: true },
    ],
  },
];

export interface NumberedArchiveItem {
  n: number;
  code: string;
  category: ArchiveCategory;
  item: ArchiveCategory['items'][number];
}

/** Flattens the archive into one numbered list (001, 002, ...). */
export function numberedArchive(): NumberedArchiveItem[] {
  let n = 0;
  return ARCHIVE.flatMap((category) =>
    category.items.map((item) => {
      n += 1;
      return { n, code: String(n).padStart(3, '0'), category, item };
    })
  );
}

export const archiveBySlug = (slug: string) => ARCHIVE.find((c) => c.slug === slug);

export const STATUS_LABEL = { using: 'Using', retired: 'Retired', want: 'Want' } as const;
