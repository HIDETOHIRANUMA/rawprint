/**
 * RawprintKitchenLayout.ts — the one layout table of the preview kitchen's touchables and anchors.
 *
 * Owns: every touchable thing of the preview kitchen (the 9 stand-in targets), each by ONE fixed
 *   SceneObject name "<id>Target" (touch id = the name without "Target", as targetIdFromObjectName
 *   does), with its world position (cm), yaw (deg about +Y), its one collider (box size, or cylinder
 *   axis / radius / length, cm; optional local centre) and, for thin things, the visible surface
 *   parts a print must land on; plus the three setup anchors by fixed name and position.
 *   validateKitchenLayout() lists a layout's problems (empty = ok).
 * Frames: a target's LOCAL frame has its origin at `position` and is turned by `yawDeg`. A Lens
 *   collider is centred on its SceneObject, so the target object sits at position + yaw(collider
 *   centre); with no centre (every entry today) object position = position. Surface parts are in
 *   the local frame. All values are centimetres.
 * Inputs: none. Plain data + a validator; the only import is an erased `import type`, so Node runs
 *   this file for tests/rawprint-kitchen-layout.test.ts.
 * Must not: touch the scene. RawprintKitchenPlacement applies the table in the preview route at
 *   start. Names must stay equal to STAND_IN_TARGET_IDS / ANCHOR_NAMES in RawprintSceneContracts.
 *
 * Fix cycle 3: every value reproduces the stand-in scene as authored (read from the live editor
 * scene, the Headless Preview 2 runtime and Assets/Scene.scene). The thin things' parts are fitted
 * to the stand-in GLB vertices (tempAssetGen/rp_meshes_a.py build_fridge_handle, rp_meshes_b.py
 * build_faucet / build_faucet_lever; mesh scale 100, wrapper yaw 180 cancels the GLB node's): each
 * part outline is within 0.21 cm of the mesh profile. The realistic kitchen model replaces these
 * numbers here, and only here.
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
  /** Thin things only: the visible parts (local frame); every print on this target lands on them. */
  surfaceParts?: SurfacePart[];
}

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

const Y: ShapeAxis = 1;
const Z: ShapeAxis = 2;
const TARGET_SUFFIX = "Target";

function v(x: number, y: number, z: number): Vec3 {
  return { x, y, z };
}

/** A vertical cylinder part from local height y0 to y1 (open ends join a neighbour). */
function riser(radius: number, y0: number, y1: number, openLow: boolean, openHigh: boolean, x = 0, z = 0): SurfacePart {
  return { kind: "cylinder", axis: Y, radius, length: y1 - y0, centre: v(x, (y0 + y1) / 2, z), openLow, openHigh };
}

/**
 * One straight tube piece of an arc in the local y-z plane: arc centre (0, cy, cz), centreline
 * radius R, from angle a0 to a1 (degrees; 0 = straight below the centre's back, the arc rising
 * toward +z). Both ends join neighbours (open).
 */
function arcChord(tube: number, cy: number, cz: number, R: number, a0: number, a1: number): SurfacePart {
  const p = (a: number): Vec3 => v(0, cy + R * Math.sin((a * Math.PI) / 180), cz - R * Math.cos((a * Math.PI) / 180));
  const s = p(a0);
  const e = p(a1);
  const d = v(e.x - s.x, e.y - s.y, e.z - s.z);
  const len = Math.sqrt(d.x * d.x + d.y * d.y + d.z * d.z);
  return {
    kind: "cylinder", axis: v(d.x / len, d.y / len, d.z / len), radius: tube, length: len,
    centre: v((s.x + e.x) / 2, (s.y + e.y) / 2, (s.z + e.z) / 2), openLow: true, openHigh: true,
  };
}

