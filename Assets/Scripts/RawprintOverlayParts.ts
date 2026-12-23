/**
 * RawprintOverlayParts.ts — small shared helpers for the overlay's light views (plain module).
 *
 * Owns:      OverlayPart (one show/hide switch that writes the engine flag only when it
 *            changes, starting hidden), OverlayTint (a material clone whose base colour is
 *            written only when r, g, b or a changes), OverlayStyle (the overlay's live colour
 *            and opacity inputs as the views read them), childOf (a new empty child
 *            SceneObject), and the pose helpers unitOrUp / upTo that lay a flat (+Y normal)
 *            shape onto a surface normal.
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
  readonly dimOpacity: number;
}

/** One show/hide switch that writes the engine flag only when it changes. Starts hidden. */
export class OverlayPart {
  private on = true;

  constructor(private readonly target: Switchable) {
    this.show(false);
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
