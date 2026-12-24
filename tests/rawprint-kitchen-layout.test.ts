// tests/rawprint-kitchen-layout.test.ts — node:test over Assets/Scripts/Core/RawprintKitchenLayout.ts,
// the one layout table of the preview kitchen's touchables and anchors.
// Run from the project folder: node --test 'tests/*.test.ts'   (Node 24 strips the types; no npm)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { KITCHEN_LAYOUT, validateKitchenLayout, idFromTargetName, inHole } from "../Assets/Scripts/Core/RawprintKitchenLayout.ts";
import type { ColliderSpec, KitchenLayout, KitchenTouchable } from "../Assets/Scripts/Core/RawprintKitchenLayout.ts";
import type { SurfacePart, Vec3 } from "../Assets/Scripts/Core/RawprintSurfaceHit.ts";

const v = (x: number, y: number, z: number): Vec3 => ({ x, y, z });
const add = (a: Vec3, b: Vec3): Vec3 => v(a.x + b.x, a.y + b.y, a.z + b.z);
const sub = (a: Vec3, b: Vec3): Vec3 => v(a.x - b.x, a.y - b.y, a.z - b.z);
const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
const len = (a: Vec3): number => Math.sqrt(dot(a, a));
const clone = (l: KitchenLayout): KitchenLayout => structuredClone(l);

/** What the kitchen model says about itself: the file its bake wrote (cm, eye at the origin). */
interface ModelThing { base: number[]; size?: number[]; yaw?: number }
const MODEL = JSON.parse(readFileSync(new URL("./kitchen-layout-cm.json", import.meta.url), "utf8")) as Record<string, ModelThing>;
/** Touch target -> the model's name for the thing. */
const MODEL_NAME: Record<string, string> = {
  CuttingBoard: "Board", Faucet: "Faucet", FaucetLever: "Faucet", SaladBowl: "Bowl", SaltShaker: "Salt",
  PepperMill: "Pepper", Phone: "Phone", Towel: "Towel", FridgeHandle: "FridgeHandle",
};
const SLOTS: Array<"rawZone" | "washSpot" | "bowl"> = ["rawZone", "washSpot", "bowl"];
const at = (k: string): Vec3 => v(MODEL[k].base[0], MODEL[k].base[1], MODEL[k].base[2]);
const near = (a: Vec3, b: Vec3, tol: number, label: string): void =>
  assert.ok(len(sub(a, b)) <= tol, `${label}: ${JSON.stringify(a)} is ${len(sub(a, b))} cm from ${JSON.stringify(b)}`);

function axisOf(axis: number | Vec3): Vec3 {
  if (typeof axis === "number") return [v(1, 0, 0), v(0, 1, 0), v(0, 0, 1)][axis];
  const l = len(axis);
  return v(axis.x / l, axis.y / l, axis.z / l);
}

/** A cylinder's axis end (target-local): sign +1 or -1. */
function along(p: SurfacePart & { kind: "cylinder" }, sign: number): Vec3 {
  const a = axisOf(p.axis);
  const c = p.centre || v(0, 0, 0);
  return v(c.x + (a.x * sign * p.length) / 2, c.y + (a.y * sign * p.length) / 2, c.z + (a.z * sign * p.length) / 2);
}

/** Points on a part's surface: box corners, or a cylinder's two end rims and its axis ends. */
function partSamples(p: SurfacePart): Vec3[] {
  const c = p.centre || v(0, 0, 0);
  const out: Vec3[] = [];
  if (p.kind === "box") {
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) for (const sz of [-1, 1]) {
      out.push(v(c.x + (sx * p.size.x) / 2, c.y + (sy * p.size.y) / 2, c.z + (sz * p.size.z) / 2));
    }
    return out;
  }
  const a = axisOf(p.axis);
  const ref = Math.abs(a.y) < 0.9 ? v(0, 1, 0) : v(1, 0, 0);
  const u0 = v(ref.y * a.z - ref.z * a.y, ref.z * a.x - ref.x * a.z, ref.x * a.y - ref.y * a.x);
  const u = v(u0.x / len(u0), u0.y / len(u0), u0.z / len(u0));
  const w = v(a.y * u.z - a.z * u.y, a.z * u.x - a.x * u.z, a.x * u.y - a.y * u.x);
  for (const end of [-1, 1]) {
    const e = v(c.x + (a.x * end * p.length) / 2, c.y + (a.y * end * p.length) / 2, c.z + (a.z * end * p.length) / 2);
    out.push(e);
    for (let k = 0; k < 72; k++) {
      const t = (k / 72) * 2 * Math.PI;
      const cs = Math.cos(t) * p.radius;
      const sn = Math.sin(t) * p.radius;
      out.push(v(e.x + u.x * cs + w.x * sn, e.y + u.y * cs + w.y * sn, e.z + u.z * cs + w.z * sn));
    }
  }
  return out;
}

