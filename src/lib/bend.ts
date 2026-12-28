/**
 * The home page's signature, for flat pages: images bow as you scroll and lie
 * flat when you stop. The picture also drifts a little inside its frame.
 * One loop drives every image, and it only runs while something is moving.
 */
interface Item {
  frame: HTMLElement;
  inner: HTMLElement;
}

const items = new Set<Item>();
const MAX_BOW = 26; // px
let raf = 0;
let lastY = 0;
let lastT = 0;
let bow = 0;

function paint() {
  const vh = window.innerHeight;
  for (const { frame, inner } of items) {
    const r = frame.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100 || !r.width) continue;
    const at = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
    inner.style.transform = `translate3d(0, ${(at * -3).toFixed(2)}%, 0) scale(1.07)`;

    const k = Math.min(Math.abs(bow), r.height * 0.07);
    if (k < 0.3) {
      frame.style.clipPath = '';
      continue;
    }
    const w = r.width;
    const h = r.height;
    // The middle trails behind the direction you're heading
    frame.style.clipPath =
      bow > 0
        ? `path("M0 0 Q${w / 2} ${2 * k} ${w} 0 L${w} ${h - k} Q${w / 2} ${h + k} 0 ${h - k} Z")`
        : `path("M0 ${k} Q${w / 2} ${-k} ${w} ${k} L${w} ${h} Q${w / 2} ${h - 2 * k} 0 ${h} Z")`;
  }
}

function tick(now: number) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
  const y = window.scrollY;
  const speed = (y - lastY) / dt; // px per second
  lastY = y;
  lastT = now;
  const wanted = Math.max(-MAX_BOW, Math.min(MAX_BOW, speed * 0.012));
  bow += (wanted - bow) * (1 - Math.exp(-9 * dt));
  paint();
  if (Math.abs(bow) > 0.3 || Math.abs(speed) > 1) raf = requestAnimationFrame(tick);
  else {
    raf = 0;
    bow = 0;
    paint();
  }
}

function wake() {
  if (raf) return;
  lastT = performance.now();
  raf = requestAnimationFrame(tick);
}

export function watchBend(frame: HTMLElement, inner: HTMLElement) {
  const item = { frame, inner };
  if (!items.size) {
    lastY = window.scrollY;
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', wake);
  }
  items.add(item);
  wake();
  return () => {
    items.delete(item);
    if (!items.size) {
      window.removeEventListener('scroll', wake);
      window.removeEventListener('resize', wake);
    }
  };
}
