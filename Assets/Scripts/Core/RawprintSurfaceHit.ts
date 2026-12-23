/**
 * RawprintSurfaceHit.ts — where a near-field pinch touches a stand-in target's collider.
 *
 * Owns: pure geometry against a centred box or cylinder in the collider's LOCAL frame: the
 *   near-side entry of the eye -> pinch ray with its outward normal, else the closest surface
 *   point to the pinch with its outward normal; plus the normal checks the preview source uses
 *   so that no touch ever carries a zero normal.
 * Inputs: none. NO imports, no Lens Studio globals or types, erasable TypeScript only, so Node
 *   runs this file directly for tests/rawprint-surface-hit.test.ts (Node 24 strips the types).
 *   A Lens vec3 passes as a Vec3 (x, y, z).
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
export interface SurfacePoint {
  point: Vec3;
  normal: Vec3;
  via: "ray" | "closest";
}

const PARALLEL = 1e-9; // |direction component| below this: the ray runs parallel to that slab
const MIN_NORMAL_SQ = 1e-6; // a usable normal is at least 1e-3 long

/** Finite and at least 1e-3 long. */
export function usableNormal(n: Vec3 | null | undefined): boolean {
  if (!n || !isFinite(n.x) || !isFinite(n.y) || !isFinite(n.z)) return false;
  return n.x * n.x + n.y * n.y + n.z * n.z >= MIN_NORMAL_SQ;
}

/** The last-resort normal: from the point toward the eye, else up. Always unit length. */
export function normalTowardEye(eye: Vec3 | null, point: Vec3): Vec3 {
  if (eye && finite(eye) && finite(point)) {
    const d = { x: eye.x - point.x, y: eye.y - point.y, z: eye.z - point.z };
    if (usableNormal(d)) return unit(d);
  }
  return { x: 0, y: 1, z: 0 };
}

/** True when every size is finite and positive (a cylinder may have length 0: a disc). */
export function shapeIsValid(s: SurfaceShape | null | undefined): boolean {
  if (!s) return false;
  if (s.kind === "box") return !!s.size && finite(s.size) && s.size.x > 0 && s.size.y > 0 && s.size.z > 0;
  if (s.kind === "cylinder") {
    return (s.axis === 0 || s.axis === 1 || s.axis === 2) && isFinite(s.radius) && s.radius > 0 &&
      isFinite(s.length) && s.length >= 0;
  }
  return false;
}

/**
 * The touched surface point for a pinch at `pinch` seen from `eye` (both local): the near-side
 * entry of the ray eye -> pinch, else (no eye, eye inside the shape, or the ray misses) the
 * closest surface point to the pinch. Null only for an invalid shape or a non-finite pinch.
 */
export function touchSurface(shape: SurfaceShape, eye: Vec3 | null, pinch: Vec3): SurfacePoint | null {
  if (!shapeIsValid(shape) || !finite(pinch)) return null;
  if (eye && finite(eye)) {
    const dir = { x: pinch.x - eye.x, y: pinch.y - eye.y, z: pinch.z - eye.z };
    if (usableNormal(dir)) {
      const hit = rayEntry(shape, eye, dir);
      if (hit) return hit;
    }
  }
  return closestOnSurface(shape, pinch);
}

/**
 * Near-side entry of the ray origin + t * dir (t >= 0) into the shape, with the outward normal
 * of the face it enters through. Null when it misses, runs inside the shape from the start
 * (no entry in front of the origin), or the shape is invalid.
 */
export function rayEntry(shape: SurfaceShape, origin: Vec3, dir: Vec3): SurfacePoint | null {
  if (!shapeIsValid(shape) || !finite(origin) || !finite(dir)) return null;
  const o = arr(origin);
  const d = arr(dir);
  return shape.kind === "box"
    ? rayBox(half(shape.size), o, d)
    : rayCylinder(shape.axis, shape.radius, shape.length / 2, o, d);
}

/** Closest point on the shape's surface to p (inside or outside), with its outward normal. */
export function closestOnSurface(shape: SurfaceShape, p: Vec3): SurfacePoint | null {
  if (!shapeIsValid(shape) || !finite(p)) return null;
  return shape.kind === "box"
    ? closestBox(half(shape.size), arr(p))
    : closestCylinder(shape.axis, shape.radius, shape.length / 2, arr(p));
}

// ---- box ------------------------------------------------------------------------------------

function rayBox(h: number[], o: number[], d: number[]): SurfacePoint | null {
  let tEnter = -Infinity;
  let tExit = Infinity;
  let axis = -1;
  let sign = 1;
  for (let i = 0; i < 3; i++) {
    if (Math.abs(d[i]) < PARALLEL) {
      if (o[i] < -h[i] || o[i] > h[i]) return null; // parallel and outside this slab
      continue;
    }
    let t1 = (-h[i] - o[i]) / d[i];
    let t2 = (h[i] - o[i]) / d[i];
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    if (t1 > tEnter) {
      tEnter = t1;
      axis = i;
      sign = d[i] > 0 ? -1 : 1; // entering through the face that opposes the ray
    }
    if (t2 < tExit) tExit = t2;
  }
  if (axis < 0 || !(tEnter >= 0) || tEnter > tExit) return null;
  const q = [o[0] + d[0] * tEnter, o[1] + d[1] * tEnter, o[2] + d[2] * tEnter];
  for (let i = 0; i < 3; i++) q[i] = clamp(q[i], -h[i], h[i]);
  q[axis] = sign * h[axis]; // exactly on the entry face
  return { point: vec(q), normal: axisNormal(axis, sign), via: "ray" };
}

