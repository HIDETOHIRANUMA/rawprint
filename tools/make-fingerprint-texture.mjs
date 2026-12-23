// make-fingerprint-texture.mjs — writes Assets/Textures/RawprintFingerprint.png
//
// Deterministic code drawing (no generated image, no npm, no randomness): node:zlib + a CRC32
// table. 256 x 256 RGBA. RGB is white everywhere (the print material tints it raw pink).
//
// Alpha draws a LOOP fingerprint, so a 2.5 cm mark reads as a print, not a target:
// - Ridge flow: the iso-lines of the distance to a curved core spine give nested U's that
//   turn around a hairpin core (the spine's upper end, a little above the centre) and open
//   along the spine toward the lower left. Away from the spine, and toward the bottom, that
//   flow blends (doubled angles) into an outer flow that is flat at the bottom and arches over
//   the fingertip top; where the two meet at the lower right a delta forms.
// - Ridges are evenly spaced streamlines of that flow, seeded from the hairpin outward, 16.5 px
//   apart and drawn 8 px wide with round ends. Where the flow converges a ridge ends; where it
//   spreads a new one starts, as on a real print. The tool reports how many U ridges it drew.
// - Every long ridge gets 2-3 short breaks or ridge endings (a short piece removed), at a
//   per-ridge phase so the breaks of neighbouring ridges do not line up.
// - The ridge field is an oval 164 x 200 px (82% as wide as tall, inside the print's light rim)
//   whose ridges fade out over its last 14 px. The soft glow sits mostly outside the ridges:
//   0.08 alpha between ridges, rising to 0.30 at the oval edge, zero 24 px outside it, so the
//   texture edge stays transparent.
// Bold ridges keep the 2.5 cm mark from shimmering on the glasses; import it with mipmaps and
// trilinear filtering (the existing .meta has both).
//
// Run: node tools/make-fingerprint-texture.mjs [--out <file.png>]   (from the project folder)

import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const SIZE = 256;
const CENTRE = (SIZE - 1) / 2; // 127.5

// Print frame: X right, Y UP, origin at the texture centre, px. Pixel (col, row) is at
// X = col - CENTRE, Y = CENTRE - row, so the print's top is the image's top.
const OVAL_A = 82; // half width of the ridge oval (82% of the height)
const OVAL_B = 100; // half height: 2.5 cm of the 3.2 cm print quad
const PITCH = 16.5; // px between ridge centre lines
const HALF_RIDGE = 4; // 8 px ridges
const AA = 0.9; // px of edge softening
const FADE_PX = 14; // ridges fade out over the oval's last 14 px

// Loop spine (cubic Bezier from the core toward the lower-left opening). Its distance field
// gives exact nested U's: the hairpin turns around SPINE[0] and every U opens along the spine.
const SPINE_CTRL = [[6, 8], [-10, -28], [-58, -60], [-130, -78]];
const SPINE_N = 120;
const SPINE = [];
for (let i = 0; i <= SPINE_N; i++) {
  const t = i / SPINE_N;
  const u = 1 - t;
  const b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
  SPINE.push([
    b[0] * SPINE_CTRL[0][0] + b[1] * SPINE_CTRL[1][0] + b[2] * SPINE_CTRL[2][0] + b[3] * SPINE_CTRL[3][0],
    b[0] * SPINE_CTRL[0][1] + b[1] * SPINE_CTRL[1][1] + b[2] * SPINE_CTRL[2][1] + b[3] * SPINE_CTRL[3][1],
  ]);
}
const CORE = { x: SPINE[0][0], y: SPINE[0][1] };
const LOOP_R0 = 62; // pure U's out to here (px from the spine) ...
const LOOP_R1 = 104; // ... blended into the outer flow by here
const ARCH_K = 0.008; // rad per px of X: how strongly the top ridges arch
const BOT_Y0 = 35; // below Y = -BOT_Y0 the loop flow gives way ...
const BOT_Y1 = 100; // ... to the flat bottom flow by Y = -BOT_Y1
const ARCH_Y0 = 0; // arch starts above this Y ...
const ARCH_Y1 = 95; // ... and is full here

