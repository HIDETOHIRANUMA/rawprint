/**
 * RawprintEdgeArrowView — pose of the off-view edge arrow (plain class, no @component).
 *
 * Owns:      the EdgeArrow root's world pose — about 100 cm out, inside the view near
 *            its edge toward the target (12% inset), eased over 0.25 s toward that
 *            place as the head turns (never stuck to the face), facing the head; the
 *            EdgeArrowShape roll that points the arrow at the target; the arrow mesh
 *            visual it creates under EdgeArrowShape (the only thing it enables or
 *            disables); the EdgeArrowLabel's local pose (view-centre side, upright);
 *            the arrow's draw settings: its material clone skips the depth test and
 *            its visual draws after the kitchen (render order 50, like the "+N"
 *            label). The arrow floats about 1 m out, which at the start pose is 5 to
 *            13 cm behind the opaque stand-in backsplash; the overlay is light the
 *            real room never hides on the device.
 * Inputs:    constructor args only (no @input) — root = EdgeArrow, shape =
 *            EdgeArrowShape (child of root), label = EdgeArrowLabel (child of root,
 *            hosts RawprintEdgeLabelUI), camera = the scene camera, material = a
 *            dedicated raw-pink tinted clone of the light material (this view owns
 *            it and turns its depth test off). Constructed by RawprintOverlay.onAwake
 *            (own transforms + one child visual only); update() runs every frame.
 * Must not:  show/hide or edit the label's UI component (Main drives it), disable
 *            root or label, hold rules state (which target, when to show), or be
 *            handed a shared material (prints, frames and rings keep depth-testing).
 */
import { arrow, attachVisual } from "./RawprintOverlayShapes";
import { VIEW, TIMING } from "./RawprintSceneContracts";

/** Longest frame step the ease accepts (s), so a hitch cannot teleport the arrow. */
const MAX_DT_S = 0.1;
/** Below this the target sits on the view axis: fall back to straight down. */
const MIN_LEN = 1e-4;
/**
 * After the stand-in kitchen and the other overlay parts (0) and IK's ray lines (20), before
 * IK's cursor (100) and hand mesh (9999): the same order as the "+N" label beside it.
 */
const ARROW_RENDER_ORDER = 50;

export class RawprintEdgeArrowView {
  private readonly rootT: Transform;
  private readonly shapeT: Transform;
  private readonly labelT: Transform;
  private readonly camT: Transform;
  private readonly camera: Camera;
  private readonly visual: RenderMeshVisual;

  // Per-frame scratch: the setters copy these and none is handed out.
  private readonly screenPt = new vec2(0.5, 0.5);
  private readonly pos = new vec3(0, 0, 0);
  private readonly toHead = new vec3(0, 0, 1);
  private readonly labelPos = new vec3(0, 0, 0);
  private readonly rollAxis = vec3.forward();
  private readonly upright = quat.quatIdentity();

  /** True while the arrow is shown and `pos` holds a live eased pose. */
  private showing = false;

  constructor(root: SceneObject, shape: SceneObject, label: SceneObject, camera: Camera, material: Material) {
    if (!root || !shape || !label || !camera || !material) {
      throw new Error("RawprintEdgeArrowView: root, shape, label, camera and material are all required.");
    }
    this.rootT = root.getTransform();
    this.shapeT = shape.getTransform();
    this.labelT = label.getTransform();
    this.camera = camera;
    this.camT = camera.getSceneObject().getTransform();
    // Never hidden behind the stand-in kitchen: no depth test on this view's own clone, and a
    // late draw so the opaque kitchen cannot paint over it (the light clone writes no depth).
    material.mainPass.depthTest = false;
    this.visual = attachVisual(shape, "EdgeArrowMesh", arrow(VIEW.arrow.lengthCm), material);
    this.visual.setRenderOrder(ARROW_RENDER_ORDER);
    this.visual.enabled = false;
  }

  /** Point the arrow at `target` (world cm), or hide it and forget the eased pose on null. */
  update(target: vec3 | null, dt: number): void {
    if (!target) {
      if (this.showing) {
        this.showing = false;
        this.visual.enabled = false;
      }
      return;
    }

    // Direction to the target in the view plane (camera looks along local -Z, +Y is up).
    const local = this.camT.getInvertedWorldTransform().multiplyPoint(target);
    let dx = local.x;
    let dy = local.y;
    const len = Math.sqrt(dx * dx + dy * dy);
    if (len < MIN_LEN) {
      dx = 0;
      dy = -1;
    } else {
      dx /= len;
      dy /= len;
    }

    // Largest step from the view centre along d that stays on the inset rectangle.
    // Screen (0,0) is top-left and y grows downward.
    const k = (0.5 - VIEW.arrow.insetFraction) / Math.max(Math.abs(dx), Math.abs(dy));
    this.screenPt.x = 0.5 + k * dx;
    this.screenPt.y = 0.5 - k * dy;
    const desired = this.camera.screenSpaceToWorldSpace(this.screenPt, VIEW.arrow.distanceCm);

    // Ease in world space so the arrow trails the head instead of sticking to the face.
    const p = this.pos;
    const snap = !this.showing;
    if (snap) {
      p.x = desired.x;
      p.y = desired.y;
      p.z = desired.z;
    } else {
      const step = dt > 0 ? Math.min(dt, MAX_DT_S) : 0;
      const a = 1 - Math.exp(-step / TIMING.arrowEaseS);
      p.x += (desired.x - p.x) * a;
      p.y += (desired.y - p.y) * a;
      p.z += (desired.z - p.z) * a;
    }
    this.rootT.setWorldPosition(p);

    // Root +Z faces the head (so its +X is the viewer's right), camera up as up.
    const camPos = this.camT.getWorldPosition();
    const fx = camPos.x - p.x;
    const fy = camPos.y - p.y;
    const fz = camPos.z - p.z;
    const fl = Math.sqrt(fx * fx + fy * fy + fz * fz);
    if (fl > MIN_LEN) {
      this.toHead.x = fx / fl;
      this.toHead.y = fy / fl;
      this.toHead.z = fz / fl;
    }
    this.rootT.setWorldRotation(quat.lookAt(this.toHead, this.camT.up));

    // Roll the +X arrow toward the target; the label sits on the view-centre side, upright.
    this.shapeT.setLocalRotation(quat.angleAxis(Math.atan2(dy, dx), this.rollAxis));
    const off = VIEW.arrow.labelOffsetCm;
    this.labelPos.x = -dx * off;
    this.labelPos.y = -dy * off;
    this.labelPos.z = 0;
    this.labelT.setLocalPosition(this.labelPos);
    this.labelT.setLocalRotation(this.upright);

    if (snap) {
      this.showing = true;
      this.visual.enabled = true;
    }
  }
}
