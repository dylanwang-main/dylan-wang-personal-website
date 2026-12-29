/**
 * CHANGELOG: one line per meaningful change. Newest first.
 * It doubles as proof the site is alive.
 */
import { ChangelogEntry } from './types';

export const CHANGELOG: ChangelogEntry[] = [
  {
    date: '2026-12-28',
    version: '0.9.1',
    title: 'A logo, for now',
    notes: ['The name has a photo tucked in the middle, like a still from the intro.'],
  },
  {
    date: '2026-12-28',
    version: '0.9',
    title: 'An entrance',
    notes: [
      'The site has an opening now. It loads everything while it plays, and any scroll or tap skips it.',
      'It always starts on About.',
      'Scrolling fast is smoother, and going back to the home page is instant.',
    ],
  },
  {
    date: '2026-12-28',
    version: '0.8.1',
    title: 'Better links',
    notes: ['LinkedIn and GitHub are in the footer and the menu now.'],
  },
  {
    date: '2026-12-28',
    version: '0.8',
    title: 'Six sections that make sense',
    notes: [
      'New section: Life. Trips, climbing, San Diego, and the cat. Almost all photos.',
      'Work and Projects are one section now, with a filter.',
      'Content comes first, and the gear list is finally right.',
    ],
  },
  {
    date: '2026-12-28',
    version: '0.7',
    title: 'Something hidden',
    notes: ['There is an Easter egg on the home page now. No hints here.'],
  },
  {
    date: '2026-12-27',
    version: '0.6.1',
    title: 'Small fixes',
    notes: [
      'Lab is now called Projects.',
      'On the home page, only photos in the section you are in react to the cursor.',
    ],
  },
  {
    date: '2026-12-27',
    version: '0.6',
    title: 'The pages wake up',
    notes: [
      'Images on every page now bend as you scroll, like the ones on the home page.',
      'Titles rise letter by letter, and pictures uncover and draw themselves in.',
      'Now shows the sun or moon over San Diego at the current time.',
      'About has a story line that draws as you scroll. Lab shows how far along each thing is.',
      'Every page ends with my name, as wide as the screen.',
    ],
  },
  {
    date: '2026-12-27',
    version: '0.5',
    title: 'Endless',
    notes: [
      'The home page loops forever in both directions and stops wherever you do.',
      'The wheel is gone. The name of the section you are in sits at the bottom, and opens it.',
    ],
  },
  {
    date: '2026-12-27',
    version: '0.4',
    title: 'Still at rest, alive on scroll',
    notes: [
      'Photos hold almost perfectly still, then curve gently as you scroll and settle flat.',
      'Every section on the home page is now a composed arrangement instead of a scatter.',
      'Titles wait until a photo has settled before they appear.',
      'Project pages lead with a column of large images.',
    ],
  },
  {
    date: '2026-12-27',
    version: '0.3',
    title: 'Quieter',
    notes: [
      'Cream background, green in the lead, orange only as a small accent.',
      'Pictures first. Most of the text moved inside the pages it belongs to.',
      'Calmer 3D drift, and abstract placeholders instead of cartoons.',
    ],
  },
  {
    date: '2026-12-27',
    version: '0.2',
    title: 'New look, same drift',
    notes: [
      'Everything now follows one brand system: Deep Emerald, Warm Ivory, Burnt Orange, Anton, and Geist.',
      'On the home page, each section is a giant word you fly through, with its cards floating in front.',
      'A clear button on the home page opens the section you are in, so the wheel is no longer the only way in.',
      'Every page got a new layout, and the menu, filters, and footer were rebuilt.',
      'Placeholder art redrawn as flat posters in the brand colors.',
    ],
  },
  {
    date: '2026-11-15',
    version: '0.1',
    title: 'Every section gets a real page',
    notes: [
      'Work, Content, Lab, Archive, About, and Now pages, plus this changelog.',
      'The wheel now opens sections, and every floating card opens its own page.',
      'Placeholder art that is drawn about each topic, until the real photos go in.',
      'Index menu (press / or ⌘K), paper grain, and a reduced-motion version of the home page.',
    ],
  },
  {
    date: '2026-10-24',
    version: '0.0.2',
    title: 'The wheel learns to count',
    notes: [
      'Moved the wheel to the bottom edge, clipped like the reference site.',
      'One scroll now moves exactly one section. Trackpad momentum no longer skips ahead.',
      'One cursor instead of two.',
    ],
  },
  {
    date: '2026-10-24',
    version: '0.0.1',
    title: 'First prototype',
    notes: [
      'Floating 3D photo drift on a cream background, prototyped in Google AI Studio.',
      'A feel tuner with sliders for spread, depth, tilt, and drift speed.',
    ],
  },
];
