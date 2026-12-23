/**
 * RawprintSurfaceHit.ts — where a touch lands on a stand-in target: its collider, or its visible parts.
 * Owns: pure geometry in a target's LOCAL frame (cm). touchSurface (one centred box or cylinder, the
 *   collider): the near-side entry of the eye -> touch ray, else the closest surface point.
 *   touchParts (the visible parts of a thin thing, see Core/RawprintKitchenLayout: boxes and
 *   cylinders with a local centre, a cylinder along a local axis or any direction, an end that joins
 *   a neighbour open): the first entry of the eye ray into any part, else the closest point on the
 *   parts' user-facing side, else the closest surface point. Always the unit outward normal.
 * Inputs: none. NO imports, no Lens globals or types, erasable TypeScript only: Node runs it for
 *   tests/rawprint-surface-hit.test.ts and tests/rawprint-surface-parts.test.ts. A Lens vec3 is a Vec3.
 * Must not: touch the scene or keep references to caller objects (every result is new).
 */

export type Vec3 = { x: number; y: number; z: number };
/** Local axis index: 0 = x, 1 = y, 2 = z. */
export type ShapeAxis = 0 | 1 | 2;
/** A collider shape centred on its SceneObject's origin, in that object's local frame. */
export type SurfaceShape =
  | { kind: "box"; size: Vec3 }
  | { kind: "cylinder"; axis: ShapeAxis; radius: number; length: number };
/** A point on the shape's surface and the unit outward normal there (local frame). */
export interface SurfacePoint { point: Vec3; normal: Vec3; via: "ray" | "closest" }
/**
 * One visible part, in the target's local frame (cm), centred at `centre` (default the origin).
 * A cylinder's axis is a local axis index or any direction (a Vec3). openLow / openHigh: its -axis /
 * +axis end joins a neighbouring part, so that end is not a surface a touch can land on.
 */
export type SurfacePart = { kind: "box"; size: Vec3; centre?: Vec3 } | {
  kind: "cylinder"; axis: ShapeAxis | Vec3; radius: number; length: number; centre?: Vec3; openLow?: boolean; openHigh?: boolean;
};
/** A touch resolved onto parts[part]: target-local point and unit outward normal. */
export interface PartPoint extends SurfacePoint { part: number }

/** User-facing: the outward normal is within acos(0.7) ~ 45.6 deg of the direction to the eye. */
export const FACING_MIN_COS = 0.7;

const PARALLEL = 1e-9; // |direction component| below this: the ray runs parallel to that slab
const MIN_NORMAL_SQ = 1e-6; // a usable normal is at least 1e-3 long
const COVER_EPS = 1e-4; // a point this far inside another part is hidden by it

/** Finite and at least 1e-3 long. */
export function usableNormal(n: Vec3 | null | undefined): boolean {
  return !!n && isFinite(n.x) && isFinite(n.y) && isFinite(n.z) && n.x * n.x + n.y * n.y + n.z * n.z >= MIN_NORMAL_SQ;
}

/** The last-resort normal: from the point toward the eye, else up. Always unit length. */
export function normalTowardEye(eye: Vec3 | null, point: Vec3): Vec3 {
  const d = eye && finite(eye) && finite(point) ? sub(eye, point) : null;
  return d && usableNormal(d) ? unit(d) : { x: 0, y: 1, z: 0 };
}

/** True when every size is finite and positive (a cylinder may have length 0: a disc). */
export function shapeIsValid(s: SurfaceShape | null | undefined): boolean {
  if (!s) return false;
  if (s.kind === "box") return !!s.size && finite(s.size) && s.size.x > 0 && s.size.y > 0 && s.size.z > 0;
  return s.kind === "cylinder" && (s.axis === 0 || s.axis === 1 || s.axis === 2) && isFinite(s.radius) &&
    s.radius > 0 && isFinite(s.length) && s.length >= 0;
}

/**
 * The touched surface point for a pinch at `pinch` seen from `eye` (both local): the near-side
 * entry of the ray eye -> pinch, else (no eye, eye inside the shape, or the ray misses) the
 * closest surface point to the pinch. Null only for an invalid shape or a non-finite pinch.
 */