/** Nearest point of the spine: distance, point, unit tangent, parameter 0..1. */
function spineNearest(x, y) {
  let best = Infinity;
  let bq = SPINE[0];
  let bt = [0, -1];
  let bp = 0;
  for (let i = 0; i < SPINE_N; i++) {
    const a = SPINE[i];
    const b = SPINE[i + 1];
    const vx = b[0] - a[0];
    const vy = b[1] - a[1];
    const vv = vx * vx + vy * vy;
    let t = ((x - a[0]) * vx + (y - a[1]) * vy) / vv;
    t = t < 0 ? 0 : t > 1 ? 1 : t;
    const qx = a[0] + vx * t;
    const qy = a[1] + vy * t;
    const d = (x - qx) * (x - qx) + (y - qy) * (y - qy);
    if (d < best) {
      best = d;
      bq = [qx, qy];
      const l = Math.sqrt(vv);
      bt = [vx / l, vy / l];
      bp = (i + t) / SPINE_N;
    }
  }
  return { d: Math.sqrt(best), qx: bq[0], qy: bq[1], tx: bt[0], ty: bt[1], t: bp };
}

const H = 0.5; // streamline step, px
const MAX_STEPS = 1600; // per direction
const D_TEST = 0.62 * PITCH; // a ridge ends this close to another
const SEED_EVERY = 6; // try new seeds every 6 steps (3 px) along a ridge
const SEED_MIN = 0.98 * PITCH; // a seed needs this much room
const SING_STOP = 2.5; // px: stop at the core
const MIN_LEN = 12; // px: shorter streamlines are dropped
const DOMAIN = 1.05; // trace a little past the oval (rho), the fade hides the ends

const GAP_MIN = 5; // visible gap of a break, px (round ends included)
const GAP_MAX = 8;

const HALO_IN = 0.08; // glow between ridges, inside the oval
const GLOW_PEAK = 0.3; // glow at the oval edge
const GLOW_OUT = 24; // px outside the oval where the glow reaches zero

function smoothstep(e0, e1, x) {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
}

/** Oval radius: 1 on the ridge oval's edge. */
function rhoAt(x, y) {
  const u = x / OVAL_A;
  const v = y / OVAL_B;
  return Math.sqrt(u * u + v * v);
}

/** Signed px distance to the ridge oval (negative inside), first order. */
function edgeDist(x, y) {
  const r = rhoAt(x, y);
  if (r < 1e-6) return -OVAL_A;
  const gx = x / (OVAL_A * OVAL_A);
  const gy = y / (OVAL_B * OVAL_B);
  const g = Math.sqrt(gx * gx + gy * gy) / r;
  return (r - 1) / g;
}

/** Deterministic hash in [0, 1) for integer pairs. */
function hash01(a, b) {
  let h = (Math.imul(a + 1, 73856093) ^ Math.imul(b + 7, 19349663)) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 0x5bd1e995) >>> 0;
  h = (h ^ (h >>> 15)) >>> 0;
  return h / 4294967296;
}

// --- ridge flow ----------------------------------------------------------------

/** Unit ridge direction (a line field: the sign is arbitrary). */
function dirAt(x, y) {
  const s = spineNearest(x, y);
  const tL = s.d > 1e-6 ? Math.atan2(x - s.qx, -(y - s.qy)) : Math.atan2(s.ty, s.tx);
  const tF = -ARCH_K * x * smoothstep(ARCH_Y0, ARCH_Y1, y);
  const w = (1 - smoothstep(LOOP_R0, LOOP_R1, s.d)) * (1 - smoothstep(BOT_Y0, BOT_Y1, -y));
  const vx = w * Math.cos(2 * tL) + (1 - w) * Math.cos(2 * tF);
  const vy = w * Math.sin(2 * tL) + (1 - w) * Math.sin(2 * tF);
  const t = 0.5 * Math.atan2(vy, vx);
  return [Math.cos(t), Math.sin(t)];
}

/** Midpoint step of length H along the flow, keeping the travel direction (px, py). */
function step(x, y, px, py) {
  let [ax, ay] = dirAt(x, y);
  if (ax * px + ay * py < 0) {
    ax = -ax;
    ay = -ay;
  }
  let [bx, by] = dirAt(x + ax * H * 0.5, y + ay * H * 0.5);
  if (bx * ax + by * ay < 0) {
    bx = -bx;
    by = -by;
  }
  return [x + bx * H, y + by * H, bx, by];
}

function nearSingular(x, y, r) {
  const cx = x - CORE.x;
  const cy = y - CORE.y;
  return cx * cx + cy * cy < r * r;
}

// --- point grid (for spacing) --------------------------------------------------

