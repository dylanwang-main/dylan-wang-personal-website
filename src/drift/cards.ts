/**
 * Builds the floating cards from the content files, and lays them out in 3D.
 * Anything with inDrift: true shows up automatically.
 */
import { ARCHIVE } from '../content/archive';
import { CONTENT } from '../content/content';
import { PROJECTS } from '../content/projects';
import { SECTIONS } from '../content/site';
import type { Media, SectionId } from '../content/types';
import { LIFE } from '../content/life';
import type { DriftConfig } from './config';

export interface DriftCard {
  id: string;
  title: string;
  section: SectionId;
  href: string;
  media: Media;
}

const ARCHIVE_IN_DRIFT = ['gear', 'listening', 'places', 'watching'];

export function buildDriftCards(): DriftCard[] {
  const cards: DriftCard[] = [
    ...CONTENT.filter((c) => c.inDrift).map((c) => ({
      id: `content-${c.slug}`,
      title: c.title,
      section: 'content' as const,
      href: `/content/${c.slug}`,
      media: c.cover,
    })),
    ...PROJECTS.filter((l) => l.inDrift).map((l) => ({
      id: `project-${l.slug}`,
      title: l.title,
      section: 'projects' as const,
      href: `/projects/${l.slug}`,
      media: l.cover,
    })),
    ...LIFE.filter((l) => l.inDrift).map((l) => ({
      id: `life-${l.slug}`,
      title: l.title,
      section: 'life' as const,
      href: `/life/${l.slug}`,
      media: { ...l.cover, aspect: 0.8 },
    })),
    ...ARCHIVE.filter((a) => ARCHIVE_IN_DRIFT.includes(a.slug)).map((a) => ({
      id: `archive-${a.slug}`,
      title: a.title,
      section: 'archive' as const,
      href: `/archive#${a.slug}`,
      media: { alt: `Archive: ${a.title}`, motif: a.motif, tone: a.tone, aspect: 0.8 } as Media,
    })),
    {
      id: 'about-door',
      title: 'Hi, I’m Dylan',
      section: 'about',
      href: '/about',
      media: { alt: 'About: the front door', motif: 'arch', tone: 'emerald', aspect: 0.8 },
    },
    {
      id: 'about-story',
      title: 'The story so far',
      section: 'about',
      href: '/about#story',
      media: { alt: 'About: the story so far', motif: 'waves', tone: 'ivory', aspect: 0.8 },
    },
    {
      id: 'about-hello',
      title: 'Say hi',
      section: 'about',
      href: '/about#hello',
      media: { alt: 'About: say hi', motif: 'sun', tone: 'emerald', aspect: 0.8 },
    },
    {
      id: 'now-trolley',
      title: 'Learning San Diego by trolley',
      section: 'now',
      href: '/now',
      media: { alt: 'Now: trolley', motif: 'trolley', tone: 'emerald', aspect: 0.8 },
    },
    {
      id: 'now-sun',
      title: 'What I’m doing now',
      section: 'now',
      href: '/now',
      media: { alt: 'Now: sunset', motif: 'sun', tone: 'ivory', aspect: 0.8 },
    },
  ];
  return cards;
}

export interface PlacedCard {
  card: DriftCard;
  x: number;
  y: number;
  z: number;
  rotY: number;
  rotZ: number;
  width: number;
  height: number;
  phase: number;
  /** Place in the room, which is also the order cards appear in */
  order: number;
}

export const bandCenter = (sectionIndex: number, cfg: DriftConfig) => -sectionIndex * cfg.bandSpacing;

/**
 * Hand-set places in a room. x and y run from -1 to 1 across the screen, w is a
 * share of the screen height. Slots past x = 1 are cropped by the edge on purpose.
 * Side cards are bigger and turn inward, as if you're standing inside a curve.
 */
interface Slot {
  x: number;
  y: number;
  w: number;
  turn: number;
  tilt: number;
}
const THREE_UP: Slot[] = [
  { x: -0.56, y: 0.02, w: 0.36, turn: 8, tilt: 0.8 },
  { x: 0.03, y: 0.33, w: 0.27, turn: 0, tilt: -0.6 },
  { x: 0.6, y: -0.1, w: 0.36, turn: -8, tilt: -1 },
  { x: 1.12, y: 0.32, w: 0.28, turn: -10, tilt: 1.2 },
  { x: -1.1, y: -0.62, w: 0.26, turn: 10, tilt: -1.2 },
];
const TWO_UP: Slot[] = [
  { x: -0.34, y: 0.1, w: 0.4, turn: 6, tilt: 0.6 },
  { x: 0.42, y: 0.26, w: 0.29, turn: -7, tilt: -0.8 },
];
const PHONE: Slot[] = [
  { x: -0.1, y: 0.26, w: 0.33, turn: 3, tilt: 0.6 },
  { x: 0.86, y: -0.41, w: 0.19, turn: -6, tilt: -1 },
  { x: -0.84, y: -0.46, w: 0.17, turn: 6, tilt: 1 },
];

/** Cards that don't get a slot simply stay on their section's page. */
export function layoutCards(cards: DriftCard[], cfg: DriftConfig, aspect: number): PlacedCard[] {
  const halfH = Math.tan((cfg.cameraFov * Math.PI) / 360) * cfg.focusDistance;
  const halfW = halfH * aspect;
  const phone = aspect < 0.9;
  // Keep gaps between cards on narrower windows
  const fit = phone ? Math.min(1, aspect / 0.46) : Math.min(1, aspect / 1.6);
  const rad = Math.PI / 180;

  return SECTIONS.flatMap((section, si) => {
    const group = cards.filter((c) => c.section === section.id);
    const slots = phone ? PHONE : group.length < 3 ? TWO_UP : THREE_UP;
    return group.slice(0, slots.length).map((card, i) => {
      const s = slots[i];
      const width = s.w * 2 * halfH * fit * cfg.cardScale;
      return {
        card,
        x: s.x * halfW,
        y: s.y * halfH,
        z: bandCenter(si, cfg),
        rotY: s.turn * rad * cfg.tiltVariance,
        rotZ: s.tilt * rad * cfg.tiltVariance,
        width,
        height: width / (card.media.aspect ?? 0.8),
        phase: i * 2.1 + si,
        order: i,
      };
    });
  });
}
