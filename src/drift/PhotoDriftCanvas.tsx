/**
 * The 3D scene. Cards sit in depth bands repeating in a seamless infinite loop.
 * - Scroll / swipe moves immediately forward or backward forever with no delay or auto-snap.
 * - Arrow keys step directly to the next or previous section along the shortest loop path.
 * - Photos bend with speed and lie flat when still.
 * - The scene stays alive behind the other pages, so coming back is instant.
 * Rendering pauses whenever the tab or the home page is hidden.
 */
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RefObject, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { SECTIONS } from '../content/site';
import type { SectionId } from '../content/types';
import { boot, setBoot } from '../lib/boot';
import { DriftCard, bandCenter, layoutCards } from './cards';
import type { DriftConfig } from './config';
import { CardTitle, CardTitleHandle } from './CardTitle';
import { PhotoCard3D } from './PhotoCard3D';
import { Streaks } from './Streaks';
import { warm } from './textures';

interface Props {
  cards: DriftCard[];
  activeSection: SectionId;
  /** Section the camera starts on */
  initialSection: SectionId;
  /** Called when scrolling moves the camera into a different section */
  onTravelSection: (s: SectionId) => void;
  /** Bumps when keyboard navigation picks a section directly */
  glideKey: number;
  config: DriftConfig;
  isTouch: boolean;
  /** False while another page is open on top */
  shown: boolean;
  onInteract: () => void;
  /** Entering or leaving the fast lane. Leaving reports the top speed in photos per second. */
  onWarp: (on: boolean, top: number) => void;
}

const N = SECTIONS.length;
const mod = (n: number, m: number) => ((n % m) + m) % m;
const sectionIndex = (id: SectionId) => SECTIONS.findIndex((s) => s.id === id);

/** Shared every frame by ref, so nothing re-renders while you move */
export interface Motion {
  bend: { value: number };
  /** Camera speed, in units per second */
  speed: number;
  /** 0 = normal, 1 = fully in the fast lane */
  warp: number;
  /** Seconds since the photos started fading in */
  intro: number;
  introHold: number;
  introStagger: number;
}

const CREAM = new THREE.Color('#F5F2E9');
/** On the way to dark it passes through green, since cream straight to dark goes gray in the middle */
const GREEN = new THREE.Color('#1F7A5C');
const NIGHT = new THREE.Color('#00291C');
const backdrop = new THREE.Color();

/** On a screen or graphics card that can't keep up, draw fewer pixels rather than fewer frames */
function KeepUp({ onSlow }: { onSlow: () => void }) {
  const slow = useRef(0);
  useFrame((_, delta) => {
    if (boot.phase !== 'done' || delta > 0.25) return;
    slow.current = delta > 1 / 42 ? slow.current + delta : Math.max(0, slow.current - delta * 2);
    if (slow.current < 1.2) return;
    slow.current = 0;
    onSlow();
  });
  return null;
}