export function touchSurface(shape: SurfaceShape, eye: Vec3 | null, pinch: Vec3): SurfacePoint | null {
  if (!shapeIsValid(shape) || !finite(pinch)) return null;
  const hit = eye && finite(eye) && usableNormal(sub(pinch, eye)) ? rayEntry(shape, eye, sub(pinch, eye)) : null;
  return hit || closestOnSurface(shape, pinch);
}

/**
 * Near-side entry of the ray origin + t * dir (t >= 0) into the shape, with the entry face's outward
 * normal. Null when it misses, starts inside the shape, or the shape is invalid.
 */
export function rayEntry(shape: SurfaceShape, origin: Vec3, dir: Vec3): SurfacePoint | null {
  if (!shapeIsValid(shape) || !finite(origin) || !finite(dir)) return null;
  const o = arr(origin), d = arr(dir);
  return shape.kind === "box" ? rayBox(half(shape.size), o, d)
    : rayCylinder(shape.axis, shape.radius, shape.length / 2, o, d);
}

/** Closest point on the shape's surface to p (inside or outside), with its outward normal. */
export function closestOnSurface(shape: SurfaceShape, p: Vec3): SurfacePoint | null {
  if (!shapeIsValid(shape) || !finite(p)) return null;
  return shape.kind === "box" ? closestBox(half(shape.size), arr(p))
    : closestCylinder(shape.axis, shape.radius, shape.length / 2, arr(p));
}

/**
 * A touch at `touch` seen from `eye` (target-local; eye may be null) resolved onto the visible
 * parts: the first entry of the ray eye -> touch into any part; else the closest point to the touch
 * on the parts' user-facing side that no other part covers; else (no eye, or nothing faces it) the
 * closest uncovered surface point, else any. Open ends never count. The normal is that part's unit
 * outward normal. Null only when no part is valid or the touch is not finite.
 */
export function touchParts(parts: SurfacePart[], eye: Vec3 | null, touch: Vec3): PartPoint | null {
  if (!parts || !finite(touch)) return null;
  const frames: Array<Frame | null> = parts.map((p) => (p ? frameOf(p) : null));
  const acc: Best<PartPoint> = { best: null, d: Infinity };
  const seen = eye && finite(eye) && usableNormal(sub(touch, eye)) ? eye : null;
  if (seen) {
    const dir = sub(touch, seen);
    for (let i = 0; i < frames.length; i++) {
      const f = frames[i];
      const hit = f ? rayEntry(f.shape, toFrame(f, seen, true), toFrame(f, dir, false)) : null;
      if (f && hit && !openEnd(f, hit.normal)) keepPart(acc, f, i, hit, seen);
    }
    if (acc.best) return acc.best;
  }
  // The closest point facing the eye that no other part covers; else any uncovered; else any (never an open end).
  const passes: Array<[Vec3 | null, boolean]> = [[null, true], [null, false]];
  if (seen) passes.unshift([seen, true]);
  for (let k = 0; k < passes.length && !acc.best; k++) {
    const [E, uncovered] = passes[k];
    for (let i = 0; i < frames.length; i++) {
      const f = frames[i];
      const ok = (q: number[]): boolean => !uncovered || (!!f && !covered(frames, i, fromFrame(f, vec(q), true)));
      const s = f ? partClosest(f, E ? arr(toFrame(f, E, true)) : null, arr(toFrame(f, touch, true)), ok) : null;
      if (f && s) keepPart(acc, f, i, s, touch);
    }
  }
  return acc.best;
}

// ---- parts: frames, open ends, cover, user-facing closest point ------------------------------

/** A part in its own frame: `shape` centred at the origin; `rows` (u, axis, w) rotate offsets in. */
interface Frame { shape: SurfaceShape; c: Vec3; rows: Vec3[] | null; openLow: boolean; openHigh: boolean }
/** The best candidate so far; `ok` rejects a candidate another part covers. */
interface Best<T> { best: T | null; d: number; ok?: (q: number[]) => boolean }

