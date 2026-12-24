/**
 * RawprintGrip.ts — which bits of skin a hand leaves where it touches.
 *
 * Owns: gripMarks(), for the preview kitchen: the mouse gives one point, the grip says where the
 *   rest of a right hand would be, as Marks (one per fingertip, whole finger, thumb or palm) in the
 *   target's LOCAL frame (Core/RawprintKitchenLayout): a flat hand on the worktop, three fingers and
 *   a thumb on the towel, one tap on the phone, thumb and fingers around the salt and the pepper
 *   mill, four fingers around the fridge handle, two fingertips across the tap lever, one fingertip
 *   on everything else.
 *   handMarks(), for the device: the tracked joints say it themselves; whatever is down on the
 *   touched plane leaves its mark there (world cm).
 * Inputs: none. Pure functions; only erased `import type`s, so Node runs it for
 *   tests/rawprint-grip.test.ts.
 * Must not: touch the scene, keep state, or put a mark off the thing it belongs to: every grip mark
 *   sits on the target's top rectangle (flat things) or on one of its surface parts (round things),
 *   every hand mark on the touched plane.
 */
import type { KitchenTouchable } from "./RawprintKitchenLayout";
import type { Mark, MarkKind } from "./RawprintRules";
import type { PartPoint, ShapeAxis, SurfacePart, Vec3 } from "./RawprintSurfaceHit";

/** Skin of a hand laid flat: its centre right of / ahead of the touched point, turned left (deg). */
interface Pad { kind: MarkKind; right: number; ahead: number; turn: number; width: number; length: number }
/** Skin around an upright thing: degrees to the right of the side facing the user, height, turn up (deg). */
interface Wrap { kind: MarkKind; around: number; up: number; turn: number; width: number; length: number }
type Cylinder = SurfacePart & { kind: "cylinder" };

/** One tracked finger: its tip, its last joint and its middle joint (world cm). */
export interface FingerPose { kind: "tip" | "thumb"; tip: Vec3; upper: Vec3; mid: Vec3 }
/** The tracked hand: its fingers, and the palm's middle with the way the fingers leave it. */
export interface HandPose { fingers: FingerPose[]; palm: { centre: Vec3; ahead: Vec3 } | null; left: boolean }

const TIP: Pad = { kind: "tip", right: 0, ahead: 0, turn: 0, width: 1.65, length: 2.3 };

/** Hands on flat things, the touched finger first; anything not listed gets one fingertip. */
const FLAT: Record<string, Pad[]> = {
  // A whole hand leaning on the worktop. The touched point is the middle finger.
  Worktop: [
    { kind: "finger", right: 0, ahead: 0, turn: 0, width: 1.7, length: 7.6 },
    { kind: "finger", right: -2.1, ahead: -0.9, turn: 8, width: 1.65, length: 6.8 },
    { kind: "finger", right: 2.2, ahead: -0.3, turn: -3, width: 1.6, length: 7.1 },
    { kind: "finger", right: 4.3, ahead: -1.8, turn: -10, width: 1.4, length: 5.7 },
    { kind: "thumb", right: -5.4, ahead: -7.9, turn: 42, width: 2.1, length: 2.9 },
    { kind: "palm", right: 1, ahead: -9, turn: 0, width: 8.4, length: 8.8 },
  ],
  // Fingertips and thumb taking hold of the cloth.
  Towel: [
    { ...TIP, width: 1.7, length: 2.4 },
    { ...TIP, right: -2.5, ahead: -0.7, turn: 7 },
    { ...TIP, right: 2.4, ahead: -0.6, turn: -6, width: 1.6 },
    { kind: "thumb", right: -5.2, ahead: -5.2, turn: 40, width: 2, length: 2.8 },
  ],
};

