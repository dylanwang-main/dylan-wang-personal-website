/** The lights that rush past in the fast lane. Invisible, and skipped, the rest of the time. */
import { useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { Motion } from './PhotoDriftCanvas';

const COUNT = 150;
const DEPTH = 90;
const dummy = new THREE.Object3D();

export function Streaks({ motion }: { motion: Motion }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const mat = useRef<THREE.MeshBasicMaterial>(null);
  const lines = useMemo(
    () =>
      Array.from({ length: COUNT }, () => {
        const a = Math.random() * Math.PI * 2;
        const r = 5 + Math.random() * 13; // leaves the middle open, like a tunnel
        return { x: Math.cos(a) * r * 1.3, y: Math.sin(a) * r, z: Math.random() * DEPTH, thick: 0.6 + Math.random() };
      }),
    []
  );
  const colors = useMemo(() => {
    const c = new Float32Array(COUNT * 3);
    const ivory = new THREE.Color('#F5F2E9');
    const orange = new THREE.Color('#E8793B');
    for (let i = 0; i < COUNT; i++) (i % 6 === 0 ? orange : ivory).toArray(c, i * 3);
    return c;
  }, []);

  useFrame(({ camera }) => {
    if (!mesh.current || !mat.current) return;
    mesh.current.visible = motion.warp > 0.02;
    if (!mesh.current.visible) return;
    mat.current.opacity = motion.warp * 0.9;
    const length = 0.4 + Math.min(16, Math.abs(motion.speed) * 0.13);
    lines.forEach((l, i) => {
      const rel = ((((l.z - camera.position.z) % DEPTH) + DEPTH) % DEPTH) - DEPTH + 4;
      dummy.position.set(l.x, l.y, camera.position.z + rel);
      dummy.scale.set(l.thick, l.thick, length);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, COUNT]} frustumCulled={false} raycast={() => null} visible={false}>
      <boxGeometry args={[0.035, 0.035, 1]}>
        <instancedBufferAttribute attach="attributes-color" args={[colors, 3]} />
      </boxGeometry>
      <meshBasicMaterial ref={mat} vertexColors transparent opacity={0} depthWrite={false} toneMapped={false} />
    </instancedMesh>
  );
}