/** How far p (target-local) lies outside the collider: <= 0 inside. */
function outsideCollider(c: ColliderSpec, p: Vec3): number {
  const q = sub(p, c.centre || v(0, 0, 0));
  if (c.kind === "box") {
    return Math.max(Math.abs(q.x) - c.size.x / 2, Math.abs(q.y) - c.size.y / 2, Math.abs(q.z) - c.size.z / 2);
  }
  const k = [q.x, q.y, q.z];
  const along = k[c.axis];
  const radial = Math.hypot(k[(c.axis + 1) % 3], k[(c.axis + 2) % 3]);
  return Math.max(radial - c.radius, Math.abs(along) - c.length / 2);
}

function find(l: KitchenLayout, name: string): KitchenTouchable {
  const t = l.touchables.find((x) => x.name === name);
  assert.ok(t, name);
  return t;
}

test("1. the layout validates: 10 unique names and ids, positive sizes, parts inside the collider, 3 anchors", () => {
  assert.deepEqual(validateKitchenLayout(KITCHEN_LAYOUT), []);
  assert.equal(KITCHEN_LAYOUT.rootName, "PreviewKitchen (stand-in)");
  const t = KITCHEN_LAYOUT.touchables;
  assert.equal(t.length, 10);
  assert.equal(new Set(t.map((x) => x.name)).size, 10, "unique names");
  assert.equal(new Set(t.map((x) => x.id)).size, 10, "unique ids");
  for (const x of t) {
    assert.ok(x.name.endsWith("Target"), x.name);
    assert.equal(x.id, x.name.slice(0, -"Target".length), `${x.name}: id = name without Target`);
    assert.equal(idFromTargetName(x.name), x.id);
    const c = x.collider;
    if (c.kind === "box") assert.ok(c.size.x > 0 && c.size.y > 0 && c.size.z > 0, `${x.name}: box size`);
    else assert.ok(c.radius > 0 && c.length > 0, `${x.name}: cylinder size`);
    for (const [k, p] of (x.surfaceParts || []).entries()) {
      if (p.kind === "box") assert.ok(p.size.x > 0 && p.size.y > 0 && p.size.z > 0, `${x.name} part ${k}`);
      else assert.ok(p.radius > 0 && p.length > 0, `${x.name} part ${k}`);
      for (const s of partSamples(p)) {
        const out = outsideCollider(c, s);
        assert.ok(out <= 1e-3, `${x.name} part ${k}: (${s.x}, ${s.y}, ${s.z}) is ${out} cm outside the collider`);
      }
    }
  }
  const a = KITCHEN_LAYOUT.anchors;
  assert.deepEqual([a.rawZone.name, a.washSpot.name, a.bowl.name], ["RawZoneAnchor", "WashSpotAnchor", "SaladAnchor"]);
});

test("2. every target stands where the kitchen model has it, turned the same way and about as big", () => {
  for (const t of KITCHEN_LAYOUT.touchables) {
    const m = MODEL[MODEL_NAME[t.id]];
    if (!m) continue; // the worktop: next test
    assert.deepEqual(t.position, at(MODEL_NAME[t.id]), `${t.name}: position`);
    assert.equal(t.yawDeg, m.yaw || 0, `${t.name}: yaw`);
    if (t.id === "Faucet" || t.id === "FaucetLever" || !m.size) continue; // the model lists the faucet's column only
    const c = t.collider;
    const size = c.kind === "box" ? v(c.size.x, c.size.y, c.size.z) : v(2 * c.radius, c.length, 2 * c.radius);
    const names = ["x", "y", "z"] as const;
    names.forEach((k, i) => {
      const off = size[k] - m.size![i];
      assert.ok(off >= -0.05 && off <= 3.2, `${t.name}: ${k} ${size[k]} for the model's ${m.size![i]}`);
    });
  }
  assert.equal(KITCHEN_LAYOUT.touchables.filter((t) => MODEL_NAME[t.id]).length, 9);
});

