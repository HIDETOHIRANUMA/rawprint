// tests/rawprint-surface-hit.test.ts — node:test over Assets/Scripts/Core/RawprintSurfaceHit.ts,
// the near-field pinch -> collider-surface math of the preview touch source (fix cycle 2).
// Run from the project folder: node --test 'tests/*.test.ts'   (Node 24 strips the types; no npm)
import { test } from "node:test";
import assert from "node:assert/strict";
import {
  touchSurface,
  rayEntry,
  closestOnSurface,
  usableNormal,
  normalTowardEye,
  shapeIsValid,
} from "../Assets/Scripts/Core/RawprintSurfaceHit.ts";
import type { SurfaceShape, SurfacePoint, Vec3 } from "../Assets/Scripts/Core/RawprintSurfaceHit.ts";

const TOL = 1e-6;
const LIFT_CM = 0.2; // VIEW.print.liftCm
const EYE: Vec3 = { x: 0, y: 0, z: 0 }; // preview camera at the origin, facing -Z
const PINCH_OFFSET: Vec3 = { x: 0.22, y: 0.38, z: -0.78 }; // measured: puppet pinch = centre + this

const v = (x: number, y: number, z: number): Vec3 => ({ x, y, z });
const add = (a: Vec3, b: Vec3): Vec3 => v(a.x + b.x, a.y + b.y, a.z + b.z);
const sub = (a: Vec3, b: Vec3): Vec3 => v(a.x - b.x, a.y - b.y, a.z - b.z);
const scale = (a: Vec3, s: number): Vec3 => v(a.x * s, a.y * s, a.z * s);
const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
const len = (a: Vec3): number => Math.sqrt(dot(a, a));

function box(x: number, y: number, z: number): SurfaceShape {
  return { kind: "box", size: v(x, y, z) };
}

function cylY(radius: number, length: number): SurfaceShape {
  return { kind: "cylinder", axis: 1, radius, length };
}

/** max over the shape's slabs of (|coord| - half extent): 0 on the surface, < 0 inside. */
function surfaceGap(s: SurfaceShape, p: Vec3): number {
  const c = [p.x, p.y, p.z];
  if (s.kind === "box") {
    const h = [s.size.x / 2, s.size.y / 2, s.size.z / 2];
    return Math.max(Math.abs(c[0]) - h[0], Math.abs(c[1]) - h[1], Math.abs(c[2]) - h[2]);
  }
  const a = s.axis;
  const rho = Math.hypot(c[(a + 1) % 3], c[(a + 2) % 3]);
  return Math.max(rho - s.radius, Math.abs(c[a]) - s.length / 2);
}

function assertOnSurface(s: SurfaceShape, r: SurfacePoint, label: string): void {
  assert.ok(Math.abs(surfaceGap(s, r.point)) < TOL, `${label}: point off the surface (gap ${surfaceGap(s, r.point)})`);
  assert.ok(Math.abs(len(r.normal) - 1) < TOL, `${label}: normal not unit (${len(r.normal)})`);
  assert.ok(surfaceGap(s, add(r.point, scale(r.normal, LIFT_CM))) > 0.1, `${label}: lifted print still inside`);
}

function near(a: Vec3, b: Vec3, label: string, tol = TOL): void {
  assert.ok(len(sub(a, b)) < tol, `${label}: (${a.x}, ${a.y}, ${a.z}) != (${b.x}, ${b.y}, ${b.z})`);
}

test("1. box: the eye ray enters the near face with that face's outward normal", () => {
  const s = box(4, 12, 4); // FaucetLever
  const eye = v(0, 0, 80);
  const r = touchSurface(s, eye, PINCH_OFFSET);
  assert.ok(r);
  assert.equal(r.via, "ray");
  near(r.normal, v(0, 0, 1), "normal");
  assert.ok(Math.abs(r.point.z - 2) < TOL);
  assertOnSurface(s, r, "lever");
});

test("2. box seen from above and in front: the ray enters through the top face", () => {
  const s = box(40, 6, 28); // CuttingBoard, local eye = camera - centre
  const r = touchSurface(s, v(0, 67, 50), PINCH_OFFSET);
  assert.ok(r);
  assert.equal(r.via, "ray");
  near(r.normal, v(0, 1, 0), "normal");
  assert.ok(Math.abs(r.point.y - 3) < TOL);
  assertOnSurface(s, r, "board");
});

test("3. cylinder side: the pepper mill from the camera gets a radial normal toward the eye", () => {
  const s = cylY(3, 20); // PepperMill at (32, -60, -78)
  const eye = sub(EYE, v(32, -60, -78));
  const r = touchSurface(s, eye, PINCH_OFFSET);
  assert.ok(r);
  assert.equal(r.via, "ray");
  assert.ok(Math.abs(Math.hypot(r.point.x, r.point.z) - 3) < TOL, "on the 3 cm side");
  assert.equal(r.normal.y, 0);
  assert.ok(dot(r.normal, sub(eye, r.point)) > 0, "faces the eye");
  assert.ok(r.normal.z > 0.5, "the side toward the camera (+z), not the far side");
  assertOnSurface(s, r, "mill");
});

