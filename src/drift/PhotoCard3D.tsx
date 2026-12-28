/**
 * One floating photo. Uses the real image or video when the media has a src,
 * otherwise the generated placeholder. It bends while the camera travels and
 * wraps seamlessly along Z as part of the infinite loop.
 */
import { ThreeEvent, useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { makeArtCanvas } from '../lib/art';
import type { PlacedCard } from './cards';
import type { DriftConfig } from './config';
import type { Motion } from './PhotoDriftCanvas';

interface Props {
  placed: PlacedCard;
  /** Total Z distance of the repeating section loop */
  loopLen: number;
  /** In the section you're on. Only these react to the pointer. */
  active: boolean;
  /** Near the current section (wrapping around the loop), so its photo should be loaded */
  near: boolean;
  motion: Motion;
  config: DriftConfig;
  onHover: (on: boolean) => void;
  onOpen: () => void;
}

const TEX_WIDTH = 640;
/** Units behind the camera before a card wraps back to the far horizon (invisible behind lens & inside fog) */
const BEHIND_CAMERA_MARGIN = 10;

/** Wraps a card's world Z so it always sits inside (-loopLen + margin, margin] relative to the camera */
export function wrapCardZ(baseZ: number, cameraZ: number, loopLen: number): number {
  const raw = baseZ - cameraZ;
  const minRel = BEHIND_CAMERA_MARGIN - loopLen;
  const wrapped = ((((raw - minRel) % loopLen) + loopLen) % loopLen) + minRel;
  return cameraZ + wrapped;
}

function useCardTexture(placed: PlacedCard, near: boolean) {
  const { media } = placed.card;
  const art = useMemo(() => {
    const tex = new THREE.CanvasTexture(makeArtCanvas(media, TEX_WIDTH));
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, [media]);
  useEffect(() => () => art.dispose(), [art]);

  const [real, setReal] = useState<THREE.Texture | null>(null);
  const wanted = useRef(false);
  if (near) wanted.current = true;
  const load = wanted.current;

  useEffect(() => {
    if (!media.src || !load) return;
    let cancelled = false;
    let video: HTMLVideoElement | null = null;
    let loaded: THREE.Texture | null = null;
    const use = (t: THREE.Texture) => {
      loaded = t;
      if (cancelled) return t.dispose();
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      setReal(t);
    };
    if (media.kind === 'video') {
      video = document.createElement('video');
      video.src = media.src;
      video.crossOrigin = 'anonymous';
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.play().catch(() => {});
      use(new THREE.VideoTexture(video));
    } else {
      new THREE.TextureLoader().load(media.src, use);
    }
    return () => {
      cancelled = true;
      video?.pause();
      loaded?.dispose();
    };
  }, [media.src, media.kind, load]);

  return real ?? art;
}

/** The standard flat material, plus a curve along the height and softly rounded corners */
function usePhotoMaterial(motion: Motion, width: number, height: number, radius: number) {
  const material = useMemo(() => {
    const m = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, toneMapped: false, side: THREE.DoubleSide });
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uBend = motion.bend;
      shader.uniforms.uSize = { value: new THREE.Vector2(width, height) };
      shader.uniforms.uRadius = { value: radius };
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', '#include <common>\nuniform float uBend;')
        .replace(
          '#include <begin_vertex>',
          '#include <begin_vertex>\nfloat along = uv.y - 0.5;\ntransformed.z += uBend * (1.0 - 4.0 * along * along);'
        );
      shader.fragmentShader = shader.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform vec2 uSize;\nuniform float uRadius;')
        .replace(
          '#include <map_fragment>',
          `#include <map_fragment>
          vec2 q = abs(vMapUv - 0.5) * uSize - uSize * 0.5 + uRadius;
          float edge = length(max(q, 0.0)) - uRadius;
          diffuseColor.a *= 1.0 - smoothstep(-fwidth(edge), 0.0, edge);`
        );
    };
    m.customProgramCacheKey = () => 'dw-photo';
    return m;
  }, [motion, width, height, radius]);
  useEffect(() => () => material.dispose(), [material]);
  return material;
}

export function PhotoCard3D({ placed, loopLen, active, near, motion, config, onHover, onOpen }: Props) {
  const mesh = useRef<THREE.Mesh>(null);
  const relZRef = useRef(-config.focusDistance);
  const map = useCardTexture(placed, near);
  const material = usePhotoMaterial(motion, placed.width, placed.height, config.cornerRadius);
  if (material.map !== map) {
    material.map = map;
    material.needsUpdate = true;
  }

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.getElapsedTime();
    const camZ = state.camera.position.z;

    // Wrap smoothly along Z so scrolling feels like an endless loop
    const z = wrapCardZ(placed.z, camZ, loopLen);
    const relZ = z - camZ;
    relZRef.current = relZ;

    mesh.current.position.z = z;
    mesh.current.position.y = placed.y + Math.sin(t * config.idleSpeed * 2 + placed.phase) * config.idleAmpY;

    // You can stop anywhere, so photos clear out before they grow big enough to cover the name or wash over the next room
    const ahead = -relZ;
    const frontFade = THREE.MathUtils.smoothstep(ahead, 8.2, 10.5);
    // On phones the title sits right over the next section, so that section stays hidden until you head for it
    const phone = state.size.width / state.size.height < 0.9;
    const farFade = 1 - THREE.MathUtils.smoothstep(ahead, phone ? 20 : 26, phone ? 31 : 46);
    const depthFade = frontFade * farFade;

    // Cards appear one after another on first load, in place
    const k = (motion.intro - motion.introHold - placed.order * motion.introStagger) / config.introFadeSec;
    const intro = THREE.MathUtils.smoothstep(k, 0, 1);

    material.opacity = intro * depthFade;
    mesh.current.visible = material.opacity > 0.01;
  });

  // Photos from other sections show in the distance, but they don't react
  const isInteractive = () => {
    const ahead = -relZRef.current;
    return active && ahead > 5 && ahead < 30 && material.opacity > 0.25;
  };

  const over = (e: ThreeEvent<PointerEvent>) => {
    if (!isInteractive()) return;
    e.stopPropagation();
    onHover(true);
  };
  const click = (e: ThreeEvent<MouseEvent>) => {
    if (!isInteractive()) return;
    e.stopPropagation();
    onOpen();
  };

  return (
    <mesh
      ref={mesh}
      material={material}
      position={[placed.x, placed.y, placed.z]}
      rotation={[0, placed.rotY, placed.rotZ]}
      onPointerOver={over}
      onPointerMove={over}
      onPointerOut={() => onHover(false)}
      onClick={click}
    >
      {/* Rows of vertices along the height give the bend something to curve */}
      <planeGeometry args={[placed.width, placed.height, 4, 32]} />
    </mesh>
  );
}
