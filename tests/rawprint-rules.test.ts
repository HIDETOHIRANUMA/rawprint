// tests/rawprint-rules.test.ts — node:test over every Rawprint rule.
// Run from the project folder: node --test 'tests/*.test.ts'   (Node 24 strips the types; no npm)
import { test } from "node:test";
import assert from "node:assert/strict";
import { RawprintRules, RAWPRINT_TARGETS, statusOf } from "../Assets/Scripts/Core/RawprintRules.ts";
import type { Mark, RulesEvent, Vec3, RawprintRulesConfig } from "../Assets/Scripts/Core/RawprintRules.ts";

// Stand-in layout (world cm; eyes at the origin facing -Z), from the plan's spatial_layout.
const UP: Vec3 = { x: 0, y: 1, z: 0 };
const FRONT: Vec3 = { x: 0, y: 0, z: 1 };
const BOARD: Vec3 = { x: 0, y: -68, z: -50 }; // RawZoneAnchor: board top centre
const SINK: Vec3 = { x: 71, y: -69, z: -52.5 }; // WashSpotAnchor: sink rim centre
const BOWL: Vec3 = { x: -50, y: -60, z: -50 }; // SaladAnchor: bowl rim centre
const FAUCET_PT: Vec3 = { x: 71, y: -50, z: -77 };
const SALT: Vec3 = { x: 18, y: -63, z: -74.5 };
const PEPPER: Vec3 = { x: 32, y: -55, z: -75 };
const PHONE: Vec3 = { x: 31.75, y: -69.2, z: -34.5 };
const TOWEL: Vec3 = { x: 114, y: -68, z: -52.5 };
const FRIDGE_HANDLE: Vec3 = { x: 144, y: -35, z: -20.5 };

const allInView = (_p: Vec3): boolean => true;

function v(x: number, y: number, z: number): Vec3 {
  return { x, y, z };
}

function add(a: Vec3, dx: number, dy: number, dz: number): Vec3 {
  return { x: a.x + dx, y: a.y + dy, z: a.z + dz };
}

function types(ev: RulesEvent[]): string[] {
  return ev.map((e) => e.type);
}

/** Without the prints lighting up along the trail (they have a test of their own). */
function besidesTrail(ev: RulesEvent[]): RulesEvent[] {
  return ev.filter((e) => e.type !== "printLit");
}

function find<T extends RulesEvent["type"]>(ev: RulesEvent[], type: T): Extract<RulesEvent, { type: T }> {
  const e = ev.find((x) => x.type === type);
  assert.ok(e, `expected a '${type}' event in [${types(ev).join(", ")}]`);
  return e as Extract<RulesEvent, { type: T }>;
}

/** A quick pinch: begin, then end 0.1 s later at the same point. */
function tap(
  r: RawprintRules,
  targetId: string,
  point: Vec3,
  now: number,
  anchor: Vec3 | null = null,
  normal: Vec3 = UP
): RulesEvent[] {
  return [
    ...r.touch({ targetId, phase: "begin", point, normal, anchor }, now),
    ...r.touch({ targetId, phase: "end", point, normal, anchor }, now + 0.1),
  ];
}

function setupAll(r: RawprintRules, now = 0): RulesEvent[] {
  return [
    ...tap(r, RAWPRINT_TARGETS.rawZone, BOARD, now, BOARD),
    ...tap(r, RAWPRINT_TARGETS.washSpot, FAUCET_PT, now + 1, SINK),
    ...tap(r, RAWPRINT_TARGETS.bowl, BOWL, now + 2, BOWL),
  ];
}

function cooking(cfg?: Partial<RawprintRulesConfig>): RawprintRules {
  const r = new RawprintRules(cfg);
  setupAll(r, 0);
  assert.equal(r.getState().cooking, true);
  return r;
}

/** Pinch the wash ring at `start`, one update at start + seconds, release there. */
function holdWash(r: RawprintRules, start: number, seconds: number): RulesEvent[] {
  return [
    ...r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "begin", point: SINK, normal: UP }, start),
    ...r.update(start + seconds, null, allInView),
    ...r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "end", point: SINK, normal: UP }, start + seconds),
  ];
}

/** Clean rub on print `id`: begin at p, then two 2 cm moves along x. */
function rub(r: RawprintRules, id: number, p: Vec3, now: number): RulesEvent[] {
  const target = RAWPRINT_TARGETS.printPrefix + id;
  return [
    ...r.touch({ targetId: target, phase: "begin", point: p, normal: UP }, now),
    ...r.touch({ targetId: target, phase: "update", point: add(p, 2, 0, 0), normal: UP }, now + 0.1),
    ...r.touch({ targetId: target, phase: "update", point: add(p, 4, 0, 0), normal: UP }, now + 0.2),
    ...r.touch({ targetId: target, phase: "end", point: add(p, 4, 0, 0), normal: UP }, now + 0.3),
  ];
}

function printIdAt(r: RawprintRules, targetId: string): number {
  const p = r.getState().prints.find((x) => x.targetId === targetId);
  assert.ok(p, `no unwiped print on ${targetId}`);
  return p.id;
}

// --- 1 -------------------------------------------------------------------------------------
test("hands start clean; a raw-zone touch after setup makes them raw", () => {
  const r = new RawprintRules();
  assert.equal(r.getState().hand, "clean");
  setupAll(r);
  assert.equal(r.getState().hand, "clean", "the setup pinch on the board is setup, not a raw touch");
  const ev = tap(r, "CuttingBoard", BOARD, 10);
  assert.deepEqual(types(ev), ["handsRaw"]);
  assert.equal(find(ev, "handsRaw").cause, "rawZone");
  assert.equal(find(ev, "handsRaw").washAgain, false);
  assert.equal(r.getState().hand, "raw");
});