function frameOf(p: SurfacePart): Frame | null {
  const c = p.centre ? { x: p.centre.x, y: p.centre.y, z: p.centre.z } : { x: 0, y: 0, z: 0 };
  if (!finite(c)) return null;
  if (p.kind === "box") {
    if (!p.size) return null;
    const box: SurfaceShape = { kind: "box", size: { x: p.size.x, y: p.size.y, z: p.size.z } };
    return shapeIsValid(box) ? { shape: box, c, rows: null, openLow: false, openHigh: false } : null;
  }
  let axis: ShapeAxis = 1; // a direction axis becomes the frame's y row
  let rows: Vec3[] | null = null;
  if (typeof p.axis === "number") axis = p.axis;
  else {
    if (!usableNormal(p.axis)) return null;
    const a = unit(p.axis);
    const u = unit(cross(Math.abs(a.y) < 0.9 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 }, a));
    rows = [u, a, cross(u, a)];
  }
  const cyl: SurfaceShape = { kind: "cylinder", axis, radius: p.radius, length: p.length };
  return shapeIsValid(cyl) ? { shape: cyl, c, rows, openLow: !!p.openLow, openHigh: !!p.openHigh } : null;
}

function toFrame(f: Frame, p: Vec3, isPoint: boolean): Vec3 {
  const d = isPoint ? sub(p, f.c) : { x: p.x, y: p.y, z: p.z };
  const r = f.rows;
  return r ? { x: dot(d, r[0]), y: dot(d, r[1]), z: dot(d, r[2]) } : d;
}

function fromFrame(f: Frame, q: Vec3, isPoint: boolean): Vec3 {
  const r = f.rows;
  const d = r
    ? { x: q.x * r[0].x + q.y * r[1].x + q.z * r[2].x, y: q.x * r[0].y + q.y * r[1].y + q.z * r[2].y,
        z: q.x * r[0].z + q.y * r[1].z + q.z * r[2].z }
    : { x: q.x, y: q.y, z: q.z };
  return isPoint ? { x: d.x + f.c.x, y: d.y + f.c.y, z: d.z + f.c.z } : d;
}

function keepPart(acc: Best<PartPoint>, f: Frame, i: number, s: SurfacePoint, from: Vec3): void {
  const point = fromFrame(f, s.point, true);
  const d = dist2(point, from);
  if (d < acc.d) { acc.d = d; acc.best = { point, normal: unit(fromFrame(f, s.normal, false)), via: s.via, part: i }; }
}

/** A ray or candidate on a cylinder end that joins a neighbouring part. */
function openEnd(f: Frame, n: Vec3): boolean {
  if (f.shape.kind !== "cylinder") return false;
  const k = arr(n)[f.shape.axis];
  return k > 0.5 ? f.openHigh : k < -0.5 ? f.openLow : false;
}

/** p (target-local) lies inside another part (radially strict, a cylinder's end discs included). */
function covered(frames: Array<Frame | null>, skip: number, p: Vec3): boolean {
  for (let j = 0; j < frames.length; j++) {
    const f = frames[j];
    if (!f || j === skip) continue;
    const q = arr(toFrame(f, p, true));
    const s = f.shape;
    if (s.kind === "box") {
      const h = half(s.size);
      if (Math.abs(q[0]) < h[0] - COVER_EPS && Math.abs(q[1]) < h[1] - COVER_EPS &&
        Math.abs(q[2]) < h[2] - COVER_EPS) return true;
    } else if (Math.hypot(q[(s.axis + 1) % 3], q[(s.axis + 2) % 3]) < s.radius - COVER_EPS &&
      Math.abs(q[s.axis]) <= s.length / 2 + COVER_EPS) return true;
  }
  return false;
}

/**
 * Closest point to P on the part's surface that `ok` accepts, open ends excluded (frame coordinates);
 * given an eye E, only where the outward normal faces E (FACING_MIN_COS). Null when nothing qualifies.
 */
