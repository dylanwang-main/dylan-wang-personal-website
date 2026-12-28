/**
 * The home page. Loaded lazily so the three.js bundle only downloads here.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { SECTIONS } from '../content/site';
import type { SectionId } from '../content/types';
import { useIsTouch, usePageMeta, useReducedMotion } from '../lib/hooks';
import { navigate } from '../router';
import { buildDriftCards } from './cards';
import { DRIFT_CONFIG } from './config';
import { HomeHUD } from './HomeHUD';
import PhotoDriftCanvas from './PhotoDriftCanvas';
import { ReducedMotionGrid } from './ReducedMotionGrid';
import { SectionWord } from './SectionWord';
import { SpeedNote, SpeedResult, saveTopSpeed } from './SpeedNote';

export default function DriftHome() {
  usePageMeta(null);
  const reduced = useReducedMotion();
  const isTouch = useIsTouch();
  const cards = useMemo(() => buildDriftCards(), []);
  const config = DRIFT_CONFIG;
  // Remember which section you were on, so "back" from a page lands you there again
  const [active, setActive] = useState<SectionId>(() => {
    try {
      const saved = sessionStorage.getItem('dw-room') as SectionId | null;
      if (saved && SECTIONS.some((s) => s.id === saved)) return saved;
    } catch {
      /* storage unavailable */
    }
    return SECTIONS[0].id;
  });
  const [initialRoom] = useState(active);
  useEffect(() => {
    try {
      sessionStorage.setItem('dw-room', active);
    } catch {
      /* storage unavailable */
    }
  }, [active]);
  const [glideKey, setGlideKey] = useState(0);
  const [hint, setHint] = useState(true);

  // Fixed full-screen page while the drift is showing
  useEffect(() => {
    if (reduced) return;
    document.documentElement.classList.add('is-drift');
    return () => document.documentElement.classList.remove('is-drift');
  }, [reduced]);

  useEffect(() => {
    const t = window.setTimeout(() => setHint(false), 12000);
    return () => window.clearTimeout(t);
  }, []);

  // Easter egg: see "FAST LANE" in config.ts
  const [warp, setWarp] = useState(false);
  const [speed, setSpeed] = useState<SpeedResult | null>(null);
  const onWarp = useCallback((on: boolean, top: number) => {
    setWarp(on);
    setSpeed(on ? null : saveTopSpeed(top));
  }, []);
  useEffect(() => {
    if (!speed) return;
    const t = window.setTimeout(() => setSpeed(null), 5000);
    return () => window.clearTimeout(t);
  }, [speed]);

  const onInteract = useCallback(() => setHint(false), []);

  const onStepSection = useCallback((s: SectionId) => {
    setActive(s);
    setGlideKey((k) => k + 1);
    setHint(false);
  }, []);

  const onOpen = useCallback((s: SectionId) => {
    navigate(SECTIONS.find((x) => x.id === s)!.path);
  }, []);

  if (reduced) {
    return (
      <div className="relative min-h-screen bg-paper">
        <HomeHUD showHint={false} isTouch={isTouch} />
        <ReducedMotionGrid cards={cards} />
      </div>
    );
  }

  return (
    <div className={`drift-ui relative h-[100dvh] w-full overflow-hidden bg-paper ${warp ? 'is-warp' : ''}`}>
      <PhotoDriftCanvas
        cards={cards}
        activeSection={active}
        initialSection={initialRoom}
        onTravelSection={setActive}
        glideKey={glideKey}
        config={config}
        isTouch={isTouch}
        onInteract={onInteract}
        onWarp={onWarp}
      />
      <HomeHUD showHint={hint} isTouch={isTouch} />
      <div className={`transition-opacity duration-300 ${warp ? 'opacity-0' : ''}`}>
        <SectionWord activeSection={active} onSelectSection={onStepSection} onOpenSection={onOpen} />
      </div>
      <SpeedNote result={speed} />
    </div>
  );
}
