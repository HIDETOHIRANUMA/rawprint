/**
 * build.mjs — makes the browser version: web/kitchen.bin and web/rawprint.js.
 *
 *   cd web && npm install && npm run build
 *
 * rawprint.js holds the page, three.js and the Lens's scripts as they are in Assets/Scripts; only their
 * imports of the Interaction Kit are pointed at interaction-kit.js. kitchen.bin holds the shapes of the
 * Lens's two kitchen models without their pictures, which the page takes from Assets.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ASSETS = path.join(HERE, '../Assets');
const PICTURES = path.join(ASSETS, 'PreviewKitchen/Textures');

/** What each import of the Interaction Kit gets instead. */
const KIT = {
  'Components/Interaction/Interactable/Interactable': "export { Interactable } from './interaction-kit.js'",
  'Components/Interaction/HandVisual/HandVisual': "export { HandMeshType } from './interaction-kit.js'",
  'Core/Interactor/Interactor': "export { TargetingMode } from './interaction-kit.js'",
  'Providers/CameraProvider/WorldCameraFinderProvider': "export { WorldCameraFinderProvider as default } from './interaction-kit.js'",
  'Utils/Event': "export { Event as default } from './interaction-kit.js'",
  IK: "export { IK } from './interaction-kit.js'",
};

const interactionKit = {
  name: 'interaction-kit',
  setup(b) {
    b.onResolve({ filter: /^InteractionKit\.lspkg\// }, (a) => ({ path: a.path.replace('InteractionKit.lspkg/', ''), namespace: 'kit' }));
    b.onLoad({ filter: /.*/, namespace: 'kit' }, (a) => {
      if (!KIT[a.path]) throw new Error('interaction-kit.js has no ' + a.path);
      return { contents: KIT[a.path], resolveDir: HERE };
    });
  },
};

function readModel(file) {
  const glb = fs.readFileSync(path.join(ASSETS, 'PreviewKitchen', file));
  const jsonBytes = glb.readUInt32LE(12);
  const gltf = JSON.parse(glb.subarray(20, 20 + jsonBytes).toString());
  const bin = glb.subarray(20 + jsonBytes + 8);
  const read = (id, parts) => {
    const accessor = gltf.accessors[id];
    const view = gltf.bufferViews[accessor.bufferView];
    const start = (view.byteOffset || 0) + (accessor.byteOffset || 0);
    const bytes = bin.subarray(start, start + accessor.count * parts * 4);
    const copy = new Uint8Array(bytes).buffer;
    return accessor.componentType === 5126 ? new Float32Array(copy) : new Uint32Array(copy);
  };
  return gltf.nodes.map((node) => {
    const [primitive] = gltf.meshes[node.mesh].primitives;
    const material = gltf.materials[primitive.material];
    return {
      name: node.name,
      picture: material.name, // "kitchen_top" is top.jpg, "water_stream" is water_stream.png
      bothSides: !!material.doubleSided,
      water: material.alphaMode === 'BLEND',
      position: read(primitive.attributes.POSITION, 3),
      uv: read(primitive.attributes.TEXCOORD_0, 2),
      index: read(primitive.indices, 1),
    };
  });
}

/** Metres to whole numbers inside the mesh's own box: at most 0.05 mm off for the things on the counter. */
function packKitchen(meshes) {
  const chunks = [];
  let size = 0;
  const put = (array) => {
    const at = size;
    const bytes = Buffer.from(array.buffer);
    chunks.push(bytes, Buffer.alloc((4 - (bytes.length % 4)) % 4));
    size += Math.ceil(bytes.length / 4) * 4;
    return at;
  };
  const head = meshes.map((m) => {
    const vertices = m.position.length / 3;
    if (vertices > 65536) throw new Error(m.name + ' is too big for 16-bit indices');
    const min = [Infinity, Infinity, Infinity];
    const max = [-Infinity, -Infinity, -Infinity];
    m.position.forEach((v, i) => { min[i % 3] = Math.min(min[i % 3], v); max[i % 3] = Math.max(max[i % 3], v); });
    const span = min.map((v, k) => max[k] - v || 1e-6);
    const position = new Uint16Array(vertices * 4);
    for (let v = 0; v < vertices; v++) for (let k = 0; k < 3; k++) position[v * 4 + k] = Math.round(((m.position[v * 3 + k] - min[k]) / span[k]) * 65535);
    if (m.uv.some((v) => v < -1e-4 || v > 1.0001)) throw new Error(m.name + ' repeats its picture');
    const uv = Uint16Array.from(m.uv, (v) => Math.round(Math.min(1, Math.max(0, v)) * 65535));
    const file = m.picture.replace('kitchen_', '');
    return {
      name: m.name,
      picture: file + (m.water ? '.png' : '.jpg'),
      bothSides: m.bothSides,
      water: m.water,
      box: { min: min.map((v) => v * 100), size: span.map((v) => v * 100) },
      vertices,
      indices: m.index.length,
      position: put(position),
      uv: put(uv),
      index: put(Uint16Array.from(m.index)),
    };
  });
  let text = JSON.stringify(head);
  while ((Buffer.byteLength(text) + 4) % 4) text += ' ';
  const length = Buffer.alloc(4);
  length.writeUInt32LE(Buffer.byteLength(text));
  fs.writeFileSync(path.join(HERE, 'kitchen.bin'), Buffer.concat([length, Buffer.from(text), ...chunks]));
  return [...new Set(head.map((m) => m.picture))];
}

const pictures = packKitchen([...readModel('PreviewKitchen.glb'), ...readModel('PreviewWater.glb')]);
const firstFiles = [path.join(HERE, 'kitchen.bin'), path.join(ASSETS, 'Textures/RawprintMarks.png'), ...pictures.map((p) => path.join(PICTURES, p))];
const bytesToLoad = firstFiles.reduce((sum, file) => sum + fs.statSync(file).size, 0);

await build({
  entryPoints: [path.join(HERE, 'page.js')],
  outfile: path.join(HERE, 'rawprint.js'),
  bundle: true,
  format: 'esm',
  minify: true,
  keepNames: true,
  target: 'es2021',
  legalComments: 'eof',
  define: { BYTES_TO_LOAD: String(bytesToLoad) },
  tsconfigRaw: { compilerOptions: { experimentalDecorators: true, useDefineForClassFields: false } },
  plugins: [interactionKit],
  logLevel: 'info',
});
console.log(`kitchen.bin ${(fs.statSync(path.join(HERE, 'kitchen.bin')).size / 1e6).toFixed(1)} MB, first load ${(bytesToLoad / 1e6).toFixed(1)} MB`);