const GRID_ORIGIN = -150;
const GRID_CELL = PITCH;
const GRID_N = Math.ceil(300 / GRID_CELL);
const grid = Array.from({ length: GRID_N * GRID_N }, () => []);

function cellIndex(x, y) {
  const i = Math.floor((x - GRID_ORIGIN) / GRID_CELL);
  const j = Math.floor((y - GRID_ORIGIN) / GRID_CELL);
  if (i < 0 || j < 0 || i >= GRID_N || j >= GRID_N) return -1;
  return j * GRID_N + i;
}

function addPoints(pts) {
  for (const p of pts) {
    const c = cellIndex(p[0], p[1]);
    if (c >= 0) grid[c].push(p);
  }
}

/** Distance from (x, y) to the nearest stored ridge point, up to one cell away. */
function nearestStored(x, y) {
  const i0 = Math.floor((x - GRID_ORIGIN) / GRID_CELL);
  const j0 = Math.floor((y - GRID_ORIGIN) / GRID_CELL);
  let best = Infinity;
  for (let j = j0 - 1; j <= j0 + 1; j++) {
    if (j < 0 || j >= GRID_N) continue;
    for (let i = i0 - 1; i <= i0 + 1; i++) {
      if (i < 0 || i >= GRID_N) continue;
      const cell = grid[j * GRID_N + i];
      for (let k = 0; k < cell.length; k++) {
        const dx = cell[k][0] - x;
        const dy = cell[k][1] - y;
        const d = dx * dx + dy * dy;
        if (d < best) best = d;
      }
    }
  }
  return Math.sqrt(best);
}

// --- streamlines -----------------------------------------------------------------

/** One ridge through the seed, traced both ways until it leaves, nears a ridge or a singularity. */
function trace(sx, sy) {
  const [d0x, d0y] = dirAt(sx, sy);
  const halves = [];
  for (const sgn of [1, -1]) {
    const pts = [];
    let x = sx;
    let y = sy;
    let px = d0x * sgn;
    let py = d0y * sgn;
    for (let n = 0; n < MAX_STEPS; n++) {
      const s = step(x, y, px, py);
      x = s[0];
      y = s[1];
      px = s[2];
      py = s[3];
      if (rhoAt(x, y) > DOMAIN || nearSingular(x, y, SING_STOP)) break;
      if (nearestStored(x, y) < D_TEST) break;
      pts.push([x, y]);
    }
    halves.push(pts);
  }
  const line = halves[1].reverse();
  const seedIndex = line.length;
  line.push([sx, sy]);
  for (const p of halves[0]) line.push(p);
  return { pts: line, seedIndex };
}

function lengthOf(pts) {
  return Math.max(0, pts.length - 1) * H;
}

const lines = [];
{
  // The hairpin: half a pitch from the core, on the far side from the spine (the loop's head).
  const hx = SPINE[0][0] - SPINE[1][0];
  const hy = SPINE[0][1] - SPINE[1][1];
  const hl = Math.sqrt(hx * hx + hy * hy);
  const first = trace(CORE.x + (PITCH / 2) * (hx / hl), CORE.y + (PITCH / 2) * (hy / hl));
  lines.push(first);
  addPoints(first.pts);
  for (let q = 0; q < lines.length; q++) {
    const pts = lines[q].pts;
    for (let i = 0; i < pts.length; i += SEED_EVERY) {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      let tx = b[0] - a[0];
      let ty = b[1] - a[1];
      const tl = Math.sqrt(tx * tx + ty * ty);
      if (tl < 1e-9) continue;
      tx /= tl;
      ty /= tl;
      for (const sgn of [1, -1]) {
        const cx = pts[i][0] - sgn * ty * PITCH;
        const cy = pts[i][1] + sgn * tx * PITCH;
        if (rhoAt(cx, cy) > 1.0 || nearSingular(cx, cy, PITCH * 0.5)) continue;
        if (nearestStored(cx, cy) < SEED_MIN) continue;
        const line = trace(cx, cy);
        if (lengthOf(line.pts) < MIN_LEN) continue;
        lines.push(line);
        addPoints(line.pts);
      }
    }
  }
}

// --- breaks: 2-3 short breaks or ridge endings per long ridge ------------------------