test("3. the counter has the sink's hole; the anchors sit on the board, at the sink's rim and at the bowl's rim", () => {
  const top = find(KITCHEN_LAYOUT, "WorktopTarget");
  assert.equal(top.position.y, at("Board").y, "the worktop is what the board lies on");
  const c = top.collider;
  assert.ok(c.kind === "box" && c.centre && Math.abs(c.centre.y + c.size.y / 2) < 1e-9, "its collider ends at the surface");
  assert.equal((top.holes || []).length, 1);
  const h = top.holes![0];
  near(v(top.position.x + h.x, top.position.y, top.position.z + h.z), at("Sink"), 1e-9, "hole centre");
  assert.deepEqual([h.width, h.depth], [MODEL.Sink.size![0], MODEL.Sink.size![2]]);
  // Local points: in the basin, on the worktop beside it, in front of it.
  assert.equal(inHole(top.holes, v(h.x, 0, h.z)), true);
  assert.equal(inHole(top.holes, v(h.x - 25.9, 0, h.z + 19.9)), true);
  assert.equal(inHole(top.holes, v(h.x - 26.1, 0, h.z)), false);
  assert.equal(inHole(top.holes, v(h.x, 0, h.z + 20.1)), false);
  assert.equal(inHole(undefined, v(h.x, 0, h.z)), false);

  const a = KITCHEN_LAYOUT.anchors;
  near(a.rawZone.position, add(at("Board"), v(0, MODEL.Board.size![1], 0)), 1e-9, "RawZoneAnchor");
  near(a.washSpot.position, at("Sink"), 1e-9, "WashSpotAnchor");
  near(a.bowl.position, add(at("Bowl"), v(0, MODEL.Bowl.size![1], 0)), 0.5, "SaladAnchor");
  // The running water starts and lands where the model has the spray head and the basin.
  const src = readFileSync(new URL("../Assets/Scripts/RawprintSceneContracts.ts", import.meta.url), "utf8");
  const water = (key: string): Vec3 => {
    const m = new RegExp(key + ": \\[([-0-9., ]+)\\]").exec(src);
    assert.ok(m, `KITCHEN_WATER.${key}`);
    const n = m[1].split(",").map(Number);
    return v(n[0], n[1], n[2]);
  };
  near(water("spoutCm"), at("Spout"), 0.5, "spout");
  near(water("floorCm"), at("BasinFloor"), 1, "basin floor");
});

test("4. the shaped things list their visible parts, on the model's own shapes; the others none", () => {
  const shaped = KITCHEN_LAYOUT.touchables.filter((x) => x.surfaceParts && x.surfaceParts.length > 0).map((x) => x.id);
  assert.deepEqual(shaped.sort(), ["CuttingBoard", "Faucet", "FaucetLever", "FridgeHandle", "PepperMill", "SaltShaker"]);
  // The lever's last piece ends at the model's lever tip, the spray head at the model's spout.
  const lever = find(KITCHEN_LAYOUT, "FaucetLeverTarget");
  const arm = lever.surfaceParts![lever.surfaceParts!.length - 1];
  assert.ok(arm.kind === "cylinder" && arm.centre);
  if (arm.kind === "cylinder") near(add(lever.position, along(arm, 1)), at("Lever"), 0.05, "lever tip");
  const faucet = find(KITCHEN_LAYOUT, "FaucetTarget");
  const head = faucet.surfaceParts![faucet.surfaceParts!.length - 1];
  if (head.kind === "cylinder") near(add(faucet.position, along(head, -1)), at("Spout"), 0.05, "spray head mouth");
  // Every tube piece starts where the one before it ends.
  const tube = faucet.surfaceParts!.slice(2, -1);
  for (let i = 1; i < tube.length; i++) {
    const [p, q] = [tube[i - 1], tube[i]];
    if (p.kind === "cylinder" && q.kind === "cylinder") near(along(q, -1), along(p, 1), 0.01, `gooseneck joint ${i}`);
  }
  // Board and chicken: three thighs lying on the board's top.
  const [slab, ...meat] = find(KITCHEN_LAYOUT, "CuttingBoardTarget").surfaceParts!;
  assert.ok(slab.kind === "box" && slab.size.y === MODEL.Board.size![1]);
  assert.equal(meat.length, 3);
  for (const m of meat) assert.ok(m.kind === "cylinder" && Math.abs(m.centre!.y - m.length / 2 - 2.5) < 1e-9, "on the board");
});

