/**
 * Placeholder images.
 *
 * Until real photos go in, every card is a quiet abstract composition: one flat
 * ground and one or two simple shapes that nod to the topic (a horizon for a sunset,
 * a lens for the camera). No text, no characters. They hold the space a photo will fill.
 */
import type { ArtMotif, Media, Tone } from '../content/types';

interface Palette {
  ground: string;
  /** Main shape */
  a: string;
  /** Quiet second shape, close to the ground */
  b: string;
  /** Small accent */
  c: string;
  /** Between a and b, for large shapes that run off the edge */
  d: string;
}

const TONES: Record<Tone, Palette> = {
  ivory: { ground: '#E3DECE', a: '#004D35', b: '#CDCDB9', c: '#E8793B', d: '#004D35' },
  emerald: { ground: '#004D35', a: '#F5F2E9', b: '#0C6147', c: '#E8793B', d: '#2F7D62' },
  orange: { ground: '#E8793B', a: '#F5F2E9', b: '#DB6A2D', c: '#004D35', d: '#C95B20' },
};

type Draw = Palette & {
  x: CanvasRenderingContext2D;
  w: number;
  h: number;
  /** Shorter side, for sizes that shouldn't stretch */
  m: number;
  disc: (cx: number, cy: number, r: number, color: string) => void;
  rect: (x: number, y: number, w: number, h: number, color: string) => void;
  ring: (cx: number, cy: number, r: number, width: number, color: string) => void;
  /** Progress of the next shape, 0 to 1, for shapes drawn by hand */
  next: () => number;
};

