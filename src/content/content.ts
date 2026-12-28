/**
 * CONTENT: the videos I make. Trips and photo sets live in life.ts.
 * To use a real clip: export a short muted loop (5 to 8 s, 720p, mp4) into
 * /public/media and set cover.src + cover.kind = 'video' + cover.poster.
 * Link to the original post instead of embedding Instagram (embeds are slow and noisy).
 */
import { ContentItem } from './types';

export const CONTENT: ContentItem[] = [
  {
    slug: 'the-million-view-one',
    title: 'The one that hit 1.1 million',
    kind: 'reel',
    summary: 'One reel went further than everything else I have made. Here is what I think happened.',
    inDrift: true,
    draft: true,
    cover: { alt: 'Placeholder art: a rising bar chart', motif: 'bars', tone: 'emerald', aspect: 0.8 },
    links: [{ label: 'My Instagram', href: 'https://instagram.com/dylanwang.main' }],
    body: [
      { type: 'p', draft: true, text: 'Fill in: which reel it was, and link straight to it.' },
      { type: 'p', draft: true, text: 'Fill in: the first line, and why you think it held people.' },
      { type: 'p', draft: true, text: 'Fill in: what happened to the account afterward, honestly.' },
    ],
  },
  {
    slug: 'flop-and-hit',
    title: 'A flop next to a hit',
    kind: 'reel',
    summary: 'Same person, same phone. One reel died and one reached about 127 thousand people.',
    inDrift: true,
    draft: true,
    cover: { alt: 'Placeholder art: two halves', motif: 'browser', tone: 'ivory', aspect: 0.8 },
    body: [{ type: 'p', draft: true, text: 'Fill in: both reels side by side, and the one difference you would bet on.' }],
  },
  {
    slug: 'then-and-now',
    title: 'Then and now',
    kind: 'series',
    summary: 'My first posts next to what I make today. It is supposed to be a little embarrassing.',
    inDrift: true,
    draft: true,
    cover: { alt: 'Placeholder art: an arch inside an arch', motif: 'arch', tone: 'emerald', aspect: 0.8 },
    body: [{ type: 'p', draft: true, text: 'Fill in: a screenshot of your early profile, one of today, and what changed in between.' }],
  },
  {
    slug: 'hook-tests',
    title: 'Same video, different first second',
    kind: 'reel',
    summary: 'I test a different hook on almost every reel and keep track of which ones hold people.',
    inDrift: true,
    cover: {
      alt: 'Placeholder art: a bar chart of retention',
      motif: 'bars',
      tone: 'ivory',
      aspect: 0.8,
    },
    links: [{ label: 'See the reels', href: 'https://instagram.com/dylanwang.main' }],
    body: [
      {
        type: 'p',
        text: "The first second decides almost everything, so I treat it like an experiment. Different opening line, different first frame, same idea underneath. Then I log what happened.",
      },
      {
        type: 'p',
        text: 'The data side of this lives in Projects, where I write up what I am finding. Short version so far: getting people to watch is one problem, getting them to tap my profile after is a different one.',
      },
      { type: 'note', text: 'See the write-up: Projects, Hook tracker' },
    ],
  },
  {
    slug: 'eating-san-diego',
    title: 'Eating my way around San Diego',
    kind: 'reel',
    summary: 'Restaurant visits through TryNearby, about once a week, posted to Instagram and TikTok.',
    inDrift: true,
    cover: {
      alt: 'Placeholder art: a plate from above',
      motif: 'plate',
      tone: 'emerald',
      aspect: 0.8,
    },
    links: [
      { label: 'Instagram', href: 'https://instagram.com/dylanwang.main' },
      { label: 'TikTok', href: 'https://www.tiktok.com/@dylanwang_main' },
    ],
    body: [
      {
        type: 'p',
        text: "I signed up as a creator with TryNearby. Restaurants host me, I post about the visit. I'm keeping it to about one a week so it stays fun and doesn't eat my whole quarter.",
      },
      {
        type: 'p',
        text: "I don't have a car, so every place on this list is somewhere I got to by bus or trolley. That's half the fun.",
      },
      { type: 'list', draft: true, items: ['Fill in: restaurant, neighborhood, what to order'] },
    ],
  },
  {
    slug: 'ugc',
    title: 'UGC',
    kind: 'ugc',
    summary: 'Videos I make for brands. I finished my first paid deal in December 2026.',
    inDrift: true,
    cover: { alt: 'Placeholder art: a product on a table', motif: 'cup', tone: 'emerald', aspect: 0.8 },
    links: [{ label: 'Work with me', href: 'https://instagram.com/dylanwang.main' }],
    body: [
      {
        type: 'p',
        text: 'UGC taught me that a follower count matters less than the quality of the video. A brand mostly wants a clip that feels like a real person actually uses the thing.',
      },
      { type: 'p', draft: true, text: 'Fill in: two or three finished pieces. The brand, what you did, one honest result.' },
    ],
  },
  {
    slug: 'how-i-shoot',
    title: 'How I shoot',
    kind: 'bts',
    summary: 'A phone, a tiny mic, and DaVinci Resolve. I film, edit, and post everything myself.',
    cover: { alt: 'Placeholder art: a lens', motif: 'viewfinder', tone: 'ivory', aspect: 0.8 },
    links: [{ label: 'See the gear', href: '/archive#gear' }],
    body: [
      {
        type: 'p',
        text: 'I film on an iPhone 16 Pro Max with a DJI Mic Mini, then cut everything in DaVinci Resolve Studio. I keep the setup small so I actually carry it.',
      },
      {
        type: 'p',
        text: 'I write the hook and the script myself before I film. If the first few seconds don’t work, nothing after them matters.',
      },
    ],
  },
];

export const contentBySlug = (slug: string) => CONTENT.find((c) => c.slug === slug);

export const CONTENT_KIND_LABEL: Record<ContentItem['kind'], string> = {
  series: 'Series',
  reel: 'Reels',
  ugc: 'UGC',
  bts: 'Behind the scenes',
};
