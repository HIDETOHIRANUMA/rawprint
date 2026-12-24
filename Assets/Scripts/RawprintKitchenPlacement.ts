/**
 * RawprintKitchenPlacement.ts — applies the layout table (Core/RawprintKitchenLayout) to the preview
 * stand-in kitchen at start.
 *
 * Owns: finding every layout touchable and anchor by its fixed name under the stand-in root (exactly
 *   one each; when the name is missing or repeated, the wired @input object of that name / slot is
 *   the fallback); setting each one's world position and yaw, and each target's one collider shape
 *   (fitVisual off, tangible) from the table, read back to confirm; each thin thing's surface parts
 *   in its target object's own frame; the start line and one line per problem.
 *   colliderShapeOf(): a collider's box / cylinder as a plain SurfaceShape.
 * Inputs: none (helper module). RawprintPreviewTouchSource calls placeKitchen() in its OnStart, in
 *   the preview route only, before it subscribes to any target.
 * Must not: create, reparent, nest or destroy SceneObjects, add or remove a collider or an
 *   Interactable, or run on a device (there the stand-in root is switched off as authored).
 */
import { KITCHEN_LAYOUT, idFromTargetName, validateKitchenLayout } from "./Core/RawprintKitchenLayout";
import type { ColliderSpec, KitchenLayout, KitchenTouchable } from "./Core/RawprintKitchenLayout";
import type { SurfacePart, SurfaceShape, ShapeAxis, Vec3 } from "./Core/RawprintSurfaceHit";
import { ANCHOR_NAMES, STAND_IN_TARGET_IDS } from "./RawprintSceneContracts";

const TAG = "RawprintKitchenLayout";
const DEG = Math.PI / 180;
const SIZE_TOL = 1e-4;

export type AnchorSlot = "rawZone" | "washSpot" | "bowl";
const SLOTS: AnchorSlot[] = ["rawZone", "washSpot", "bowl"];

/**
 * A stand-in target to listen on. `parts` (its object's own frame) are where its touches land, if
 * any; `touchable` is its row of the layout table (null for a wired target the table lacks).
 */
export interface PlacedTarget {
  so: SceneObject;
  id: string;
  parts: SurfacePart[] | null;
  touchable: KitchenTouchable | null;
}

export interface KitchenPlacement {
  targets: PlacedTarget[];
  anchors: Record<AnchorSlot, SceneObject | null>;
}

/**
 * Finds, places and sizes the layout's touchables and anchors under `root`, logs one start line
 * ("RawprintKitchenLayout: 10/10 touchables and 3/3 anchors placed and sized from the table.") and
 * one line per problem. Wired targets that are not in the layout are passed on unplaced.
 */
export function placeKitchen(
  root: SceneObject,
  wiredTargets: SceneObject[],
  wiredAnchors: Record<AnchorSlot, SceneObject | null>,
  layout: KitchenLayout = KITCHEN_LAYOUT
): KitchenPlacement {
  const problems = validateKitchenLayout(layout);
  checkContracts(layout, problems);
  if (root.name !== layout.rootName) problems.push("the touch source sits on '" + root.name + "', not on '" + layout.rootName + "'");
  const wired = wiredTargets.filter((w) => !!w && !isNull(w));
  const wanted = new Set<string>();
  for (const t of layout.touchables) wanted.add(t.name);
  for (const slot of SLOTS) wanted.add(layout.anchors[slot].name);
  const found = new Map<string, SceneObject[]>();
  collect(root, wanted, found);

  const targets: PlacedTarget[] = [];
  let sized = 0;
  for (const t of layout.touchables) {
    const so = pick(found, t.name, wired.filter((w) => w.name === t.name)[0] || null, layout.rootName, problems);
    if (!so) continue;
    place(so, t.position, t.yawDeg, t.collider.centre);
    if (sizeCollider(so, t.collider, t.name, problems)) sized++;
    targets.push({ so: so, id: t.id, parts: t.surfaceParts ? inObjectFrame(t.surfaceParts, t.collider.centre) : null, touchable: t });
  }
  for (const w of wired) {
    if (targets.some((p) => p.so === w) || layout.touchables.some((t) => t.name === w.name)) continue;
    problems.push(w.name + " is wired in targets but not in the layout: listened to, not placed");
    targets.push({ so: w, id: idFromTargetName(w.name), parts: null, touchable: null });
  }

  const anchors: Record<AnchorSlot, SceneObject | null> = { rawZone: null, washSpot: null, bowl: null };
  let placedAnchors = 0;
  for (const slot of SLOTS) {
    const a = layout.anchors[slot];
    const fallback = wiredAnchors[slot] && !isNull(wiredAnchors[slot]) ? wiredAnchors[slot] : null;
    const so = pick(found, a.name, fallback, layout.rootName, problems);
    if (!so) continue;
    place(so, a.position, a.yawDeg, undefined);
    anchors[slot] = so;
    placedAnchors++;
  }

  print(TAG + ": " + sized + "/" + layout.touchables.length + " touchables and " + placedAnchors + "/" + SLOTS.length +
    " anchors placed and sized from the table" + (problems.length > 0 ? " (" + problems.length + " problems follow)." : "."));
  for (const p of problems) print(TAG + ": " + p);
  return { targets: targets, anchors: anchors };
}