// --- 2 -------------------------------------------------------------------------------------
test("setup in any order; cooking starts once board, faucet and bowl are set; other touches do nothing during setup", () => {
  const r = new RawprintRules();
  assert.deepEqual(tap(r, "SaltShaker", SALT, 0), []);
  assert.deepEqual(tap(r, RAWPRINT_TARGETS.washRing, SINK, 0.5), []);
  let ev = tap(r, "SaladBowl", BOWL, 1, BOWL);
  assert.deepEqual(types(ev), ["zoneSet"]);
  assert.equal(find(ev, "zoneSet").slot, "bowl");
  assert.deepEqual(find(ev, "zoneSet").anchor, BOWL);
  assert.equal(r.getState().cooking, false);
  ev = tap(r, "Faucet", FAUCET_PT, 2, SINK);
  assert.equal(find(ev, "zoneSet").slot, "washSpot");
  assert.deepEqual(find(ev, "zoneSet").anchor, SINK, "the zone sits at the anchor, not the touch point");
  assert.deepEqual(tap(r, "SaladBowl", BOWL, 2.5, BOWL), [], "a set slot does not set again");
  assert.deepEqual(tap(r, "PepperMill", PEPPER, 2.7), []);
  assert.equal(r.getState().cooking, false);
  ev = tap(r, "CuttingBoard", BOARD, 3, BOARD);
  assert.deepEqual(types(ev), ["zoneSet", "cookingStarted"]);
  const s = r.getState();
  assert.equal(s.cooking, true);
  assert.equal(s.hand, "clean");
  assert.equal(s.printCount, 0);
  assert.deepEqual(s.setup, { rawZone: true, washSpot: true, bowl: true });
  assert.deepEqual(s.zones, { rawZone: BOARD, washSpot: SINK, bowl: BOWL });

  const r2 = new RawprintRules();
  tap(r2, "CuttingBoard", BOARD, 0, BOARD);
  tap(r2, "SaladBowl", BOWL, 1, BOWL);
  assert.equal(r2.getState().cooking, false);
  assert.deepEqual(types(tap(r2, "Faucet", FAUCET_PT, 2, SINK)), ["zoneSet", "cookingStarted"]);
});

// --- 3 -------------------------------------------------------------------------------------
test("raw touch on another object adds a print with point, normal, target id and order; raw-zone touches add none", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  let ev = tap(r, "SaltShaker", SALT, 11, null, FRONT);
  const a = find(ev, "printAdded").print;
  assert.equal(a.targetId, "SaltShaker");
  assert.deepEqual(a.point, SALT);
  assert.deepEqual(a.normal, FRONT);
  assert.equal(a.order, 1);
  assert.equal(a.createdAt, 11);
  ev = tap(r, "PepperMill", PEPPER, 12);
  assert.equal(find(ev, "printAdded").print.order, 2);
  assert.deepEqual(tap(r, "CuttingBoard", add(BOARD, 5, 0, 5), 13), []);
  assert.deepEqual(tap(r, "CuttingBoard", BOARD, 14), []);
  const s = r.getState();
  assert.deepEqual(
    s.prints.map((p) => p.targetId),
    ["SaltShaker", "PepperMill"]
  );
  assert.equal(s.printCount, 2);
  assert.equal(s.unwipedCount, 2);
});

// --- 4 -------------------------------------------------------------------------------------
test("a touch within 2.5 cm of an unwiped print adds none; 2.6 cm adds one", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  assert.equal(types(tap(r, "Phone", PHONE, 11)).filter((t) => t === "printAdded").length, 1);
  assert.deepEqual(tap(r, "Phone", add(PHONE, 2.5, 0, 0), 12), []);
  assert.equal(r.getState().unwipedCount, 1);
  const ev = tap(r, "Phone", add(PHONE, -2.6, 0, 0), 13);
  assert.equal(find(ev, "printAdded").print.order, 2);
  assert.equal(r.getState().unwipedCount, 2);
});

// --- 5 -------------------------------------------------------------------------------------
test("prints dim while raw and bright after a wash", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  assert.equal(r.getState().printsBright, false);
  const ev = holdWash(r, 20, 20);
  find(ev, "washCompleted");
  const s = r.getState();
  assert.equal(s.hand, "clean");
  assert.equal(s.printsBright, true);
});

// --- 6 -------------------------------------------------------------------------------------
test("wash: a 20 s hold cleans; an early release pauses and keeps progress; held seconds add up", () => {
  const before = new RawprintRules();
  before.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "begin", point: SINK, normal: UP }, 0);
  before.update(30, null, allInView);
  assert.equal(before.getState().wash.seconds, 0, "wash holds are ignored until setup completes");

  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "begin", point: SINK, normal: UP }, 100);
  r.update(110, null, allInView);
  assert.equal(r.getState().wash.seconds, 10);
  assert.equal(r.getState().wash.holding, true);
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "end", point: SINK, normal: UP }, 112);
  let s = r.getState();
  assert.equal(s.wash.seconds, 12);
  assert.equal(s.wash.holding, false);
  assert.equal(s.hand, "raw", "letting go early does not clean");
  r.update(130, null, allInView);
  assert.equal(r.getState().wash.seconds, 12, "a paused ring keeps its progress");
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "begin", point: SINK, normal: UP }, 140);
  assert.deepEqual(r.update(147, null, allInView), []);
  assert.equal(r.getState().wash.seconds, 19);
  assert.equal(r.getState().hand, "raw");
  const ev = r.update(148, null, allInView);
  find(ev, "washCompleted");
  s = r.getState();
  assert.equal(s.hand, "clean");
  assert.equal(s.wash.completed, 1);
  assert.equal(s.wash.seconds, 0);
  assert.equal(s.wash.totalSeconds, 20);
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "end", point: SINK, normal: UP }, 149);
  assert.equal(r.getState().wash.totalSeconds, 20, "holding on after the ring fills adds nothing");
});

