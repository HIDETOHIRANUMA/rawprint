/**
 * RawprintEdgeArrowView — the badge at the edge of the view that says where the unseen prints are
 * (plain class, no @component).
 *
 * Owns:      the EdgeArrow root's world pose — about 100 cm out, inside the view near its edge
 *            toward the target, eased as the head turns (never stuck to the face) but never left
 *            behind outside the picture, facing the head; a disc under the "+N" label (EdgeArrowLabel, centred here) and a pointer on
 *            its outer side that turns toward the target and nudges outward; the material
 *            clone they share, which skips the depth test and draws after the kitchen like the
 *            label: the badge floats about 1 m out, which at the start pose is behind the opaque
 *            stand-in backsplash, and the overlay is light the real room never hides on a device.
 * Inputs:    constructor args only (no @input) — root = EdgeArrow, shape = EdgeArrowShape, label =
 *            EdgeArrowLabel (both children of root; the label hosts RawprintEdgeLabelUI), camera =
 *            the scene camera, base (the overlay's textured light material, only cloned), style
 *            (its live colours). Constructed by RawprintOverlay.onAwake; update() runs every frame.
 * Must not:  show/hide or edit the label's UI component (Main drives it), disable root or label,
 *            or hold rules state (which target, when to show).
 */
import { Sketch, attachVisual, circle, softCorners, tinted } from "./RawprintOverlayShapes";
import { OverlayPart, OverlayTint, easeOut } from "./RawprintOverlayParts";
import type { OverlayStyle } from "./RawprintOverlayParts";
import { VIEW, TIMING } from "./RawprintSceneContracts";

/** Longest frame step the ease accepts (s), so a hitch cannot teleport the badge. */
const MAX_DT_S = 0.1;
/** Below this the target sits on the view axis: fall back to straight down. */
const MIN_LEN = 1e-4;
/** After the kitchen and the other overlay parts (0), under its label (50). */
const BADGE_RENDER_ORDER = 49;
const NUDGE_CM = 0.7;

export class RawprintEdgeArrowView {
  private readonly rootT: Transform;
  private readonly shapeT: Transform;
  private readonly labelT: Transform;
  private readonly camT: Transform;
  private readonly pointerT: Transform;
  private readonly shown: OverlayPart;
  private readonly tint: OverlayTint;

  // Per-frame scratch: the setters copy these and none is handed out.
  private readonly screenPt = new vec2(0.5, 0.5);
  private readonly pos = new vec3(0, 0, 0);
  private readonly toHead = new vec3(0, 0, 1);
  private readonly rollAxis = vec3.forward();

  constructor(
    root: SceneObject,
    shape: SceneObject,
    label: SceneObject,
    private readonly camera: Camera,
    base: Material,
    private readonly style: OverlayStyle
  ) {
    this.rootT = root.getTransform();
    this.shapeT = shape.getTransform();
    this.labelT = label.getTransform();
    this.camT = camera.getSceneObject().getTransform();
    this.tint = new OverlayTint(tinted(base, style.rawPink));
    this.tint.mat.mainPass.depthTest = false;

    const A = VIEW.arrow;
    const badge = global.scene.createSceneObject("EdgeArrowBadge");
    badge.setParent(shape);
    const rim = circle(A.badgeRadiusCm);
    const disc = attachVisual(badge, "EdgeArrowDisc", new Sketch("face").glow(rim, A.haloCm, VIEW.halo.alpha, true).disc({ x: 0, y: 0 }, A.badgeRadiusCm).mesh("disc"), this.tint.mat);
    // A chevron just outside the disc, pointing +X; the shape's roll turns it toward the target.
    const s = A.pointerCm;
    const chevron = softCorners([{ x: -s * 0.55, y: s }, { x: s * 0.45, y: 0 }, { x: -s * 0.55, y: -s }], 0.25);
    const pointer = attachVisual(badge, "EdgeArrowPointer", new Sketch("face").lit(chevron, A.lineCm * 1.6).mesh("pointer"), this.tint.mat);
    this.pointerT = pointer.getSceneObject().getTransform();
    disc.setRenderOrder(BADGE_RENDER_ORDER);
    pointer.setRenderOrder(BADGE_RENDER_ORDER);
    this.shown = new OverlayPart(badge);
  }

  /** Point the badge at `target` (world cm), or hide it and forget the eased pose on null. */
  update(target: vec3 | null, now: number, dt: number): void {
    if (!target) {
      this.shown.show(false);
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

    // Ease in world space so the badge trails the head instead of sticking to the face.
    const p = this.pos;
    const a = this.shown.shown ? 1 - Math.exp(-Math.min(Math.max(dt, 0), MAX_DT_S) / TIMING.arrowEaseS) : 1;
    p.x += (desired.x - p.x) * a;
    p.y += (desired.y - p.y) * a;
    p.z += (desired.z - p.z) * a;
    this.holdInView(p, desired);
    this.rootT.setWorldPosition(p);

    // Root +Z faces the head (so its +X is the viewer's right), camera up as up.
    const cam = this.camT.getWorldPosition();
    const fx = cam.x - p.x;
    const fy = cam.y - p.y;
    const fz = cam.z - p.z;
    const fl = Math.sqrt(fx * fx + fy * fy + fz * fz);
    if (fl > MIN_LEN) {
      this.toHead.x = fx / fl;
      this.toHead.y = fy / fl;
      this.toHead.z = fz / fl;
    }
    this.rootT.setWorldRotation(quat.lookAt(this.toHead, this.camT.up));

    this.shapeT.setLocalPosition(vec3.zero());
    this.shapeT.setLocalRotation(quat.angleAxis(Math.atan2(dy, dx), this.rollAxis));
    this.labelT.setLocalPosition(vec3.zero());
    this.labelT.setLocalRotation(quat.quatIdentity());

    // The pointer nudges outward and glides back, once per period.
    const phase = (now % TIMING.arrowNudgeS) / TIMING.arrowNudgeS;
    const nudge = phase < 0.3 ? easeOut(phase / 0.3) : 1 - easeOut((phase - 0.3) / 0.7);
    this.pointerT.setLocalPosition(new vec3(VIEW.arrow.badgeRadiusCm + VIEW.arrow.pointerCm * 0.95 + NUDGE_CM * nudge, 0, 0));
    this.tint.set(this.style.rawPink, 1);
    this.shown.show(true);
  }

  /** A quick turn would leave the trailing badge outside the display: carry it along at the inset edge. */
  private holdInView(p: vec3, desired: vec3): void {
    let to = desired;
    if (this.camT.getInvertedWorldTransform().multiplyPoint(p).z < 0) {
      const at = this.camera.worldSpaceToScreenSpace(p);
      const inset = VIEW.arrow.insetFraction;
      this.screenPt.x = Math.min(1 - inset, Math.max(inset, at.x));
      this.screenPt.y = Math.min(1 - inset, Math.max(inset, at.y));
      if (this.screenPt.x === at.x && this.screenPt.y === at.y) return;
      to = this.camera.screenSpaceToWorldSpace(this.screenPt, VIEW.arrow.distanceCm);
    }
    p.x = to.x;
    p.y = to.y;
    p.z = to.z;
  }
}
