/**
 * RawprintOverlay — the passive LIGHT view of the Rawprint kitchen overlay.
 *
 * Owns:      the raw-zone frame and the salad ring (the visuals it builds under RawZoneFrame
 *            and SaladRing, and their tinted clones), the placement of the three zone roots,
 *            the render clock, and the plain views it builds in onAwake and drives from
 *            render(): RawprintWashRingView (wash ring, its ticks and its Interactable),
 *            RawprintWipeView (wipe sparkle + check), RawprintHandMarksView (aim highlight +
 *            raw-hand mark), RawprintPrintsView, RawprintPathView and RawprintEdgeArrowView.
 *            It draws the rules snapshot every frame and reports wash-ring and print touches
 *            as RawprintTouchEvents.
 * Inputs:    rawPink, cleanCyan, readyGreen, warningAmber (colours), dimOpacity,
 *            rawPrintOpacity, camera, lightMaterial, printMaterial, and the authored part
 *            roots rawZone / rawZoneFrame, washZone / washRing, saladZone / saladRing,
 *            prints, dottedPath, edgeArrow / edgeArrowShape / edgeArrowLabel, rawHandMark,
 *            aimHighlight, wipeFx (all wired by the bootstrap).
 * Must not:  hold rules state (it draws only the snapshot it is handed); reference kitchen
 *            objects (only its own parts, touch events and the aim/hand points it is
 *            given); edit UI modules, or disable a zone root or the edgeArrow root (they
 *            host UI modules; it shows and hides only what it creates); call into another
 *            ScriptComponent from onAwake (wash-ring subscriptions wait for OnStart).
 */
import type { RulesSnapshot, SetupSlot, Print } from "./Core/RawprintRules";
import type { RawprintTouchEvent, RawprintAim } from "./RawprintTouchSource";
import { ring, frame, tinted, attachVisual } from "./RawprintOverlayShapes";
import { OverlayPart, OverlayTint } from "./RawprintOverlayParts";
import { RawprintPrintsView } from "./RawprintPrintsView";
import { RawprintPathView } from "./RawprintPathView";
import { RawprintEdgeArrowView } from "./RawprintEdgeArrowView";
import { RawprintWashRingView } from "./RawprintWashRingView";
import { RawprintWipeView } from "./RawprintWipeView";
import { RawprintHandMarksView } from "./RawprintHandMarksView";
import { VIEW, DERIVED_COLORS } from "./RawprintSceneContracts";

/** Longest frame step handed to the arrow ease (s). */
const MAX_DT_S = 0.1;

/** The two zone outlines this component draws itself. */
interface ZoneParts {
  rawZoneTf: Transform;
  washZoneTf: Transform;
  saladZoneTf: Transform;
  frame: OverlayPart;
  frameTint: OverlayTint;
  salad: OverlayPart;
  saladTint: OverlayTint;
}

interface OverlayViews {
  wash: RawprintWashRingView;
  wipe: RawprintWipeView;
  hands: RawprintHandMarksView;
  prints: RawprintPrintsView;
  path: RawprintPathView;
  arrow: RawprintEdgeArrowView;
}

@component
export class RawprintOverlay extends BaseScriptComponent {
  @input
  @widget(new ColorWidget())
  rawPink: vec4 = new vec4(1.0, 0.3098, 0.5451, 1.0);

  @input
  @widget(new ColorWidget())
  cleanCyan: vec4 = new vec4(0.2471, 0.8784, 1.0, 1.0);

  @input
  @widget(new ColorWidget())
  readyGreen: vec4 = new vec4(0.3569, 0.8784, 0.5412, 1.0);

  @input
  @widget(new ColorWidget())
  warningAmber: vec4 = new vec4(1.0, 0.702, 0.251, 1.0);

  @input
  @widget(new SliderWidget(0.1, 1, 0.05))
  dimOpacity: number = 0.4;

