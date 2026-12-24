/**
 * RawprintWipeView — what a wiped print leaves: a burst of cyan sparkles and a round tick
 * (plain class, no @component).
 *
 * Owns:      the WipeFx part's pose while it plays; the sparkles (one textured star each, thrown
 *            off the marks of the print at their own size, angle and speed) and the tick in a ring it
 *            builds under WipeFx; their material clones; and the time the burst started.
 * Inputs:    constructor args only (no @input) — root = WipeFx, base = the overlay's textured light
 *            material (only cloned, never written), style = the overlay's live colour inputs.
 *            Constructed by RawprintOverlay.onAwake (own objects and clones only); play() runs
 *            on a printWiped event, render() every frame.
 * Must not:  hold rules state, disable the WipeFx root (it shows and hides only what it
 *            builds), or touch kitchen objects.
 */
import { Sketch, attachVisual, circle, softCorners, sprite, tinted } from "./RawprintOverlayShapes";
import { OverlayPart, OverlayTint, childOf, clamp01, easeOut, facing, overshoot, unitOrUp } from "./RawprintOverlayParts";
import type { OverlayStyle } from "./RawprintOverlayParts";
import { VIEW, TIMING } from "./RawprintSceneContracts";

/** One star of the burst: where it flies (radians, share of the way), its size and spin. */
interface Star {
  t: Transform;
  cos: number;
  sin: number;
  reach: number;
  size: number;
  spin: number;
  x: number; // the mark it leaves from, in the burst's plane (cm)
  y: number;
}

/** The tick's corners on a unit square. */
const TICK = [{ x: -0.3, y: 0.02 }, { x: -0.08, y: -0.2 }, { x: 0.32, y: 0.24 }];

export class RawprintWipeView {
  private readonly tf: Transform;
  private readonly sparkleTint: OverlayTint;
  private readonly tickTint: OverlayTint;
  private readonly sparkle: OverlayPart;
  private readonly tick: OverlayPart;
  private readonly tickT: Transform;
  private readonly stars: Star[] = [];
  private from = -Infinity;

  constructor(root: SceneObject, base: Material, private readonly style: OverlayStyle) {
    this.tf = root.getTransform();
    this.sparkleTint = new OverlayTint(tinted(base, style.cleanCyan));
    this.tickTint = new OverlayTint(tinted(base, style.cleanCyan));

    const W = VIEW.wipe;
    const burst = childOf(root, "WipeSparkle");
    const mesh = sprite(W.sparkleCm, W.sparkleCm, "sparkle");
    for (let k = 0; k < W.sparkles; k++) {
      // An even fan with a little irregularity, the same every time (golden-ratio steps).
      const g = (k * 0.618034) % 1;
      const a = (2 * Math.PI * (k + 0.55 * g)) / W.sparkles;
      const v = attachVisual(burst, "WipeSparkle_" + k, mesh, this.sparkleTint.mat);
      this.stars.push({
        t: v.getSceneObject().getTransform(),
        cos: Math.cos(a),
        sin: Math.sin(a),
        reach: 0.55 + 0.45 * ((k * 0.7548777) % 1),
        size: 0.4 + 0.6 * g,
        spin: (g - 0.5) * 0.9,
        x: 0,
        y: 0,
      });
    }

    const mark = childOf(root, "WipeCheck");
    const pen = new Sketch("face")
      .lit(circle(W.ringRadiusCm), W.ringLineCm, true)
      .lit(softCorners(TICK.map((p) => ({ x: p.x * W.checkCm, y: p.y * W.checkCm })), 0.18), W.checkLineCm);
    attachVisual(mark, "WipeCheckVisual", pen.mesh("check"), this.tickTint.mat);
    this.tickT = mark.getTransform();
    this.sparkle = new OverlayPart(burst);
    this.tick = new OverlayPart(mark);
  }

  /** Starts (or restarts) the burst at a wiped print and off its `marks`, lifted along its normal, facing the eye. */
  play(point: vec3, normal: vec3, marks: vec3[], eye: vec3, now: number): void {
    const at = point.add(unitOrUp(normal).uniformScale(VIEW.wipe.liftCm));
    const toEye = eye.sub(at);
    this.tf.setWorldPosition(toEye.length > 1e-3 ? at.add(toEye.normalize().uniformScale(2)) : at);
    const turn = facing(at, eye);
    this.tf.setWorldRotation(turn);
    const right = turn.multiplyVec3(vec3.right());
    const up = turn.multiplyVec3(vec3.up());
    for (let k = 0; k < this.stars.length; k++) {
      const off = marks.length > 0 ? marks[k % marks.length].sub(point) : vec3.zero();
      this.stars[k].x = off.dot(right);
      this.stars[k].y = off.dot(up);
    }
    this.from = now;
  }

  /** The stars fly out and fade; the tick pops up at once, holds, and fades. */
  render(now: number): void {
    const t = now - this.from;
    const S = TIMING.sparkleS;
    const C = TIMING.checkS;
    const bursting = t >= 0 && t < S;
    this.sparkle.show(bursting);
    if (bursting) {
      const W = VIEW.wipe;
      const u = t / S;
      const out = easeOut(u);
      for (let k = 0; k < this.stars.length; k++) {
        const s = this.stars[k];
        const r = W.startRadiusCm + (W.endRadiusCm - W.startRadiusCm) * s.reach * out;
        const size = s.size * (1 - clamp01((u - 0.35) / 0.65) * 0.8);
        s.t.setLocalPosition(new vec3(s.x + s.cos * r, s.y + s.sin * r, 0));
        s.t.setLocalRotation(quat.angleAxis(s.spin * (1 + u), vec3.forward()));
        s.t.setLocalScale(new vec3(size, size, 1));
      }
      this.sparkleTint.set(this.style.cleanCyan, 1 - clamp01((u - 0.55) / 0.45));
    }
    const ticking = t >= 0 && t < C;
    this.tick.show(ticking);
    if (ticking) {
      const size = 0.4 + 0.6 * overshoot(t / 0.32);
      this.tickT.setLocalScale(new vec3(size, size, 1));
      this.tickTint.set(this.style.cleanCyan, clamp01((C - t) / TIMING.checkFadeS));
    }
  }
}
