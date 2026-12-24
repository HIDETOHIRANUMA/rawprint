/**
 * RawprintOverlayParts.ts — small shared helpers for the overlay's light views (plain module).
 *
 * Owns:      OverlayPart (one show/hide switch that writes the engine flag only when it
 *            changes, starting hidden), OverlayTint (a material clone whose base colour is
 *            written only when it changes), OverlayStyle (the overlay's live colour and opacity
 *            inputs as the views read them), childOf (a new empty child SceneObject), the pose
 *            helpers unitOrUp / upTo / facing, and the easing curves every view shares.
 * Inputs:    none (plain module, nothing wired in the Inspector).
 * Must not:  hold module-level mutable state, look anything up in the scene, or import a
 *            package. Its constants are never written.
 */

const UP = vec3.up();
/** Turns a flat (+Y normal) shape upside down; rotationFromTo(up, n) degenerates at n = -Y. */
const FLIP_UP = quat.angleAxis(Math.PI, vec3.right());

/** Anything with an enabled switch: a RenderMeshVisual or a SceneObject a view created. */
export interface Switchable {
  enabled: boolean;
}

/**
 * The overlay's colour and opacity inputs. RawprintOverlay itself satisfies it, so a view
 * that keeps this reference reads the live Inspector values every frame.
 */
export interface OverlayStyle {
  readonly rawPink: vec4;
  readonly cleanCyan: vec4;
  readonly readyGreen: vec4;
  readonly warningAmber: vec4;
  readonly dimOpacity: number;
  readonly rawPrintOpacity: number;
}

/** One show/hide switch that writes the engine flag only when it changes. Starts hidden. */
export class OverlayPart {
  private on = true;

  constructor(private readonly target: Switchable) {
    this.show(false);
  }

  get shown(): boolean {
    return this.on;
  }

  show(on: boolean): void {
    if (on === this.on) return;
    this.on = on;
    this.target.enabled = on;
  }
}

/** A material clone whose base colour is written only when r, g, b or a changes. */
export class OverlayTint {
  private r = NaN;
  private g = NaN;
  private b = NaN;
  private a = NaN;

  constructor(readonly mat: Material) {}

  set(c: vec4, a: number): void {
    if (c.x === this.r && c.y === this.g && c.z === this.b && a === this.a) return;
    this.r = c.x;
    this.g = c.y;
    this.b = c.z;
    this.a = a;
    this.mat.mainPass.baseColor = new vec4(c.x, c.y, c.z, a);
  }
}

/** New empty child SceneObject `name` under parent (identity local transform). */
export function childOf(parent: SceneObject, name: string): SceneObject {
  const o = global.scene.createSceneObject(name);
  o.setParent(parent);
  return o;
}

/** n normalised, or world up when n is missing or zero. */
export function unitOrUp(n: vec3 | null): vec3 {
  if (!n) return UP;
  const len = n.length;
  return len > 1e-6 ? n.uniformScale(1 / len) : UP;
}

/** Rotation that lays a flat (+Y normal) shape onto unit normal n. */
export function upTo(n: vec3): quat {
  return n.y < -0.9999 ? FLIP_UP : quat.rotationFromTo(UP, n);
}

/** Rotation that turns a standing (+Z) shape at `at` toward the eye, upright. */
export function facing(at: vec3, eye: vec3): quat {
  const d = eye.sub(at);
  return d.length > 1e-4 ? quat.lookAt(d.normalize(), UP) : quat.quatIdentity();
}

/** a mixed toward b by t (0..1); the alpha is a's. */
export function mixed(a: vec4, b: vec4, t: number): vec4 {
  return new vec4(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, a.z + (b.z - a.z) * t, a.w);
}

/** a turns into b by way of near-white, so the light grows brighter on the way and never muddy. */
export function rinsed(a: vec4, b: vec4, t: number): vec4 {
  return t < 0.5 ? mixed(a, WHITE, t * 2) : mixed(WHITE, b, t * 2 - 1);
}
const WHITE = new vec4(0.9569, 0.9686, 0.9804, 1);

// ---- curves: 0..1 in, about 0..1 out ----------------------------------------------------------

export function clamp01(x: number): number {
  return x > 0 ? (x < 1 ? x : 1) : 0;
}

/** Fast start, soft landing. */
export function easeOut(x: number): number {
  const u = 1 - clamp01(x);
  return 1 - u * u * u;
}

/** Runs a little past 1 and settles. */
export function overshoot(x: number): number {
  const u = clamp01(x) - 1;
  return 1 + 2.6 * u * u * u + 1.6 * u * u;
}

/** Up to 1 in the middle and back: a swell. */
export function swell(x: number): number {
  return x <= 0 || x >= 1 ? 0 : Math.sin(Math.PI * x);
}

/** 0..1..0 once per period, softly. */
export function breath(now: number, periodS: number): number {
  return 0.5 - 0.5 * Math.cos((2 * Math.PI * now) / periodS);
}
