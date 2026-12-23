/**
 * RawprintWipeView — the wipe effect at a wiped print (plain class, no @component).
 *
 * Owns:      the WipeFx part's pose while it plays; the sparkle (8 cyan dots that spread and
 *            fade for 0.4 s) and the check (a cyan ring and check mark that hold for 1 s and
 *            fade over its last 0.3 s) it builds under WipeFx; their two material clones; and
 *            the play clock (getTime()).
 * Inputs:    constructor args only (no @input) — root = WipeFx, base = the shared light
 *            material (only cloned, never written), style = the overlay's live colour inputs.
 *            Constructed by RawprintOverlay.onAwake (own objects and clones only); play() runs
 *            on a printWiped event, render() every frame.
 * Must not:  hold rules state, disable the WipeFx root (it shows and hides only what it
 *            builds), or touch kitchen objects.
 */
import type { Vec3 } from "./Core/RawprintRules";
import { ring, dots, check, tinted, attachVisual } from "./RawprintOverlayShapes";
import { OverlayPart, OverlayTint, childOf, unitOrUp, upTo } from "./RawprintOverlayParts";
import type { OverlayStyle } from "./RawprintOverlayParts";
import { VIEW, TIMING } from "./RawprintSceneContracts";

const ORIGIN: Vec3 = { x: 0, y: 0, z: 0 };
/** The sparkle fades from 1 to this alpha while it spreads. */
const SPARKLE_END_ALPHA = 0.3;

export class RawprintWipeView {
  private readonly tf: Transform;
  private readonly style: OverlayStyle;
  private readonly sparkleTint: OverlayTint;
  private readonly checkTint: OverlayTint;
  private readonly sparkle: OverlayPart;
  private readonly check: OverlayPart;
  private readonly dotTfs: Transform[] = [];
  private readonly cos: number[] = [];
  private readonly sin: number[] = [];
  private active = false;
  private start = 0;

  constructor(root: SceneObject, base: Material, style: OverlayStyle) {
    this.tf = root.getTransform();
    this.style = style;
    this.sparkleTint = new OverlayTint(tinted(base, style.cleanCyan));
    this.checkTint = new OverlayTint(tinted(base, style.cleanCyan));

    const WP = VIEW.wipe;
    const sparkleRoot = childOf(root, "WipeSparkle");
    const dotMesh = dots([ORIGIN], WP.sparkleDotCm);
    for (let k = 0; k < WP.sparkleDots; k++) {
      const a = (2 * Math.PI * k) / WP.sparkleDots;
      const d = childOf(sparkleRoot, "WipeSparkleDot_" + k);
      attachVisual(d, "WipeSparkleDotVisual", dotMesh, this.sparkleTint.mat);
      this.dotTfs.push(d.getTransform());
      this.cos.push(Math.cos(a));
      this.sin.push(Math.sin(a));
    }

    const checkRoot = childOf(root, "WipeCheck");
    attachVisual(checkRoot, "WipeCheckRing", ring(WP.checkRingRadiusCm, WP.checkRingLineCm), this.checkTint.mat);
    // check() is a face shape (XY, +Z normal): lay it flat in XZ with its top toward -Z.
    const face = childOf(checkRoot, "WipeCheckFace");
    face.getTransform().setLocalRotation(quat.angleAxis(-Math.PI / 2, vec3.right()));
    attachVisual(face, "WipeCheckMark", check(WP.checkCm, WP.checkLineCm), this.checkTint.mat);

    this.sparkle = new OverlayPart(sparkleRoot);
    this.check = new OverlayPart(checkRoot);
  }

  /** Starts (or restarts) the sparkle + check at a wiped print, lifted along its normal. */
  play(point: vec3, normal: vec3): void {
    const n = unitOrUp(normal);
    this.tf.setWorldPosition(point.add(n.uniformScale(VIEW.wipe.liftCm)));
    this.tf.setWorldRotation(upTo(n));
    this.start = getTime();
    this.active = true;
  }

  /** Sparkle spreads and fades for sparkleS, then the check ring holds and fades out. */
  render(): void {
    if (!this.active) return;
    const S = TIMING.sparkleS;
    const C = TIMING.checkRingS;
    const F = TIMING.checkFadeS;
    const t = getTime() - this.start;
    if (t < S) {
      const u = t > 0 ? t / S : 0;
      const ease = 1 - (1 - u) * (1 - u);
      const W = VIEW.wipe;
      const r = W.sparkleStartRadiusCm + (W.sparkleEndRadiusCm - W.sparkleStartRadiusCm) * ease;
      for (let k = 0; k < this.dotTfs.length; k++) {
        this.dotTfs[k].setLocalPosition(new vec3(this.cos[k] * r, 0, this.sin[k] * r));
      }
      this.sparkleTint.set(this.style.cleanCyan, 1 - (1 - SPARKLE_END_ALPHA) * u);
      this.sparkle.show(true);
      this.check.show(false);
    } else if (t < S + C) {
      const left = S + C - t;
      this.checkTint.set(this.style.cleanCyan, left < F ? left / F : 1);
      this.sparkle.show(false);
      this.check.show(true);
    } else {
      this.sparkle.show(false);
      this.check.show(false);
      this.active = false;
    }
  }
}