const VISIBLE = -FADE_PX; // edgeDist below this is fully visible
let breaksAdded = 0;
let interiorEndings = 0;
const featureCounts = [];
const pieces = [];
for (let li = 0; li < lines.length; li++) {
  const { pts, seedIndex } = lines[li];
  const n = pts.length;
  const arc = new Float64Array(n);
  for (let i = 1; i < n; i++) arc[i] = arc[i - 1] + H;
  let first = -1;
  let last = -1;
  for (let i = 0; i < n; i++) {
    if (edgeDist(pts[i][0], pts[i][1]) < VISIBLE) {
      if (first < 0) first = i;
      last = i;
    }
  }
  if (first < 0) {
    pieces.push(pts);
    continue;
  }
  const visLen = arc[last] - arc[first];
  let ends = 0;
  if (edgeDist(pts[0][0], pts[0][1]) < VISIBLE) ends++;
  if (edgeDist(pts[n - 1][0], pts[n - 1][1]) < VISIBLE) ends++;
  interiorEndings += ends;
  const target = visLen < 45 ? 0 : visLen < 120 ? 2 : 3;
  const want = visLen < 45 ? 0 : Math.max(target - ends, visLen >= 80 ? 1 : 0);
  // Break centres spread over the visible run, jittered per ridge, clear of the ends and of
  // the hairpin's head (line 0 turns around the core at its seed).
  const cuts = [];
  for (let k = 0; k < want; k++) {
    const phase = hash01(li, 977);
    const jitter = (hash01(li, k) - 0.5) * 0.3;
    let s = arc[first] + visLen * (((k + phase + jitter) / want) % 1);
    s = Math.min(Math.max(s, arc[first] + 12), arc[last] - 12);
    if (li === 0 && Math.abs(s - arc[seedIndex]) < 26) s = arc[seedIndex] + (s < arc[seedIndex] ? -26 : 26);
    const gap = GAP_MIN + (GAP_MAX - GAP_MIN) * hash01(li + 101, k);
    const half = gap / 2 + HALF_RIDGE;
    if (cuts.some((c) => s - half < c[1] + 10 && s + half > c[0] - 10)) continue;
    cuts.push([s - half, s + half]);
  }
  cuts.sort((p, q) => p[0] - q[0]);
  breaksAdded += cuts.length;
  if (visLen >= 45) featureCounts.push(cuts.length + ends);
  let cur = [];
  let c = 0;
  for (let i = 0; i < n; i++) {
    while (c < cuts.length && arc[i] > cuts[c][1]) c++;
    const inCut = c < cuts.length && arc[i] >= cuts[c][0] && arc[i] <= cuts[c][1];
    if (inCut) {
      if (cur.length) pieces.push(cur);
      cur = [];
    } else {
      cur.push(pts[i]);
    }
  }
  if (cur.length) pieces.push(cur);
}

// U ridges: lines whose two ends run along the spine on opposite sides of it.
function isU(pts) {
  if (pts.length < 2) return false;
  const ends = [pts[0], pts[pts.length - 1]].map((p) => {
    const s = spineNearest(p[0], p[1]);
    return { t: s.t, side: Math.sign(s.tx * (p[1] - s.qy) - s.ty * (p[0] - s.qx)) };
  });
  return ends[0].t > 0.12 && ends[1].t > 0.12 && ends[0].side !== ends[1].side;
}
const loopRidges = lines.filter((l) => isU(l.pts)).length;

// --- segment grid (for drawing) ---------------------------------------------------

const SEG_CELL = 8;
const SEG_N = Math.ceil(300 / SEG_CELL);
const segGrid = Array.from({ length: SEG_N * SEG_N }, () => []);
const REACH = HALF_RIDGE + AA + 1;
for (const pts of pieces) {
  const segs = pts.length > 1 ? pts.length - 1 : 1;
  for (let i = 0; i < segs; i++) {
    const a = pts[i];
    const b = pts[Math.min(i + 1, pts.length - 1)];
    const seg = [a[0], a[1], b[0], b[1]];
    const i0 = Math.floor((Math.min(a[0], b[0]) - REACH - GRID_ORIGIN) / SEG_CELL);
    const i1 = Math.floor((Math.max(a[0], b[0]) + REACH - GRID_ORIGIN) / SEG_CELL);
    const j0 = Math.floor((Math.min(a[1], b[1]) - REACH - GRID_ORIGIN) / SEG_CELL);
    const j1 = Math.floor((Math.max(a[1], b[1]) + REACH - GRID_ORIGIN) / SEG_CELL);
    for (let j = Math.max(0, j0); j <= Math.min(SEG_N - 1, j1); j++)
      for (let ii = Math.max(0, i0); ii <= Math.min(SEG_N - 1, i1); ii++) segGrid[j * SEG_N + ii].push(seg);
  }
}

