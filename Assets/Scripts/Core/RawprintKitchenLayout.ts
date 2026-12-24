/**
 * RawprintKitchenLayout.ts — the one layout table of the preview kitchen's touchables and anchors.
 *
 * Owns: every touchable thing of the preview kitchen (10 targets), each by ONE fixed SceneObject
 *   name "<id>Target" (touch id = the name without "Target", as targetIdFromObjectName does), with
 *   its world position (cm), yaw (deg about +Y), its one collider (box size, or cylinder axis /
 *   radius / length, cm; optional local centre), for shaped things the visible surface parts a
 *   print must land on, and for the worktop the hole the sink cuts into it; plus the three setup
 *   anchors by fixed name and position. validateKitchenLayout() lists a layout's problems (empty =
 *   ok); inHole() tells whether a local point lies over a hole.
 * Frames: a target's LOCAL frame has its origin at `position` (the thing's base on the worktop) and
 *   is turned by `yawDeg`. A Lens collider is centred on its SceneObject, so the target object sits
 *   at position + yaw(collider centre). Surface parts and holes are in the local frame. All values
 *   are centimetres; the world origin is the user's eye, facing -Z, +Y up; the worktop is y -70.
 * Inputs: none. Plain data + a validator; the only import is an erased `import type`, so Node runs
 *   this file for tests/rawprint-kitchen-layout.test.ts.
 * Must not: touch the scene. RawprintKitchenPlacement applies the table in the preview route at
 *   start. Names must stay equal to STAND_IN_TARGET_IDS / ANCHOR_NAMES in RawprintSceneContracts.
 *
 * The numbers are the baked kitchen model's own (Assets/PreviewKitchen, built by code in Blender;
 * tests/kitchen-layout-cm.json is the file its bake writes). Shaped things are chains of short
 * cylinders within 0.2 cm of the mesh profile.
 */
import type { ShapeAxis, SurfacePart, Vec3 } from "./RawprintSurfaceHit";

/** The target's one collider, in its local frame (centred at `centre`, default the origin). */
export type ColliderSpec =
  | { kind: "box"; size: Vec3; centre?: Vec3 }
  | { kind: "cylinder"; axis: ShapeAxis; radius: number; length: number; centre?: Vec3 };

export interface KitchenTouchable {
  /** Fixed SceneObject name, "<id>Target". */
  name: string;
  /** Touch id: the name without "Target". */
  id: string;
  /** World position (cm) of the target's local origin. */
  position: Vec3;
  /** World yaw about +Y (degrees). */
  yawDeg: number;
  collider: ColliderSpec;
  /** Shaped things: the visible parts (local frame); every print on this target lands on them. */
  surfaceParts?: SurfacePart[];
  /** Flat things: openings in the top (local x / z); a touch over one is no touch at all. */
  holes?: Hole[];
}

/** A rectangular opening, centred at local (x, z). */
export interface Hole { x: number; z: number; width: number; depth: number }

export interface KitchenAnchor {
  name: string;
  position: Vec3;
  yawDeg: number;
}

export interface KitchenLayout {
  /** The stand-in root every touchable and anchor sits under. */
  rootName: string;
  touchables: KitchenTouchable[];
  /** Setup anchors: CuttingBoard, Faucet and SaladBowl touches carry these positions. */
  anchors: { rawZone: KitchenAnchor; washSpot: KitchenAnchor; bowl: KitchenAnchor };
}

const X: ShapeAxis = 0;
const Y: ShapeAxis = 1;
const Z: ShapeAxis = 2;
const TARGET_SUFFIX = "Target";

function v(x: number, y: number, z: number): Vec3 {
  return { x, y, z };
}

/** Upright cylinders on top of each other: [radius, from height, to height]; only the last has a top. */
function stack(profile: Array<[number, number, number]>): SurfacePart[] {
  return profile.map(([radius, y0, y1], i): SurfacePart => ({
    kind: "cylinder", axis: Y, radius, length: y1 - y0, centre: v(0, (y0 + y1) / 2, 0),
    openLow: true, openHigh: i < profile.length - 1,
  }));
}