// --- 7 -------------------------------------------------------------------------------------
test("device wash (washByHandsOver): two hand points over the wash disc accrue wash time; one hand, or hands beside the sink, do not", () => {
  const W = RAWPRINT_TARGETS.world;
  const r = new RawprintRules({ washByHandsOver: true });
  tap(r, W, BOARD, 0, BOARD);
  tap(r, W, SINK, 1, SINK);
  tap(r, W, BOWL, 2, BOWL);
  assert.equal(r.getState().cooking, true);
  tap(r, W, add(BOARD, 3, 1, 2), 5, add(BOARD, 3, 1, 2));
  assert.equal(r.getState().hand, "raw");

  const L = add(SINK, -8, 15, 0);
  const R = add(SINK, 8, 15, 0);
  r.setHandPoints([L, R], 10);
  r.update(15, null, allInView);
  assert.equal(r.getState().wash.seconds, 5);
  assert.equal(r.getState().wash.holding, true);
  r.setHandPoints([L], 15);
  r.update(20, null, allInView);
  assert.equal(r.getState().wash.seconds, 5, "one hand does not wash");
  r.setHandPoints([add(SINK, 30, 10, 0), add(SINK, 35, 10, 0)], 20);
  r.update(25, null, allInView);
  assert.equal(r.getState().wash.seconds, 5, "hands beside the sink do not wash");
  r.setHandPoints([add(SINK, -5, 45, 0), add(SINK, 5, 45, 0)], 25);
  r.update(28, null, allInView);
  assert.equal(r.getState().wash.seconds, 5, "hands more than 40 cm above the disc do not wash");
  r.setHandPoints([L, R], 30);
  const ev = r.update(45, null, allInView);
  find(ev, "washCompleted");
  assert.equal(r.getState().hand, "clean");
  r.update(60, null, allInView);
  assert.equal(r.getState().wash.seconds, 0, "hands that stay over the sink start no second wash");

  const preview = cooking();
  preview.setHandPoints([L, R], 10);
  preview.update(40, null, allInView);
  assert.equal(preview.getState().wash.seconds, 0, "without washByHandsOver, hands over the sink do nothing");
});

// --- 8 -------------------------------------------------------------------------------------
test("salad guard: raw hand within 15 cm of the rim -> amber + saladWarning before any touch; away -> green + 1 save; clean hands never warn", () => {
  const r = cooking();
  assert.deepEqual(r.setHandPoints([BOWL], 5), [], "clean hands never warn");
  assert.equal(r.getState().saladRing, "green");
  tap(r, "CuttingBoard", BOARD, 10);
  assert.deepEqual(r.setHandPoints([add(BOWL, 14 + 20, 0, 0)], 11), []);
  assert.equal(r.getState().saladRing, "green");
  let ev = r.setHandPoints([add(BOWL, 14 + 14, 0, 0)], 12);
  assert.deepEqual(types(ev), ["saladWarning"]);
  assert.deepEqual(find(ev, "saladWarning").at, BOWL);
  assert.equal(r.getState().saladRing, "amber");
  assert.equal(r.getState().printCount, 0, "the warning comes before any touch");
  assert.deepEqual(r.setHandPoints([add(BOWL, 14 + 15.5, 0, 0)], 13), [], "1 cm exit hysteresis");
  assert.deepEqual(r.setHandPoints([], 14), [], "no hand point keeps the state");
  assert.equal(r.getState().saladRing, "amber");
  ev = r.setHandPoints([add(BOWL, 14 + 17, 0, 0)], 15);
  assert.deepEqual(types(ev), ["saladSafe"]);
  assert.equal(find(ev, "saladSafe").saved, true);
  let s = r.getState();
  assert.equal(s.saladRing, "green");
  assert.equal(s.saladSaves, 1);
  // Above the salad counts from the rim disc: 10 cm over the leaves warns.
  ev = r.setHandPoints([add(BOWL, 0, 10, 0)], 16);
  assert.deepEqual(types(ev), ["saladWarning"]);
  s = r.getState();
  assert.equal(s.saladRing, "amber");
  assert.equal(s.saladSaves, 1);
});

// --- 9 -------------------------------------------------------------------------------------
test("raw touch on the bowl -> bowl print, ring raw until that print is wiped, no save", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  find(r.setHandPoints([add(BOWL, 20, 0, 0)], 11), "saladWarning");
  const touchAt = add(BOWL, 5, 1, 0);
  const ev = tap(r, "SaladBowl", touchAt, 12);
  assert.equal(find(ev, "printAdded").print.targetId, RAWPRINT_TARGETS.bowl);
  assert.equal(r.getState().saladRing, "raw");
  assert.deepEqual(r.setHandPoints([add(BOWL, 60, 0, 0)], 13), [], "moving away after touching the bowl is no save");
  assert.equal(r.getState().saladSaves, 0);
  assert.equal(r.getState().saladRing, "raw");
  holdWash(r, 20, 20);
  assert.equal(r.getState().hand, "clean");
  assert.equal(r.getState().saladRing, "raw", "the ring stays raw until that print is wiped");
  const wiped = rub(r, printIdAt(r, RAWPRINT_TARGETS.bowl), touchAt, 50);
  find(wiped, "printWiped");
  assert.equal(r.getState().saladRing, "green");
  assert.equal(r.getState().saladSaves, 0);
});