/** Hands around upright things. Heights count from the touched one, the thumb (or first finger) first. */
const ROUND: Record<string, Wrap[]> = {
  SaltShaker: [
    { kind: "thumb", around: -38, up: 0, turn: -30, width: 1.9, length: 2.6 },
    { kind: "tip", around: 58, up: 1.1, turn: -25, width: 1.6, length: 2.3 },
    { kind: "tip", around: 60, up: -0.9, turn: -22, width: 1.6, length: 2.3 },
  ],
  PepperMill: [
    { kind: "thumb", around: -38, up: 0, turn: -30, width: 1.9, length: 2.6 },
    { kind: "tip", around: 58, up: 1.6, turn: -25, width: 1.6, length: 2.3 },
    { kind: "tip", around: 60, up: -0.5, turn: -22, width: 1.6, length: 2.3 },
    { kind: "tip", around: 58, up: -2.6, turn: -18, width: 1.5, length: 2.2 },
  ],
  FridgeHandle: [
    { kind: "tip", around: 8, up: 3.2, turn: 0, width: 1.65, length: 2.3 },
    { kind: "tip", around: 5, up: 1.05, turn: 0, width: 1.7, length: 2.4 },
    { kind: "tip", around: 6, up: -1.1, turn: 0, width: 1.6, length: 2.3 },
    { kind: "tip", around: 10, up: -3.1, turn: 0, width: 1.35, length: 1.9 },
  ],
};

/** Things pushed with two fingers side by side, this far apart (cm). */
const SIDE_BY_SIDE: Record<string, number> = { FaucetLever: 1.8 };

const DEG = Math.PI / 180;
const FLAT_TURN_DEG = 10; // a right hand's fingers point a little to the left of straight ahead
const LEVEL = 0.7; // |normal.y| above this: a level surface

/**
 * The marks a right hand leaves when it touches `target` at `point` (target-local, on its surface,
 * outward normal `normal`) and the user looks from `eye` (target-local, may be null). `part` is the
 * surface part the point lies on, if the target has parts. At least one mark; the first one is the
 * finger at the touched point (the thumb on the round things a hand holds).
 */
export function gripMarks(target: KitchenTouchable, point: Vec3, normal: Vec3, part: PartPoint | null, eye: Vec3 | null): Mark[] {
  const round = ROUND[target.id];
  if (round && target.surfaceParts) {
    const marks = wrapHand(target.surfaceParts, round, point, eye);
    if (marks.length > 0) return marks;
  }
  const flat = FLAT[target.id];
  if (flat && normal.y > LEVEL) return layHand(target, flat, point, normal, eye);
  return fingertips(target, point, normal, part, eye);
}

/** The tip landmark is the end of the finger; the pad that prints is this far behind it (cm). */
const PAD_BEHIND_TIP_CM = 0.8;
/** A flat finger's middle joint, and a flat hand's palm, sit at most this much higher than the tips (cm). */
const FLAT_FINGER_RISE_CM = 1.8;
const FLAT_PALM_RISE_CM = 2.2;

/**
 * The marks a tracked hand leaves on the plane through `point` with unit normal `n`: every finger
 * whose tip is within `reachCm` of it (the whole finger when it lies flat) and the palm when the
 * hand does. Empty when nothing is down.
 */
export function handMarks(hand: HandPose, point: Vec3, n: Vec3, reachCm: number): Mark[] {
  const height = (p: Vec3): number => (p.x - point.x) * n.x + (p.y - point.y) * n.y + (p.z - point.z) * n.z;
  const drop = (p: Vec3): Vec3 => {
    const h = height(p);
    return { x: p.x - n.x * h, y: p.y - n.y * h, z: p.z - n.z * h };
  };
  const mark = (at: Vec3, along: Vec3, kind: MarkKind, width: number, length: number): Mark => ({
    point: at, normal: { x: n.x, y: n.y, z: n.z }, along, kind, widthCm: width, lengthCm: length, axis: null, radiusCm: 0, left: hand.left,
  });
  const out: Mark[] = [];
  let lowest = Infinity;
  for (const f of hand.fingers) {
    const h = height(f.tip);
    if (Math.abs(h) > reachCm) continue;
    lowest = Math.min(lowest, h);
    const tip = drop(f.tip);
    const flat = f.kind === "tip" && height(f.mid) - h <= FLAT_FINGER_RISE_CM;
    const from = drop(flat ? f.mid : f.upper);
    const d = { x: tip.x - from.x, y: tip.y - from.y, z: tip.z - from.z };
    const reach = Math.sqrt(dot(d, d));
    if (!(reach > 1e-3)) continue; // standing straight on its tip: no direction to lay it in
    const along = unit(d);
    if (flat) {
      // From the tip to a joint and a half past the middle one.
      const length = reach * 1.45;
      const half = length / 2;
      out.push(mark({ x: tip.x - along.x * half, y: tip.y - along.y * half, z: tip.z - along.z * half }, along, "finger", 1.65, length));
    } else {
      const back = PAD_BEHIND_TIP_CM;
      const thumb = f.kind === "thumb";
      out.push(mark({ x: tip.x - along.x * back, y: tip.y - along.y * back, z: tip.z - along.z * back }, along, f.kind, thumb ? 2 : TIP.width, thumb ? 2.8 : TIP.length));
    }
  }
  const palm = hand.palm;
  if (palm && out.length > 0 && height(palm.centre) - lowest <= FLAT_PALM_RISE_CM) {
    const k = dot(palm.ahead, n);
    const a = { x: palm.ahead.x - n.x * k, y: palm.ahead.y - n.y * k, z: palm.ahead.z - n.z * k };
    if (dot(a, a) > 1e-6) out.push(mark(drop(palm.centre), unit(a), "palm", 8.4, 8.8));
  }
  return out;
}