/** A tube through `points`, one straight piece per pair with the given radius; only its last end is closed. */
function tube(points: Vec3[], radii: number[]): SurfacePart[] {
  const out: SurfacePart[] = [];
  for (let i = 0; i + 1 < points.length; i++) {
    const s = points[i];
    const e = points[i + 1];
    const d = v(e.x - s.x, e.y - s.y, e.z - s.z);
    const len = Math.sqrt(d.x * d.x + d.y * d.y + d.z * d.z);
    out.push({
      kind: "cylinder", axis: v(d.x / len, d.y / len, d.z / len), radius: radii[i], length: len,
      centre: v((s.x + e.x) / 2, (s.y + e.y) / 2, (s.z + e.z) / 2), openLow: true, openHigh: i + 2 < points.length,
    });
  }
  return out;
}

export const KITCHEN_LAYOUT: KitchenLayout = {
  rootName: "PreviewKitchen (stand-in)",
  touchables: [
    {
      // Board 40 x 2.5 x 28 with three chicken thighs (up to 3 cm high) on it.
      name: "CuttingBoardTarget", id: "CuttingBoard", position: v(0, -70, -50), yawDeg: 0,
      collider: { kind: "box", size: v(40, 5.6, 28), centre: v(0, 2.8, 0) },
      surfaceParts: [
        { kind: "box", size: v(40, 2.5, 28), centre: v(0, 1.25, 0) },
        { kind: "cylinder", axis: Y, radius: 5.4, length: 2.6, centre: v(-10, 3.8, -4), openLow: true },
        { kind: "cylinder", axis: Y, radius: 5.5, length: 2.8, centre: v(4, 3.9, 4.4), openLow: true },
        { kind: "cylinder", axis: Y, radius: 4.8, length: 2.4, centre: v(12.8, 3.7, -6.2), openLow: true },
      ],
    },
    {
      // Column, gooseneck toward the user and spray head, 1.25 cm tube on a 2.05 cm foot.
      name: "FaucetTarget", id: "Faucet", position: v(73, -70, -77.5), yawDeg: 0,
      collider: { kind: "box", size: v(5.5, 38.2, 23.6), centre: v(0, 19.1, 8.95) },
      surfaceParts: [
        { kind: "cylinder", axis: Y, radius: 2.7, length: 0.7, centre: v(0, 0.35, 0), openLow: true },
        { kind: "cylinder", axis: Y, radius: 2.05, length: 10.1, centre: v(0, 5.75, 0), openLow: true },
        ...tube(
          [v(0, 10.8, 0), v(0, 27, 0.13), v(0, 30.5, 0.93), v(0, 33.15, 2.42), v(0, 35.25, 4.68), v(0, 36.55, 7.41), v(0, 36.8, 9.94),
            v(0, 36.1, 12.64), v(0, 34.5, 15.18), v(0, 32.2, 17.12), v(0, 29.3, 18.33), v(0, 24.55, 19.09), v(0, 23, 19.2)],
          [1.25, 1.25, 1.25, 1.25, 1.25, 1.25, 1.25, 1.25, 1.25, 1.25, 1.25, 1.25]
        ),
        { kind: "cylinder", axis: Y, radius: 1.5, length: 3.2, centre: v(0, 21.4, 19.2), openHigh: true }, // spray head
      ],
    },
    {
      // The hub sits on the foot's right side at height 7; the lever rises from it to the right.
      name: "FaucetLeverTarget", id: "FaucetLever", position: v(73, -70, -77.5), yawDeg: 0,
      collider: { kind: "box", size: v(9.4, 7.4, 4.2), centre: v(6.4, 8.95, 0.3) },
      surfaceParts: [
        { kind: "cylinder", axis: X, radius: 1.65, length: 3.3, centre: v(3.45, 7, 0), openLow: true },
        ...tube([v(5.1, 7.25, 0.15), v(7.3, 8.64, 0.81), v(10.5, 11.8, 1.6)], [0.68, 0.58]),
      ],
    },
    { name: "SaladBowlTarget", id: "SaladBowl", position: v(-52, -70, -53), yawDeg: 0,
      collider: { kind: "cylinder", axis: Y, radius: 14, length: 8.8, centre: v(0, 4.4, 0) } },
    { name: "SaltShakerTarget", id: "SaltShaker", position: v(31.2, -70, -60), yawDeg: 0,
      collider: { kind: "cylinder", axis: Y, radius: 2.6, length: 10, centre: v(0, 5, 0) },
      surfaceParts: stack([[2.45, 0, 5.4], [2.2, 5.4, 8.6], [1.6, 8.6, 9.6]]) },
    { name: "PepperMillTarget", id: "PepperMill", position: v(38.5, -70, -77.5), yawDeg: 0,
      collider: { kind: "cylinder", axis: Y, radius: 3, length: 20.2, centre: v(0, 10.1, 0) },
      surfaceParts: stack([[2.9, 0, 2.4], [2.45, 2.4, 4.4], [2, 4.4, 6.6], [1.82, 6.6, 9.8], [2.15, 9.8, 11.4], [2.42, 11.4, 13.1],
        [2.22, 13.1, 13.8], [2.4, 13.8, 14.9], [2.05, 14.9, 16.2], [2.25, 16.2, 18], [1.6, 18, 18.9], [0.65, 18.9, 20.1]]) },
    { name: "PhoneTarget", id: "Phone", position: v(33.5, -70, -32.5), yawDeg: -7,
      collider: { kind: "box", size: v(7.15, 0.85, 15), centre: v(0, 0.425, 0) } },
    // Folded cloth: its waves rise to 2.75, so a print on top of the box is never under one.
    { name: "TowelTarget", id: "Towel", position: v(112.5, -70, -50), yawDeg: 4,
      collider: { kind: "box", size: v(15.5, 2.75, 25), centre: v(0, 1.375, 0) } },
    {
      // Upright bar r 1.05 (50 cm) on two posts to the door front 4 cm behind it.
      name: "FridgeHandleTarget", id: "FridgeHandle", position: v(133, -57, -16), yawDeg: 0,
      collider: { kind: "box", size: v(3.2, 50, 6.4), centre: v(0, 0, -1.8) },
      surfaceParts: [
        { kind: "cylinder", axis: Y, radius: 1.05, length: 50 },
        { kind: "cylinder", axis: Z, radius: 0.75, length: 4.2, centre: v(0, -21, -2.1), openLow: true, openHigh: true },
        { kind: "cylinder", axis: Z, radius: 0.75, length: 4.2, centre: v(0, 21, -2.1), openLow: true, openHigh: true },
      ],
    },
    {
      // The worktop itself, 250 x 68, with the 52 x 40 sink cut into it.
      name: "WorktopTarget", id: "Worktop", position: v(0, -70, -53), yawDeg: 0,
      collider: { kind: "box", size: v(250, 3, 68), centre: v(0, -1.5, 0) },
      holes: [{ x: 73, z: 4, width: 52, depth: 40 }],
    },
  ],
  anchors: {
    rawZone: { name: "RawZoneAnchor", position: v(0, -67.5, -50), yawDeg: 0 }, // board top centre
    washSpot: { name: "WashSpotAnchor", position: v(73, -70, -49), yawDeg: 0 }, // sink rim centre
    bowl: { name: "SaladAnchor", position: v(-52, -61.2, -53), yawDeg: 0 }, // bowl rim centre
  },
};

