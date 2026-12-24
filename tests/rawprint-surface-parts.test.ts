// tests/rawprint-surface-parts.test.ts — node:test over touchParts in Assets/Scripts/Core/RawprintSurfaceHit.ts:
// a touch on a shaped stand-in (lever, faucet, fridge handle, mills) lands on its visible parts.
// Run from the project folder: node --test 'tests/*.test.ts'   (Node 24 strips the types; no npm)
import { test } from "node:test";
import assert from "node:assert/strict";
import { touchParts, touchSurface, closestOnSurface, FACING_MIN_COS } from "../Assets/Scripts/Core/RawprintSurfaceHit.ts";
import type { PartPoint, SurfacePart, SurfaceShape, Vec3 } from "../Assets/Scripts/Core/RawprintSurfaceHit.ts";
import { KITCHEN_LAYOUT } from "../Assets/Scripts/Core/RawprintKitchenLayout.ts";
import type { KitchenTouchable } from "../Assets/Scripts/Core/RawprintKitchenLayout.ts";

const TOL = 1e-6;
const LIFT_CM = 0.2; // VIEW.print.liftCm
const EYE: Vec3 = { x: 0, y: 0, z: 0 }; // preview camera at the origin, facing -Z
const PINCH_OFFSET: Vec3 = { x: 0.22, y: 0.38, z: -0.78 }; // measured in the preview: a simulated pinch = collider centre + this

const v = (x: number, y: number, z: number): Vec3 => ({ x, y, z });
const add = (a: Vec3, b: Vec3): Vec3 => v(a.x + b.x, a.y + b.y, a.z + b.z);
const sub = (a: Vec3, b: Vec3): Vec3 => v(a.x - b.x, a.y - b.y, a.z - b.z);
const scale = (a: Vec3, s: number): Vec3 => v(a.x * s, a.y * s, a.z * s);
const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
const len = (a: Vec3): number => Math.sqrt(dot(a, a));
const unit = (a: Vec3): Vec3 => scale(a, 1 / len(a));
const cross = (a: Vec3, b: Vec3): Vec3 => v(a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x);

let seed = 20261224;
function rnd(): number {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
}

// ---- independent part geometry (the test's own, not the module's frames) ----------------------
interface Geo { c: Vec3; a: Vec3 | null; r: number; hl: number; h: Vec3; openLow: boolean; openHigh: boolean }

function geo(p: SurfacePart): Geo {
  const c = p.centre || v(0, 0, 0);
  if (p.kind === "box") return { c, a: null, r: 0, hl: 0, h: scale(p.size, 0.5), openLow: false, openHigh: false };
  const a = typeof p.axis === "number" ? [v(1, 0, 0), v(0, 1, 0), v(0, 0, 1)][p.axis] : unit(p.axis);
  return { c, a, r: p.radius, hl: p.length / 2, h: v(0, 0, 0), openLow: !!p.openLow, openHigh: !!p.openHigh };
}

/** 0 on the part's surface, < 0 inside, > 0 outside. */
function gap(g: Geo, q: Vec3): number {
  const d = sub(q, g.c);
  if (!g.a) return Math.max(Math.abs(d.x) - g.h.x, Math.abs(d.y) - g.h.y, Math.abs(d.z) - g.h.z);
  const along = dot(d, g.a);
  return Math.max(len(sub(d, scale(g.a, along))) - g.r, Math.abs(along) - g.hl);
}

function axisDistance(g: Geo, q: Vec3): number {
  const d = sub(q, g.c);
  return len(sub(d, scale(g.a!, dot(d, g.a!))));
}

/** The part's outward normals at q (two on an edge or rim); an open end has none. */
function outwardNormals(g: Geo, q: Vec3): Vec3[] {
  const d = sub(q, g.c);
  const out: Vec3[] = [];
  if (!g.a) {
    const k = [d.x, d.y, d.z], h = [g.h.x, g.h.y, g.h.z];
    for (let i = 0; i < 3; i++) {
      if (Math.abs(Math.abs(k[i]) - h[i]) < 1e-6) out.push([v(1, 0, 0), v(0, 1, 0), v(0, 0, 1)][i].x !== undefined
        ? scale([v(1, 0, 0), v(0, 1, 0), v(0, 0, 1)][i], k[i] > 0 ? 1 : -1) : v(0, 0, 0));
    }
    return out;
  }
  const along = dot(d, g.a);
  const radial = sub(d, scale(g.a, along));
  if (Math.abs(len(radial) - g.r) < 1e-6) out.push(unit(radial));
  if (Math.abs(along - g.hl) < 1e-6 && !g.openHigh) out.push(g.a);
  if (Math.abs(along + g.hl) < 1e-6 && !g.openLow) out.push(scale(g.a, -1));
  return out;
}

