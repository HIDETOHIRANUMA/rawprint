// tests/rawprint-kitchen-layout.test.ts — node:test over Assets/Scripts/Core/RawprintKitchenLayout.ts,
// the one layout table of the preview kitchen's touchables and anchors (fix cycle 3).
// Run from the project folder: node --test 'tests/*.test.ts'   (Node 24 strips the types; no npm)
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { KITCHEN_LAYOUT, validateKitchenLayout, idFromTargetName } from "../Assets/Scripts/Core/RawprintKitchenLayout.ts";
import type { ColliderSpec, KitchenLayout, KitchenTouchable } from "../Assets/Scripts/Core/RawprintKitchenLayout.ts";
import type { SurfacePart, Vec3 } from "../Assets/Scripts/Core/RawprintSurfaceHit.ts";

const v = (x: number, y: number, z: number): Vec3 => ({ x, y, z });
const sub = (a: Vec3, b: Vec3): Vec3 => v(a.x - b.x, a.y - b.y, a.z - b.z);
const dot = (a: Vec3, b: Vec3): number => a.x * b.x + a.y * b.y + a.z * b.z;
const len = (a: Vec3): number => Math.sqrt(dot(a, a));
const clone = (l: KitchenLayout): KitchenLayout => structuredClone(l);

/**
 * The stand-in scene before this cycle, read from the live editor scene, the Headless Preview 2
 * runtime and Assets/Scene.scene: name, world position (cm), yaw (deg), collider.
 */
const SCENE: Array<[string, Vec3, number, string]> = [
  ["CuttingBoardTarget", v(0, -67, -50), 0, "box 40 x 6 x 28"],
  ["FaucetTarget", v(71, -52, -80), 0, "box 6 x 36 x 6"],
  ["FaucetLeverTarget", v(84, -64, -80), 0, "box 4 x 12 x 4"],
  ["SaladBowlTarget", v(-50, -65, -50), 0, "cylinder y r 14 l 10"],
  ["SaltShakerTarget", v(18, -65, -77), 0, "cylinder y r 2.5 l 10"],
  ["PepperMillTarget", v(32, -60, -78), 0, "cylinder y r 3 l 20"],
  ["PhoneTarget", v(31.75, -69.6, -34.5), 0, "box 7 x 0.8 x 15"],
  ["TowelTarget", v(114, -69, -52.5), 90, "box 25 x 2 x 15"],
  ["FridgeHandleTarget", v(144, -35, -22), 0, "box 3 x 30 x 6"],
];
const SCENE_ANCHORS: Array<["rawZone" | "washSpot" | "bowl", string, Vec3]> = [
  ["rawZone", "RawZoneAnchor", v(0, -68, -50)],
  ["washSpot", "WashSpotAnchor", v(71, -69, -52.5)],
  ["bowl", "SaladAnchor", v(-50, -60, -50)],
];

function describe(c: ColliderSpec): string {
  if (c.kind === "box") return `box ${c.size.x} x ${c.size.y} x ${c.size.z}`;
  return `cylinder ${["x", "y", "z"][c.axis]} r ${c.radius} l ${c.length}`;
}