// --- 10 ------------------------------------------------------------------------------------
test("wipe: clean rub >= 4 cm wipes; clean hold >= 1 s wipes; release < 1 s without rub -> raw, no print, later touches add prints", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  tap(r, "PepperMill", PEPPER, 12);
  tap(r, "Phone", PHONE, 13);
  holdWash(r, 20, 20);
  assert.equal(r.getState().hand, "clean");
  const salt = printIdAt(r, "SaltShaker");
  const pepper = printIdAt(r, "PepperMill");
  const phone = printIdAt(r, "Phone");

  // Rub: no wipe at 2 cm, a wipe the moment the travel reaches 4 cm.
  const target = RAWPRINT_TARGETS.printPrefix + salt;
  assert.deepEqual(r.touch({ targetId: target, phase: "begin", point: SALT, normal: FRONT }, 50), []);
  assert.deepEqual(r.touch({ targetId: target, phase: "update", point: add(SALT, 2, 0, 0), normal: FRONT }, 50.2), []);
  let ev = r.touch({ targetId: target, phase: "update", point: add(SALT, 4, 0, 0), normal: FRONT }, 50.3);
  assert.equal(find(ev, "printWiped").print.id, salt);
  assert.deepEqual(r.touch({ targetId: target, phase: "end", point: add(SALT, 4, 0, 0), normal: FRONT }, 50.4), []);
  assert.equal(r.getState().hand, "clean");

  // Hold: nothing at 0.5 s, a wipe at 1 s (no update events needed).
  const pt = RAWPRINT_TARGETS.printPrefix + pepper;
  r.touch({ targetId: pt, phase: "begin", point: PEPPER, normal: FRONT }, 60);
  assert.deepEqual(besidesTrail(r.update(60.5, null, allInView)), []);
  ev = r.update(61, null, allInView);
  assert.equal(find(ev, "printWiped").print.id, pepper);
  assert.deepEqual(r.touch({ targetId: pt, phase: "end", point: PEPPER, normal: FRONT }, 61.2), []);
  assert.equal(r.getState().hand, "clean");
  assert.equal(r.getState().spotsWiped, 2);

  // A quick release on the last print without a rub is a touch: raw again, no print, no wipe.
  const ph = RAWPRINT_TARGETS.printPrefix + phone;
  r.touch({ targetId: ph, phase: "begin", point: PHONE, normal: UP }, 70);
  ev = r.touch({ targetId: ph, phase: "end", point: PHONE, normal: UP }, 70.4);
  assert.deepEqual(types(ev), ["handsRaw"]);
  assert.equal(find(ev, "handsRaw").cause, "print");
  assert.equal(find(ev, "handsRaw").washAgain, true);
  assert.deepEqual(find(ev, "handsRaw").at, PHONE, "the warning sounds where the touch was");
  let s = r.getState();
  assert.equal(s.hand, "raw");
  assert.equal(s.unwipedCount, 1);
  assert.equal(s.printCount, 3, "the trap touch adds no print");
  // The touches after it do.
  ev = tap(r, "Towel", TOWEL, 71);
  assert.equal(find(ev, "printAdded").print.targetId, "Towel");
  s = r.getState();
  assert.equal(s.unwipedCount, 2);
  assert.equal(s.printCount, 4);
});

// --- 11 ------------------------------------------------------------------------------------
test("a raw rub on a print is a touch (no wipe, no new print)", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  const id = printIdAt(r, "SaltShaker");
  const target = RAWPRINT_TARGETS.printPrefix + id;
  const ev = [
    ...r.touch({ targetId: target, phase: "begin", point: SALT, normal: FRONT }, 20),
    ...r.touch({ targetId: target, phase: "update", point: add(SALT, 3, 0, 0), normal: FRONT }, 20.5),
    ...r.touch({ targetId: target, phase: "update", point: add(SALT, 6, 0, 0), normal: FRONT }, 21),
    ...r.update(22.5, null, allInView),
    ...r.touch({ targetId: target, phase: "end", point: add(SALT, 6, 0, 0), normal: FRONT }, 23),
  ];
  assert.deepEqual(ev, []);
  assert.deepEqual(tap(r, "SaltShaker", add(SALT, 1, 0, 0), 24), [], "a raw touch next to the print adds none");
  const s = r.getState();
  assert.equal(s.unwipedCount, 1);
  assert.equal(s.spotsWiped, 0);
  assert.equal(s.hand, "raw");
});

// --- 12 ------------------------------------------------------------------------------------
test("clean touch on the raw zone with prints left -> raw + Wash again", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  holdWash(r, 20, 20);
  assert.deepEqual(r.getState().countTag, { visible: true, mode: "count", count: 1 });
  const ev = tap(r, "CuttingBoard", BOARD, 45);
  assert.deepEqual(types(ev), ["handsRaw"]);
  assert.equal(find(ev, "handsRaw").cause, "rawZone");
  assert.equal(find(ev, "handsRaw").washAgain, true);
  const s = r.getState();
  assert.equal(s.hand, "raw");
  assert.deepEqual(s.countTag, { visible: true, mode: "washAgain", count: 1 });
});

// --- 13 ------------------------------------------------------------------------------------
test("count tag: hidden until the first wash, then N to wipe, Wash again on re-dirty, hidden with Kitchen clear", () => {
  const r = cooking();
  assert.equal(r.getState().countTag.visible, false);
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  tap(r, "PepperMill", PEPPER, 12);
  assert.equal(r.getState().countTag.visible, false, "hidden until the first wash completes");
  holdWash(r, 20, 20);
  assert.deepEqual(r.getState().countTag, { visible: true, mode: "count", count: 2 });
  rub(r, printIdAt(r, "SaltShaker"), SALT, 50);
  assert.deepEqual(r.getState().countTag, { visible: true, mode: "count", count: 1 });
  const pepper = printIdAt(r, "PepperMill");
  tap(r, RAWPRINT_TARGETS.printPrefix + pepper, PEPPER, 60);
  assert.equal(r.getState().hand, "raw");
  assert.deepEqual(r.getState().countTag, { visible: true, mode: "washAgain", count: 1 });
  holdWash(r, 70, 20);
  assert.deepEqual(r.getState().countTag, { visible: true, mode: "count", count: 1 });
  find(rub(r, pepper, PEPPER, 100), "kitchenClear");
  assert.equal(r.getState().countTag.visible, false);
});