function facingCos(n: Vec3, q: Vec3, eye: Vec3): number {
  const d = sub(eye, q);
  return dot(n, d) / len(d);
}

/** A part's unit outward normal at a point on that part's surface (never an open end, never zero). */
function assertOnPart(parts: SurfacePart[], r: PartPoint, label: string): void {
  assert.ok(r.part >= 0 && r.part < parts.length, `${label}: part index ${r.part}`);
  const g = geo(parts[r.part]);
  assert.ok(Math.abs(gap(g, r.point)) < TOL, `${label}: on part ${r.part} (gap ${gap(g, r.point)})`);
  assert.ok(Math.abs(len(r.normal) - 1) < TOL, `${label}: unit normal (${len(r.normal)})`);
  const ns = outwardNormals(g, r.point);
  assert.ok(ns.some((n) => len(sub(n, r.normal)) < 1e-6),
    `${label}: not an outward normal of part ${r.part}: ${JSON.stringify(r.normal)} at ${JSON.stringify(r.point)}`);
}

/** Sampled surface points of every part with their outward normals (open ends left out). */
function samples(parts: SurfacePart[], step: number): Array<{ q: Vec3; n: Vec3; part: number }> {
  const out: Array<{ q: Vec3; n: Vec3; part: number }> = [];
  parts.forEach((p, i) => {
    const g = geo(p);
    if (!g.a) {
      const h = [g.h.x, g.h.y, g.h.z];
      for (let ax = 0; ax < 3; ax++) for (const sg of [-1, 1]) {
        const b = (ax + 1) % 3, c = (ax + 2) % 3;
        const nb = Math.max(2, Math.ceil((2 * h[b]) / step)), nc = Math.max(2, Math.ceil((2 * h[c]) / step));
        for (let j = 0; j <= nb; j++) for (let k = 0; k <= nc; k++) {
          const q = [0, 0, 0];
          q[ax] = sg * h[ax]; q[b] = -h[b] + (2 * h[b] * j) / nb; q[c] = -h[c] + (2 * h[c] * k) / nc;
          const n = [0, 0, 0];
          n[ax] = sg;
          out.push({ q: add(g.c, v(q[0], q[1], q[2])), n: v(n[0], n[1], n[2]), part: i });
        }
      }
      return;
    }
    const u = unit(cross(Math.abs(g.a.y) < 0.9 ? v(0, 1, 0) : v(1, 0, 0), g.a));
    const w = cross(g.a, u);
    const na = Math.max(16, Math.ceil((2 * Math.PI * g.r) / step));
    const nh = Math.max(2, Math.ceil((2 * g.hl) / step));
    for (let k = 0; k < na; k++) {
      const t = (2 * Math.PI * k) / na;
      const n = add(scale(u, Math.cos(t)), scale(w, Math.sin(t)));
      for (let j = 0; j <= nh; j++) out.push({ q: add(add(g.c, scale(g.a, -g.hl + (2 * g.hl * j) / nh)), scale(n, g.r)), n, part: i });
      for (const sg of [-1, 1]) {
        if (sg < 0 ? g.openLow : g.openHigh) continue;
        const nr = Math.max(2, Math.ceil(g.r / step));
        for (let m = 0; m <= nr; m++) out.push({ q: add(add(g.c, scale(g.a, sg * g.hl)), scale(n, (g.r * m) / nr)), n: scale(g.a, sg), part: i });
      }
    }
  });
  return out;
}

/** Brute force: the distance from the touch to the closest sampled point that faces the eye (cos >= FACING_MIN_COS + margin) and that no other part covers. */
function bruteFacing(parts: SurfacePart[], eye: Vec3, touch: Vec3, margin: number, step: number): number {
  const geos = parts.map(geo);
  let best = Infinity;
  for (const s of samples(parts, step)) {
    if (facingCos(s.n, s.q, eye) < FACING_MIN_COS + margin) continue;
    const d = len(sub(s.q, touch));
    if (d >= best) continue;
    if (geos.some((g, j) => j !== s.part && gap(g, s.q) < -1e-4)) continue;
    best = d;
  }
  return best;
}