export const KITCHEN_LAYOUT: KitchenLayout = {
  rootName: "PreviewKitchen (stand-in)",
  touchables: [
    { name: "CuttingBoardTarget", id: "CuttingBoard", position: v(0, -67, -50), yawDeg: 0,
      collider: { kind: "box", size: v(40, 6, 28) } },
    {
      // Faucet wrapper (71, -70, -71): column r 1.25 on x 71 / z -80 from the deck to y -45.15, then a
      // gooseneck (centreline r 9.75 about (y -45, z -70.25)) forward to the spray head at z -60.5,
      // which lies outside this collider. Local y = world y + 52; the deck (counter top) is y -18.
      name: "FaucetTarget", id: "Faucet", position: v(71, -52, -80), yawDeg: 0,
      collider: { kind: "box", size: v(6, 36, 6) },
      surfaceParts: [
        riser(2.8, -18, -16.5, true, false), // base disc (r 3.0, shoulder to 1.63 cm): one step within 0.2 cm
        riser(1.25, -16.5, 7, true, true), // column, up to where the gooseneck starts (y -45)
        arcChord(1.25, 7, 9.75, 9.75, 0, 18), // gooseneck, first 18 deg
        arcChord(1.25, 7, 9.75, 9.75, 18, 34), // up to where the tube leaves the collider (z -77)
      ],
    },
    {
      // Lever wrapper (84, -70, -80): rosette r 2.0 (0..0.5 cm), hub r 1.75 (to the dome, 3.46 cm),
      // arm tapering r 0.68 -> 0.29 from 3.2 to 12 cm, axis x 84 / z -80. Local y = height - 6.
      name: "FaucetLeverTarget", id: "FaucetLever", position: v(84, -64, -80), yawDeg: 0,
      collider: { kind: "box", size: v(4, 12, 4) },
      surfaceParts: [
        riser(2.0, -6, -5.5, true, false), // rosette on the deck
        riser(1.75, -5.5, -2.7, true, false), // hub, its top cap standing in for the dome
        riser(0.65, -2.7, 0, true, true), // arm 3.3..6.0 cm (r 0.68 -> 0.62)
        riser(0.58, 0, 3, true, true), // arm 6..9 cm (r 0.62 -> 0.54)
        riser(0.51, 3, 5, true, true), // arm 9..11 cm (r 0.54 -> 0.47)
        riser(0.38, 5, 5.9, true, false), // rounded tip 11..11.9 cm
      ],
    },
    { name: "SaladBowlTarget", id: "SaladBowl", position: v(-50, -65, -50), yawDeg: 0,
      collider: { kind: "cylinder", axis: Y, radius: 14, length: 10 } },
    { name: "SaltShakerTarget", id: "SaltShaker", position: v(18, -65, -77), yawDeg: 0,
      collider: { kind: "cylinder", axis: Y, radius: 2.5, length: 10 } },
    { name: "PepperMillTarget", id: "PepperMill", position: v(32, -60, -78), yawDeg: 0,
      collider: { kind: "cylinder", axis: Y, radius: 3, length: 20 } },
    { name: "PhoneTarget", id: "Phone", position: v(31.75, -69.6, -34.5), yawDeg: 0,
      collider: { kind: "box", size: v(7, 0.8, 15) } },
    { name: "TowelTarget", id: "Towel", position: v(114, -69, -52.5), yawDeg: 90,
      collider: { kind: "box", size: v(25, 2, 15) } },
    {
      // Handle wrapper (144, -50, -22): bar r 1.25 on x 144 / z -20.25 from y -50 to -20, on two posts
      // r 0.8 (y -47.5 and -22.5) from the door face z -25 into the bar. Local = world - position.
      name: "FridgeHandleTarget", id: "FridgeHandle", position: v(144, -35, -22), yawDeg: 0,
      collider: { kind: "box", size: v(3, 30, 6) },
      surfaceParts: [
        { kind: "cylinder", axis: Y, radius: 1.25, length: 30, centre: v(0, 0, 1.75) }, // bar
        { kind: "cylinder", axis: Z, radius: 0.8, length: 4.2, centre: v(0, -12.5, -0.9), openLow: true, openHigh: true },
        { kind: "cylinder", axis: Z, radius: 0.8, length: 4.2, centre: v(0, 12.5, -0.9), openLow: true, openHigh: true },
      ],
    },
  ],
  anchors: {
    rawZone: { name: "RawZoneAnchor", position: v(0, -68, -50), yawDeg: 0 }, // board top centre
    washSpot: { name: "WashSpotAnchor", position: v(71, -69, -52.5), yawDeg: 0 }, // sink rim centre
    bowl: { name: "SaladAnchor", position: v(-50, -60, -50), yawDeg: 0 }, // bowl rim centre
  },
};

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
