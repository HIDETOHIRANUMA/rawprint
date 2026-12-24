// tests/rawprint-grip.test.ts — node:test over Assets/Scripts/Core/RawprintGrip.ts: the skin a hand
// leaves on every thing of the preview kitchen (gripMarks), and under a tracked hand (handMarks).
// Run from the project folder: node --test 'tests/*.test.ts'   (Node 24 strips the types; no npm)
import { test } from "node:test";
import assert from "node:assert/strict";
import { gripMarks, handMarks, partAtHeight } from "../Assets/Scripts/Core/RawprintGrip.ts";
import type { FingerPose, HandPose } from "../Assets/Scripts/Core/RawprintGrip.ts";
import { KITCHEN_LAYOUT, inHole } from "../Assets/Scripts/Core/RawprintKitchenLayout.ts";
import type { KitchenTouchable } from "../Assets/Scripts/Core/RawprintKitchenLayout.ts";
import { touchParts, touchSurface } from "../Assets/Scripts/Core/RawprintSurfaceHit.ts";
import type { PartPoint, SurfacePart, Vec3 } from "../Assets/Scripts/Core/RawprintSurfaceHit.ts";
import type { Mark } from "../Assets/Scripts/Core/RawprintRules.ts";

const DEG = Math.PI / 180;
const v = (x: number, y: number, z: number): Vec3 => ({ x, y, z });
const add = (a: Vec3, b: Vec3): Vec3 => v(a.x + b.x, a.y + b.y, a.z + b.z);
const sub = (a: Vec3, b: Vec3): Vec3 => v(a.x - b.x, a.y - b.y, a.z - b.z);
const scale = (a: Vec3, k: number): Vec3 => v(a.x * k, a.y * k, a.z * k);
const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
const len = (a: Vec3): number => Math.sqrt(dot(a, a));
const unit = (a: Vec3): Vec3 => scale(a, 1 / len(a));

function target(id: string): KitchenTouchable {
  const t = KITCHEN_LAYOUT.touchables.find((x) => x.id === id);
  assert.ok(t, id);
  return t;
}

/** The user's eye (the world origin) in a target's local frame. */
function eyeOf(t: KitchenTouchable): Vec3 {
  const d = sub(v(0, 0, 0), t.position);
  const c = Math.cos(-t.yawDeg * DEG);
  const s = Math.sin(-t.yawDeg * DEG);
  return v(d.x * c + d.z * s, d.y, -d.x * s + d.z * c);
}

/** A touch at `aim` (target-local) as the preview source resolves it, and the marks it leaves. */
function touch(t: KitchenTouchable, aim: Vec3): { point: Vec3; normal: Vec3; part: PartPoint | null; marks: Mark[] } {
  const eye = eyeOf(t);
  if (t.surfaceParts) {
    const r = touchParts(t.surfaceParts, eye, aim);
    assert.ok(r, t.id);
    return { point: r.point, normal: r.normal, part: r, marks: gripMarks(t, r.point, r.normal, r, eye) };
  }
  const c = t.collider.centre || v(0, 0, 0);
  const shape = t.collider.kind === "box" ? { kind: "box" as const, size: t.collider.size }
    : { kind: "cylinder" as const, axis: t.collider.axis, radius: t.collider.radius, length: t.collider.length };
  const r = touchSurface(shape, sub(eye, c), sub(aim, c));
  assert.ok(r, t.id);
  const point = add(r.point, c);
  return { point, normal: r.normal, part: null, marks: gripMarks(t, point, r.normal, null, eye) };
}

function axisOf(a: number | Vec3): Vec3 {
  return typeof a === "number" ? [v(1, 0, 0), v(0, 1, 0), v(0, 0, 1)][a] : unit(a);
}