test("4. cylinder cap: seen from straight above, the ray enters the top cap", () => {
  const s = cylY(14, 10); // SaladBowl
  const r = touchSurface(s, v(0.5, 50, 0.3), PINCH_OFFSET);
  assert.ok(r);
  assert.equal(r.via, "ray");
  near(r.normal, v(0, 1, 0), "normal");
  assert.ok(Math.abs(r.point.y - 5) < TOL);
  assertOnSurface(s, r, "bowl cap");
});

test("5. box: a ray that misses falls back to the closest surface point to the pinch", () => {
  const s = box(4, 12, 4);
  const pinch = v(2.8, 0, 0); // 0.8 cm beside the +x face
  const eye = v(10, 0, 80); // eye -> pinch passes the box
  assert.equal(rayEntry(s, eye, sub(pinch, eye)), null);
  const r = touchSurface(s, eye, pinch);
  assert.ok(r);
  assert.equal(r.via, "closest");
  near(r.point, v(2, 0, 0), "point");
  near(r.normal, v(1, 0, 0), "normal");
});

test("6. cylinder: a ray that misses falls back to the closest point on the side", () => {
  const s = cylY(2.5, 10); // SaltShaker
  const pinch = v(3.2, 1, 0);
  const r = touchSurface(s, v(3.2, 1, 80), pinch); // straight down -z at x = 3.2 > r
  assert.ok(r);
  assert.equal(r.via, "closest");
  near(r.point, v(2.5, 1, 0), "point");
  near(r.normal, v(1, 0, 0), "normal");
  const capSide = closestOnSurface(s, v(0.5, 7, 0.2)); // above the top cap
  assert.ok(capSide);
  near(capSide.point, v(0.5, 5, 0.2), "cap point");
  near(capSide.normal, v(0, 1, 0), "cap normal");
});

test("7. an eye inside the shape has no near-side entry: closest point instead", () => {
  const s = box(4, 12, 4);
  const r = touchSurface(s, v(0, 0, 0.5), v(0.2, 0.1, 1.5));
  assert.ok(r);
  assert.equal(r.via, "closest");
  near(r.point, v(0.2, 0.1, 2), "point");
  near(r.normal, v(0, 0, 1), "normal");
});

test("8. no eye: the closest point; an exact tie inside prefers the top face", () => {
  const r = touchSurface(box(2, 2, 2), null, v(0, 0, 0));
  assert.ok(r);
  assert.equal(r.via, "closest");
  near(r.point, v(0, 1, 0), "point");
  near(r.normal, v(0, 1, 0), "normal");
  const c = touchSurface(cylY(3, 20), null, v(0.6, 0.1, 0)); // side is nearer than the caps
  assert.ok(c);
  near(c.point, v(3, 0.1, 0), "cyl point");
  near(c.normal, v(1, 0, 0), "cyl normal");
});

test("9. all 9 stand-in targets: from the camera the touch lands on the visible surface", () => {
  // World centre, local shape, and the yaw of the TowelTarget (90 deg about +Y). Positions,
  // shapes and rotations as authored in Assets/Scene.scene.
  const yaw90 = { toLocal: (p: Vec3): Vec3 => v(-p.z, p.y, p.x), toWorld: (p: Vec3): Vec3 => v(p.z, p.y, -p.x) };
  const none = { toLocal: (p: Vec3): Vec3 => p, toWorld: (p: Vec3): Vec3 => p };
  const targets: Array<[string, Vec3, SurfaceShape, typeof none]> = [
    ["CuttingBoard", v(0, -67, -50), box(40, 6, 28), none],
    ["Faucet", v(71, -52, -80), box(6, 36, 6), none],
    ["FaucetLever", v(84, -64, -80), box(4, 12, 4), none],
    ["SaladBowl", v(-50, -65, -50), cylY(14, 10), none],
    ["SaltShaker", v(18, -65, -77), cylY(2.5, 10), none],
    ["PepperMill", v(32, -60, -78), cylY(3, 20), none],
    ["Phone", v(31.75, -69.6, -34.5), box(7, 0.8, 15), none],
    ["Towel", v(114, -69, -52.5), box(25, 2, 15), yaw90],
    ["FridgeHandle", v(144, -35, -22), box(3, 30, 6), none],
  ];
  for (const [name, centre, shape, frame] of targets) {
    const eyeL = frame.toLocal(sub(EYE, centre));
    const pinchL = frame.toLocal(PINCH_OFFSET);
    const r = touchSurface(shape, eyeL, pinchL);
    assert.ok(r, name);
    assert.equal(r.via, "ray", `${name}: the pinch is inside, so the eye ray must enter`);
    assertOnSurface(shape, r, name);
    const pointW = add(centre, frame.toWorld(r.point));
    const normalW = frame.toWorld(r.normal);
    assert.ok(Math.abs(len(normalW) - 1) < TOL, `${name}: world normal unit`);
    assert.ok(dot(normalW, sub(EYE, pointW)) > 0, `${name}: faces the camera`);
    // Near side: the entry lies on the camera -> pinch segment, before the pinch.
    const pinchW = add(centre, PINCH_OFFSET);
    const seg = sub(pinchW, EYE);
    const t = dot(sub(pointW, EYE), seg) / dot(seg, seg);
    assert.ok(t > 0 && t <= 1 + 1e-9, `${name}: entry before the pinch (t ${t})`);
    near(add(EYE, scale(seg, t)), pointW, `${name}: on the camera ray`, 1e-6);
  }
});