function partClosest(f: Frame, E: number[] | null, P: number[], ok: (q: number[]) => boolean): SurfacePoint | null {
  const s = f.shape;
  const acc: Best<SurfacePoint> = { best: null, d: Infinity, ok };
  if (s.kind === "box") {
    const h = half(s.size);
    for (let i = 0; i < 6; i++) {
      const ax = i % 3;
      const q = [clamp(P[0], -h[0], h[0]), clamp(P[1], -h[1], h[1]), clamp(P[2], -h[2], h[2])];
      q[ax] = (i < 3 ? -1 : 1) * h[ax];
      offerFacing(acc, q, axisNormal(ax, i < 3 ? -1 : 1), E, P);
    }
    return acc.best;
  }
  const a = s.axis, u = (a + 1) % 3, v = (a + 2) % 3, r = s.radius, hl = s.length / 2;
  const side = (ang: number, h: number): boolean => {
    const q = [0, 0, 0];
    q[a] = h; q[u] = Math.cos(ang) * r; q[v] = Math.sin(ang) * r;
    return offer(acc, q, radialNormal(a, Math.cos(ang), Math.sin(ang)), P);
  };
  const e0 = E ? Math.atan2(E[v], E[u]) : 0;
  const t = Math.hypot(P[u], P[v]) > 1e-9 ? Math.atan2(P[v], P[u]) : e0; // the touch's angle
  const R = E ? Math.hypot(E[u], E[v]) : 0, c = FACING_MIN_COS, k = r * (1 - c * c);
  const Z = ((R - r) * Math.sqrt(1 - c * c)) / c;
  // The side point at height h; false only when another part covers it. Side at height h: a radial
  // direction e faces the eye while (e.(E - axis) - r) / |E - p| >= c, i.e. cos(angle to the eye's radial
  // direction) >= x below; the touch's angle is clamped into it. No side faces at h: the nearest height
  // that faces (|E_a - h| <= Z), at the eye's own azimuth.
  const sideAt = (h: number): boolean => {
    if (!E) return side(t, h);
    const za = E[a] - h, x = (k + c * Math.sqrt(Math.max(0, R * R + za * za - r * k))) / R;
    if (R > r && x <= 1) return side(e0 + clamp(wrapAngle(t - e0), -Math.acos(x), Math.acos(x)), h);
    return R > r && Math.abs(E[a]) <= hl + Z ? side(e0, clamp(h, E[a] - Z, E[a] + Z)) : true;
  };
  // From the touch's height, step along the axis past a stretch a neighbour covers (a joint).
  const h0 = clamp(P[a], -hl, hl), dir = h0 > 0 ? -1 : 1, step = Math.max(1e-3, Math.min(0.1, hl / 4));
  for (let h = h0; Math.abs(h) <= hl + 1e-9 && !sideAt(clamp(h, -hl, hl)); h += dir * step) { /* covered: on */ }
  for (let sg = -1; sg <= 1; sg += 2) {
    if (sg < 0 ? f.openLow : f.openHigh) continue;
    const q = [P[0], P[1], P[2]];
    clampRadial(q, u, v, r);
    q[a] = sg * hl;
    offerFacing(acc, q, axisNormal(a, sg), E, P);
  }
  return acc.best;
}

function offerFacing(acc: Best<SurfacePoint>, q: number[], n: Vec3, E: number[] | null, P: number[]): void {
  const d = E ? { x: E[0] - q[0], y: E[1] - q[1], z: E[2] - q[2] } : null;
  const l = d ? Math.sqrt(dot(d, d)) : 0;
  if (!d || (l > 1e-9 && dot(n, d) / l >= FACING_MIN_COS - 1e-9)) offer(acc, q, n, P);
}

function offer(acc: Best<SurfacePoint>, q: number[], n: Vec3, P: number[]): boolean {
  if (acc.ok && !acc.ok(q)) return false;
  const d = dist2(vec(q), vec(P));
  if (d < acc.d) { acc.d = d; acc.best = { point: vec(q), normal: n, via: "closest" }; }
  return true;
}

