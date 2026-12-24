/**
 * assets.js — loads the kitchen, the marks, the typeface and the sounds.
 *
 * The pictures, the marks, the typeface and the sounds are the Lens's own files in Assets/. Only the
 * kitchen's shapes come from web/kitchen.bin: build.mjs packs them smaller out of the Lens's two models.
 */
import * as THREE from 'three';
import { lightTexture, loadLensFont, setTexture, sound } from './engine.js';
import { addRoom, addWater } from './scene.js';

const SOUNDS = ['SaladChime', 'OffViewPing', 'WashCompleteTone', 'WipeTick', 'KitchenClearChord',
  ...Array.from({ length: 8 }, (_, i) => 'PrintNote' + (i + 1))];

/** Loads everything the first picture needs. `onProgress` gets 0..1. BYTES_TO_LOAD comes from build.mjs. */
export async function loadKitchen(onProgress) {
  let loaded = 0;
  const get = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url}: ${response.status}`);
    const parts = [];
    for (const reader = response.body.getReader(); ;) {
      const { done, value } = await reader.read();
      if (done) break;
      parts.push(value);
      onProgress(Math.min(1, (loaded += value.length) / BYTES_TO_LOAD));
    }
    return new Blob(parts, { type: response.headers.get('content-type') || '' });
  };
  const picture = async (url) => {
    const image = new Image();
    const address = URL.createObjectURL(await get(url));
    image.src = address;
    await image.decode();
    URL.revokeObjectURL(address);
    const texture = lightTexture(new THREE.Texture(image));
    texture.needsUpdate = true;
    return texture;
  };

  const [marks, bin] = await Promise.all([
    picture('Assets/Textures/RawprintMarks.png'),
    get('web/kitchen.bin').then((b) => b.arrayBuffer()),
    loadLensFont('Assets/Fonts/Rubik-SemiBold.ttf'),
  ]);
  setTexture('../Textures/RawprintMarks.png', marks);

  const parts = unpack(bin);
  const files = [...new Set(parts.map((p) => p.picture))];
  const pictures = Object.fromEntries(await Promise.all(files.map(async (file) => {
    const texture = await picture('Assets/PreviewKitchen/Textures/' + file);
    texture.flipY = false; // glTF counts from the top of a picture
    return [file, texture];
  })));
  for (const { name, geometry, box, picture: file, bothSides, water } of parts) {
    const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
      map: pictures[file], side: bothSides ? THREE.DoubleSide : THREE.FrontSide, transparent: water, depthWrite: !water, toneMapped: false,
    }));
    mesh.name = name;
    mesh.position.fromArray(box.min);
    mesh.scale.fromArray(box.size);
    if (water) addWater(name, mesh);
    else addRoom(mesh);
  }
}

/** The meshes in kitchen.bin: a line of JSON, then their numbers. Positions are 0..1 inside each mesh's box (cm). */
function unpack(buffer) {
  const headBytes = new Uint32Array(buffer, 0, 1)[0];
  const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 4, headBytes)));
  const start = 4 + headBytes;
  return head.map((m) => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(new Uint16Array(buffer, start + m.position, m.vertices * 4), 4, true));
    geometry.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(buffer, start + m.uv, m.vertices * 2), 2, true));
    geometry.setIndex(new THREE.BufferAttribute(new Uint16Array(buffer, start + m.index, m.indices), 1));
    geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0.5, 0.5, 0.5), Math.sqrt(0.75));
    return { ...m, geometry };
  });
}

/** Turns the sound on. Browsers want this right after a click. */
export async function loadSounds() {
  const context = (sound.context = new AudioContext());
  sound.out = context.createGain();
  sound.out.connect(context.destination);
  await Promise.all(SOUNDS.map(async (name) => {
    const response = await fetch(`Assets/GeneratedSFX/${name}.wav`);
    sound.tracks[`../GeneratedSFX/${name}.wav`] = await context.decodeAudioData(await response.arrayBuffer());
  }));
}