test("5. the table's names are the scene contract's (RawprintSceneContracts)", () => {
  const src = readFileSync(new URL("../Assets/Scripts/RawprintSceneContracts.ts", import.meta.url), "utf8");
  const ids = /STAND_IN_TARGET_IDS = \[([^\]]*)\]/.exec(src);
  assert.ok(ids, "STAND_IN_TARGET_IDS found");
  const contractIds = (ids[1].match(/"([^"]+)"/g) || []).map((s) => s.slice(1, -1));
  assert.deepEqual(KITCHEN_LAYOUT.touchables.map((x) => x.id).sort(), contractIds.slice().sort());
  for (const slot of SLOTS) {
    const m = new RegExp(slot + ': "([^"]+)"').exec(src);
    assert.ok(m, `ANCHOR_NAMES.${slot}`);
    assert.equal(KITCHEN_LAYOUT.anchors[slot].name, m[1]);
  }
  const root = /previewKitchen: "([^"]+)"/.exec(src);
  assert.ok(root);
  assert.equal(KITCHEN_LAYOUT.rootName, root[1]);
});

test("6. the validator names every problem and leaves the table alone", () => {
  const before = JSON.stringify(KITCHEN_LAYOUT);
  const expect = (mutate: (l: KitchenLayout) => void, phrase: string): void => {
    const l = clone(KITCHEN_LAYOUT);
    mutate(l);
    const problems = validateKitchenLayout(l);
    assert.ok(problems.some((p) => p.includes(phrase)), `expected '${phrase}' in ${JSON.stringify(problems)}`);
  };
  expect((l) => { l.touchables[1].name = l.touchables[0].name; }, "duplicate name");
  expect((l) => { l.touchables[2].id = "Lever"; }, "is not the name without 'Target'");
  expect((l) => { l.touchables[3].name = "SaladBowl"; l.touchables[3].id = "SaladBowl"; }, "name must be <id>Target");
  expect((l) => { const c = l.touchables[0].collider; if (c.kind === "box") c.size.y = 0; }, "collider needs positive finite sizes");
  expect((l) => { const c = l.touchables[3].collider; if (c.kind === "cylinder") c.radius = -1; }, "collider needs positive finite sizes");
  expect((l) => { l.touchables[4].position.x = NaN; }, "position is not finite");
  expect((l) => { l.touchables[5].yawDeg = Infinity; }, "yawDeg is not finite");
  expect((l) => {
    const p = (find(l, "FaucetLeverTarget").surfaceParts || [])[0];
    if (p.kind === "cylinder") p.radius = 2.5; // the hub wider than the box
  }, "reaches outside the collider");
  expect((l) => {
    const p = (find(l, "FaucetTarget").surfaceParts || []).slice(-1)[0];
    if (p.centre) p.centre.z += 2; // the spray head pushed out of the box front
  }, "reaches outside the collider");
  expect((l) => {
    const p = (find(l, "FridgeHandleTarget").surfaceParts || [])[1];
    if (p.kind === "cylinder") p.axis = v(0, 0, 0);
  }, "needs positive finite sizes and a valid axis");
  expect((l) => { find(l, "WorktopTarget").holes![0].width = 0; }, "holes[0] needs a finite centre and positive sizes");
  expect((l) => { delete (l.anchors as Partial<KitchenLayout["anchors"]>).bowl; }, "anchor bowl is missing");
  expect((l) => { l.anchors.washSpot.name = "FaucetTarget"; }, "is used twice");
  expect((l) => { l.anchors.rawZone.position.y = NaN; }, "anchor rawZone: position");
  assert.equal(JSON.stringify(KITCHEN_LAYOUT), before, "the table itself is unchanged");
  assert.deepEqual(validateKitchenLayout(KITCHEN_LAYOUT), []);
});
