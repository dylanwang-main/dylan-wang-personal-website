/**
 * The giant section name standing behind each room's cards. The camera flies
 * through it on the way to the next room, so it fades out as you get close.
 */
import { useFrame } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

const TEX_H = 512;

function drawWord(canvas: HTMLCanvasElement, text: string) {
  const ctx = canvas.getContext('2d')!;
  const font = `400 ${TEX_H * 0.98}px Anton, Impact, sans-serif`;
  ctx.font = font;
  const m = ctx.measureText(text);
  const asc = m.actualBoundingBoxAscent;
  canvas.width = Math.ceil(m.width) + 8;
  canvas.height = Math.ceil(asc) + 8;
  ctx.font = font;
  ctx.fillStyle = '#F5F2E9';
  ctx.fillText(text, 4, asc + 4);
}

interface Props {
  text: string;
  z: number;
  /** Size of the visible area at this depth, in world units */
  viewW: number;
  viewH: number;
  active: boolean;
  introT: number;
}

export function RoomWord({ text, z, viewW, viewH, active, introT }: Props) {
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const { tex, aspect } = useMemo(() => {
    const canvas = document.createElement('canvas');
    drawWord(canvas, text.toUpperCase());
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return { tex: t, aspect: canvas.width / canvas.height };
  }, [text]);
  useEffect(() => () => tex.dispose(), [tex]);

  // As wide as the screen allows, but never so tall it reaches the wheel
  const w = Math.min(viewW * 0.86, viewH * 0.5 * aspect);
  const h = w / aspect;

  useFrame((state, delta) => {
    if (!mat.current) return;
    const dist = state.camera.position.z - z;
    const near = THREE.MathUtils.smoothstep(dist, 7, 17);
    const target = (active ? 1 : 0) * near * Math.min(1, introT / 0.8);
    mat.current.opacity = THREE.MathUtils.damp(mat.current.opacity, target, 7, delta);
  });

  return (
    <mesh position={[0, viewH * 0.07, z]}>
      <planeGeometry args={[w, h]} />
      <meshBasicMaterial ref={mat} map={tex} transparent opacity={0} toneMapped={false} fog={false} depthWrite={false} />
    </mesh>
  );
}
