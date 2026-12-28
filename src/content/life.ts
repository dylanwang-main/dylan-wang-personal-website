/**
 * LIFE: almost all photos, almost no words.
 * Each set is a cover plus as many `photos` as you want. Keep `line` to one sentence.
 * Drop files in /public/media and set `src`. See public/media/README.md.
 */
import { LifeSet } from './types';

export const LIFE: LifeSet[] = [
  {
    slug: 'japan',
    title: 'Japan',
    when: 'Summer 2026',
    line: 'A group trip, and a hard drive of footage I am still cutting down.',
    inDrift: true,
    cover: { alt: 'Placeholder art: a torii gate at dusk', motif: 'torii', tone: 'ivory', aspect: 0.8 },
    photos: [
      { alt: 'Placeholder: a street at night', motif: 'arch', tone: 'emerald', aspect: 1.4 },
      { alt: 'Placeholder: a train window', motif: 'waves', tone: 'ivory', aspect: 1.4 },
      { alt: 'Placeholder: a shrine', motif: 'torii', tone: 'emerald', aspect: 0.8 },
    ],
  },
  {
    slug: 'yosemite',
    title: 'Yosemite',
    when: 'Summer 2026',
    line: 'Hiking with two friends. Slow, a little tired, very happy.',
    inDrift: true,
    cover: { alt: 'Placeholder art: granite ridges', motif: 'mountains', tone: 'emerald', aspect: 1.25 },
    photos: [
      { alt: 'Placeholder: the trail', motif: 'mountains', tone: 'ivory', aspect: 1.4 },
      { alt: 'Placeholder: the view', motif: 'sun', tone: 'emerald', aspect: 1.4 },
    ],
  },
  {
    slug: 'climbing',
    title: 'Climbing',
    when: 'Most Saturdays',
    line: 'Falling off the same wall until I don’t.',
    draft: true,
    inDrift: true,
    cover: { alt: 'Placeholder art: holds on a climbing wall', motif: 'holds', tone: 'emerald', aspect: 0.7 },
    photos: [{ alt: 'Placeholder: the wall', motif: 'holds', tone: 'ivory', aspect: 1.4 }],
  },
  {
    slug: 'san-diego',
    title: 'San Diego',
    when: 'Since fall 2026',
    line: 'No car, so I am learning it one bus and trolley ride at a time.',
    inDrift: true,
    cover: { alt: 'Placeholder art: a trolley line', motif: 'trolley', tone: 'ivory', aspect: 0.95 },
    photos: [
      { alt: 'Placeholder: the coast', motif: 'sun', tone: 'ivory', aspect: 1.4 },
      { alt: 'Placeholder: campus', motif: 'arch', tone: 'ivory', aspect: 0.8 },
    ],
  },
  {
    slug: 'the-cat',
    title: 'The cat',
    when: 'Always',
    line: 'Fill in: the cat’s name, and one thing you should know about them.',
    draft: true,
    inDrift: true,
    cover: { alt: 'Placeholder art: a curled-up shape', motif: 'curl', tone: 'emerald', aspect: 1.1 },
    photos: [],
  },
  {
    slug: 'big-bear',
    title: 'Big Bear',
    when: 'Winter',
    line: 'Fill in: one line about the trip, once the photos are in.',
    draft: true,
    cover: { alt: 'Placeholder art: a snowy slope', motif: 'mountains', tone: 'ivory', aspect: 0.8 },
    photos: [],
  },
];

export const lifeBySlug = (slug: string) => LIFE.find((l) => l.slug === slug);