/** The upright cylinder part whose height range holds y (the nearest one outside every range). */
export function partAtHeight(parts: SurfacePart[], y: number): { part: Cylinder; y: number } | null {
  let best: { part: Cylinder; y: number } | null = null;
  let bestOff = Infinity;
  for (const p of parts) {
    if (p.kind !== "cylinder" || p.axis !== 1) continue;
    const c = p.centre ? p.centre.y : 0;
    const lo = c - p.length / 2;
    const hi = c + p.length / 2;
    const off = y < lo ? lo - y : y > hi ? y - hi : 0;
    if (off < bestOff) {
      bestOff = off;
      best = { part: p, y: Math.min(hi, Math.max(lo, y)) };
    }
  }
  return best;
}

function wrapHand(parts: SurfacePart[], fingers: Wrap[], point: Vec3, eye: Vec3 | null): Mark[] {
  const facing = eye ? Math.atan2(eye.x, eye.z) : 0; // the side turned to the user; 0 = local +z
  const out: Mark[] = [];
  for (const f of fingers) {
    const at = partAtHeight(parts, point.y + f.up);
    if (!at) continue;
    const c = at.part.centre || { x: 0, y: 0, z: 0 };
    const a = facing + f.around * DEG;
    const n = { x: Math.sin(a), y: 0, z: Math.cos(a) };
    // The hand comes from the user's side, so every finger points on around the thing, away from them.
    const side = f.around >= 0 ? 1 : -1;
    const k = f.turn * DEG;
    out.push({
      point: { x: c.x + n.x * at.part.radius, y: at.y, z: c.z + n.z * at.part.radius },
      normal: n,
      along: { x: side * n.z * Math.cos(k), y: Math.sin(k), z: -side * n.x * Math.cos(k) },
      kind: f.kind, widthCm: f.width, lengthCm: f.length,
      axis: { x: 0, y: 1, z: 0 }, radiusCm: at.part.radius,
    });
  }
  return out;
}

function layHand(target: KitchenTouchable, pads: Pad[], point: Vec3, normal: Vec3, eye: Vec3 | null): Mark[] {
  const ahead = turned(aheadOf(point, eye), FLAT_TURN_DEG);
  const right = { x: -ahead.z, y: 0, z: ahead.x };
  const out: Mark[] = [];
  for (const p of pads) {
    const q = {
      x: point.x + right.x * p.right + ahead.x * p.ahead,
      y: point.y,
      z: point.z + right.z * p.right + ahead.z * p.ahead,
    };
    if (out.length > 0 && !onTop(target, q, Math.min(p.width, p.length) / 2)) continue;
    out.push({
      point: q, normal: { x: normal.x, y: normal.y, z: normal.z }, along: turned(ahead, p.turn),
      kind: p.kind, widthCm: p.width, lengthCm: p.length, axis: null, radiusCm: 0,
    });
  }
  return out;
}