/** How far a point is off a cylinder's side (cm). */
function offSide(p: SurfacePart & { kind: "cylinder" }, q: Vec3): number {
  const a = axisOf(p.axis);
  const d = sub(q, p.centre || v(0, 0, 0));
  const t = dot(d, a);
  return Math.max(Math.abs(len(sub(d, scale(a, t))) - p.radius), Math.abs(t) - p.length / 2);
}

function wellFormed(m: Mark, label: string): void {
  for (const p of [m.point, m.normal, m.along]) assert.ok(isFinite(p.x) && isFinite(p.y) && isFinite(p.z), `${label}: finite`);
  assert.ok(Math.abs(len(m.normal) - 1) < 1e-6, `${label}: unit normal`);
  assert.ok(Math.abs(len(m.along) - 1) < 1e-6, `${label}: unit along`);
  assert.ok(Math.abs(dot(m.normal, m.along)) < 1e-6, `${label}: the finger lies along the surface`);
  assert.ok(m.widthCm > 1 && m.widthCm < 10 && m.lengthCm > 1.5 && m.lengthCm < 10, `${label}: the size of skin`);
  if (m.axis) {
    assert.ok(m.radiusCm > 0.3, `${label}: radius`);
    assert.ok(Math.abs(dot(m.axis, m.normal)) < 0.1, `${label}: the axis runs along the surface`);
  }
}

test("1. every thing: one mark or more, well formed, the first one at the touch, all of them on the thing", () => {
  for (const t of KITCHEN_LAYOUT.touchables) {
    const c = t.collider;
    const mid = c.centre || v(0, 0, 0);
    const half = c.kind === "box" ? scale(c.size, 0.5) : v(c.radius, c.length / 2, c.radius);
    for (let i = 0; i < 40; i++) {
      const aim = add(mid, v(half.x * 0.8 * Math.sin(i * 2.4), half.y * 0.8 * Math.sin(i * 1.7 + 1), half.z * 0.8 * Math.cos(i * 3.1)));
      if (t.holes && inHole(t.holes, aim)) continue; // no touch there
      const r = touch(t, aim);
      const label = `${t.id} ${i}`;
      assert.ok(r.marks.length >= 1 && r.marks.length <= 6, `${label}: ${r.marks.length} marks`);
      for (const [k, m] of r.marks.entries()) {
        wellFormed(m, `${label} mark ${k}`);
        if (m.axis) {
          const sides = (t.surfaceParts || []).filter((p): p is SurfacePart & { kind: "cylinder" } => p.kind === "cylinder");
          if (c.kind === "cylinder" && sides.length === 0) sides.push({ kind: "cylinder", axis: c.axis, radius: c.radius, length: c.length, centre: c.centre });
          const off = Math.min(...sides.map((p) => offSide(p, m.point)));
          assert.ok(off < 0.02, `${label} mark ${k}: ${off} cm off the thing's side`);
        }
      }
      const first = r.marks[0];
      const wrapped = ["SaltShaker", "PepperMill", "FridgeHandle"].includes(t.id);
      if (wrapped) assert.ok(Math.abs(first.point.y - r.point.y) < 3.5, `${label}: at the touched height`);
      else assert.ok(len(sub(first.point, r.point)) < 1e-9, `${label}: at the touched point`);
    }
  }
});

