// make-fingerprint-texture.mjs — writes Assets/Textures/RawprintFingerprint.png
//
// Deterministic code drawing (no generated image, no npm): node:zlib + a CRC32 table.
// 256 x 256 RGBA. RGB is white everywhere (the print material tints it raw pink).
// Alpha = five to six bold ridges, about 8 px wide, in an oval whorl (ridge centres at
// most 100 px from the centre, the oval narrower than it is tall), plus a soft halo that
// fades to zero before the texture edge (the print's built-in soft glow). Bold ridges
// keep a 2.5 cm mark from shimmering on the glasses; import it with mipmaps (trilinear).
//
// Run: node tools/make-fingerprint-texture.mjs   (from the project folder)

import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SIZE = 256;
const CENTRE = (SIZE - 1) / 2; // 127.5
const OVAL_X = 0.82; // the oval is 82% as wide as it is tall
const SPACING = 16.5; // px between ridge centres
const HALF_RIDGE = 4; // 8 px ridges
const AA = 0.9; // px of edge softening
const RIDGE_LIMIT = 100; // px: outermost ridge centre
const CORE = 5.5; // px: solid core dot of the whorl
const GLOW_PEAK = 0.34; // halo alpha inside the oval
const GLOW_START = 62; // px: halo starts fading here
const GLOW_END = 126; // px: halo is zero from here out (edge stays transparent)

function smoothstep(e0, e1, x) {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

function alphaAt(px, py) {
  const dx = px - CENTRE;
  const dy = py - CENTRE;
  const ox = dx / OVAL_X;
  const rho = Math.sqrt(ox * ox + dy * dy); // oval radius
  const theta = Math.atan2(dy, ox);
  // Whorl: one spiral arm per turn, gently wavy so it reads as skin, not a target.
  const wave = 1.2 * Math.sin(3 * theta + rho / 14);
  const spiral = rho + wave - (SPACING * (theta + Math.PI)) / (2 * Math.PI);
  const m = ((spiral % SPACING) + SPACING) % SPACING;
  const dist = Math.min(m, SPACING - m); // px to the nearest ridge centre line
  let ridge = 1 - smoothstep(HALF_RIDGE - AA, HALF_RIDGE + AA, dist);
  // Keep the whorl inside the oval: the outer ridge edge fades out past RIDGE_LIMIT.
  ridge *= 1 - smoothstep(RIDGE_LIMIT, RIDGE_LIMIT + HALF_RIDGE + AA, rho);
  // Solid core so the centre is not a pinhole.
  ridge = Math.max(ridge, 1 - smoothstep(CORE - AA, CORE + AA, rho));
  const rc = Math.sqrt(dx * dx + dy * dy); // circular radius for the halo
  const glow = GLOW_PEAK * (1 - smoothstep(GLOW_START, GLOW_END, rc));
  const a = ridge + glow * (1 - ridge);
  return Math.max(0, Math.min(1, a));
}

// --- PNG encoding -----------------------------------------------------------
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  CRC_TABLE[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const td = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(td), 0);
  return Buffer.concat([len, td, crc]);
}

const raw = Buffer.alloc(SIZE * (SIZE * 4 + 1));
let ridgePixels = 0;
let clearPixels = 0;
let edgeMax = 0;
for (let y = 0; y < SIZE; y++) {
  const row = y * (SIZE * 4 + 1);
  raw[row] = 0; // filter: none
  for (let x = 0; x < SIZE; x++) {
    // 2 x 2 supersampling for clean ridge edges.
    let a = 0;
    for (let sy = 0; sy < 2; sy++)
      for (let sx = 0; sx < 2; sx++) a += alphaAt(x - 0.25 + sx * 0.5, y - 0.25 + sy * 0.5);
    a /= 4;
    const byte = Math.round(a * 255);
    const o = row + 1 + x * 4;
    raw[o] = 255;
    raw[o + 1] = 255;
    raw[o + 2] = 255;
    raw[o + 3] = byte;
    if (byte >= 200) ridgePixels++;
    if (byte === 0) clearPixels++;
    if (x === 0 || y === 0 || x === SIZE - 1 || y === SIZE - 1) edgeMax = Math.max(edgeMax, byte);
  }
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(SIZE, 0);
ihdr.writeUInt32BE(SIZE, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // RGBA
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", ihdr),
  chunk("IDAT", deflateSync(raw, { level: 9 })),
  chunk("IEND", Buffer.alloc(0)),
]);

const here = dirname(fileURLToPath(import.meta.url));
const out = resolve(here, "..", "Assets", "Textures", "RawprintFingerprint.png");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, png);
const sha = createHash("sha256").update(png).digest("hex");
console.log(
  JSON.stringify({
    path: "Assets/Textures/RawprintFingerprint.png",
    size: `${SIZE}x${SIZE}`,
    bytes: png.length,
    sha256: sha,
    ridgePixelsAlphaGe200: ridgePixels,
    transparentPixels: clearPixels,
    edgeAlphaMax: edgeMax,
  })
);