test("the faucet's lever sets the wash spot as well", () => {
  const r = new RawprintRules();
  tap(r, RAWPRINT_TARGETS.rawZone, BOARD, 0, BOARD);
  const ev = tap(r, RAWPRINT_TARGETS.washSpotLever, FAUCET_PT, 1, SINK);
  assert.equal(find(ev, "zoneSet").slot, "washSpot");
  assert.deepEqual(r.getState().zones.washSpot, SINK);
});

// --- 14 ------------------------------------------------------------------------------------
test("Kitchen clear on the last wipe with spots wiped, salad saves, wash seconds; spots wiped resets", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  r.setHandPoints([add(BOWL, 20, 0, 0)], 11);
  r.setHandPoints([add(BOWL, 60, 0, 0)], 12); // one salad save
  tap(r, "SaltShaker", SALT, 13);
  tap(r, "PepperMill", PEPPER, 14);
  // A 5 s hold, paused, then 15 s more completes the 20 s wash.
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "begin", point: SINK, normal: UP }, 20);
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "end", point: SINK, normal: UP }, 25);
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "begin", point: SINK, normal: UP }, 30);
  find(r.update(45, null, allInView), "washCompleted");
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "end", point: SINK, normal: UP }, 46);
  const first = rub(r, printIdAt(r, "SaltShaker"), SALT, 50);
  assert.equal(types(first).includes("kitchenClear"), false);
  const last = rub(r, printIdAt(r, "PepperMill"), PEPPER, 52);
  assert.deepEqual(find(last, "kitchenClear").stats, { spotsWiped: 2, saladSaves: 1, washSeconds: 20 });
  let s = r.getState();
  assert.equal(s.card.visible, true);
  assert.deepEqual(s.card.stats, { spotsWiped: 2, saladSaves: 1, washSeconds: 20 });
  assert.equal(s.spotsWiped, 0, "spots wiped resets after Kitchen clear");
  assert.equal(s.saladSaves, 1);

  // Next round: one print, a full wash, a 3.4 s clean hold, then the wipe -> totals since setup, rounded.
  tap(r, "CuttingBoard", BOARD, 60);
  tap(r, "Towel", TOWEL, 61);
  holdWash(r, 70, 20);
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "begin", point: SINK, normal: UP }, 95);
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "end", point: SINK, normal: UP }, 98.4);
  const again = rub(r, printIdAt(r, "Towel"), TOWEL, 100);
  assert.deepEqual(find(again, "kitchenClear").stats, { spotsWiped: 1, saladSaves: 1, washSeconds: 43 });
  s = r.getState();
  assert.equal(s.spotsWiped, 0);
});

// --- 15 ------------------------------------------------------------------------------------
test("a wash with no prints left shows Kitchen clear right away", () => {
  const r = cooking();
  const ev = holdWash(r, 10, 20);
  assert.deepEqual(types(ev), ["washCompleted", "kitchenClear"]);
  assert.equal(find(ev, "washCompleted").printsLeft, 0);
  assert.deepEqual(find(ev, "kitchenClear").stats, { spotsWiped: 0, saladSaves: 0, washSeconds: 20 });
  const s = r.getState();
  assert.equal(s.card.visible, true);
  assert.equal(s.countTag.visible, false);
  assert.equal(s.path.visible, false);

  const raw = cooking();
  tap(raw, "CuttingBoard", BOARD, 5); // raw, but nothing touched since
  const ev2 = holdWash(raw, 10, 20);
  find(ev2, "kitchenClear");
  assert.equal(raw.getState().hand, "clean");
});

test("the card can come a beat after the last wipe, and a new raw print calls it off", () => {
  const r = cooking({ clearDelaySeconds: 0.6 });
  tap(r, "CuttingBoard", BOARD, 5);
  tap(r, "SaltShaker", SALT, 6);
  holdWash(r, 10, 20);
  assert.deepEqual(types(rub(r, printIdAt(r, "SaltShaker"), SALT, 40)), ["printWiped"]);
  assert.equal(r.getState().countTag.visible, false, "the sink sign goes at once");
  assert.deepEqual(types(r.update(40.7, null, allInView)), [], "wiped at 40.2");
  assert.equal(r.getState().card.visible, false);
  assert.deepEqual(find(r.update(40.8, null, allInView), "kitchenClear").stats, { spotsWiped: 1, saladSaves: 0, washSeconds: 20 });
  assert.equal(r.getState().card.visible, true);

  const again = cooking({ clearDelaySeconds: 0.6 });
  tap(again, "CuttingBoard", BOARD, 5);
  tap(again, "SaltShaker", SALT, 6);
  holdWash(again, 10, 20);
  rub(again, printIdAt(again, "SaltShaker"), SALT, 40);
  tap(again, "CuttingBoard", BOARD, 40.35);
  tap(again, "PepperMill", PEPPER, 40.5);
  again.update(41, null, allInView);
  assert.equal(again.getState().card.visible, false);
  assert.equal(again.getState().spotsWiped, 1, "the wiped spot still counts for the next card");
});