  @input
  @widget(new SliderWidget(0.2, 1, 0.05))
  @hint("Prints while hands are raw; the brief allows 0.6 if prints vanish on the counter")
  rawPrintOpacity: number = 0.4;

  @input
  camera!: Camera;

  @input
  lightMaterial!: Material;

  @input
  printMaterial!: Material;

  @input
  rawZone!: SceneObject;

  @input
  rawZoneFrame!: SceneObject;

  @input
  washZone!: SceneObject;

  @input
  washRing!: SceneObject;

  @input
  saladZone!: SceneObject;

  @input
  saladRing!: SceneObject;

  @input
  prints!: SceneObject;

  @input
  dottedPath!: SceneObject;

  @input
  edgeArrow!: SceneObject;

  @input
  edgeArrowShape!: SceneObject;

  @input
  edgeArrowLabel!: SceneObject;

  @input
  rawHandMark!: SceneObject;

  @input
  aimHighlight!: SceneObject;

  @input
  wipeFx!: SceneObject;

  private ready = false;
  private listener: ((e: RawprintTouchEvent) => void) | null = null;
  private zones!: ZoneParts;
  private views!: OverlayViews;
  private clock = { hasLast: false, lastNow: 0 };

  onAwake(): void {
    const missing = this.missingInputs();
    if (missing.length > 0) {
      print("RawprintOverlay: not ready, @input not wired: " + missing.join(", ") + " (the overlay stays dark).");
      return;
    }
    const base = this.lightMaterial;
    const emit = (e: RawprintTouchEvent) => this.emit(e);

    // Own objects and own material clones only; the views below do the same for their parts.
    const frameTint = new OverlayTint(tinted(base, this.rawPink));
    const saladTint = new OverlayTint(tinted(base, this.readyGreen));
    const RZ = VIEW.rawZone;
    const frameVis = attachVisual(
      this.rawZoneFrame,
      "RawZoneFrameVisual",
      frame(RZ.widthCm, RZ.depthCm, RZ.lineCm, RZ.cornerCm),
      frameTint.mat
    );
    const wash = new RawprintWashRingView(this.washRing, base, this, emit);
    const SR = VIEW.saladRing;
    const saladVis = attachVisual(this.saladRing, "SaladRingVisual", ring(SR.radiusCm, SR.lineCm), saladTint.mat);
    const hands = new RawprintHandMarksView(this.aimHighlight, this.rawHandMark, this.camera, base, this);
    const wipe = new RawprintWipeView(this.wipeFx, base, this);

    const rim = DERIVED_COLORS.printRim;
    this.views = {
      wash,
      wipe,
      hands,
      prints: new RawprintPrintsView(
        this.prints,
        tinted(this.printMaterial, this.rawPink),
        tinted(base, new vec4(rim[0], rim[1], rim[2], 1)),
        emit
      ),
      path: new RawprintPathView(this.dottedPath, tinted(base, this.rawPink)),
      // A dedicated clone: the arrow view turns its depth test off (it floats about 1 m out).
      arrow: new RawprintEdgeArrowView(
        this.edgeArrow,
        this.edgeArrowShape,
        this.edgeArrowLabel,
        this.camera,
        tinted(base, this.rawPink)
      ),
    };
    this.zones = {
      rawZoneTf: this.rawZone.getTransform(),
      washZoneTf: this.washZone.getTransform(),
      saladZoneTf: this.saladZone.getTransform(),
      frame: new OverlayPart(frameVis),
      frameTint,
      salad: new OverlayPart(saladVis),
      saladTint,
    };
    this.createEvent("OnStartEvent").bind(() => this.views.wash.start());
    this.createEvent("OnDestroyEvent").bind(() => this.views.wash.release());
    this.ready = true;
  }

  /** Main sets this once; touches that arrive before it is set are dropped. */
  setTouchListener(listener: (e: RawprintTouchEvent) => void): void {
    this.listener = listener;
  }

