/**
 * Card pictures, made once and kept for the whole visit. `warm` puts all of them
 * on the graphics card up front, so nothing has to load while you scroll.
 */
import * as THREE from 'three';
import type { Media } from '../content/types';
import { makeArtCanvas } from '../lib/art';

const TEX_WIDTH = 640;
const art = new WeakMap<Media, THREE.Texture>();
const photos = new WeakMap<Media, Promise<THREE.Texture | null>>();

function setUp<T extends THREE.Texture>(t: T) {
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function artTexture(media: Media) {
  let t = art.get(media);
  if (!t) art.set(media, (t = setUp(new THREE.CanvasTexture(makeArtCanvas(media, TEX_WIDTH)))));
  return t;
}

/** The real photo, or null when there is none, it's a video, or it fails to load */
export function photoTexture(media: Media) {
  let p = photos.get(media);
  if (!p) {
    p =
      media.src && media.kind !== 'video'
        ? new THREE.TextureLoader()
            .loadAsync(media.src)
            .then(async (t) => {
              await (t.image as HTMLImageElement).decode?.().catch(() => {});
              return setUp(t);
            })
            .catch(() => null)
        : Promise.resolve(null);
    photos.set(media, p);
  }
  return p;
}

const frame = () => new Promise((r) => requestAnimationFrame(r));

export async function warm(
  media: Media[],
  gl: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
  onProgress: (p: number) => void,
  stopped: () => boolean
) {
  let done = 0;
  const step = () => onProgress(++done / (media.length + 1));
  const loading = media.map((m) => photoTexture(m));
  for (let i = 0; i < media.length; i++) {
    const t = (await loading[i]) ?? artTexture(media[i]);
    if (stopped()) return;
    gl.initTexture(t);
    step();
    if (i % 2) await frame(); // a couple per frame keeps the intro smooth
  }
  await gl.compileAsync(scene, camera).catch(() => {});
  if (stopped()) return;
  await frame();
  step();
}