// --- 16 ------------------------------------------------------------------------------------
test("the card hides after 6 s or dismissCard", () => {
  const r = cooking();
  holdWash(r, 10, 20); // card at t = 30
  assert.deepEqual(r.update(35.9, null, allInView), []);
  assert.equal(r.getState().card.visible, true);
  const ev = r.update(36, null, allInView);
  assert.deepEqual(types(ev), ["cardHidden"]);
  assert.equal(find(ev, "cardHidden").reason, "timeout");
  assert.equal(r.getState().card.visible, false);
  assert.equal(r.getState().card.stats, null);

  holdWash(r, 40, 20); // card at t = 60
  assert.equal(r.getState().card.visible, true);
  const pinch = r.dismissCard(61);
  assert.deepEqual(types(pinch), ["cardHidden"]);
  assert.equal(find(pinch, "cardHidden").reason, "pinch");
  assert.equal(r.getState().card.visible, false);
  assert.deepEqual(r.dismissCard(62), []);
  assert.deepEqual(r.update(70, null, allInView), [], "a dismissed card does not time out again");
});

// --- 17 ------------------------------------------------------------------------------------
test("edge arrow after a wash: off-view prints by predicate, nearest to the head, +N, one ping per wash; hidden when none off view or hands raw", () => {
  const r = cooking();
  const head = v(0, 0, 0);
  const inView = (p: Vec3): boolean => p.x <= 100; // isInView: the towel and fridge handle are out of view
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  tap(r, "FridgeHandle", FRIDGE_HANDLE, 12, null, FRONT);
  tap(r, "Towel", TOWEL, 13);
  assert.deepEqual(r.update(14, head, inView), [], "no arrow while raw");
  assert.equal(r.getState().arrow.visible, false);
  holdWash(r, 20, 20);
  let ev = besidesTrail(r.update(41, head, inView));
  assert.deepEqual(types(ev), ["offViewPing"]);
  assert.equal(find(ev, "offViewPing").print.targetId, "Towel", "nearest off-view print to the head");
  let s = r.getState();
  assert.equal(s.arrow.visible, true);
  assert.equal(s.arrow.count, 2);
  assert.equal(s.arrow.target?.targetId, "Towel");
  assert.deepEqual(besidesTrail(r.update(42, head, inView)), [], "one ping per wash");
  r.update(43, v(150, 0, 0), inView);
  assert.equal(r.getState().arrow.target?.targetId, "FridgeHandle", "the target follows the head");
  r.update(44, head, allInView);
  assert.equal(r.getState().arrow.visible, false, "hidden when no print is out of view");
  assert.deepEqual(besidesTrail(r.update(45, head, inView)), [], "showing again in the same wash does not ping");
  assert.equal(r.getState().arrow.visible, true);
  tap(r, "CuttingBoard", BOARD, 46);
  r.update(47, head, inView);
  assert.equal(r.getState().arrow.visible, false, "hidden when the hands turn raw");
  holdWash(r, 50, 20);
  ev = besidesTrail(r.update(71, head, inView));
  assert.deepEqual(types(ev), ["offViewPing"], "the next wash pings again");
  s = r.getState();
  assert.equal(s.arrow.count, 2);
});

// --- 18 ------------------------------------------------------------------------------------
test("path: drawFraction 0->1 over 2 s, alpha 1->0 over the next 1 s, then hidden", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  tap(r, "PepperMill", PEPPER, 12);
  const ev = holdWash(r, 10, 20); // completes at t = 30
  assert.deepEqual(find(ev, "washCompleted").pathPoints, [BOARD, SALT, PEPPER]);
  let p = r.getState().path;
  assert.equal(p.visible, true);
  assert.deepEqual(p.points, [BOARD, SALT, PEPPER], "raw zone -> each unwiped print, in order");
  assert.equal(p.drawFraction, 0);
  assert.equal(p.alpha, 1);
  r.update(31, null, allInView);
  p = r.getState().path;
  assert.equal(p.drawFraction, 0.5);
  assert.equal(p.alpha, 1);
  r.update(32, null, allInView);
  p = r.getState().path;
  assert.equal(p.drawFraction, 1);
  assert.equal(p.alpha, 1);
  r.update(32.5, null, allInView);
  p = r.getState().path;
  assert.equal(p.drawFraction, 1);
  assert.equal(p.alpha, 0.5);
  r.update(33, null, allInView);
  p = r.getState().path;
  assert.equal(p.visible, false);
  assert.deepEqual(p.points, []);
});

// --- 19 ------------------------------------------------------------------------------------
test("device World touches: setup slots in hint order, then raw-zone / bowl classification by position", () => {
  const W = RAWPRINT_TARGETS.world;
  const r = new RawprintRules({ washByHandsOver: true });
  const p1 = BOARD;
  const p2 = SINK;
  const p3 = BOWL;
  let ev = tap(r, W, p1, 0, p1);
  assert.equal(find(ev, "zoneSet").slot, "rawZone");
  assert.deepEqual(find(ev, "zoneSet").anchor, p1);
  ev = tap(r, W, p2, 1, p2);
  assert.equal(find(ev, "zoneSet").slot, "washSpot");
  ev = tap(r, W, p3, 2, p3);
  assert.deepEqual(types(ev), ["zoneSet", "cookingStarted"]);
  assert.equal(find(ev, "zoneSet").slot, "bowl");

  assert.deepEqual(tap(r, W, v(40, -70, -40), 3), [], "clean hands touching the world do nothing");
  ev = tap(r, W, add(p1, 18, 2, -13), 4);
  assert.deepEqual(types(ev), ["handsRaw"], "inside the 40 x 28 raw zone");
  ev = tap(r, W, add(p1, 21, 0, 0), 5);
  assert.equal(find(ev, "printAdded").print.targetId, W, "just outside the raw zone is another object");
  ev = tap(r, W, add(p3, 5, -3, 4), 6);
  assert.equal(find(ev, "printAdded").print.targetId, RAWPRINT_TARGETS.bowl, "inside the bowl's rim disc");
  assert.equal(r.getState().saladRing, "raw");
});