  /** Moves a zone root to its anchor; visibility comes from render(). */
  placeZone(slot: SetupSlot, anchor: vec3): void {
    if (!this.ready || !anchor) return;
    const Z = this.zones;
    if (slot === "rawZone") {
      Z.rawZoneTf.setWorldPosition(anchor);
    } else if (slot === "washSpot") {
      Z.washZoneTf.setWorldPosition(anchor);
      this.views.wash.setPlaced();
    } else if (slot === "bowl") {
      Z.saladZoneTf.setWorldPosition(anchor);
    }
  }

  /** Draws one rules snapshot. Called by Main every frame. */
  render(s: RulesSnapshot, aim: RawprintAim, markPoints: vec3[], markStyle: "ring" | "glow", now: number): void {
    if (!this.ready || !s) return;
    const clk = this.clock;
    let dt = clk.hasLast ? now - clk.lastNow : 0;
    dt = dt < 0 ? 0 : dt > MAX_DT_S ? MAX_DT_S : dt;
    clk.hasLast = true;
    clk.lastNow = now;

    const V = this.views;
    this.renderZones(s, now);
    V.prints.sync(s.prints, s.printsBright ? 1 : this.rawPrintOpacity, now);
    if (s.path.visible) V.path.show(s.path.points, s.path.drawFraction, s.path.alpha);
    else V.path.hide();
    this.renderArrow(s, dt);
    V.hands.render(s, aim, markPoints, markStyle);
    V.wipe.render();
  }

  /** Starts (or restarts) the wipe sparkle + check at a wiped print. */
  playWipe(point: vec3, normal: vec3): void {
    if (!this.ready || !point) return;
    this.views.wipe.play(point, normal);
  }

  // ---- build ------------------------------------------------------------------------

  private missingInputs(): string[] {
    const refs: [string, unknown][] = [
      ["camera", this.camera],
      ["lightMaterial", this.lightMaterial],
      ["printMaterial", this.printMaterial],
      ["rawZone", this.rawZone],
      ["rawZoneFrame", this.rawZoneFrame],
      ["washZone", this.washZone],
      ["washRing", this.washRing],
      ["saladZone", this.saladZone],
      ["saladRing", this.saladRing],
      ["prints", this.prints],
      ["dottedPath", this.dottedPath],
      ["edgeArrow", this.edgeArrow],
      ["edgeArrowShape", this.edgeArrowShape],
      ["edgeArrowLabel", this.edgeArrowLabel],
      ["rawHandMark", this.rawHandMark],
      ["aimHighlight", this.aimHighlight],
      ["wipeFx", this.wipeFx],
    ];
    const out: string[] = [];
    for (let i = 0; i < refs.length; i++) {
      if (!refs[i][1] || isNull(refs[i][1])) out.push(refs[i][0]);
    }
    return out;
  }

  private emit(e: RawprintTouchEvent): void {
    if (this.listener) this.listener(e);
  }

  // ---- per frame --------------------------------------------------------------------

  private renderZones(s: RulesSnapshot, now: number): void {
    const Z = this.zones;
    const dim = this.dimOpacity;

    const rawOn = s.setup.rawZone;
    Z.frame.show(rawOn);
    if (rawOn) Z.frameTint.set(this.rawPink, s.cooking ? dim : 1);

    this.views.wash.render(s, now);

    const sr = s.saladRing;
    const saladOn = s.setup.bowl && sr !== "hidden";
    Z.salad.show(saladOn);
    if (saladOn) {
      if (sr === "green") Z.saladTint.set(this.readyGreen, s.cooking ? dim : 1);
      else if (sr === "amber") Z.saladTint.set(this.warningAmber, 1);
      else Z.saladTint.set(this.rawPink, 1);
    }
  }

  private renderArrow(s: RulesSnapshot, dt: number): void {
    let target: vec3 | null = null;
    const t: Print | null = s.arrow.visible ? s.arrow.target : null;
    if (t) target = this.views.prints.getWorldPosition(t.id) ?? new vec3(t.point.x, t.point.y, t.point.z);
    this.views.arrow.update(target, dt);
  }
}
