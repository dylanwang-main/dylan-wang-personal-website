/**
 * One floating photo. Uses the real image or video when the media has a src,
 * otherwise the generated placeholder. It bends while the camera travels and
 * wraps seamlessly along Z as part of the infinite loop.
 */
import { ThreeEvent, useFrame } from '@react-three/fiber';
import { memo, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { navigate } from '../router';
import type { PlacedCard } from './cards';
import type { DriftConfig } from './config';
import type { Motion } from './PhotoDriftCanvas';
import { artTexture, photoTexture } from './textures';

interface Props {
  placed: PlacedCard;
  /** Total Z distance of the repeating section loop */
  loopLen: number;
  /** In the section you're on. Only these react to the pointer. */
  active: boolean;
  /** Near the current section (wrapping around the loop), so a clip should be playing */
  near: boolean;
  motion: Motion;
  config: DriftConfig;
  onHover: (id: string, on: boolean) => void;
}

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
  const [real, setReal] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let cancelled = false;
    photoTexture(media).then((t) => !cancelled && t && setReal(t));
    return () => {
      cancelled = true;
    };
  }, [media]);

  // Clips are heavy, so they wait until you're close
  const [close, setClose] = useState(near);
  if (near && !close) setClose(true);
  useEffect(() => {
    if (!media.src || media.kind !== 'video' || !close) return;
    const video = document.createElement('video');
    video.src = media.src;
    video.crossOrigin = 'anonymous';
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.play().catch(() => {});
    const t = new THREE.VideoTexture(video);
    t.colorSpace = THREE.SRGBColorSpace;
    setReal(t);
    return () => {
      video.pause();
      t.dispose();
    };
  }, [media, close]);

  return real ?? artTexture(media);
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

const raycast = THREE.Mesh.prototype.raycast;
const ignore = () => null;

/** Memoized: moving into another section only touches the cards it affects */
export const PhotoCard3D = memo(function PhotoCard3D({ placed, loopLen, active, near, motion, config, onHover }: Props) {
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
    onHover(placed.card.id, true);
  };
  const click = (e: ThreeEvent<MouseEvent>) => {
    if (!isInteractive()) return;
    e.stopPropagation();
    navigate(placed.card.href);
  };

  return (
    <mesh
      ref={mesh}
      material={material}
      position={[placed.x, placed.y, placed.z]}
      rotation={[0, placed.rotY, placed.rotZ]}
      onPointerOver={over}
      onPointerMove={over}
      onPointerOut={() => onHover(placed.card.id, false)}
      raycast={active ? raycast : ignore}
      onClick={click}
    >
      {/* Rows of vertices along the height give the bend something to curve */}
      <planeGeometry args={[placed.width, placed.height, 4, 32]} />
    </mesh>
  );
});
