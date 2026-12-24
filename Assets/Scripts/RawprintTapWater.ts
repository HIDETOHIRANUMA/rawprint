/**
 * RawprintTapWater.ts — the preview kitchen's running water (plain class).
 *
 * Owns: the look of the two imported meshes WaterStream and WaterRipple while the wash ring is held:
 *   the stream drops out of the spray head, shimmers while it runs and thins away when it stops; the
 *   ripple spreads where it lands. It hangs each mesh under a pivot of its own (at the spray head and
 *   at the basin floor), so scaling and turning happen around the water, not around the room.
 * Inputs: constructor args only — root = the preview kitchen root the two meshes are under (found by
 *   name; a kitchen without them simply has no water).
 * Must not: read a clock (run() is given the time), hold rules state, or touch any other mesh.
 */
import { KITCHEN_WATER } from "./RawprintSceneContracts";

const START_S = 0.22;
const STOP_S = 0.16;
const TURN_DEG_PER_S = 210;
const DEG = Math.PI / 180;

export class RawprintTapWater {
  private readonly stream: SceneObject | null;
  private readonly ripple: SceneObject | null;
  private on = false;
  private since = -Infinity;

  constructor(root: SceneObject) {
    this.stream = pivoted(root, KITCHEN_WATER.stream, KITCHEN_WATER.spoutCm);
    this.ripple = pivoted(root, KITCHEN_WATER.ripple, KITCHEN_WATER.floorCm);
    this.show(false);
  }

  /** Every frame: whether the water runs, and the time. */
  run(on: boolean, now: number): void {
    if (on !== this.on) {
      this.on = on;
      this.since = now;
    }
    const t = now - this.since;
    const running = on || t < STOP_S;
    this.show(running);
    if (!running) return;
    const drop = on ? Math.min(1, t / START_S) : 1;
    const thin = on ? 1 : 1 - t / STOP_S;
    if (this.stream) {
      const tr = this.stream.getTransform();
      const breathe = 1 + 0.05 * Math.sin(now * 23) + 0.03 * Math.sin(now * 41);
      tr.setLocalScale(new vec3(thin * breathe, drop * drop, thin * breathe));
      tr.setLocalRotation(quat.angleAxis(now * TURN_DEG_PER_S * DEG, vec3.up()));
    }
    if (this.ripple) {
      const landed = on ? Math.min(1, Math.max(0, t - START_S * 0.8) / 0.3) : thin;
      const wave = landed * (1 + 0.07 * Math.sin(now * 17) + 0.04 * Math.sin(now * 29));
      this.ripple.getTransform().setLocalScale(new vec3(Math.max(0.01, wave), 1, Math.max(0.01, wave)));
      this.ripple.getTransform().setLocalRotation(quat.angleAxis(now * 0.9, vec3.up()));
    }
  }

  private show(on: boolean): void {
    if (this.stream && this.stream.enabled !== on) this.stream.enabled = on;
    if (this.ripple && this.ripple.enabled !== on) this.ripple.enabled = on;
  }
}

/** Hangs the mesh object `name` (built in world coordinates) under a new pivot at `at`; null when missing. */
function pivoted(root: SceneObject, name: string, at: readonly [number, number, number]): SceneObject | null {
  const mesh = find(root, name);
  if (!mesh) return null;
  const pivot = global.scene.createSceneObject(name + "Pivot");
  pivot.setParent(root);
  pivot.getTransform().setWorldPosition(new vec3(at[0], at[1], at[2]));
  pivot.getTransform().setWorldRotation(quat.quatIdentity());
  mesh.setParentPreserveWorldTransform(pivot);
  return pivot;
}

function find(so: SceneObject, name: string): SceneObject | null {
  for (let i = 0; i < so.getChildrenCount(); i++) {
    const child = so.getChild(i);
    const found = child.name === name ? child : find(child, name);
    if (found) return found;
  }
  return null;
}