/** No part holds a point of the ray eye -> touch strictly inside, for t in [t0, t1] (units of touch - eye). */
function rayClear(parts: SurfacePart[], eye: Vec3, touch: Vec3, t0: number, t1: number): boolean {
  const geos = parts.map(geo);
  const dir = sub(touch, eye);
  const steps = Math.ceil(((t1 - t0) * len(dir)) / 0.005);
  for (let i = 0; i <= steps; i++) {
    const q = add(eye, scale(dir, t0 + ((t1 - t0) * i) / steps));
    if (geos.some((g) => gap(g, q) < -1e-5)) return false;
  }
  return true;
}

function thin(name: string): KitchenTouchable {
  const t = KITCHEN_LAYOUT.touchables.find((x) => x.name === name);
  assert.ok(t && t.surfaceParts && t.yawDeg === 0, name);
  return t;
}

test("1. a thin cylinder inside a larger box collider: the eye ray lands on the cylinder (distance to the axis = radius), normal toward the eye", () => {
  const collider: SurfaceShape = { kind: "box", size: v(4, 12, 4) };
  const parts: SurfacePart[] = [{ kind: "cylinder", axis: 1, radius: 0.5, length: 12 }];
  const eye = v(-30, 20, 60);
  const touch = v(0.1, 0.4, -0.2); // inside the stem
  const r = touchParts(parts, eye, touch);
  assert.ok(r);
  assert.equal(r.via, "ray");
  assert.equal(r.part, 0);
  assertOnPart(parts, r, "stem");
  assert.ok(Math.abs(Math.hypot(r.point.x, r.point.z) - 0.5) < TOL, "distance to the axis = radius");
  assert.ok(Math.abs(r.normal.y) < TOL, "radial normal");
  assert.ok(facingCos(r.normal, r.point, eye) > 0, "faces the eye");
  const t = dot(sub(r.point, eye), sub(touch, eye)) / dot(sub(touch, eye), sub(touch, eye));
  assert.ok(len(sub(add(eye, scale(sub(touch, eye), t)), r.point)) < 1e-6 && t > 0 && t < 1, "on the eye ray, before the touch");
  // The collider alone (cycle 2) would put this print on the box face, in the air in front of the stem.
  const box = touchSurface(collider, eye, touch);
  assert.ok(box && Math.hypot(box.point.x, box.point.z) - 0.5 > 1.4, "the collider face is 1.5 cm off the stem");
});

test("2. a ray that misses every part: the closest point on their user-facing side (brute force), outward normal", () => {
  const parts: SurfacePart[] = [{ kind: "cylinder", axis: 1, radius: 0.5, length: 12 }];
  const eye = v(0, 10, 80);
  const touch = v(1.5, 0.3, -1.2); // behind and beside the stem: the eye ray passes 1.4 cm to its side
  const r = touchParts(parts, eye, touch);
  assert.ok(r);
  assert.equal(r.via, "closest");
  assertOnPart(parts, r, "stem");
  assert.ok(Math.abs(Math.hypot(r.point.x, r.point.z) - 0.5) < TOL, "on the side");
  const cos = facingCos(r.normal, r.point, eye);
  assert.ok(cos >= FACING_MIN_COS - 1e-9, `user-facing (cos ${cos})`);
  const d = len(sub(r.point, touch));
  const brute = bruteFacing(parts, eye, touch, 0, 0.01);
  assert.ok(d <= brute + 0.01, `closest user-facing point: ${d} vs brute force ${brute}`);
  // The plain closest point would sit on the back of the stem, facing away from the user.
  const plain = closestOnSurface({ kind: "cylinder", axis: 1, radius: 0.5, length: 12 }, touch);
  assert.ok(plain && facingCos(plain.normal, plain.point, eye) < 0, "the plain closest point faces away");
});

test("3. the first entry wins across parts, whatever their order", () => {
  const front: SurfacePart = { kind: "cylinder", axis: 1, radius: 0.4, length: 6, centre: v(0, 0, 1) };
  const back: SurfacePart = { kind: "cylinder", axis: 1, radius: 0.6, length: 6, centre: v(0, 0, -1) };
  const eye = v(0.05, 2, 50);
  const touch = v(0, 0, -1);
  for (const [parts, want] of [[[back, front], 1], [[front, back], 0]] as Array<[SurfacePart[], number]>) {
    const r = touchParts(parts, eye, touch);
    assert.ok(r);
    assert.equal(r.via, "ray");
    assert.equal(r.part, want, "the front cylinder");
    assertOnPart(parts, r, "front");
    assert.ok(Math.abs(r.point.z - 1.4) < 0.01 && r.normal.z > 0.99, "its front, facing the eye");
  }
});