/** One fingertip at the point, bent around the thing if it is round; two on a thing pushed with two. */
function fingertips(target: KitchenTouchable, point: Vec3, normal: Vec3, part: PartPoint | null, eye: Vec3 | null): Mark[] {
  const round = cylinderAt(target, part, normal);
  const ahead = turned(aheadOf(point, eye), FLAT_TURN_DEG);
  let along: Vec3;
  if (round) {
    // Across the thing's axis, pointing away from the user (or up).
    along = unit(cross(round.axis, normal));
    if (dot(along, ahead) + 0.3 * along.y < 0) along = { x: -along.x, y: -along.y, z: -along.z };
  } else {
    along = Math.abs(normal.y) > LEVEL ? ahead : { x: 0, y: 1, z: 0 };
  }
  const tip = (at: Vec3): Mark => ({
    point: at, normal: { x: normal.x, y: normal.y, z: normal.z }, along: { x: along.x, y: along.y, z: along.z },
    kind: TIP.kind, widthCm: TIP.width, lengthCm: TIP.length,
    axis: round ? { x: round.axis.x, y: round.axis.y, z: round.axis.z } : null, radiusCm: round ? round.part.radius : 0,
  });
  const out = [tip({ x: point.x, y: point.y, z: point.z })];
  const apart = SIDE_BY_SIDE[target.id];
  if (apart && round) {
    // The second finger beside the first, toward the longer free stretch of the same piece.
    const c = round.part.centre || { x: 0, y: 0, z: 0 };
    const a = round.axis;
    const t = (point.x - c.x) * a.x + (point.y - c.y) * a.y + (point.z - c.z) * a.z;
    const step = t > 0 ? -apart : apart;
    if (Math.abs(t + step) <= round.part.length / 2) {
      out.push(tip({ x: point.x + a.x * step, y: point.y + a.y * step, z: point.z + a.z * step }));
    }
  }
  return out;
}

/** The cylinder whose side the point is on (a surface part, else the collider itself), with its axis. */
function cylinderAt(target: KitchenTouchable, part: PartPoint | null, normal: Vec3): { part: Cylinder; axis: Vec3 } | null {
  const c = target.collider;
  const p: SurfacePart | null = part && target.surfaceParts ? target.surfaceParts[part.part]
    : c.kind === "cylinder" ? { kind: "cylinder", axis: c.axis, radius: c.radius, length: c.length, centre: c.centre } : null;
  if (!p || p.kind !== "cylinder") return null;
  const axis = axisOf(p.axis);
  return Math.abs(dot(axis, normal)) < 0.1 ? { part: p, axis } : null; // on its side, not on its end
}

function axisOf(a: ShapeAxis | Vec3): Vec3 {
  return typeof a === "number" ? { x: a === 0 ? 1 : 0, y: a === 1 ? 1 : 0, z: a === 2 ? 1 : 0 } : unit(a);
}

/** The level direction from the user to the point (straight ahead when there is no eye). */
function aheadOf(point: Vec3, eye: Vec3 | null): Vec3 {
  const d = eye ? { x: point.x - eye.x, y: 0, z: point.z - eye.z } : { x: 0, y: 0, z: -1 };
  const l = Math.sqrt(d.x * d.x + d.z * d.z);
  if (!(l > 1e-6)) return { x: 0, y: 0, z: -1 };
  // A hand reaches from the shoulder, not from the eye: half the turn is plenty.
  return unit({ x: d.x / l / 2, y: 0, z: d.z / l - 0.5 });
}

/** A level direction turned to the left (counter-clockwise from above) by `deg`. */
function turned(d: Vec3, deg: number): Vec3 {
  const c = Math.cos(deg * DEG);
  const s = Math.sin(deg * DEG);
  return { x: d.x * c + d.z * s, y: d.y, z: -d.x * s + d.z * c };
}

/** The pad lies on the target's top (its collider's box) and not over an opening. */
function onTop(target: KitchenTouchable, q: Vec3, margin: number): boolean {
  const c = target.collider;
  if (c.kind !== "box") return true;
  const m = c.centre || { x: 0, y: 0, z: 0 };
  if (Math.abs(q.x - m.x) > c.size.x / 2 - margin || Math.abs(q.z - m.z) > c.size.z / 2 - margin) return false;
  for (const h of target.holes || []) {
    if (Math.abs(q.x - h.x) < h.width / 2 + margin && Math.abs(q.z - h.z) < h.depth / 2 + margin) return false;
  }
  return true;
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x };
}

function unit(p: Vec3): Vec3 {
  const l = Math.sqrt(dot(p, p));
  return { x: p.x / l, y: p.y / l, z: p.z / l };
}