function closestBox(h: number[], p: number[]): SurfacePoint {
  const q = [clamp(p[0], -h[0], h[0]), clamp(p[1], -h[1], h[1]), clamp(p[2], -h[2], h[2])];
  let outAxis = -1;
  let outBest = 0;
  for (let i = 0; i < 3; i++) {
    const out = Math.abs(p[i]) - h[i];
    if (out > outBest) {
      outBest = out;
      outAxis = i;
    }
  }
  if (outAxis >= 0) {
    // Outside: the clamped point; the face of the axis it sticks out of most (no edge blend,
    // so a print lies flat on one face).
    const sign = p[outAxis] > 0 ? 1 : -1;
    q[outAxis] = sign * h[outAxis];
    return { point: vec(q), normal: axisNormal(outAxis, sign), via: "closest" };
  }
  // Inside: push out through the nearest face; ties prefer y (the top), then z, then x.
  const order = [1, 2, 0];
  let axis = order[0];
  let best = h[axis] - Math.abs(p[axis]);
  for (let k = 1; k < 3; k++) {
    const i = order[k];
    const gap = h[i] - Math.abs(p[i]);
    if (gap < best) {
      best = gap;
      axis = i;
    }
  }
  const sign = p[axis] >= 0 ? 1 : -1;
  q[axis] = sign * h[axis];
  return { point: vec(q), normal: axisNormal(axis, sign), via: "closest" };
}

// ---- cylinder -------------------------------------------------------------------------------

function rayCylinder(a: ShapeAxis, r: number, hl: number, o: number[], d: number[]): SurfacePoint | null {
  const u = (a + 1) % 3;
  const v = (a + 2) % 3;
  let tEnter = -Infinity;
  let tExit = Infinity;
  let viaSide = false;
  let capSign = 1;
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
    let t1 = (-hl - o[a]) / d[a];
    let t2 = (hl - o[a]) / d[a];
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    if (t1 > tEnter) {
      tEnter = t1;
      viaSide = false;
      capSign = d[a] > 0 ? -1 : 1;
    }
    if (t2 < tExit) tExit = t2;
  }
  if (!(tEnter >= 0) || !isFinite(tEnter) || tEnter > tExit) return null;
  const q = [o[0] + d[0] * tEnter, o[1] + d[1] * tEnter, o[2] + d[2] * tEnter];
  if (viaSide) {
    const rho = Math.sqrt(q[u] * q[u] + q[v] * q[v]);
    const eu = rho > 0 ? q[u] / rho : 1;
    const ev = rho > 0 ? q[v] / rho : 0;
    q[u] = eu * r;
    q[v] = ev * r;
    q[a] = clamp(q[a], -hl, hl);
    return { point: vec(q), normal: radialNormal(a, eu, ev), via: "ray" };
  }
  clampRadial(q, u, v, r);
  q[a] = capSign * hl;
  return { point: vec(q), normal: axisNormal(a, capSign), via: "ray" };
}

function closestCylinder(a: ShapeAxis, r: number, hl: number, p: number[]): SurfacePoint {
  const u = (a + 1) % 3;
  const v = (a + 2) % 3;
  const rho = Math.sqrt(p[u] * p[u] + p[v] * p[v]);
  const eu = rho > 1e-9 ? p[u] / rho : 1; // on the axis: an arbitrary but fixed radial direction
  const ev = rho > 1e-9 ? p[v] / rho : 0;
  const capSign = p[a] >= 0 ? 1 : -1;
  const outSide = rho - r;
  const outCap = Math.abs(p[a]) - hl;
  const q = [p[0], p[1], p[2]];
  let side: boolean;
  if (outSide > 0 || outCap > 0) {
    side = outSide >= outCap; // outside: the surface it sticks out of most
    q[a] = clamp(p[a], -hl, hl);
    if (outSide > 0) {
      q[u] = eu * r;
      q[v] = ev * r;
    }
  } else {
    side = r - rho <= hl - Math.abs(p[a]); // inside: the nearer of side and cap
  }
  if (side) {
    q[u] = eu * r;
    q[v] = ev * r;
    return { point: vec(q), normal: radialNormal(a, eu, ev), via: "closest" };
  }
  clampRadial(q, u, v, r);
  q[a] = capSign * hl;
  return { point: vec(q), normal: axisNormal(a, capSign), via: "closest" };
}

function clampRadial(q: number[], u: number, v: number, r: number): void {
  const rho = Math.sqrt(q[u] * q[u] + q[v] * q[v]);
  if (rho > r) {
    q[u] = (q[u] / rho) * r;
    q[v] = (q[v] / rho) * r;
  }
}

// ---- small vector helpers -------------------------------------------------------------------

function finite(p: Vec3): boolean {
  return isFinite(p.x) && isFinite(p.y) && isFinite(p.z);
}

function unit(p: Vec3): Vec3 {
  const len = Math.sqrt(p.x * p.x + p.y * p.y + p.z * p.z);
  return { x: p.x / len, y: p.y / len, z: p.z / len };
}

function arr(p: Vec3): number[] {
  return [p.x, p.y, p.z];
}

function vec(a: number[]): Vec3 {
  return { x: a[0], y: a[1], z: a[2] };
}

function half(size: Vec3): number[] {
  return [size.x / 2, size.y / 2, size.z / 2];
}

function clamp(x: number, lo: number, hi: number): number {
  return x < lo ? lo : x > hi ? hi : x;
}

function axisNormal(axis: number, sign: number): Vec3 {
  const n = [0, 0, 0];
  n[axis] = sign < 0 ? -1 : 1;
  return vec(n);
}

function radialNormal(a: number, eu: number, ev: number): Vec3 {
  const n = [0, 0, 0];
  n[(a + 1) % 3] = eu;
  n[(a + 2) % 3] = ev;
  return vec(n);
}
