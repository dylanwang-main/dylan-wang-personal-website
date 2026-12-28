/**
 * Live sliders for the drift. Shows when running locally or with ?tune in the URL.
 * Dial it in, hit "Copy settings", paste the JSON into drift/config.ts.
 */
import { useState } from 'react';
import { DRIFT_CONFIG, DriftConfig } from './config';

type Key = keyof DriftConfig;
const SLIDERS: { key: Key; label: string; min: number; max: number; step: number }[] = [
  { key: 'scrollSensitivity', label: 'Scroll speed', min: 0.01, max: 0.06, step: 0.001 },
  { key: 'scrollDamping', label: 'Scroll catch-up', min: 1, max: 8, step: 0.1 },
  { key: 'bendAmount', label: 'Bend', min: 0, max: 0.15, step: 0.005 },
  { key: 'bendMax', label: 'Deepest bend', min: 0, max: 3, step: 0.1 },
  { key: 'bendDamping', label: 'Bend recovery', min: 2, max: 16, step: 0.5 },
  { key: 'idleAmpY', label: 'Idle breath', min: 0, max: 0.2, step: 0.005 },
  { key: 'parallaxX', label: 'Mouse shift', min: 0, max: 2, step: 0.05 },
  { key: 'tiltVariance', label: 'Tilt', min: 0, max: 2, step: 0.05 },
  { key: 'cardScale', label: 'Card size', min: 0.7, max: 1.3, step: 0.01 },
  { key: 'cornerRadius', label: 'Corners', min: 0, max: 0.4, step: 0.01 },
  { key: 'wheelStepCooldownMs', label: 'Wheel cooldown', min: 150, max: 800, step: 10 },
];

export function FeelTuner({ config, onChange }: { config: DriftConfig; onChange: (c: DriftConfig) => void }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  return (
    <div className="absolute right-5 top-20 z-30 text-right sm:right-10 sm:top-24" data-no-drift-scroll="true">
      <button
        onClick={() => setOpen((o) => !o)}
        className="rounded-full border border-line bg-paper/90 px-3 py-1.5 t-label text-ink-2 hover:text-ink"
      >
        {open ? 'Close tuner' : 'Feel tuner'}
      </button>
      {open && (
        <div className="mt-2 max-h-[60vh] w-[300px] overflow-y-auto rounded-card text-left border border-line bg-paper p-4">
          <div className="mb-3 flex gap-2">
            <button
              onClick={() => {
                navigator.clipboard.writeText(JSON.stringify(config, null, 2)).catch(() => {});
                setCopied(true);
                setTimeout(() => setCopied(false), 1800);
              }}
              className="rounded bg-ink px-2.5 py-1 t-label text-paper"
            >
              {copied ? 'Copied' : 'Copy settings'}
            </button>
            <button
              onClick={() => onChange(DRIFT_CONFIG)}
              className="rounded border border-line px-2.5 py-1 t-label"
            >
              Reset
            </button>
          </div>
          <div className="space-y-3">
            {SLIDERS.map((s) => (
              <label key={s.key} className="block">
                <span className="flex justify-between t-label text-ink-2">
                  <span>{s.label}</span>
                  <span className="text-ink">{Number(config[s.key]).toFixed(s.step < 0.01 ? 3 : 2)}</span>
                </span>
                <input
                  type="range"
                  min={s.min}
                  max={s.max}
                  step={s.step}
                  value={config[s.key] as number}
                  onChange={(e) => onChange({ ...config, [s.key]: parseFloat(e.target.value) })}
                  className="w-full accent-orange"
                />
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