test("2. a hand on the counter: four whole fingers, the thumb on its left, the palm behind them, no finger over another", () => {
  const t = target("Worktop");
  const eye = eyeOf(t);
  const r = touch(t, v(-22, 0, -6)); // beside the board
  assert.deepEqual(r.marks.map((m) => m.kind), ["finger", "finger", "finger", "finger", "thumb", "palm"]);
  const [middle, index, ring, little, thumb, palm] = r.marks;
  const ahead = unit(v(r.point.x - eye.x, 0, r.point.z - eye.z));
  const right = v(-ahead.z, 0, ahead.x);
  const side = (m: Mark): number => dot(sub(m.point, r.point), right);
  const far = (m: Mark): number => dot(sub(m.point, r.point), ahead);
  assert.ok(side(index) < side(middle) && side(middle) < side(ring) && side(ring) < side(little), "index to little, left to right");
  assert.ok(side(thumb) < side(index) - 1.5, "a right hand's thumb is on the left");
  assert.ok(far(thumb) < -5 && far(palm) < -6, "thumb and palm are nearer to the user than the fingers");
  for (const m of [middle, index, ring, little]) assert.ok(dot(m.along, ahead) > 0.8, "fingers point away from the user");
  // Neighbouring fingers keep a gap at their middles and at their ends.
  const fingers = [index, middle, ring, little];
  for (let i = 1; i < fingers.length; i++) {
    const [a, b] = [fingers[i - 1], fingers[i]];
    for (const k of [-0.5, 0, 0.5]) {
      const p = add(a.point, scale(a.along, k * a.lengthCm));
      const n = v(-b.along.z, 0, b.along.x);
      const gap = Math.abs(dot(sub(p, b.point), n)) - a.widthCm / 2 - b.widthCm / 2;
      assert.ok(gap > -0.15, `finger ${i}: ${gap} cm between them`);
    }
  }
});

test("3. near the sink and the counter's edge a hand keeps only what is on it", () => {
  const t = target("Worktop");
  const h = t.holes![0];
  const beside = touch(t, v(h.x - h.width / 2 - 2, 0, h.z)); // left of the sink
  assert.ok(beside.marks.length < 6 && beside.marks.length >= 1);
  for (const m of beside.marks) assert.equal(inHole(t.holes, m.point), false, `${m.kind} over the sink`);
  const c = t.collider;
  assert.ok(c.kind === "box");
  if (c.kind !== "box") return;
  const front = touch(t, v(-30, 0, c.size.z / 2 - 2)); // 2 cm from the edge nearest to the user
  for (const m of front.marks) assert.ok(Math.abs(m.point.z) <= c.size.z / 2, `${m.kind} off the edge`);
  assert.ok(!front.marks.some((m) => m.kind === "palm"), "the palm would hang in the air");
});

test("4. salt and pepper: the thumb on the left, the fingers on the right as the user sees them, all pointing away", () => {
  for (const id of ["SaltShaker", "PepperMill"]) {
    const t = target(id);
    const eye = eyeOf(t);
    const r = touch(t, v(0, id === "SaltShaker" ? 4 : 9, 0));
    assert.equal(r.marks[0].kind, "thumb", id);
    assert.ok(r.marks.length >= 3 && r.marks.slice(1).every((m) => m.kind === "tip"), id);
    const ahead = unit(v(-eye.x, 0, -eye.z)); // from the eye to the thing's axis
    const right = v(-ahead.z, 0, ahead.x);
    assert.ok(dot(r.marks[0].normal, right) < -0.4, `${id}: thumb on the left`);
    for (const m of r.marks) {
      assert.ok(dot(m.normal, ahead) < 0.05, `${id}: ${m.kind} on the side the user sees`);
      assert.ok(dot(m.along, ahead) > 0.3, `${id}: ${m.kind} points away from the user`);
      assert.ok(m.along.y < 0, `${id}: ${m.kind} points a little down`);
      const at = partAtHeight(t.surfaceParts!, m.point.y);
      assert.ok(at && Math.abs(at.part.radius - m.radiusCm) < 1e-9, `${id}: bent to the thing's own radius there`);
    }
    for (const m of r.marks.slice(1)) assert.ok(dot(m.normal, right) > 0.6, `${id}: fingers on the right`);
  }
});

test("5. the fridge handle: four fingers around the bar, one above the other", () => {
  const t = target("FridgeHandle");
  const r = touch(t, v(0, 4, 0));
  assert.equal(r.marks.length, 4);
  for (let i = 1; i < 4; i++) {
    const step = r.marks[i - 1].point.y - r.marks[i].point.y;
    assert.ok(step > 1.6 && step < 2.6, `finger ${i}: ${step} cm lower`);
  }
  for (const m of r.marks) assert.ok(m.axis && m.axis.y === 1 && Math.abs(m.radiusCm - 1.05) < 1e-9);
});