/** True when a target-local point lies over one of the target's openings. */
export function inHole(holes: Hole[] | undefined, local: Vec3): boolean {
  if (!holes) return false;
  for (const h of holes) {
    if (Math.abs(local.x - h.x) < h.width / 2 && Math.abs(local.z - h.z) < h.depth / 2) return true;
  }
  return false;
}

/** "SaltShakerTarget" -> "SaltShaker" (the same rule as RawprintSceneContracts.targetIdFromObjectName). */
export function idFromTargetName(name: string): string {
  return name.length > TARGET_SUFFIX.length && name.endsWith(TARGET_SUFFIX)
    ? name.substring(0, name.length - TARGET_SUFFIX.length)
    : name;
}

/** Every problem found in a layout; an empty list means it can be applied. */
export function validateKitchenLayout(layout: KitchenLayout): string[] {
  const problems: string[] = [];
  if (!layout || !Array.isArray(layout.touchables)) return ["layout has no touchables list"];
  if (!layout.rootName) problems.push("rootName is empty");
  const names = new Set<string>();
  const ids = new Set<string>();
  layout.touchables.forEach((t, i) => {
    const label = t && t.name ? t.name : "touchables[" + i + "]";
    if (!t || !t.name) return void problems.push(label + ": no name");
    if (names.has(t.name)) problems.push(label + ": duplicate name");
    names.add(t.name);
    if (!t.name.endsWith(TARGET_SUFFIX) || t.name.length <= TARGET_SUFFIX.length) problems.push(label + ": name must be <id>Target");
    if (t.id !== idFromTargetName(t.name)) problems.push(label + ": id '" + t.id + "' is not the name without 'Target'");
    if (ids.has(t.id)) problems.push(label + ": duplicate id '" + t.id + "'");
    ids.add(t.id);
    if (!finiteVec(t.position)) problems.push(label + ": position is not finite");
    if (!isFinite(t.yawDeg)) problems.push(label + ": yawDeg is not finite");
    const box = colliderBounds(t.collider);
    if (!box) return void problems.push(label + ": collider needs positive finite sizes (box size, or cylinder axis 0/1/2, radius, length)");
    (t.surfaceParts || []).forEach((p, k) => {
      const b = partBounds(p);
      if (!b) problems.push(label + ": surfaceParts[" + k + "] needs positive finite sizes and a valid axis");
      else if (!inside(b, box)) problems.push(label + ": surfaceParts[" + k + "] reaches outside the collider");
    });
    (t.holes || []).forEach((h, k) => {
      if (!h || ![h.x, h.z, h.width, h.depth].every((n) => isFinite(n)) || !(h.width > 0 && h.depth > 0)) {
        problems.push(label + ": holes[" + k + "] needs a finite centre and positive sizes");
      }
    });
  });
  const keys: Array<"rawZone" | "washSpot" | "bowl"> = ["rawZone", "washSpot", "bowl"];
  for (const key of keys) {
    const a = layout.anchors ? layout.anchors[key] : undefined;
    if (!a || !a.name) { problems.push("anchor " + key + " is missing"); continue; }
    if (names.has(a.name)) problems.push("anchor " + key + ": name '" + a.name + "' is used twice");
    names.add(a.name);
    if (!finiteVec(a.position) || !isFinite(a.yawDeg)) problems.push("anchor " + key + ": position / yawDeg not finite");
  }
  return problems;
}