// ---- box ------------------------------------------------------------------------------------

function rayBox(h: number[], o: number[], d: number[]): SurfacePoint | null {
  let tEnter = -Infinity, tExit = Infinity, axis = -1, sign = 1;
  for (let i = 0; i < 3; i++) {
    if (Math.abs(d[i]) < PARALLEL) {
      if (o[i] < -h[i] || o[i] > h[i]) return null; // parallel and outside this slab
      continue;
    }
    const ta = (-h[i] - o[i]) / d[i], tb = (h[i] - o[i]) / d[i];
    if (Math.min(ta, tb) > tEnter) {
      tEnter = Math.min(ta, tb);
      axis = i;
      sign = d[i] > 0 ? -1 : 1; // entering through the face that opposes the ray
    }
    tExit = Math.min(tExit, Math.max(ta, tb));
  }
  if (axis < 0 || !(tEnter >= 0) || tEnter > tExit) return null;
  const q = [o[0] + d[0] * tEnter, o[1] + d[1] * tEnter, o[2] + d[2] * tEnter];
  for (let i = 0; i < 3; i++) q[i] = clamp(q[i], -h[i], h[i]);
  q[axis] = sign * h[axis]; // exactly on the entry face
  return { point: vec(q), normal: axisNormal(axis, sign), via: "ray" };
}

function closestBox(h: number[], p: number[]): SurfacePoint {
  const q = [clamp(p[0], -h[0], h[0]), clamp(p[1], -h[1], h[1]), clamp(p[2], -h[2], h[2])];
  let outAxis = -1, outBest = 0;
  for (let i = 0; i < 3; i++) {
    const out = Math.abs(p[i]) - h[i];
    if (out > outBest) { outBest = out; outAxis = i; }
  }
  // Outside: the clamped point on the face of the axis it sticks out of most (no edge blend, so a
  // print lies flat on one face). Inside: out through the nearest face; ties prefer y, then z, x.
  let axis = outAxis;
  if (axis < 0) {
    const order = [1, 2, 0];
    axis = 1;
    for (let k = 1; k < 3; k++) if (h[order[k]] - Math.abs(p[order[k]]) < h[axis] - Math.abs(p[axis])) axis = order[k];
  }
  const sign = outAxis >= 0 ? (p[axis] > 0 ? 1 : -1) : p[axis] >= 0 ? 1 : -1;
  q[axis] = sign * h[axis];
  return { point: vec(q), normal: axisNormal(axis, sign), via: "closest" };
}

// ---- cylinder -------------------------------------------------------------------------------

function rayCylinder(a: ShapeAxis, r: number, hl: number, o: number[], d: number[]): SurfacePoint | null {
  const u = (a + 1) % 3, v = (a + 2) % 3;
  let tEnter = -Infinity, tExit = Infinity, viaSide = false, capSign = 1;
  // Side: |radial(o + t d)| <= r.
  const A = d[u] * d[u] + d[v] * d[v];
  const C = o[u] * o[u] + o[v] * o[v] - r * r;
  if (A < PARALLEL * PARALLEL) {
    if (C > 0) return null; // parallel to the axis and outside the radius
  } else {
    const B = 2 * (o[u] * d[u] + o[v] * d[v]);
    const disc = B * B - 4 * A * C;
    if (disc < 0) return null;
    const sq = Math.sqrt(disc);
    tEnter = (-B - sq) / (2 * A);
    tExit = (-B + sq) / (2 * A);
    viaSide = true;
  }
  // Caps: |axial(o + t d)| <= hl.
  if (Math.abs(d[a]) < PARALLEL) {
    if (o[a] < -hl || o[a] > hl) return null;
  } else {
    const ta = (-hl - o[a]) / d[a], tb = (hl - o[a]) / d[a];
    if (Math.min(ta, tb) > tEnter) {
      tEnter = Math.min(ta, tb);
      viaSide = false;
      capSign = d[a] > 0 ? -1 : 1;
    }
    tExit = Math.min(tExit, Math.max(ta, tb));
  }
  if (!(tEnter >= 0) || !isFinite(tEnter) || tEnter > tExit) return null;
  const q = [o[0] + d[0] * tEnter, o[1] + d[1] * tEnter, o[2] + d[2] * tEnter];
  if (viaSide) {
    const rho = Math.sqrt(q[u] * q[u] + q[v] * q[v]);
    const eu = rho > 0 ? q[u] / rho : 1, ev = rho > 0 ? q[v] / rho : 0;
    q[u] = eu * r; q[v] = ev * r; q[a] = clamp(q[a], -hl, hl);
    return { point: vec(q), normal: radialNormal(a, eu, ev), via: "ray" };
  }
  clampRadial(q, u, v, r);
  q[a] = capSign * hl;
  return { point: vec(q), normal: axisNormal(a, capSign), via: "ray" };
}