test("6. the faucet lever: two fingertips side by side across it; a bent faucet and a tap on the phone: one", () => {
  const lever = target("FaucetLever");
  const r = touch(lever, v(9, 10.3, 1.2)); // on the lever's long piece
  assert.equal(r.marks.length, 2);
  const apart = len(sub(r.marks[0].point, r.marks[1].point));
  assert.ok(Math.abs(apart - 1.8) < 1e-9, `${apart} cm apart`);
  for (const m of r.marks) {
    assert.ok(m.axis);
    assert.ok(Math.abs(dot(m.along, m.axis!)) < 1e-6, "across the lever");
    assert.ok(m.along.z < 0 || m.along.y > 0, "over the top, away from the user");
  }
  assert.equal(touch(target("Faucet"), v(0, 20, 0)).marks.length, 1);
  const phone = touch(target("Phone"), v(0, 0.8, 2));
  assert.equal(phone.marks.length, 1);
  assert.ok(phone.marks[0].along.z < -0.5, "pointing away from the user");
});

/** A right hand hovering `lift` cm over the plane y = 0, fingers along -z; `bend` lifts the middle joints. */
function hand(lift: number, bend: number, left = false): HandPose {
  const finger = (kind: FingerPose["kind"], x: number, z: number): FingerPose => ({
    kind, tip: v(x, lift + 0.5, z), upper: v(x, lift + 0.7 + bend * 0.7, z + 2.4), mid: v(x, lift + 0.8 + bend * 2, z + 4.9),
  });
  return {
    fingers: [finger("tip", -2.2, -8), finger("tip", 0, -9), finger("tip", 2.2, -8.4), finger("tip", 4.2, -6.5), finger("thumb", -6, 0)],
    palm: { centre: v(1, lift + 1.4 + bend * 4, 1), ahead: v(0, 0, -8) },
    left,
  };
}

test("7. a tracked hand: what is down leaves its mark on the touched plane, and nothing else does", () => {
  const up = v(0, 1, 0);
  const flat = handMarks(hand(0, 0), v(0, 0, -9), up, 2.2);
  assert.deepEqual(flat.map((m) => m.kind), ["finger", "finger", "finger", "finger", "thumb", "palm"]);
  for (const [k, m] of flat.entries()) {
    wellFormed(m, `flat ${k}`);
    assert.ok(Math.abs(m.point.y) < 1e-9, "on the plane");
    assert.ok(m.along.z < -0.9, "along the finger");
    assert.equal(m.left, false);
  }
  const tips = handMarks(hand(0, 1), v(0, 0, -9), up, 2.2);
  assert.deepEqual(tips.map((m) => m.kind), ["tip", "tip", "tip", "tip", "thumb"], "bent fingers print their tips only");
  assert.deepEqual(handMarks(hand(3, 0), v(0, 0, -9), up, 2.2), [], "a hand in the air prints nothing");
  // One finger down, the others raised.
  const one = hand(0, 1);
  for (const f of one.fingers.slice(1)) for (const p of [f.tip, f.upper, f.mid]) p.y += 4;
  const poke = handMarks(one, v(-2.2, 0, -8), up, 2.2);
  assert.equal(poke.length, 1);
  assert.ok(Math.abs(poke[0].point.z - -7.2) < 0.1, "the pad, a little behind the very tip");
  // The same hand against a wall, and a left one.
  const wall = handMarks({ ...hand(0, 0), palm: null }, v(0, 0, -9), v(0, 1, 0), 2.2);
  assert.equal(wall.length, 5);
  assert.ok(handMarks(hand(0, 0, true), v(0, 0, -9), up, 2.2).every((m) => m.left === true));
});