const MOTIFS: Record<ArtMotif, (d: Draw) => void> = {
  sun: ({ w, h, m, b, c, disc, rect }) => {
    disc(w * 0.5, h * 0.6, m * 0.3, c);
    rect(0, h * 0.6, w, h * 0.4, b);
  },
  mountains: ({ x, w, h, m, d, b, c, disc, next }) => {
    disc(w * 0.72, h * 0.26, m * 0.07, c);
    const slope = (color: string, pts: [number, number][]) => {
      const down = (1 - next()) * h * 0.5;
      x.fillStyle = color;
      x.beginPath();
      pts.forEach(([px, py], i) => (i ? x.lineTo(px * w, py * h + down) : x.moveTo(px * w, py * h + down)));
      x.fill();
    };
    slope(b, [[0, 0.74], [0.62, 0.36], [1, 0.6], [1, 1], [0, 1]]);
    slope(d, [[0, 0.58], [1, 0.9], [1, 1], [0, 1]]);
  },
  torii: ({ w, h, m, a, c, disc, rect }) => {
    disc(w * 0.5, h * 0.5, m * 0.2, c);
    rect(w * 0.14, h * 0.34, w * 0.72, h * 0.035, a);
    rect(w * 0.32, h * 0.34, w * 0.035, h * 0.66, a);
    rect(w * 0.645, h * 0.34, w * 0.035, h * 0.66, a);
  },
  court: ({ w, h, m, a, b, c, rect, disc }) => {
    rect(w * 0.5, 0, w * 0.5, h, b);
    rect(w * 0.5 - m * 0.005, 0, m * 0.01, h, a);
    rect(0, h * 0.62, w, m * 0.01, a);
    disc(w * 0.68, h * 0.4, m * 0.05, c);
  },
  bars: ({ w, h, a, b, c, rect }) => {
    [0.3, 0.46, 0.38, 0.62, 0.78].forEach((v, i) => rect(w * (0.14 + i * 0.15), h * (1 - v), w * 0.11, h * v, i === 4 ? c : i % 2 ? a : b));
  },
  viewfinder: ({ w, h, m, a, b, c, disc, ring }) => {
    disc(w * 0.5, h * 0.5, m * 0.36, b);
    ring(w * 0.5, h * 0.5, m * 0.24, m * 0.012, a);
    disc(w * 0.5, h * 0.5, m * 0.11, a);
    disc(w * 0.5 + m * 0.035, h * 0.5 - m * 0.035, m * 0.022, c);
  },
  browser: ({ w, h, m, a, b, rect }) => {
    rect(w * 0.18, h * 0.24, w * 0.82, h * 0.76, b);
    rect(w * 0.18, h * 0.24, w * 0.82, m * 0.012, a);
    rect(w * 0.28, h * 0.4, w * 0.42, h * 0.28, a);
  },
  waves: ({ w, h, m, a, rect }) => {
    for (let i = 0; i < 9; i++) rect(0, h * (0.42 + i * i * 0.0085), w, m * (0.004 + i * 0.0022), a);
  },
  cup: ({ w, h, m, a, b, disc, ring }) => {
    disc(w * 0.62, h * 0.56, m * 0.38, b);
    ring(w * 0.62, h * 0.56, m * 0.25, m * 0.02, a);
  },
  arch: ({ x, w, h, b, d, next }) => {
    const arch = (cx: number, r: number, topAt: number, color: string) => {
      const top = topAt + (1 - next()) * (h - topAt);
      x.fillStyle = color;
      x.beginPath();
      x.moveTo(cx - r, h);
      x.lineTo(cx - r, top + r);
      x.arc(cx, top + r, r, Math.PI, 0);
      x.lineTo(cx + r, h);
      x.fill();
    };
    arch(w * 0.5, w * 0.32, h * 0.2, b);
    arch(w * 0.5, w * 0.19, h * 0.4, d);
  },
  grid: ({ w, h, a, b, c, rect }) => {
    rect(w * 0.16, h * 0.18, w * 0.32, h * 0.3, a);
    rect(w * 0.53, h * 0.18, w * 0.32, h * 0.3, b);
    rect(w * 0.16, h * 0.52, w * 0.32, h * 0.3, b);
    rect(w * 0.53, h * 0.52, w * 0.32, h * 0.3, c);
  },
  trolley: ({ w, h, m, a, b, c, rect, disc }) => {
    rect(0, h * 0.5, w, h * 0.5, b);
    rect(0, h * 0.5, w, m * 0.012, a);
    rect(0, h * 0.56, w * 0.7, m * 0.012, a);
    disc(w * 0.7, h * 0.56 + m * 0.006, m * 0.035, c);
  },
  plate: ({ w, h, m, a, b, disc, ring }) => {
    disc(w * 0.5, h * 0.5, m * 0.38, b);
    ring(w * 0.5, h * 0.5, m * 0.27, m * 0.006, a);
    disc(w * 0.56, h * 0.47, m * 0.09, a);
  },
  notebook: ({ w, h, m, a, b, c, rect }) => {
    rect(w * 0.22, h * 0.16, w * 0.78, h * 0.84, b);
    for (let i = 0; i < 4; i++) rect(w * 0.34, h * (0.34 + i * 0.13), w * (i === 3 ? 0.22 : 0.46), m * 0.012, i === 0 ? c : a);
  },
  timeline: ({ w, h, m, a, b, c, rect }) => {
    const rows: [number, number, string][] = [[0.1, 0.5, a], [0.3, 0.6, b], [0.18, 0.34, a], [0.42, 0.48, b]];
    rows.forEach(([left, len, color], i) => rect(w * left, h * (0.26 + i * 0.135), w * len, h * 0.085, color));
    rect(w * 0.55, h * 0.18, m * 0.012, h * 0.64, c);
  },
  holds: ({ x, w, h, m, a, b, c, disc, next }) => {
    const spots: [number, number, number][] = [[0.3, 0.86, 0.06], [0.58, 0.7, 0.085], [0.34, 0.53, 0.05], [0.66, 0.38, 0.07], [0.46, 0.18, 0.05]];
    ([[0.8, 0.84, 0.05], [0.16, 0.68, 0.07], [0.82, 0.56, 0.045], [0.2, 0.32, 0.08], [0.78, 0.16, 0.06]] as const).forEach(([px, py, r]) => disc(w * px, h * py, m * r, b));
    spots.forEach(([px, py, r], i) => disc(w * px, h * py, m * r, i === 4 ? c : a));
    x.strokeStyle = a;
    x.lineWidth = m * 0.008;
    const len = h * 1.6;
    x.setLineDash([len * next(), len * 2]);
    x.beginPath();
    spots.forEach(([px, py], i) => (i ? x.lineTo(px * w, py * h) : x.moveTo(px * w, py * h)));
    x.stroke();
    x.setLineDash([]);
  },
  curl: ({ x, w, h, m, a, b, c, disc, next }) => {
    disc(w * 0.5, h * 0.56, m * 0.33, b);
    x.strokeStyle = a;
    x.lineWidth = m * 0.075;
    x.lineCap = 'round';
    x.beginPath();
    x.arc(w * 0.5, h * 0.56, m * 0.21, Math.PI * 0.1, Math.PI * (0.1 + 1.55 * next()));
    x.stroke();
    disc(w * 0.5, h * 0.56, m * 0.035, c);
  },
  record: ({ w, h, m, a, b, c, disc, ring }) => {
    disc(w * 0.5, h * 0.5, m * 0.4, a);
    ring(w * 0.5, h * 0.5, m * 0.28, m * 0.004, b);
    ring(w * 0.5, h * 0.5, m * 0.2, m * 0.004, b);
    disc(w * 0.5, h * 0.5, m * 0.07, c);
  },
  dancer: ({ x, w, h, m, a, b, c, disc, next }) => {
    disc(w * 0.36, h * 0.62, m * 0.34, b);
    x.strokeStyle = a;
    x.lineWidth = m * 0.02;
    x.lineCap = 'round';
    const len = (w + h) * 1.1;
    x.setLineDash([len * next(), len * 2]);
    x.beginPath();
    x.moveTo(w * 0.2, h * 0.84);
    x.bezierCurveTo(w * 0.72, h * 0.86, w * 0.3, h * 0.34, w * 0.78, h * 0.2);
    x.stroke();
    x.setLineDash([]);
    disc(w * 0.78, h * 0.2, m * 0.035, c);
  },
};

