/**
 * The 3D scene. Cards sit in depth bands ("rooms"), one per section.
 * - Scroll / swipe travels through the rooms, and the wheel follows along.
 * - Turning the wheel flies the camera to that room.
 * - When you stop scrolling it glides to the nearest room, so every stop is composed.
 * - Photos bend with speed and lie flat at rest.
 * Rendering pauses whenever the tab is hidden.
 */
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RefObject, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { SECTIONS } from '../content/site';
import type { SectionId } from '../content/types';
import { navigate } from '../router';
import { DriftCard, bandCenter, layoutCards } from './cards';
import type { DriftConfig } from './config';
import { CardTitleHandle, CardTitle } from './CardTitle';
import { PhotoCard3D } from './PhotoCard3D';

interface Props {
  cards: DriftCard[];
  activeSection: SectionId;
  /** Room the camera starts in */
  initialSection: SectionId;
  /** Called when scrolling moves the camera into a different room */
  onTravelSection: (s: SectionId) => void;
  /** Bumps whenever the wheel (not scrolling) picks a section, to trigger a camera glide */
  glideKey: number;
  config: DriftConfig;
  isTouch: boolean;
  onInteract: () => void;
}

const sectionIndex = (id: SectionId) => SECTIONS.findIndex((s) => s.id === id);

/** Shared every frame by ref, so nothing re-renders while you move */
export interface Motion {
  bend: { value: number };
  /** Seconds since the intro started */
  intro: number;
  introHold: number;
  introStagger: number;
}

const seenIntro = () => {
  try {
    const seen = sessionStorage.getItem('dw-intro') === '1';
    sessionStorage.setItem('dw-intro', '1');
    return seen;
  } catch {
    return false;
  }
};

