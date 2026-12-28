/**
 * PROJECTS: client work and my own builds, in one place.
 * Start each one with the question or the point (`hook`), then tell the story in `body`.
 *
 * `stage` shows how far along my own things are:
 *   seedling  = just an idea or a first sketch
 *   growing   = actively working on it
 *   evergreen = done, or done enough that I use it every day
 *   paused    = parked, maybe coming back
 */
import { ProjectItem } from './types';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'parksmart',
    title: 'ParkSmart',
    kind: 'mine',
    stage: 'evergreen',
    hook: 'A parking project for UC San Diego. It won first place at DinoCage.',
    inDrift: true,
    cover: { alt: 'Placeholder art: parking lines from above', motif: 'court', tone: 'emerald', aspect: 0.8 },
    body: [
      {
        type: 'p',
        text: 'I worked on ParkSmart with DS3, the data science student society at UCSD. In December 2026 it took first place at DinoCage.',
      },
      { type: 'h', text: 'What I did' },
      { type: 'p', draft: true, text: 'Fill in: your part of it, and who you built it with.' },
      { type: 'h', text: 'What surprised me' },
      { type: 'p', draft: true, text: 'Fill in: one thing you learned about campus parking that nobody would guess.' },
    ],
  },
  {
    slug: 'n10-dance-studios',
    title: 'N10 Dance Studios',
    kind: 'client',
    stage: 'growing',
    hook: 'What does a small studio need from its website? Mostly that the schedule is right and the homepage feels like the room.',
    inDrift: true,
    cover: { alt: 'Placeholder art: a dancer mid-turn', motif: 'dancer', tone: 'ivory', aspect: 0.8 },
    links: [{ label: 'n10dancestudios.com', href: 'https://n10dancestudios.com' }],
    body: [
      {
        type: 'p',
        text: "I keep the N10 Dance Studios website up to date. It's a WordPress site built in Elementor. Most of the work is small and constant: swapping the homepage background video, updating the class schedule, and turning feedback from the studio into changes.",
      },
      { type: 'h', text: 'What the job actually is' },
      {
        type: 'list',
        items: [
          'Homepage background video: picking the clip, compressing it so the page still loads fast, and making sure it looks right on phones.',
          "Class schedule: the page people check most, so it's the one that can never be wrong.",
          'Change requests: a message comes in, I make the change, I send a screenshot back.',
        ],
      },
      { type: 'h', text: 'What I learned' },
      {
        type: 'p',
        draft: true,
        text: 'Write this in your own words. A starting point: the most valuable thing on a small business site is usually the most boring thing on it.',
      },
      {
        type: 'media',
        media: [
          { alt: 'Placeholder: schedule page', motif: 'grid', tone: 'emerald', aspect: 1.5, caption: 'Class schedule page, before and after' },
          { alt: 'Placeholder: homepage video', motif: 'dancer', tone: 'emerald', aspect: 1.5, caption: 'Homepage background loop' },
        ],
      },
    ],
  },
  {
    slug: 'ai-video-editor',
    title: 'AI video editor',
    kind: 'mine',
    stage: 'seedling',
    hook: 'Can I write an edit down in plain words and have AI cut the reel?',
    inDrift: true,
    cover: { alt: 'Placeholder art: clips on a timeline', motif: 'timeline', tone: 'emerald', aspect: 0.8 },
    body: [
      {
        type: 'p',
        text: "I'm setting up Claude to edit my reels inside DaVinci Resolve. I write a brief, it plans the cut, and I leave notes by timestamp until it's right. It's built, but I haven't run a full video through it yet.",
      },
      { type: 'h', text: 'The rules I gave it' },
      {
        type: 'list',
        items: ['Plan first. No cutting until I approve the brief.', 'Never write my hooks or my lines.', 'Never touch the original footage. Copies only.'],
      },
      { type: 'p', draft: true, text: 'Fill in: how the first real edit went.' },
    ],
  },
  {
    slug: 'this-website',
    title: 'This website',
    kind: 'mine',
    stage: 'growing',
    hook: 'A personal site that feels like a room, not a résumé.',
    inDrift: true,
    cover: { alt: 'Placeholder art: tilted cards floating in space', motif: 'grid', tone: 'ivory', aspect: 0.8 },
    links: [
      { label: 'How it’s made', href: '/colophon' },
      { label: 'Changelog', href: '/changelog' },
    ],
    body: [
      {
        type: 'p',
        text: 'It started from two sites I love: a friend’s personal archive and a photographer’s floating gallery. I prototyped the 3D drift in Google AI Studio, then rebuilt it properly with Claude.',
      },
      {
        type: 'p',
        text: 'The menu took the most tries. It was a wheel, then a quieter wheel, and now there is no wheel at all. You just keep scrolling.',
      },
      { type: 'p', text: 'There is also something hidden on the home page.' },
    ],
  },
  {
    slug: 'hook-tracker',
    title: 'Hook tracker',
    kind: 'mine',
    stage: 'growing',
    hook: 'Logging every reel’s hook and how it did, to find out what actually holds people.',
    inDrift: true,
    cover: { alt: 'Placeholder art: a retention bar chart', motif: 'bars', tone: 'ivory', aspect: 0.8 },
    body: [
      { type: 'p', text: 'Each reel gets a row: the hook, the topic, and how it performed.' },
      {
        type: 'p',
        text: 'The biggest finding so far is that views were not my problem. Profile visits were. People watched and then left. So now I track two things separately: did the hook hold, and did anyone come back for more.',
      },
    ],
  },
  {
    slug: 'sites-that-catch-the-click',
    title: 'Sites that catch the click',
    kind: 'mine',
    stage: 'growing',
    hook: 'If someone likes a reel, where do they go next? I build the page that answers that.',
    cover: { alt: 'Placeholder art: a browser window', motif: 'browser', tone: 'emerald', aspect: 0.8 },
    body: [
      {
        type: 'p',
        text: "Views don't do much on their own. The step after the view does: the profile visit, the link tap, the page that makes someone message you. I've been building simple websites that do that one job for my own content.",
      },
      { type: 'p', draft: true, text: 'Fill in: what each site is for, what worked, and what you cut.' },
    ],
  },
  {
    slug: 'reel-vault',
    title: 'Reel Vault',
    kind: 'mine',
    stage: 'evergreen',
    hook: 'One place for every video idea I have and every reel worth studying.',
    cover: { alt: 'Placeholder art: a notebook', motif: 'notebook', tone: 'ivory', aspect: 0.8 },
    body: [
      {
        type: 'p',
        text: 'When I see a reel worth learning from, I save it to the vault. It gets a short summary and a category, so I can find it when I sit down to make something. That way I can look for ideas without opening the feed.',
      },
    ],
  },
  {
    slug: 'huddle',
    title: 'Huddle',
    kind: 'mine',
    stage: 'seedling',
    hook: 'An iOS app for planning hangouts, because the group chat is where plans go to die.',
    cover: { alt: 'Placeholder art: a sketch', motif: 'plate', tone: 'emerald', aspect: 0.8 },
    body: [
      { type: 'p', text: 'One place to pick a time and a spot with friends, without fifty messages. Still just an idea, planned in SwiftUI.' },
    ],
  },
];

export const projectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export const STAGE_LABEL: Record<ProjectItem['stage'], string> = {
  seedling: 'Just started',
  growing: 'In progress',
  evergreen: 'Done',
  paused: 'Paused',
};

export const PROJECT_KIND_LABEL: Record<ProjectItem['kind'], string> = {
  mine: 'My own',
  client: 'Client work',
};
