/**
 * Shared state for the opening. The intro (plain HTML) and the 3D scene load
 * separately, so they meet here: the scene reports what it has loaded, and the
 * intro tells the scene when to start flying.
 */
export type BootPhase = 'name' | 'window' | 'open' | 'done';

export const boot = {
  phase: 'done' as BootPhase,
  /** 0 to 1: how much of the home page is on the graphics card */
  progress: 0,
  skipped: false,
};

const listeners = new Set<() => void>();

export function setBoot(next: Partial<typeof boot>) {
  Object.assign(boot, next);
  listeners.forEach((l) => l());
}

export function onBoot(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}
