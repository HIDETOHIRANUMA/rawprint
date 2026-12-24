/**
 * RawprintHandMarksView — where the hand is (plain class, no @component).
 *
 * Owns:      the aim ring (small, laid on the aimed surface while the aim is on a kitchen thing:
 *            near-white with clean hands, raw pink with raw ones) and the raw glow: a pool of soft
 *            pink lights, one at each fingertip the touch source reports, facing the eye, while the
 *            hands are raw; it fades as the wash goes on and ends in a cyan flash; their material
 *            clones.
 * Inputs:    constructor args only (no @input) — aimHost = AimHighlight, glowHost = RawHandMark,
 *            base = the overlay's textured light material (only cloned, never written), style = the
 *            overlay's colour inputs. Constructed by RawprintOverlay.onAwake (own objects and clones
 *            only); render() runs every frame.
 * Must not:  hold rules state, disable AimHighlight or RawHandMark (it shows and hides only
 *            what it builds), or touch kitchen objects.
 */
import type { HandState } from "./Core/RawprintRules";
import type { RawprintAim } from "./RawprintTouchSource";
import { Sketch, attachVisual, circle, sprite, tinted } from "./RawprintOverlayShapes";
import { OverlayPart, OverlayTint, clamp01, easeOut, facing, unitOrUp, upTo } from "./RawprintOverlayParts";
import type { OverlayStyle } from "./RawprintOverlayParts";
import { BRIEF_COLORS, VIEW } from "./RawprintSceneContracts";

/** Five fingertips of two hands. */
const GLOW_POOL = 10;
/** The glow swells up when the hands turn raw; clean hands flash once (s). */
const GLOW_IN_S = 0.35;
const CLEAN_FLASH_S = 1.1;
/** What is left of the glow just before the wash is done. */
const WASHED_LEVEL = 0.15;

export class RawprintHandMarksView {
  private readonly aim: OverlayPart;
  private readonly aimT: Transform;
  private readonly aimTint: OverlayTint;
  private readonly aimColor: vec4;
  private readonly glows: { part: OverlayPart; t: Transform }[] = [];
  private readonly glowTint: OverlayTint;
  private lastHand: HandState = "clean";
  private turnedAt = -Infinity;

  constructor(aimHost: SceneObject, glowHost: SceneObject, base: Material, private readonly style: OverlayStyle) {
    const A = VIEW.aim;
    const c = BRIEF_COLORS.neutralText;
    this.aimColor = new vec4(c[0], c[1], c[2], 1);
    this.aimTint = new OverlayTint(tinted(base, this.aimColor));
    const ring = attachVisual(aimHost, "AimRing", new Sketch("flat").lit(circle(A.ringRadiusCm, 48), A.lineCm, true).mesh("aim"), this.aimTint.mat);
    this.aim = new OverlayPart(ring);
    this.aimT = ring.getSceneObject().getTransform();

    this.glowTint = new OverlayTint(tinted(base, style.rawPink));
    const size = 2 * VIEW.rawHand.glowRadiusCm;
    const mesh = sprite(size, size, "glow");
    for (let i = 0; i < GLOW_POOL; i++) {
      const g = attachVisual(glowHost, "RawHandGlow_" + i, mesh, this.glowTint.mat);
      this.glows.push({ part: new OverlayPart(g), t: g.getSceneObject().getTransform() });
    }
  }

  /** Draws the aim ring and the raw glow for one frame; `washed` is the wash's progress (0..1). */
  render(hand: HandState, washed: number, aim: RawprintAim, tips: vec3[], eye: vec3, now: number): void {
    if (hand !== this.lastHand) {
      this.lastHand = hand;
      this.turnedAt = now;
    }
    const raw = hand === "raw";
    const p = aim.point;
    const onThing = p !== null && aim.targetId !== null;
    if (onThing && p) {
      const n = unitOrUp(aim.normal);
      this.aimT.setWorldPosition(p.add(n.uniformScale(VIEW.aim.liftCm)));
      this.aimT.setWorldRotation(upTo(n));
      this.aimTint.set(raw ? this.style.rawPink : this.aimColor, VIEW.aim.alpha);
    }
    this.aim.show(onThing);

    const since = now - this.turnedAt;
    const level = raw ? easeOut(since / GLOW_IN_S) * (1 - (1 - WASHED_LEVEL) * clamp01(washed)) : 1 - clamp01(since / CLEAN_FLASH_S);
    const count = level > 0 ? Math.min(tips.length, this.glows.length) : 0;
    this.glowTint.set(raw ? this.style.rawPink : this.style.cleanCyan, VIEW.rawHand.alpha * level);
    for (let i = 0; i < this.glows.length; i++) {
      const g = this.glows[i];
      g.part.show(i < count);
      if (i >= count) continue;
      const toEye = eye.sub(tips[i]);
      const len = toEye.length;
      g.t.setWorldPosition(len > 1e-3 ? tips[i].add(toEye.uniformScale(VIEW.rawHand.liftCm / len)) : tips[i]);
      g.t.setWorldRotation(facing(tips[i], eye));
    }
  }
}