// --- 20 ------------------------------------------------------------------------------------
/** One fingertip on a level surface. */
function tip(at: Vec3, kind: Mark["kind"] = "tip"): Mark {
  return { point: { ...at }, normal: { ...UP }, along: v(0, 0, -1), kind, widthCm: 1.7, lengthCm: 2.4, axis: null, radiusCm: 0 };
}

test("a touch keeps the marks its hand left; without any it is one fingertip; the caller's objects stay its own", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  const marks = [tip(TOWEL), tip(add(TOWEL, 2, 0, 0)), tip(add(TOWEL, -5, 0, 5), "thumb")];
  r.touch({ targetId: "Towel", phase: "begin", point: TOWEL, normal: UP, marks }, 11);
  r.touch({ targetId: "Towel", phase: "end", point: TOWEL, normal: UP }, 11.1);
  tap(r, "Phone", PHONE, 12);
  const [towel, phone] = r.getState().prints;
  assert.deepEqual(towel.marks.map((m) => m.kind), ["tip", "tip", "thumb"]);
  assert.deepEqual(towel.marks[1].point, add(TOWEL, 2, 0, 0));
  assert.equal(phone.marks.length, 1);
  assert.equal(phone.marks[0].kind, "tip");
  assert.deepEqual(phone.marks[0].point, PHONE);
  assert.ok(Math.abs(phone.marks[0].along.z + 1) < 1e-9, "a fingertip on a table top points away from the user");
  marks[0].point.x = 999;
  towel.marks[1].point.x = 999;
  assert.deepEqual(r.getState().prints[0].marks.map((m) => m.point.x), [TOWEL.x, TOWEL.x + 2, TOWEL.x - 5]);
  // Useless marks (no size, no numbers) are left out.
  const bad = [{ ...tip(SALT), widthCm: 0 }, { ...tip(SALT), point: v(NaN, 0, 0) }];
  r.touch({ targetId: "SaltShaker", phase: "begin", point: SALT, normal: UP, marks: bad }, 13);
  assert.equal(r.getState().prints[2].marks.length, 1);
});

// --- 21 ------------------------------------------------------------------------------------
test("fingers that land while the touch is held join its print, each once, six at most; a touch near any of them is on that print", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  const W = RAWPRINT_TARGETS.world;
  const at = v(30, -70, -40);
  r.touch({ targetId: W, phase: "begin", point: at, normal: UP, marks: [tip(at)] }, 11);
  r.touch({ targetId: W, phase: "update", point: at, normal: UP, marks: [tip(add(at, 0.4, 0, 0)), tip(add(at, 2.2, 0, 0))] }, 11.05);
  assert.equal(r.getState().prints[0].marks.length, 2, "the same finger is not counted twice");
  r.touch({ targetId: W, phase: "update", point: at, normal: UP, marks: [1, 2, 3, 4, 5, 6, 7].map((k) => tip(add(at, 2.2 + 2 * k, 0, 0))) }, 11.1);
  r.touch({ targetId: W, phase: "end", point: at, normal: UP }, 11.2);
  assert.equal(r.getState().prints[0].marks.length, 6);
  assert.equal(r.getState().printCount, 1);
  tap(r, W, add(at, 8.2, 0, 1), 12); // 8 cm from the first finger, 1 cm from another
  assert.equal(r.getState().printCount, 1, "still a touch on the same print");
  tap(r, W, add(at, 0, 0, 6), 13);
  assert.equal(r.getState().printCount, 2);
});

// --- 22 ------------------------------------------------------------------------------------
test("after a wash the prints light up one by one, as the trail reaches them; raw hands put them out", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  tap(r, "PepperMill", PEPPER, 12);
  tap(r, "Phone", PHONE, 13);
  assert.deepEqual(r.getState().prints.map((p) => p.litAt), [-1, -1, -1], "dark while the hands are raw");
  holdWash(r, 20, 20); // completes at t = 40
  const lit = r.getState().prints.map((p) => p.litAt);
  assert.ok(lit[0] > 40 && lit[0] < lit[1] && lit[1] < lit[2], `in order: ${lit}`);
  assert.equal(lit[2], 42, "the last one when the trail is complete");
  tap(r, "CuttingBoard", BOARD, 45);
  assert.deepEqual(r.getState().prints.map((p) => p.litAt), [-1, -1, -1]);
});

// --- 22b -----------------------------------------------------------------------------------
test("a long trail runs at 80 cm a second, and never longer than 6 s", () => {
  const far = (x: number): Vec3 => ({ x, y: BOARD.y, z: BOARD.z });
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "FridgeHandle", far(120), 11);
  tap(r, "PepperMill", far(-120), 12); // 120 + 240 cm = 4.5 s
  holdWash(r, 20, 20); // completes at t = 40
  assert.deepEqual(r.getState().prints.map((p) => p.litAt), [41.5, 44.5], "each print when the trail gets there");
  r.update(44, null, allInView);
  assert.equal(r.getState().path.alpha, 1, "still running after 4 s");
  assert.ok(Math.abs(r.getState().path.drawFraction - 4 / 4.5) < 1e-9);
  r.update(45.6, null, allInView);
  assert.equal(r.getState().path.visible, false, "gone a second after the last print");
  tap(r, "CuttingBoard", BOARD, 50);
  tap(r, "Phone", far(500), 51);
  holdWash(r, 60, 20); // completes at t = 80
  assert.equal(r.getState().prints[2].litAt, 86, "a very long one is done after 6 s");
});