function ridgeDist(x, y) {
  const i = Math.floor((x - GRID_ORIGIN) / SEG_CELL);
  const j = Math.floor((y - GRID_ORIGIN) / SEG_CELL);
  if (i < 0 || j < 0 || i >= SEG_N || j >= SEG_N) return Infinity;
  const cell = segGrid[j * SEG_N + i];
  let best = Infinity;
  for (let k = 0; k < cell.length; k++) {
    const [ax, ay, bx, by] = cell[k];
    const vx = bx - ax;
    const vy = by - ay;
    const wx = x - ax;
    const wy = y - ay;
    const vv = vx * vx + vy * vy;
    const t = vv > 1e-12 ? Math.min(1, Math.max(0, (wx * vx + wy * vy) / vv)) : 0;
    const dx = wx - vx * t;
    const dy = wy - vy * t;
    const d = dx * dx + dy * dy;
    if (d < best) best = d;
  }
  return Math.sqrt(best);
}

/** Ridge coverage (0..1) and glow at a point of the print frame. */
function sample(x, y) {
  const e = edgeDist(x, y);
  let ridge = 0;
  if (e < 0) {
    ridge = 1 - smoothstep(HALF_RIDGE - AA, HALF_RIDGE + AA, ridgeDist(x, y));
    ridge *= 1 - smoothstep(-FADE_PX, 0, e);
  }
  let glow;
  if (e < -FADE_PX) glow = HALO_IN;
  else if (e < 2) glow = HALO_IN + (GLOW_PEAK - HALO_IN) * smoothstep(-FADE_PX, 2, e);
  else glow = GLOW_PEAK * (1 - smoothstep(2, GLOW_OUT, e));
  return [ridge, glow];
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
let valleyMax = 0; // between ridges, well inside the oval
let glowOutsideMax = 0; // outside the oval
for (let row = 0; row < SIZE; row++) {
  const o0 = row * (SIZE * 4 + 1);
  raw[o0] = 0; // filter: none
  for (let col = 0; col < SIZE; col++) {
    // 2 x 2 supersampling for clean ridge edges.
    let a = 0;
    let cover = 0;
    for (let sy = 0; sy < 2; sy++)
      for (let sx = 0; sx < 2; sx++) {
        const x = col - 0.25 + sx * 0.5 - CENTRE;
        const y = CENTRE - (row - 0.25 + sy * 0.5);
        const [ridge, glow] = sample(x, y);
        a += ridge + glow * (1 - ridge);
        cover += ridge;
      }
    a /= 4;
    cover /= 4;
    const byte = Math.round(Math.max(0, Math.min(1, a)) * 255);
    const o = o0 + 1 + col * 4;
    raw[o] = 255;
    raw[o + 1] = 255;
    raw[o + 2] = 255;
    raw[o + 3] = byte;
    if (byte >= 200) ridgePixels++;
    if (byte === 0) clearPixels++;
    if (col === 0 || row === 0 || col === SIZE - 1 || row === SIZE - 1) edgeMax = Math.max(edgeMax, byte);
    const e = edgeDist(col - CENTRE, CENTRE - row);
    if (e < -FADE_PX - 2 && cover < 0.01) valleyMax = Math.max(valleyMax, byte);
    if (e > 1) glowOutsideMax = Math.max(glowOutsideMax, byte);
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
const outArg = process.argv.indexOf("--out");
const out =
  outArg > 0 && process.argv[outArg + 1]
    ? resolve(process.argv[outArg + 1])
    : resolve(here, "..", "Assets", "Textures", "RawprintFingerprint.png");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, png);
const sha = createHash("sha256").update(png).digest("hex");
featureCounts.sort((p, q) => p - q);
console.log(
  JSON.stringify({
    path: out,
    size: `${SIZE}x${SIZE}`,
    bytes: png.length,
    sha256: sha,
    ridges: lines.length,
    uRidgesAroundCore: loopRidges,
    breaksAdded,
    interiorEndings,
    breaksPlusEndingsPerLongRidge: featureCounts,
    ridgePixelsAlphaGe200: ridgePixels,
    transparentPixels: clearPixels,
    edgeAlphaMax: edgeMax,
    valleyAlphaMaxInside: +(valleyMax / 255).toFixed(3),
    glowAlphaMaxOutside: +(glowOutsideMax / 255).toFixed(3),
  })
);