/** `progress` runs 0 to 1 and draws the shapes in one after another */
export function drawArt(canvas: HTMLCanvasElement, media: Media, progress = 1) {
  const x = canvas.getContext('2d');
  if (!x) return;
  const w = canvas.width;
  const h = canvas.height;
  const p = TONES[media.tone ?? 'ivory'];
  let n = 0;
  const next = () => {
    const t = Math.max(0, Math.min(1, progress * 1.6 - Math.min(0.6, n++ * 0.09)));
    return 1 - Math.pow(1 - t, 4);
  };
  x.fillStyle = p.ground;
  x.fillRect(0, 0, w, h);
  MOTIFS[media.motif]({
    ...p,
    x,
    w,
    h,
    m: Math.min(w, h),
    next,
    disc(cx, cy, r, color) {
      x.fillStyle = color;
      x.beginPath();
      x.arc(cx, cy, r * next(), 0, Math.PI * 2);
      x.fill();
    },
    rect(rx, ry, rw, rh, color) {
      x.fillStyle = color;
      // Grow along the longer side: upright shapes from the bottom, flat ones from the left
      const g = next();
      if (rh > rw) x.fillRect(rx, ry + rh * (1 - g), rw, rh * g);
      else x.fillRect(rx, ry, rw * g, rh);
    },
    ring(cx, cy, r, width, color) {
      x.strokeStyle = color;
      x.lineWidth = width;
      x.beginPath();
      x.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * next());
      x.stroke();
    },
  });
}

export function makeArtCanvas(media: Media, width: number) {
  const c = document.createElement('canvas');
  c.width = Math.round(width);
  c.height = Math.round(width / (media.aspect ?? 0.8));
  drawArt(c, media);
  return c;
}