// --- 22c -----------------------------------------------------------------------------------
test("each print says once that the trail has reached it, with its place in the trail as its note", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  tap(r, "PepperMill", PEPPER, 12);
  assert.deepEqual(r.getState().prints.map((p) => p.note), [-1, -1], "no notes while the hands are raw");
  holdWash(r, 20, 20); // completes at t = 40; the trail takes 2 s
  const [salt, pepper] = r.getState().prints;
  assert.deepEqual([salt.note, pepper.note], [0, 1]);
  assert.deepEqual(r.update(salt.litAt - 0.01, null, allInView), []);
  const first = find(r.update(salt.litAt, null, allInView), "printLit");
  assert.deepEqual([first.print.id, first.print.note], [salt.id, 0]);
  assert.deepEqual(r.update(salt.litAt + 0.1, null, allInView), [], "said once");
  assert.equal(find(r.update(pepper.litAt, null, allInView), "printLit").print.note, 1);
  const id = `Print:${pepper.id}`;
  r.touch({ targetId: id, phase: "begin", point: PEPPER, normal: UP, anchor: null }, 50);
  assert.equal(find(r.update(51, null, allInView), "printWiped").print.note, 1, "a wiped print still knows its note");
  tap(r, "CuttingBoard", BOARD, 60);
  assert.deepEqual(r.getState().prints.map((p) => p.note), [-1], "raw hands: silent again");
});

// --- 23 ------------------------------------------------------------------------------------
test("the wipe under way: how far, by rub or by hold, on which print", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  const id = r.getState().prints[0].id;
  assert.deepEqual(r.getState().wipe, { printId: -1, progress: 0 });
  holdWash(r, 20, 20);
  r.touch({ targetId: `Print:${id}`, phase: "begin", point: SALT, normal: FRONT }, 50);
  assert.deepEqual(r.getState().wipe, { printId: id, progress: 0 });
  r.touch({ targetId: `Print:${id}`, phase: "update", point: add(SALT, 1, 0, 0), normal: FRONT }, 50.1);
  assert.equal(r.getState().wipe.progress, 0.25, "1 of 4 cm");
  r.update(50.6, null, allInView);
  assert.ok(Math.abs(r.getState().wipe.progress - 0.6) < 1e-9, "0.6 of 1 s");
  r.touch({ targetId: `Print:${id}`, phase: "update", point: add(SALT, 4, 0, 0), normal: FRONT }, 50.7);
  assert.deepEqual(r.getState().wipe, { printId: -1, progress: 0 }, "wiped");
  assert.equal(r.getState().prints.length, 0);
});

// --- 24 ------------------------------------------------------------------------------------
test("the line at the sink: nothing, seconds to wash, the countdown, spots to wipe, wash again", () => {
  const r = new RawprintRules();
  const line = (): string => {
    const s = statusOf(r.getState());
    return `${s.kind} ${s.value}`;
  };
  assert.equal(line(), "hidden 0");
  setupAll(r, 0);
  assert.equal(line(), "hidden 0", "clean hands, nothing to say");
  tap(r, "CuttingBoard", BOARD, 10);
  assert.equal(line(), "wash 20");
  tap(r, "SaltShaker", SALT, 11);
  tap(r, "PepperMill", PEPPER, 12);
  assert.equal(line(), "wash 20", "no count of spots while the hands are raw");
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "begin", point: SINK, normal: UP }, 20);
  r.update(26.5, null, allInView);
  assert.equal(line(), "washing 14");
  r.touch({ targetId: RAWPRINT_TARGETS.washRing, phase: "end", point: SINK, normal: UP }, 27);
  assert.equal(line(), "washing 13", "paused, not forgotten");
  holdWash(r, 30, 13);
  assert.equal(line(), "toWipe 2");
  tap(r, "CuttingBoard", BOARD, 50);
  assert.equal(line(), "washAgain 20");
  holdWash(r, 60, 20);
  for (const p of r.getState().prints) r.touch({ targetId: `Print:${p.id}`, phase: "begin", point: p.point, normal: UP }, 90 + p.id * 2), r.update(91.5 + p.id * 2, null, allInView);
  assert.equal(line(), "hidden 0", "the card says the rest");
  assert.equal(r.getState().card.visible, true);
});

// --- 29 ------------------------------------------------------------------------------------
test("a wash that ends with a hand still at the salad turns the ring green again, and that is no save", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  r.setHandPoints([add(BOWL, 14 + 10, 0, 0)], 11);
  assert.equal(r.getState().saladRing, "amber");
  const ev = holdWash(r, 20, 20);
  assert.equal(find(ev, "saladSafe").saved, false);
  const s = r.getState();
  assert.equal(s.hand, "clean");
  assert.equal(s.saladRing, "green");
  assert.equal(s.saladSaves, 0);
});

// --- 30 ------------------------------------------------------------------------------------
test("without a head position the badge points to the oldest print out of view", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  tap(r, "Towel", TOWEL, 12);
  tap(r, "FridgeHandle", FRIDGE_HANDLE, 13, null, FRONT);
  holdWash(r, 20, 20);
  r.update(41, null, (p) => p.x <= 100);
  const arrow = r.getState().arrow;
  assert.equal(arrow.count, 2);
  assert.equal(arrow.target?.targetId, "Towel");
});

// --- 31 ------------------------------------------------------------------------------------
test("a touch on a print that is already gone does nothing, with raw hands or clean ones", () => {
  const r = cooking();
  tap(r, "CuttingBoard", BOARD, 10);
  tap(r, "SaltShaker", SALT, 11);
  tap(r, "Phone", PHONE, 12);
  holdWash(r, 20, 20);
  const gone = printIdAt(r, "SaltShaker");
  assert.equal(find(rub(r, gone, SALT, 45), "printWiped").print.id, gone);
  assert.deepEqual(tap(r, RAWPRINT_TARGETS.printPrefix + gone, SALT, 50), []);
  assert.equal(r.getState().hand, "clean");
  tap(r, "CuttingBoard", BOARD, 55);
  assert.deepEqual(tap(r, RAWPRINT_TARGETS.printPrefix + gone, SALT, 56), []);
  assert.equal(r.getState().unwipedCount, 1);
});