test("4. open ends are not surfaces: no entry and no closest point on a joint", () => {
  const eye = v(0, 30, 0);
  const touch = v(0.2, 0.5, 0.1);
  const closed: SurfacePart[] = [{ kind: "cylinder", axis: 1, radius: 1, length: 2 }];
  const rc = touchParts(closed, eye, touch);
  assert.ok(rc && rc.via === "ray" && rc.normal.y > 0.999 && Math.abs(rc.point.y - 1) < TOL, "closed top: entered from above");
  const open: SurfacePart[] = [{ kind: "cylinder", axis: 1, radius: 1, length: 2, openHigh: true }];
  const ro = touchParts(open, eye, touch);
  assert.ok(ro);
  assert.equal(ro.via, "closest");
  assertOnPart(open, ro, "open top");
  assert.ok(Math.abs(ro.normal.y) < TOL && Math.abs(ro.point.y - 0.5) < TOL, "the side at the touch's height, not the open top");
  // A column and an arm joined at y = 0: touches near the joint never land on the joint discs.
  const joint: SurfacePart[] = [
    { kind: "cylinder", axis: 1, radius: 0.5, length: 5, centre: v(0, -2.5, 0), openHigh: true },
    { kind: "cylinder", axis: 1, radius: 0.5, length: 5, centre: v(0, 2.5, 0), openLow: true },
  ];
  for (let i = 0; i < 300; i++) {
    const e = v((rnd() - 0.5) * 120, (rnd() - 0.3) * 60, 30 + rnd() * 90);
    const p = v((rnd() - 0.5) * 1.6, (rnd() - 0.5) * 1.2, (rnd() - 0.5) * 1.6);
    const r = touchParts(joint, i % 3 === 0 ? null : e, p);
    assert.ok(r);
    assertOnPart(joint, r, `joint ${i}`);
    assert.ok(!(Math.abs(r.point.y) < 1e-6 && Math.abs(r.normal.y) > 0.5), `joint ${i}: landed on the joint disc`);
  }
});

test("5. a tilted cylinder piece (direction axis): the eye ray lands on its side at the radius", () => {
  const faucet = thin("FaucetTarget");
  const parts = faucet.surfaceParts!;
  const chord = parts[2];
  assert.ok(chord.kind === "cylinder" && typeof chord.axis !== "number", "gooseneck piece with a direction axis");
  const g = geo(chord);
  const eye = sub(EYE, faucet.position);
  const r = touchParts(parts, eye, g.c);
  assert.ok(r);
  assert.equal(r.via, "ray");
  assert.equal(r.part, 2);
  assertOnPart(parts, r, "gooseneck");
  assert.ok(Math.abs(axisDistance(g, r.point) - g.r) < TOL, "distance to its axis = radius");
  assert.ok(Math.abs(dot(r.normal, g.a!)) < TOL, "normal across the axis");
  assert.ok(facingCos(r.normal, r.point, eye) > 0, "faces the camera");
});

/** Where a simulated hand pinches a target: its collider's centre, a little off (target-local). */
function pinchAt(t: KitchenTouchable): Vec3 {
  return add(t.collider.centre || v(0, 0, 0), PINCH_OFFSET);
}

test("6. a pinch at each shaped thing's collider center: the print lies on a visible part, facing the camera, where the collider alone would leave it in the air", () => {
  for (const name of ["FaucetLeverTarget", "FaucetTarget", "FridgeHandleTarget", "SaltShakerTarget", "PepperMillTarget"]) {
    const t = thin(name);
    const parts = t.surfaceParts!;
    const eye = sub(EYE, t.position); // yaw 0: local = world - position
    const pinch = pinchAt(t);
    const r = touchParts(parts, eye, pinch);
    assert.ok(r, name);
    assertOnPart(parts, r, name);
    const g = geo(parts[r.part]);
    assert.ok(g.a, `${name}: a cylinder`);
    if (Math.abs(dot(r.normal, g.a!)) < 0.5) {
      const print = add(r.point, scale(r.normal, LIFT_CM));
      assert.ok(Math.abs(axisDistance(g, print) - (g.r + LIFT_CM)) < TOL, `${name}: print ${axisDistance(g, print)} from the axis`);
    }
    const cos = facingCos(r.normal, r.point, eye);
    assert.ok(cos >= (r.via === "ray" ? 0 : FACING_MIN_COS - 1e-9), `${name}: faces the camera (cos ${cos})`);
    if (r.via === "closest") {
      const brute = bruteFacing(parts, eye, pinch, 0.05, 0.1);
      assert.ok(len(sub(r.point, pinch)) <= brute + 0.05, `${name}: closest ${len(sub(r.point, pinch))}, brute force ${brute}`);
    }
  }
  // The faucet is a bent tube in a big box: resolved onto the box, its print would float.
  const faucet = thin("FaucetTarget");
  const c = faucet.collider as { kind: "box"; size: Vec3; centre: Vec3 };
  const eye = sub(sub(EYE, faucet.position), c.centre);
  const box = touchSurface({ kind: "box", size: c.size }, eye, PINCH_OFFSET);
  assert.ok(box);
  const off = Math.min(...faucet.surfaceParts!.map((p) => gap(geo(p), add(box.point, c.centre))));
  assert.ok(off > 1.4, `the collider point is ${off} cm off the visible parts`);
});