test("10. random eyes outside and pinches inside: always a ray entry on the surface facing the eye", () => {
  let seed = 12345;
  const rnd = (): number => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  const shapes: SurfaceShape[] = [box(7, 0.8, 15), box(3, 30, 6), cylY(2.5, 10), cylY(14, 10),
    { kind: "cylinder", axis: 0, radius: 2, length: 9 }, { kind: "cylinder", axis: 2, radius: 4, length: 3 }];
  for (const s of shapes) {
    for (let i = 0; i < 400; i++) {
      const dir = v(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5);
      if (len(dir) < 1e-3) continue;
      const eye = scale(dir, 60 / len(dir)); // 60 cm away: outside every shape here
      let pinch: Vec3;
      do {
        pinch = v((rnd() - 0.5) * 30, (rnd() - 0.5) * 30, (rnd() - 0.5) * 30);
      } while (surfaceGap(s, pinch) >= -1e-3);
      const r = touchSurface(s, eye, pinch);
      assert.ok(r);
      assert.equal(r.via, "ray");
      assert.ok(Math.abs(surfaceGap(s, r.point)) < 1e-6, "on the surface");
      assert.ok(Math.abs(len(r.normal) - 1) < TOL, "unit normal");
      assert.ok(dot(r.normal, sub(eye, r.point)) > 0, "faces the eye");
      // The entry lies on the eye -> pinch segment.
      const t = dot(sub(r.point, eye), sub(pinch, eye)) / dot(sub(pinch, eye), sub(pinch, eye));
      assert.ok(t > 0 && t <= 1 + 1e-9, `entry before the pinch (t ${t})`);
      near(add(eye, scale(sub(pinch, eye), t)), r.point, "on the ray", 1e-6);
    }
  }
});

test("11. normals: zero, tiny and non-finite are rejected; the eye fallback is never zero", () => {
  assert.equal(usableNormal(v(0, 0, 0)), false); // IK's synthetic Direct hit
  assert.equal(usableNormal(v(1e-4, 0, 0)), false);
  assert.equal(usableNormal(v(NaN, 0, 1)), false);
  assert.equal(usableNormal(v(Infinity, 0, 0)), false);
  assert.equal(usableNormal(null), false);
  assert.equal(usableNormal(v(0, 0, 1)), true);
  assert.equal(usableNormal(v(0.002, 0, 0)), true);
  near(normalTowardEye(v(0, 0, 10), v(0, 0, 0)), v(0, 0, 1), "toward eye");
  near(normalTowardEye(null, v(1, 2, 3)), v(0, 1, 0), "no eye -> up");
  near(normalTowardEye(v(1, 2, 3), v(1, 2, 3)), v(0, 1, 0), "eye at the point -> up");
  near(normalTowardEye(v(NaN, 0, 0), v(0, 0, 0)), v(0, 1, 0), "bad eye -> up");
});

test("12. invalid shapes or pinches give null; results never alias the inputs", () => {
  assert.equal(shapeIsValid(box(0, 1, 1)), false);
  assert.equal(shapeIsValid(cylY(0, 5)), false);
  assert.equal(shapeIsValid(box(NaN, 1, 1)), false);
  assert.equal(shapeIsValid(cylY(1, 0)), true); // a disc
  assert.equal(touchSurface(box(0, 1, 1), EYE, v(0, 0, -5)), null);
  assert.equal(touchSurface(cylY(2, 4), EYE, v(NaN, 0, 0)), null);
  const pinch = v(0.1, 0.2, 0.3);
  const r = touchSurface(box(2, 2, 2), v(0, 0, 50), pinch);
  assert.ok(r);
  r.point.x = 99;
  r.normal.y = 99;
  near(pinch, v(0.1, 0.2, 0.3), "pinch untouched");
});