function Scene({
  title,
  cards,
  activeSection,
  initialSection,
  onTravelSection,
  glideKey,
  config,
  isTouch,
  shown,
  onInteract,
  onWarp,
}: Props & { title: RefObject<CardTitleHandle | null> }) {
  const camera = useThree((s) => s.camera);
  const gl = useThree((s) => s.gl);
  const scene = useThree((s) => s.scene);
  const size = useThree((s) => s.size);
  const aspectBucket = Math.round((size.width / Math.max(1, size.height)) * 20) / 20;
  const placed = useMemo(() => layoutCards(cards, config, aspectBucket), [cards, config, aspectBucket]);
  const loopLen = N * config.bandSpacing;

  const targetZ = useRef(bandCenter(sectionIndex(initialSection), config) + config.focusDistance);
  const touchVelocity = useRef(0);
  const isTouching = useRef(false);
  const parallax = useRef({ x: 0, y: 0 });
  const lastReported = useRef<SectionId>(activeSection);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const motion = useRef<Motion | null>(null);
  if (!motion.current) {
    motion.current = {
      bend: { value: 0 },
      speed: 0,
      warp: 0,
      intro: boot.phase === 'done' ? 0 : 99,
      introHold: config.introHoldSec,
      introStagger: config.introStaggerSec,
    };
  }

  // The way in: seconds into the flight, or null when there isn't one
  const flight = useRef<number | null>(boot.phase === 'done' ? null : 0);

  // Load everything once, while the intro has the screen
  useEffect(() => {
    let stopped = false;
    warm(placed.map((p) => p.card.media), gl, scene, camera, (progress) => setBoot({ progress }), () => stopped);
    return () => {
      stopped = true;
    };
  }, [placed, gl, scene, camera]);

  const lane = useRef({ on: false, heat: 0, top: 0, shown: 0 });

  // Which section is closest to the camera along the infinite loop?
  const roomForZ = (z: number): SectionId => {
    const raw = -(z - config.focusDistance) / config.bandSpacing;
    return SECTIONS[mod(Math.round(raw), N)].id;
  };

  // Keyboard navigation picked a section: step along the shortest route around the loop
  useEffect(() => {
    if (glideKey === 0) return;
    touchVelocity.current = 0;
    const rawCurrent = -(targetZ.current - config.focusDistance) / config.bandSpacing;
    const rounded = Math.round(rawCurrent);
    const curMod = mod(rounded, N);
    const targetMod = sectionIndex(activeSection);
    const half = N / 2;
    const diff = mod(targetMod - curMod + half, N) - half;
    targetZ.current = bandCenter(rounded + diff, config) + config.focusDistance;
    lastReported.current = activeSection;
    motion.current!.intro = 99;
    flight.current = null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [glideKey]);

  useEffect(() => {
    if (!shown) return;
    const el = gl.domElement;
    const report = () => {
      const room = roomForZ(targetZ.current);
      if (room !== lastReported.current) {
        lastReported.current = room;
        onTravelSection(room);
      }
    };

    const touched = () => {
      flight.current = null;
      motion.current!.intro = 99; // any scroll skips the intro
      report();
      onInteract();
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      parallax.current.x = -((e.clientX / window.innerWidth) * 2 - 1) * config.parallaxX;
      parallax.current.y = ((e.clientY / window.innerHeight) * 2 - 1) * config.parallaxY;
    };

    const onWheel = (e: WheelEvent) => {
      if ((e.target as HTMLElement)?.closest?.('[data-no-drift-scroll="true"]')) return;
      e.preventDefault();
      if (boot.phase !== 'done') return;
      touchVelocity.current = 0;
      const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1;
      const d = Math.max(-220, Math.min(220, e.deltaY * unit));
      targetZ.current -= d * config.scrollSensitivity;
      touched();
    };

    let lastY: number | null = null;
    let lastTime = 0;
    const onTouchStart = (e: TouchEvent) => {
      isTouching.current = true;
      touchVelocity.current = 0;
      lastY = e.touches[0]?.clientY ?? null;
      lastTime = performance.now();
    };
    const onTouchMove = (e: TouchEvent) => {
      if (lastY === null || !e.touches[0] || boot.phase !== 'done') return;
      e.preventDefault();
      const now = performance.now();
      const dt = Math.max(1, now - lastTime);
      const dy = e.touches[0].clientY - lastY;
      lastY = e.touches[0].clientY;
      lastTime = now;
      const step = dy * config.scrollSensitivity * 1.15;
      targetZ.current += step;
      // Blend frame-normalized velocity so touch release glides smoothly
      touchVelocity.current = touchVelocity.current * 0.55 + ((step / dt) * 16.667) * 0.45;
      touched();
    };
    const onTouchEnd = () => {
      isTouching.current = false;
      lastY = null;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    el.addEventListener('touchcancel', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl.domElement, config, shown]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 1 / 20);
    const m = motion.current!;
    m.intro += delta;

    // Gentle momentum glide after lifting a finger on touch devices
    if (!isTouching.current && Math.abs(touchVelocity.current) > 0.0005) {
      const frameScale = delta * 60;
      targetZ.current += touchVelocity.current * frameScale;
      touchVelocity.current *= Math.pow(config.touchInertiaDamping, frameScale);
      const room = roomForZ(targetZ.current);
      if (room !== lastReported.current) {
        lastReported.current = room;
        onTravelSection(room);
      }
    }

    const before = camera.position.z;
    if (flight.current !== null) {
      // Starts one full lap back and eases into the first section
      if (boot.skipped) flight.current = Math.max(flight.current, config.flySec * 0.72);
      if (boot.phase !== 'name') flight.current += delta;
      const left = Math.max(0, 1 - flight.current / config.flySec);
      camera.position.z = targetZ.current + loopLen * left ** 3;
      if (left === 0) flight.current = null;
    } else {
      camera.position.z = THREE.MathUtils.damp(before, targetZ.current, config.scrollDamping, delta);
    }
    camera.position.x = THREE.MathUtils.damp(camera.position.x, parallax.current.x, config.parallaxDamping, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, parallax.current.y, config.parallaxDamping, delta);

    const speed = (camera.position.z - before) / delta;
    const wanted = THREE.MathUtils.clamp(speed * config.bendAmount * (isTouch ? 0.5 : 1), -config.bendMax, config.bendMax);
    m.speed = speed;

    // The fast lane: hold a high speed for a moment and the room goes dark
    const l = lane.current;
    const pace = Math.abs(speed);
    if (flight.current !== null) l.heat = 0;
    else if (!l.on) {
      const fast = pace > (isTouch ? config.warpSpeedTouch : config.warpSpeed);
      l.heat = Math.max(0, l.heat + (fast ? delta : -delta * 0.6));
      if (l.heat > config.warpHoldSec) {
        l.on = true;
        l.top = pace;
        onWarp(true, 0);
      }
    } else {
      l.top = Math.max(l.top, pace);
      if (pace < config.warpExitSpeed) {
        l.on = false;
        l.heat = 0;
        onWarp(false, Math.round((l.top / loopLen) * placed.length));
      }
    }
    m.warp = THREE.MathUtils.damp(m.warp, l.on ? 1 : 0, l.on ? 6 : 3.5, delta);
    if (m.warp < 0.001) m.warp = 0;
    if (m.warp !== l.shown) {
      l.shown = m.warp;
      if (m.warp < 0.45) backdrop.lerpColors(CREAM, GREEN, m.warp / 0.45);
      else backdrop.lerpColors(GREEN, NIGHT, (m.warp - 0.45) / 0.55);
      gl.setClearColor(backdrop, 1);
      (state.scene.fog as THREE.Fog | null)?.color.copy(backdrop);
      const cam = camera as THREE.PerspectiveCamera;
      cam.fov = config.cameraFov + config.warpFov * m.warp;
      cam.updateProjectionMatrix();
    }

    // Photos slide under a still cursor while you scroll, so check again what it's over
    if (!isTouch && Math.abs(speed) > 0.02) state.events.update?.();

    m.bend.value = THREE.MathUtils.damp(m.bend.value, wanted, config.bendDamping, delta);

    // Title belongs to the hovered card; on touch screens, to the active section's lead card
    const named = hoveredId
      ? placed.find((p) => p.card.id === hoveredId)
      : isTouch
      ? placed.find((p) => p.card.section === activeSection)
      : undefined;
    title.current?.update(named, camera, size, Math.abs(speed) > 2.2 || m.intro < m.introHold + 0.8, loopLen);
  });

  // Moving into another section lets go of whatever was hovered in the last one
  useEffect(() => setHoveredId(null), [activeSection, shown]);
  const onHover = useCallback(
    (id: string, on: boolean) => setHoveredId((cur) => (on ? id : cur === id ? null : cur)),
    []
  );
  useEffect(() => {
    gl.domElement.style.cursor = hoveredId ? 'pointer' : '';
  }, [gl, hoveredId]);

  const activeIdx = sectionIndex(activeSection);

  return (
    <group>
      <Streaks motion={motion.current!} />
      {placed.map((p) => {
        const rawDist = Math.abs(sectionIndex(p.card.section) - activeIdx);
        const circDist = Math.min(rawDist, N - rawDist);
        return (
          <PhotoCard3D
            key={p.card.id}
            placed={p}
            loopLen={loopLen}
            active={circDist === 0}
            near={circDist <= 1}
            motion={motion.current!}
            config={config}
            onHover={onHover}
          />
        );
      })}
    </group>
  );
}

export default function PhotoDriftCanvas(props: Props) {
  const [visible, setVisible] = useState(true);
  const title = useRef<CardTitleHandle>(null);
  const [maxDpr, setMaxDpr] = useState(() => Math.min(window.devicePixelRatio || 1, props.isTouch ? 1.5 : 1.75));
  const onSlow = useCallback(() => setMaxDpr((d) => Math.max(1, d - 0.25)), []);
  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  return (
    <div className="absolute inset-0 touch-none" aria-hidden="true">
      <Canvas
        frameloop={visible && props.shown ? 'always' : 'never'}
        dpr={maxDpr}
        camera={{
          position: [0, 0, bandCenter(sectionIndex(props.initialSection), props.config) + props.config.focusDistance],
          rotation: [0, 0, 0],
          fov: props.config.cameraFov,
          near: 0.1,
          far: 120,
        }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(0xf5f2e9, 1);
          scene.fog = new THREE.Fog(0xf5f2e9, 20, 46);
        }}
      >
        <Scene {...props} title={title} />
        <KeepUp onSlow={onSlow} />
      </Canvas>
      <CardTitle ref={title} />
    </div>
  );
}