test("7. random touches on the three thinnest from user-side eyes: part normals, first entries, closest facing points", () => {
  for (const name of ["FaucetLeverTarget", "FaucetTarget", "FridgeHandleTarget"]) {
    const t = thin(name);
    const parts = t.surfaceParts!;
    const size = (t.collider as { size: Vec3 }).size;
    const mid = t.collider.centre || v(0, 0, 0);
    let rays = 0;
    let misses = 0;
    for (let i = 0; i < 120; i++) {
      const az = ((rnd() - 0.5) * 120 * Math.PI) / 180;
      const el = ((rnd() * 50 - 10) * Math.PI) / 180;
      const dist = 60 + rnd() * 140;
      const eye = add(mid, v(dist * Math.sin(az) * Math.cos(el), dist * Math.sin(el), dist * Math.cos(az) * Math.cos(el)));
      const touch = add(mid, v((rnd() - 0.5) * size.x, (rnd() - 0.5) * size.y, (rnd() - 0.5) * size.z));
      const r = touchParts(parts, eye, touch);
      assert.ok(r, `${name} ${i}`);
      assertOnPart(parts, r, `${name} ${i}`);
      const dir = sub(touch, eye);
      if (r.via === "ray") {
        rays++;
        const tr = dot(sub(r.point, eye), dir) / dot(dir, dir);
        assert.ok(tr > 0 && len(sub(add(eye, scale(dir, tr)), r.point)) < 1e-6, `${name} ${i}: on the eye ray`);
        assert.ok(facingCos(r.normal, r.point, eye) > 0, `${name} ${i}: entry faces the eye`);
        assert.ok(rayClear(parts, eye, touch, Math.max(0, tr - 10 / len(dir)), tr - 1e-6 / len(dir)), `${name} ${i}: an earlier entry`);
      } else {
        misses++;
        const cos = facingCos(r.normal, r.point, eye);
        const brute = bruteFacing(parts, eye, touch, 0.08, 0.1);
        if (brute < Infinity) {
          assert.ok(cos >= FACING_MIN_COS - 1e-9, `${name} ${i}: user-facing (cos ${cos})`);
          const d = len(sub(r.point, touch));
          assert.ok(d <= brute + 0.05, `${name} ${i}: ${d} cm, brute force ${brute} cm`);
        }
      }
    }
    assert.ok(rays > 10 && misses > 10, `${name}: both kinds exercised (${rays} rays, ${misses} misses)`);
  }
});

test("8. no eye, an eye on the touch, invalid parts or a non-finite touch: a part normal or null; no aliasing", () => {
  const lever = thin("FaucetLeverTarget").surfaceParts!;
  for (const eye of [null, v(0.1, 0.2, 0.3)]) {
    const r = touchParts(lever, eye, v(0.1, 0.2, 0.3));
    assert.ok(r);
    assertOnPart(lever, r, `eye ${JSON.stringify(eye)}`);
  }
  const bad: SurfacePart[] = [{ kind: "cylinder", axis: 1, radius: 0, length: 2 }, { kind: "cylinder", axis: 1, radius: 1, length: 2 }];
  const r = touchParts(bad, v(0, 0, 40), v(0, 0, 0));
  assert.ok(r && r.part === 1, "the valid part");
  assert.equal(touchParts([], v(0, 0, 40), v(0, 0, 0)), null);
  assert.equal(touchParts([bad[0]], v(0, 0, 40), v(0, 0, 0)), null);
  assert.equal(touchParts(lever, v(0, 0, 40), v(NaN, 0, 0)), null);
  const touch = v(0.3, 1, -0.2);
  const eye = v(-20, 10, 50);
  const before = JSON.stringify([lever, touch, eye]);
  const res = touchParts(lever, eye, touch);
  assert.ok(res && res.point !== touch && res.normal !== touch);
  res.point.x = 99;
  res.normal.y = 99;
  assert.equal(JSON.stringify([lever, touch, eye]), before, "inputs unchanged");
});