function Scene({ title, cards, activeSection, initialSection, onTravelSection, glideKey, config, isTouch, onInteract }: Props & { title: RefObject<CardTitleHandle | null> }) {
  const { camera, gl, size } = useThree();
  const aspectBucket = Math.round((size.width / Math.max(1, size.height)) * 20) / 20;
  const placed = useMemo(() => layoutCards(cards, config, aspectBucket), [cards, config, aspectBucket]);

  const camMax = bandCenter(0, config) + config.focusDistance + 2;
  const camMin = bandCenter(SECTIONS.length - 1, config) + config.focusDistance - 2;

  const targetZ = useRef(bandCenter(sectionIndex(initialSection), config) + config.focusDistance);
  const parallax = useRef({ x: 0, y: 0 });
  const lastReported = useRef<SectionId>(activeSection);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const motion = useRef<Motion | null>(null);
  if (!motion.current) {
    const quick = seenIntro();
    motion.current = {
      bend: { value: 0 },
      intro: 0,
      introHold: quick ? 0.05 : config.introHoldSec,
      introStagger: quick ? 0.06 : config.introStaggerSec,
    };
  }
  const lastInput = useRef(0);
  /** Room the camera last rested in, to tell which way you're heading */
  const restRoom = useRef(sectionIndex(initialSection));

  // Which room is the camera parked in?
  const roomForZ = (z: number): SectionId => {
    const raw = -(z - config.focusDistance) / config.bandSpacing;
    const i = Math.max(0, Math.min(SECTIONS.length - 1, Math.round(raw)));
    return SECTIONS[i].id;
  };

  // Wheel picked a section: glide there
  useEffect(() => {
    if (glideKey === 0) return;
    const i = sectionIndex(activeSection);
    targetZ.current = bandCenter(i, config) + config.focusDistance;
    lastReported.current = activeSection;
    restRoom.current = i;
    lastInput.current = 0;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [glideKey]);

  useEffect(() => {
    const el = gl.domElement;
    const report = () => {
      const room = roomForZ(targetZ.current);
      if (room !== lastReported.current) {
        lastReported.current = room;
        onTravelSection(room);
      }
    };

    const touched = () => {
      lastInput.current = performance.now();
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
      const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 400 : 1;
      const d = Math.max(-120, Math.min(120, e.deltaY * unit));
      targetZ.current = THREE.MathUtils.clamp(targetZ.current - d * config.scrollSensitivity, camMin, camMax);
      touched();
    };

    let lastY: number | null = null;
    const onTouchStart = (e: TouchEvent) => {
      lastY = e.touches[0]?.clientY ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (lastY === null || !e.touches[0]) return;
      e.preventDefault();
      const dy = e.touches[0].clientY - lastY;
      lastY = e.touches[0].clientY;
      targetZ.current = THREE.MathUtils.clamp(targetZ.current + dy * config.scrollSensitivity * 1.1, camMin, camMax);
      touched();
    };
    const onTouchEnd = () => {
      lastY = null;
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: false });
    el.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('wheel', onWheel);
      el.removeEventListener('touchstart', onTouchStart);
      el.removeEventListener('touchmove', onTouchMove);
      el.removeEventListener('touchend', onTouchEnd);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gl.domElement, config, camMin, camMax]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 1 / 20);
    const m = motion.current!;
    m.intro += delta;

    // Scrolling stopped: glide on to the room you were heading for
    if (lastInput.current && performance.now() - lastInput.current > config.settleDelayMs) {
      lastInput.current = 0;
      const raw = -(targetZ.current - config.focusDistance) / config.bandSpacing;
      const moved = raw - restRoom.current;
      const step = Math.abs(moved) < config.settleBias ? 0 : Math.sign(moved) * Math.max(1, Math.round(Math.abs(moved)));
      const i = Math.max(0, Math.min(SECTIONS.length - 1, restRoom.current + step));
      restRoom.current = i;
      targetZ.current = bandCenter(i, config) + config.focusDistance;
      if (SECTIONS[i].id !== lastReported.current) {
        lastReported.current = SECTIONS[i].id;
        onTravelSection(SECTIONS[i].id);
      }
    }

    const before = camera.position.z;
    camera.position.z = THREE.MathUtils.damp(before, targetZ.current, config.scrollDamping, delta);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, parallax.current.x, config.parallaxDamping, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, parallax.current.y, config.parallaxDamping, delta);

    const speed = (camera.position.z - before) / delta;
    const wanted = THREE.MathUtils.clamp(speed * config.bendAmount * (isTouch ? 0.5 : 1), -config.bendMax, config.bendMax);
    m.bend.value = THREE.MathUtils.damp(m.bend.value, wanted, config.bendDamping, delta);

    // The title belongs to the hovered card. On touch screens, to the room's main one.
    const room = placed.filter((p) => p.card.section === activeSection);
    const named = hoveredId ? room.find((p) => p.card.id === hoveredId) : isTouch ? room[0] : undefined;
    title.current?.update(named, camera, size, Math.abs(speed) > 1.5 || m.intro < m.introHold + 0.8);
  });

  // Leaving a room drops whatever card was hovered in it
  useEffect(() => setHoveredId(null), [activeSection]);
  useEffect(() => {
    gl.domElement.style.cursor = hoveredId ? 'pointer' : '';
  }, [gl, hoveredId]);

  return (
    <group>
      {placed.map((p) => {
        const away = sectionIndex(p.card.section) - sectionIndex(activeSection);
        return (
          <PhotoCard3D
            key={p.card.id}
            placed={p}
            active={away === 0}
            passed={away < 0}
            near={Math.abs(away) <= 1}
            motion={motion.current!}
            config={config}
            onHover={(on) => setHoveredId((cur) => (on ? p.card.id : cur === p.card.id ? null : cur))}
            onOpen={() => navigate(p.card.href)}
          />
        );
      })}
    </group>
  );
}

export default function PhotoDriftCanvas(props: Props) {
  const [visible, setVisible] = useState(true);
  const title = useRef<CardTitleHandle>(null);
  useEffect(() => {
    const onVis = () => setVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  return (
    <div className="absolute inset-0 touch-none" aria-hidden="true">
      <Canvas
        frameloop={visible ? 'always' : 'never'}
        dpr={[1, props.isTouch ? 1.5 : 1.75]}
        camera={{
          position: [0, 0, bandCenter(sectionIndex(props.initialSection), props.config) + props.config.focusDistance],
          // Always face down the line of rooms. Without this the camera turns to look at Work.
          rotation: [0, 0, 0],
          fov: props.config.cameraFov, near: 0.1, far: 120 }}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        onCreated={({ gl, scene }) => {
          gl.setClearColor(0xf5f2e9, 1);
          scene.fog = new THREE.Fog(0xf5f2e9, 18, 34);
        }}
      >
        <Scene {...props} title={title} />
      </Canvas>
      <CardTitle ref={title} />
    </div>
  );
}
