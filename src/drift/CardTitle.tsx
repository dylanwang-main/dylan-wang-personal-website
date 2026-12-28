/**
 * One card's name, just under its lower left corner. It ducks out while you
 * travel and wipes back in once the photo has settled.
 */
import { Ref, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import type { PlacedCard } from './cards';
import { wrapCardZ } from './PhotoCard3D';

export interface CardTitleHandle {
  update(
    card: PlacedCard | undefined,
    camera: THREE.Camera,
    size: { width: number; height: number },
    moving: boolean,
    loopLen: number
  ): void;
}

const corner = new THREE.Vector3();
const turn = new THREE.Euler();

export function CardTitle({ ref }: { ref: Ref<CardTitleHandle> }) {
  const box = useRef<HTMLDivElement>(null);
  const [text, setText] = useState('');
  const [shown, setShown] = useState(false);
  const now = useRef({ text: '', shown: false, stillSince: 0 });

  useImperativeHandle(ref, () => ({
    update(card, camera, size, moving, loopLen) {
      const t = performance.now();
      const n = now.current;
      if (moving) n.stillSince = t;
      const show = !!card && t - n.stillSince > 150;
      if (card && box.current) {
        const z = wrapCardZ(card.z, camera.position.z, loopLen);
        corner.set(-card.width / 2, -card.height / 2, 0).applyEuler(turn.set(0, card.rotY, card.rotZ));
        corner.x += card.x;
        corner.y += card.y;
        corner.z += z;
        corner.project(camera);
        const x = Math.max(20, (corner.x * 0.5 + 0.5) * size.width);
        const y = (0.5 - corner.y * 0.5) * size.height + 10;
        box.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        if (card.card.title !== n.text) setText((n.text = card.card.title));
      }
      if (show !== n.shown) setShown((n.shown = show));
    },
  }));

  return (
    <div ref={box} className="pointer-events-none absolute left-0 top-0 max-w-[300px] overflow-hidden text-base font-medium leading-snug text-ink">
      <span
        className="inline-block rounded bg-paper px-1.5"
        style={{
          transform: shown ? 'none' : 'translateY(110%)',
          opacity: shown ? 1 : 0,
          transition: shown ? 'transform .5s cubic-bezier(.22,1,.36,1), opacity .2s' : 'transform .12s, opacity .12s',
        }}
      >
        {text}
      </span>
    </div>
  );
}