// ---- bounds (local frame) -------------------------------------------------------------------

interface Bounds { min: number[]; max: number[] }

function colliderBounds(c: ColliderSpec | undefined): Bounds | null {
  if (!c) return null;
  if (c.kind === "box") return boxBounds(c.size, c.centre);
  if (c.kind !== "cylinder" || (c.axis !== 0 && c.axis !== 1 && c.axis !== 2)) return null;
  return cylBounds(c.axis, c.radius, c.length, c.centre);
}

function partBounds(p: SurfacePart): Bounds | null {
  if (!p) return null;
  if (p.kind === "box") return boxBounds(p.size, p.centre);
  if (p.kind !== "cylinder") return null;
  if (typeof p.axis === "number") return p.axis === 0 || p.axis === 1 || p.axis === 2 ? cylBounds(p.axis, p.radius, p.length, p.centre) : null;
  return cylBounds(p.axis, p.radius, p.length, p.centre);
}

function boxBounds(size: Vec3 | undefined, centre: Vec3 | undefined): Bounds | null {
  if (!size || !finiteVec(size) || !(size.x > 0 && size.y > 0 && size.z > 0)) return null;
  return around(centre, [size.x / 2, size.y / 2, size.z / 2]);
}

/** A cylinder along a local axis index or a direction: half extent hl*|a_i| + r*sqrt(1 - a_i^2). */
function cylBounds(axis: ShapeAxis | Vec3, r: number, length: number, centre: Vec3 | undefined): Bounds | null {
  if (!(isFinite(r) && r > 0 && isFinite(length) && length > 0)) return null;
  let a = [0, 0, 0];
  if (typeof axis === "number") a[axis] = 1;
  else {
    const l = finiteVec(axis) ? Math.sqrt(axis.x * axis.x + axis.y * axis.y + axis.z * axis.z) : 0;
    if (!(l > 1e-6)) return null;
    a = [axis.x / l, axis.y / l, axis.z / l];
  }
  return around(centre, a.map((ai) => (length / 2) * Math.abs(ai) + r * Math.sqrt(Math.max(0, 1 - ai * ai))));
}

function around(centre: Vec3 | undefined, h: number[]): Bounds | null {
  const c = centre ? [centre.x, centre.y, centre.z] : [0, 0, 0];
  if (!c.every((x) => isFinite(x))) return null;
  return { min: c.map((x, i) => x - h[i]), max: c.map((x, i) => x + h[i]) };
}

function inside(b: Bounds, outer: Bounds): boolean {
  const tol = 1e-3;
  for (let i = 0; i < 3; i++) if (b.min[i] < outer.min[i] - tol || b.max[i] > outer.max[i] + tol) return false;
  return true;
}

function finiteVec(p: Vec3 | undefined): boolean {
  return !!p && isFinite(p.x) && isFinite(p.y) && isFinite(p.z);
}