function closestCylinder(a: ShapeAxis, r: number, hl: number, p: number[]): SurfacePoint {
  const u = (a + 1) % 3, v = (a + 2) % 3;
  const rho = Math.sqrt(p[u] * p[u] + p[v] * p[v]);
  const eu = rho > 1e-9 ? p[u] / rho : 1; // on the axis: an arbitrary but fixed radial direction
  const ev = rho > 1e-9 ? p[v] / rho : 0;
  const capSign = p[a] >= 0 ? 1 : -1, outSide = rho - r, outCap = Math.abs(p[a]) - hl;
  const q = [p[0], p[1], p[2]];
  let side: boolean;
  if (outSide > 0 || outCap > 0) {
    side = outSide >= outCap; // outside: the surface it sticks out of most
    q[a] = clamp(p[a], -hl, hl);
    if (outSide > 0) { q[u] = eu * r; q[v] = ev * r; }
  } else {
    side = r - rho <= hl - Math.abs(p[a]); // inside: the nearer of side and cap
  }
  if (side) {
    q[u] = eu * r; q[v] = ev * r;
    return { point: vec(q), normal: radialNormal(a, eu, ev), via: "closest" };
  }
  clampRadial(q, u, v, r);
  q[a] = capSign * hl;
  return { point: vec(q), normal: axisNormal(a, capSign), via: "closest" };
}

function clampRadial(q: number[], u: number, v: number, r: number): void {
  const rho = Math.sqrt(q[u] * q[u] + q[v] * q[v]);
  if (rho > r) { q[u] = (q[u] / rho) * r; q[v] = (q[v] / rho) * r; }
}

// ---- small vector helpers -------------------------------------------------------------------

function finite(p: Vec3): boolean { return isFinite(p.x) && isFinite(p.y) && isFinite(p.z); }
function sub(a: Vec3, b: Vec3): Vec3 { return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }; }
function dot(a: Vec3, b: Vec3): number { return a.x * b.x + a.y * b.y + a.z * b.z; }
function dist2(a: Vec3, b: Vec3): number { const d = sub(a, b); return dot(d, d); }
function cross(a: Vec3, b: Vec3): Vec3 {
  return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x };
}
function unit(p: Vec3): Vec3 { const l = Math.sqrt(dot(p, p)); return { x: p.x / l, y: p.y / l, z: p.z / l }; }
function arr(p: Vec3): number[] { return [p.x, p.y, p.z]; }
function vec(a: number[]): Vec3 { return { x: a[0], y: a[1], z: a[2] }; }
function half(size: Vec3): number[] { return [size.x / 2, size.y / 2, size.z / 2]; }
function clamp(x: number, lo: number, hi: number): number { return x < lo ? lo : x > hi ? hi : x; }
function wrapAngle(t: number): number { return t - 2 * Math.PI * Math.round(t / (2 * Math.PI)); }
function axisNormal(axis: number, sign: number): Vec3 { const n = [0, 0, 0]; n[axis] = sign < 0 ? -1 : 1; return vec(n); }
function radialNormal(a: number, eu: number, ev: number): Vec3 {
  const n = [0, 0, 0];
  n[(a + 1) % 3] = eu; n[(a + 2) % 3] = ev;
  return vec(n);
}
