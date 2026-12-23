/**
 * RawprintHandMarksView — where the hand is (plain class, no @component).
 *
 * Owns:      the aim highlight (a 5 cm near-white ring it builds under AimHighlight, laid on
 *            the aimed surface while the aim is on a target) and the raw-hand mark it builds
 *            under RawHandMark: a 3 cm raw-pink ring at the first mark point (preview, 'ring')
 *            or a pool of 10 two-layer pink glows at the fingertips, each facing the head
 *            (device, 'glow'), shown only while the hands are raw; their material clones.
 * Inputs:    constructor args only (no @input) — aimHost = AimHighlight, rawHost =
 *            RawHandMark, camera = the scene camera (glows face it), base = the shared light
 *            material (only cloned, never written), style = the overlay's colour inputs (raw
 *            pink is read once, here). Constructed by RawprintOverlay.onAwake (own objects and
 *            clones only); render() runs every frame.
 * Must not:  hold rules state, disable AimHighlight or RawHandMark (it shows and hides only
 *            what it builds), or touch kitchen objects.
 */
import type { RulesSnapshot } from "./Core/RawprintRules";
import type { RawprintAim } from "./RawprintTouchSource";
import { ring, disc, tinted, attachVisual } from "./RawprintOverlayShapes";
import { OverlayPart, childOf, unitOrUp, upTo } from "./RawprintOverlayParts";
import type { OverlayStyle } from "./RawprintOverlayParts";
import { VIEW, DERIVED_COLORS } from "./RawprintSceneContracts";

const GLOW_POOL = 10;
const GLOW_OUTER_ALPHA = 0.35;
const GLOW_INNER_ALPHA = 0.5;
const GLOW_INNER_LIFT_CM = 0.02;

export class RawprintHandMarksView {
  private readonly camTf: Transform;
  private readonly aim: OverlayPart;
  private readonly aimTf: Transform;
  private readonly rawRing: OverlayPart;
  private readonly rawRingTf: Transform;
  private readonly glows: OverlayPart[] = [];
  private readonly glowTfs: Transform[] = [];

  constructor(aimHost: SceneObject, rawHost: SceneObject, camera: Camera, base: Material, style: OverlayStyle) {
    const pink = style.rawPink;

    const A = VIEW.aim;
    const ac = DERIVED_COLORS.aimHighlight;
    const aimVis = attachVisual(
      aimHost,
      "AimRing",
      ring(A.ringRadiusCm, A.lineCm),
      tinted(base, new vec4(ac[0], ac[1], ac[2], A.alpha))
    );

    const RH = VIEW.rawHand;
    const rawVis = attachVisual(
      rawHost,
      "RawHandRing",
      ring(RH.ringRadiusCm, RH.lineCm),
      tinted(base, new vec4(pink.x, pink.y, pink.z, RH.alpha))
    );
    const outerMat = tinted(base, new vec4(pink.x, pink.y, pink.z, GLOW_OUTER_ALPHA));
    const innerMat = tinted(base, new vec4(pink.x, pink.y, pink.z, GLOW_INNER_ALPHA));
    const outerMesh = disc(RH.glowRadiusCm);
    const innerMesh = disc(RH.glowRadiusCm / 2);
    for (let i = 0; i < GLOW_POOL; i++) {
      const g = childOf(rawHost, "RawHandGlow_" + i);
      const outer = attachVisual(g, "GlowOuter", outerMesh, outerMat);
      const inner = attachVisual(outer.getSceneObject(), "GlowInner", innerMesh, innerMat);
      inner.getSceneObject().getTransform().setLocalPosition(new vec3(0, GLOW_INNER_LIFT_CM, 0));
      this.glows.push(new OverlayPart(g));
      this.glowTfs.push(g.getTransform());
    }

    this.camTf = camera.getTransform();
    this.aim = new OverlayPart(aimVis);
    this.aimTf = aimVis.getSceneObject().getTransform();
    this.rawRing = new OverlayPart(rawVis);
    this.rawRingTf = rawVis.getSceneObject().getTransform();
  }

  /** Draws the aim highlight, then the raw-hand mark, for one frame. */
  render(s: RulesSnapshot, aim: RawprintAim, pts: vec3[], style: "ring" | "glow"): void {
    this.renderAim(aim);
    this.renderRawHand(s, aim, pts, style);
  }

  private renderAim(aim: RawprintAim): void {
    const p = aim ? aim.point : null;
    const on = !!p && aim.targetId != null;
    if (on && p) {
      const n = unitOrUp(aim.normal);
      this.aimTf.setWorldPosition(p.add(n.uniformScale(VIEW.aim.liftCm)));
      this.aimTf.setWorldRotation(upTo(n));
    }
    this.aim.show(on);
  }

  private renderRawHand(s: RulesSnapshot, aim: RawprintAim, pts: vec3[], style: "ring" | "glow"): void {
    const raw = s.hand === "raw";
    const count = pts ? pts.length : 0;

    const ringOn = raw && style === "ring" && count > 0 && !!pts[0];
    if (ringOn) {
      const n = unitOrUp(aim ? aim.normal : null);
      this.rawRingTf.setWorldPosition(pts[0].add(n.uniformScale(VIEW.rawHand.liftCm)));
      this.rawRingTf.setWorldRotation(upTo(n));
    }
    this.rawRing.show(ringOn);

    const glows = this.glows;
    const glowCount = raw && style === "glow" ? Math.min(count, glows.length) : 0;
    if (glowCount > 0) {
      const cam = this.camTf.getWorldPosition();
      for (let i = 0; i < glowCount; i++) {
        const p = pts[i];
        const tf = this.glowTfs[i];
        tf.setWorldPosition(p);
        const toCam = cam.sub(p);
        const len = toCam.length;
        tf.setWorldRotation(len > 1e-4 ? upTo(toCam.uniformScale(1 / len)) : quat.quatIdentity());
        glows[i].show(true);
      }
    }
    for (let i = glowCount; i < glows.length; i++) glows[i].show(false);
  }
}