function axisOf(axis: number | Vec3): Vec3 {
  if (typeof axis === "number") return [v(1, 0, 0), v(0, 1, 0), v(0, 0, 1)][axis];
  const l = len(axis);
  return v(axis.x / l, axis.y / l, axis.z / l);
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

test("1. the layout validates: 9 unique names and ids, positive sizes, parts inside the collider, 3 anchors", () => {
  assert.deepEqual(validateKitchenLayout(KITCHEN_LAYOUT), []);
  assert.equal(KITCHEN_LAYOUT.rootName, "PreviewKitchen (stand-in)");
  const t = KITCHEN_LAYOUT.touchables;
  assert.equal(t.length, 9);
  assert.equal(new Set(t.map((x) => x.name)).size, 9, "unique names");
  assert.equal(new Set(t.map((x) => x.id)).size, 9, "unique ids");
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

test("2. the table reproduces the stand-in scene as authored: nothing moves or changes size", () => {
  assert.deepEqual(KITCHEN_LAYOUT.touchables.map((x) => x.name), SCENE.map((s) => s[0]));
  for (const [name, position, yaw, collider] of SCENE) {
    const t = find(KITCHEN_LAYOUT, name);
    assert.deepEqual(t.position, position, `${name}: position`);
    assert.equal(t.yawDeg, yaw, `${name}: yaw`);
    assert.equal(describe(t.collider), collider, `${name}: collider`);
    const c = t.collider.centre;
    assert.ok(!c || (c.x === 0 && c.y === 0 && c.z === 0), `${name}: no collider offset, the object stays put`);
  }
  for (const [slot, name, position] of SCENE_ANCHORS) {
    const a = KITCHEN_LAYOUT.anchors[slot];
    assert.equal(a.name, name);
    assert.deepEqual(a.position, position, `${name}: position`);
    assert.equal(a.yawDeg, 0, `${name}: yaw`);
  }
});

test("3. the thin things list their visible parts (lever, faucet, fridge handle); the others none", () => {
  const thin = KITCHEN_LAYOUT.touchables.filter((x) => x.surfaceParts && x.surfaceParts.length > 0).map((x) => x.id);
  assert.deepEqual(thin.sort(), ["Faucet", "FaucetLever", "FridgeHandle"]);
  // The lever stem's axis (84, -80) and the handle bar's (144, z -20.25): the parts' cylinders sit there.
  for (const p of find(KITCHEN_LAYOUT, "FaucetLeverTarget").surfaceParts || []) {
    assert.equal(p.kind, "cylinder");
    if (p.kind === "cylinder") assert.ok(!p.centre || (p.centre.x === 0 && p.centre.z === 0), "lever parts on its axis");
  }
  const bar = (find(KITCHEN_LAYOUT, "FridgeHandleTarget").surfaceParts || [])[0];
  assert.ok(bar && bar.kind === "cylinder" && bar.radius === 1.25 && bar.length === 30);
  assert.deepEqual(bar.centre, v(0, 0, 1.75), "bar axis at world z -20.25");
  const column = (find(KITCHEN_LAYOUT, "FaucetTarget").surfaceParts || [])[1];
  assert.ok(column && column.kind === "cylinder" && column.radius === 1.25, "faucet column r 1.25");
});

test("4. the table's names are the scene contract's (RawprintSceneContracts)", () => {
  const src = readFileSync(new URL("../Assets/Scripts/RawprintSceneContracts.ts", import.meta.url), "utf8");
  const ids = /STAND_IN_TARGET_IDS = \[([^\]]*)\]/.exec(src);
  assert.ok(ids, "STAND_IN_TARGET_IDS found");
  const contractIds = (ids[1].match(/"([^"]+)"/g) || []).map((s) => s.slice(1, -1));
  assert.deepEqual(KITCHEN_LAYOUT.touchables.map((x) => x.id).sort(), contractIds.slice().sort());
  for (const [slot] of SCENE_ANCHORS) {
    const m = new RegExp(slot + ': "([^"]+)"').exec(src);
    assert.ok(m, `ANCHOR_NAMES.${slot}`);
    assert.equal(KITCHEN_LAYOUT.anchors[slot].name, m[1]);
  }
  const root = /previewKitchen: "([^"]+)"/.exec(src);
  assert.ok(root);
  assert.equal(KITCHEN_LAYOUT.rootName, root[1]);
});

test("5. the validator names every problem and leaves the table alone", () => {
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
    if (p.kind === "cylinder") p.radius = 2.5; // the rosette wider than the 4 cm box
  }, "reaches outside the collider");
  expect((l) => {
    const p = (find(l, "FaucetTarget").surfaceParts || [])[3];
    if (p.centre) p.centre.z += 2; // the gooseneck piece pushed out of the box front
  }, "reaches outside the collider");
  expect((l) => {
    const p = (find(l, "FridgeHandleTarget").surfaceParts || [])[1];
    if (p.kind === "cylinder") p.axis = v(0, 0, 0);
  }, "needs positive finite sizes and a valid axis");
  expect((l) => { delete (l.anchors as Partial<KitchenLayout["anchors"]>).bowl; }, "anchor bowl is missing");
  expect((l) => { l.anchors.washSpot.name = "FaucetTarget"; }, "is used twice");
  expect((l) => { l.anchors.rawZone.position.y = NaN; }, "anchor rawZone: position");
  assert.equal(JSON.stringify(KITCHEN_LAYOUT), before, "the table itself is unchanged");
  assert.deepEqual(validateKitchenLayout(KITCHEN_LAYOUT), []);
});
