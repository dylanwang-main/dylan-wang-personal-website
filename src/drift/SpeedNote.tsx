/** What you get for finding the fast lane: your top speed, and the best one you've hit on this device. */
export interface SpeedResult {
  top: number;
  best: number;
  isBest: boolean;
}

export function saveTopSpeed(top: number): SpeedResult {
  let before = 0;
  try {
    before = Number(localStorage.getItem('dw-top-speed')) || 0;
    if (top > before) localStorage.setItem('dw-top-speed', String(top));
  } catch {
    /* storage unavailable, so there's just no best to compare with */
  }
  return { top, best: Math.max(top, before), isBest: before > 0 && top > before };
}

export function SpeedNote({ result }: { result: SpeedResult | null }) {
  return (
    <div role="status" className="pointer-events-none absolute inset-x-0 bottom-24 z-10 text-center sm:bottom-28">
      {result && (
        <div className="fade-up">
          <p className="m-0 text-lg font-medium">You found the fast lane.</p>
          <p className="m-0 mt-0.5 text-base tabular-nums text-ink-2">
            {result.top} photos a second.{' '}
            {result.isBest ? 'New best.' : result.best > result.top ? `Your best is ${result.best}.` : ''}
          </p>
        </div>
      )}
    </div>
  );
}