/** The collider's box or cylinder, centred in its SceneObject's local frame; null for other shapes. */
export function colliderShapeOf(collider: ColliderComponent): SurfaceShape | null {
  const s = collider.shape;
  if (!s || isNull(s)) return null;
  const type = String(s.getTypeName());
  if (type.indexOf("BoxShape") >= 0) {
    const size = (s as BoxShape).size;
    return size ? { kind: "box", size: { x: size.x, y: size.y, z: size.z } } : null;
  }
  if (type.indexOf("CylinderShape") >= 0) {
    const c = s as CylinderShape;
    return { kind: "cylinder", axis: axisIndex(c.axis), radius: c.radius, length: c.length };
  }
  return null;
}

// ---- helpers ------------------------------------------------------------------------------------

/** Every descendant of `obj` whose name is wanted (the root itself is not a candidate). */
function collect(obj: SceneObject, wanted: Set<string>, found: Map<string, SceneObject[]>): void {
  const n = obj.getChildrenCount();
  for (let i = 0; i < n; i++) {
    const child = obj.getChild(i);
    if (wanted.has(child.name)) {
      const list = found.get(child.name) || [];
      list.push(child);
      found.set(child.name, list);
    }
    collect(child, wanted, found);
  }
}

/** The one object of that name, else the wired fallback (each miss or repeat is a problem line). */
function pick(found: Map<string, SceneObject[]>, name: string, fallback: SceneObject | null, rootName: string,
  problems: string[]): SceneObject | null {
  const list = found.get(name) || [];
  if (list.length === 1) return list[0];
  const what = list.length === 0 ? "not found" : "found " + list.length + " times";
  problems.push(name + " " + what + " under '" + rootName + "'; " + (fallback ? "using the wired @input object" : "skipped"));
  return fallback;
}

/** World position and yaw; a collider centre offset moves the object (Lens colliders are centred on it). */
function place(so: SceneObject, position: Vec3, yawDeg: number, centre: Vec3 | undefined): void {
  const rot = quat.angleAxis(yawDeg * DEG, vec3.up());
  const c = centre ? rot.multiplyVec3(new vec3(centre.x, centre.y, centre.z)) : new vec3(0, 0, 0);
  const tr = so.getTransform();
  tr.setWorldPosition(new vec3(position.x + c.x, position.y + c.y, position.z + c.z));
  tr.setWorldRotation(rot);
}

/** The target's one collider gets the table's shape, fitVisual off, tangible; true when it reads back equal. */
function sizeCollider(so: SceneObject, spec: ColliderSpec, name: string, problems: string[]): boolean {
  const colliders = so.getComponents("Physics.ColliderComponent") as ColliderComponent[];
  if (colliders.length === 0) {
    problems.push(name + " has no collider; not sized");
    return false;
  }
  if (colliders.length > 1) problems.push(name + " has " + colliders.length + " colliders; only the first is sized");
  const collider = colliders[0];
  if (spec.kind === "box") {
    const box = Shape.createBoxShape();
    box.size = new vec3(spec.size.x, spec.size.y, spec.size.z);
    collider.shape = box;
  } else {
    const cyl = Shape.createCylinderShape();
    cyl.axis = spec.axis === 0 ? Axis.X : spec.axis === 2 ? Axis.Z : Axis.Y;
    cyl.radius = spec.radius;
    cyl.length = spec.length;
    collider.shape = cyl;
  }
  collider.fitVisual = false;
  collider.intangible = false;
  const back = colliderShapeOf(collider);
  const ok = !!back && back.kind === spec.kind && (back.kind === "box" && spec.kind === "box"
    ? near(back.size.x, spec.size.x) && near(back.size.y, spec.size.y) && near(back.size.z, spec.size.z)
    : back.kind === "cylinder" && spec.kind === "cylinder" && back.axis === spec.axis &&
      near(back.radius, spec.radius) && near(back.length, spec.length));
  if (!ok) problems.push(name + ": its collider does not read back as the table's " + spec.kind);
  return ok;
}

/** Parts are given about the target's position; the object sits at the collider centre. */
function inObjectFrame(parts: SurfacePart[], centre: Vec3 | undefined): SurfacePart[] {
  if (!centre || (centre.x === 0 && centre.y === 0 && centre.z === 0)) return parts;
  return parts.map((p): SurfacePart => {
    const c = p.centre || { x: 0, y: 0, z: 0 };
    const shifted = { x: c.x - centre.x, y: c.y - centre.y, z: c.z - centre.z };
    return p.kind === "box" ? { kind: "box", size: p.size, centre: shifted } : {
      kind: "cylinder", axis: p.axis, radius: p.radius, length: p.length, centre: shifted, openLow: p.openLow, openHigh: p.openHigh,
    };
  });
}

/** The table's names must stay the scene contract's (RawprintSceneContracts). */
function checkContracts(layout: KitchenLayout, problems: string[]): void {
  const ids = layout.touchables.map((t) => t.id).sort().join(", ");
  const contract = STAND_IN_TARGET_IDS.slice().sort().join(", ");
  if (ids !== contract) problems.push("touch ids [" + ids + "] differ from STAND_IN_TARGET_IDS [" + contract + "]");
  for (const slot of SLOTS) {
    if (layout.anchors[slot].name !== ANCHOR_NAMES[slot]) {
      problems.push("anchor " + slot + " '" + layout.anchors[slot].name + "' differs from ANCHOR_NAMES (" + ANCHOR_NAMES[slot] + ")");
    }
  }
}

function near(a: number, b: number): boolean {
  return Math.abs(a - b) <= SIZE_TOL * Math.max(1, Math.abs(b));
}

function axisIndex(a: Axis): ShapeAxis {
  if (typeof Axis !== "undefined") return a === Axis.X ? 0 : a === Axis.Z ? 2 : 1;
  const n = Number(a);
  return n === 0 ? 0 : n === 2 ? 2 : 1;
}
