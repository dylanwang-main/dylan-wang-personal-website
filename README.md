# dylan-wang-personal-website

The personal one. Not the résumé. Pictures floating in 3D on cream, looping forever as you scroll, and pages for About, Content, Projects, Life, Archive, and Now.

## Run it

```bash
bun install      # or npm install
bun run dev      # http://localhost:3000
bun run build    # type-checks, then builds to dist/
bun run preview  # serves the production build on :4173
```

## Edit your stuff

Everything personal lives in `src/content/`. You should almost never need to touch components.

| File | What's in it |
| --- | --- |
| `site.ts` | Name, one-line intro, socials, email, the six sections, draft markers on/off |
| `content.ts` | The videos, and the stories behind them |
| `projects.ts` | Client work and your own builds (`kind`). Each starts with a one-line `hook` |
| `life.ts` | Photo sets: trips, climbing, San Diego, the cat. One sentence each |
| `archive.ts` | The numbered shelf. Status: using, retired, want. Numbers are assigned automatically |
| `now.ts` | The /now page and the "currently" line on the home page. Update monthly |
| `about.ts` | Origin story, chapters, house rules, the quiet "working on something?" line |
| `changelog.ts` | One entry per meaningful change |

### Draft markers

Anything marked `draft: true` (and every "Fill in:" prompt) shows a dashed orange underline and a small **draft** tag. That's the list of copy to rewrite in your own words. Set `showDraftMarkers: false` in `site.ts` before launch.

### Real photos and clips

Every card shows a quiet abstract placeholder until you give it a real file. Drop files in `public/media/` and set `src` on the media object. See `public/media/README.md`.

### Add something to the drift

Set `inDrift: true` on a Content, Projects, or Life entry. It shows up in that section's room automatically. Archive, About, and Now cards are listed in `src/drift/cards.ts`.

## How the home page works

- Each section is a **room**, a depth band in 3D space. A fresh load opens on About, and after Now it loops back around.
- The word at the bottom names the room you are in and opens it. Arrow keys step one room at a time.
- Scrolling has no snapping: it stops where you stop. Photos bend with speed and lie flat at rest (`bendAmount` in `src/drift/config.ts`).
- Each room shows up to 5 cards on desktop and 3 on phones, in hand-set spots (`src/drift/cards.ts`). The rest live on the section page.
- Click or press Enter on the active section to open its page. Click any card to open its page.
- `/` or `⌘K` opens the full menu (also the main nav on phones).
- Reduced motion (OS setting, or `?motion=reduce`) shows a calm, still grid instead.
- Tune the feel in `src/drift/config.ts`.

## The opening

`src/components/Intro.tsx` plays on every full load of the home page. It doubles as the loading screen: `src/drift/textures.ts` puts every photo on the graphics card before the window opens. Any scroll, tap, or key skips it, and it gives up waiting after 6 seconds. The flight length is `flySec` in `src/drift/config.ts`. Reduced motion never sees it.

The home scene stays alive (paused) behind the other pages, so going back is instant.

## The Easter egg

Scroll the home page really fast and keep it up for about a second. Settings are under `FAST LANE` in `src/drift/config.ts`. Reduced motion never sees it.

## Motion on the inner pages

- `src/lib/bend.ts` bows images with scroll speed. `MAX_BOW` sets how far.
- `src/components/Rise.tsx` has the letter-by-letter titles. `src/components/Sky.tsx` is the San Diego sky on Now.
- Reveals, underlines, and the "step back" hover are plain CSS in `src/index.css`.
- Reduced motion turns all of it off.

## Brand

Colors, fonts, and type sizes live at the top of `src/index.css`. Placeholder art and the 3D scene are drawn on canvas, so their colors are in `src/lib/art.ts` and `src/drift/`. Cream is the background, emerald leads, orange is a rare accent. Favor pictures over text.

## Deploy (Vercel)

Import the repo in Vercel. `vercel.json` already handles the SPA routing and caching. When you have a real domain, update `site.url` in `src/content/site.ts`, `public/robots.txt`, and `public/sitemap.xml`.

## Stack

React 19, Vite, React Three Fiber, Tailwind CSS, Motion. Fonts: Anton and Geist, bundled with the site. The 3D code is lazy-loaded, so inner pages never download three.js.
