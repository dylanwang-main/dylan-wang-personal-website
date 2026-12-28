/**
 * San Diego right now: a sun (or moon) sitting where the clock puts it.
 * Day runs 6 am to 6 pm, night the other half. It's a mood, not an almanac.
 */
import { useEffect, useState } from 'react';

const ZONE = 'America/Los_Angeles';

function read(d = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(d);
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  const hours = get('hour') + get('minute') / 60;
  const day = hours >= 6 && hours < 18;
  return {
    day,
    /** 0 at rise, 1 at set */
    along: (((hours - (day ? 6 : 18)) + 24) % 24) / 12,
    label: d.toLocaleTimeString('en-US', { timeZone: ZONE, hour: 'numeric', minute: '2-digit' }),
  };
}

export function Sky() {
  const [sky, setSky] = useState(() => read());
  const [up, setUp] = useState(false);
  useEffect(() => {
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setUp(true)));
    const id = window.setInterval(() => setSky(read()), 10000);
    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(id);
    };
  }, []);

  const height = Math.sin(Math.PI * sky.along);
  return (
    <figure className="m-0">
      <div
        role="img"
        aria-label={`Drawing of the ${sky.day ? 'sun' : 'moon'} over the ocean at ${sky.label} San Diego time`}
        className={`relative aspect-[1.15] overflow-hidden rounded-card md:aspect-[2.2] ${sky.day ? 'bg-[#E3DECE]' : 'bg-emerald-deep'}`}
      >
        <span
          className={`absolute aspect-square w-[24%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[top] duration-[1800ms] ease-[cubic-bezier(.22,1,.36,1)] md:w-[15%] ${sky.day ? 'bg-orange' : 'bg-ivory'}`}
          style={{ left: `${14 + sky.along * 72}%`, top: `${up ? 66 - height * 42 : 90}%` }}
        />
        <span className={`absolute inset-x-0 bottom-0 top-[66%] ${sky.day ? 'bg-emerald' : 'bg-emerald-lift'}`}>
          {[14, 30, 50, 74].map((y, i) => (
            <span
              key={y}
              className={`swell absolute h-px rounded-full ${sky.day ? 'bg-ivory/40' : 'bg-ivory/30'}`}
              style={{ top: `${y}%`, left: `${14 + sky.along * 72 - 5 - i * 3}%`, width: `${10 + i * 6}%`, animationDelay: `${i * -1.7}s` }}
            />
          ))}
        </span>
      </div>
      <figcaption className="mt-4 text-lg font-medium tabular-nums">{sky.label} in San Diego</figcaption>
    </figure>
  );
}
