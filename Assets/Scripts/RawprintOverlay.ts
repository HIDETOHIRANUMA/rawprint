/**
 * RawprintOverlay — the passive LIGHT view of the Rawprint kitchen overlay.
 *
 * Owns:      the raw-zone frame, the salad ring and the mark on the Kitchen clear card (the visuals
 *            it builds under RawZoneFrame, SaladRing and KitchenClearCard, with their tinted
 *            clones), the placement of the three zone roots and of the signs in them
 *            (RawprintSigns), and the plain views it builds in onAwake and drives from render():
 *            RawprintWashRingView, RawprintWipeView, RawprintHandMarksView, RawprintPrintsView,
 *            RawprintPathView and RawprintEdgeArrowView. It draws the rules snapshot every frame
 *            and reports wash-ring and print touches as RawprintTouchEvents.
 * Inputs:    rawPink, cleanCyan, readyGreen, warningAmber (colours), dimOpacity, rawPrintOpacity,
 *            camera, printMaterial (the one textured light material; its texture is set here to
 *            RawprintMarks.png), and the authored part roots rawZone / rawZoneFrame, washZone /
 *            washRing, saladZone / saladRing, prints, dottedPath, edgeArrow / edgeArrowShape /
 *            edgeArrowLabel, rawHandMark, aimHighlight, wipeFx (all wired by the bootstrap).
 * Must not:  hold rules state (it draws only the snapshot it is handed); reference kitchen
 *            objects (only its own parts, touch events and the aim/hand points it is
 *            given); edit UI modules, or disable a zone root or the edgeArrow root (they
 *            host UI modules; it shows and hides only what it creates); call into another
 *            ScriptComponent from onAwake (wash-ring subscriptions wait for OnStart).
 */
import type { RulesSnapshot, SetupSlot, Print } from "./Core/RawprintRules";
import type { RawprintTouchEvent, RawprintAim } from "./RawprintTouchSource";
import { Sketch, attachVisual, circle, roundRect, softCorners, sprite, tinted } from "./RawprintOverlayShapes";
import type { Pt } from "./RawprintOverlayShapes";
import { OverlayPart, OverlayTint, breath, childOf, overshoot } from "./RawprintOverlayParts";
import { RawprintPrintsView } from "./RawprintPrintsView";
import { RawprintPathView } from "./RawprintPathView";
import { RawprintEdgeArrowView } from "./RawprintEdgeArrowView";
import { RawprintWashRingView } from "./RawprintWashRingView";
import { RawprintWipeView } from "./RawprintWipeView";
import { RawprintHandMarksView } from "./RawprintHandMarksView";
import { placeCard, placeRawLabel, placeSaladLabel, placeSinkSign } from "./RawprintSigns";
import { OVERLAY_PART_NAMES, TIMING, VIEW } from "./RawprintSceneContracts";

const MARKS_TEXTURE = requireAsset("../Textures/RawprintMarks.png") as Texture;
/** Longest frame step handed to the off-view badge's ease (s). */
const MAX_DT_S = 0.1;
/** The clean fingerprint over the card's title. */
const CARD_MARK_CM = { width: 6.4, height: 8.6, y: 13 };
const CARD_POP_S = 0.5;

/** The outlines this component draws itself. */
interface OwnParts {
  frame: OverlayPart;
  frameTint: OverlayTint;
  salad: OverlayPart;
  saladT: Transform;
  saladTint: OverlayTint;
  cardT: Transform;
  cardMark: OverlayPart;
  cardMarkT: Transform;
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
  dimOpacity: number = 0.55;

  @input
  @widget(new SliderWidget(0.2, 1, 0.05))
  @hint("Prints while hands are raw: there if you look, quiet if you cook")
  rawPrintOpacity: number = 0.8;

  @input
  camera!: Camera;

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
  private own!: OwnParts;
  private views!: OverlayViews;
  private lastNow = -1;
  private cardFrom = -1;

  onAwake(): void {
    const missing = this.missingInputs();
    if (missing.length > 0) {
      print("RawprintOverlay: not ready, @input not wired: " + missing.join(", ") + " (the overlay stays dark).");
      return;
    }
    // One light for everything: a clone of the textured unlit material, showing the marks atlas.
    const light = this.printMaterial.clone();
    light.mainPass.baseTex = MARKS_TEXTURE;
    const emit = (e: RawprintTouchEvent) => this.emit(e);

    this.own = this.buildOwnParts(light);
    this.views = {
      wash: new RawprintWashRingView(this.washRing, light, this, emit),
      wipe: new RawprintWipeView(this.wipeFx, light, this),
      hands: new RawprintHandMarksView(this.aimHighlight, this.rawHandMark, light, this),
      prints: new RawprintPrintsView(this.prints, light, this, emit),
      path: new RawprintPathView(this.dottedPath, light, this),
      arrow: new RawprintEdgeArrowView(this.edgeArrow, this.edgeArrowShape, this.edgeArrowLabel, this.camera, light, this),
    };
    this.createEvent("OnStartEvent").bind(() => this.views.wash.start());
    this.createEvent("OnDestroyEvent").bind(() => this.views.wash.release());
    this.ready = true;
  }

  /** Main sets this once; touches that arrive before it is set are dropped. */
  setTouchListener(listener: (e: RawprintTouchEvent) => void): void {
    this.listener = listener;
  }

  /** Moves a zone root to its anchor and stands its sign where the user can read it. */
  placeZone(slot: SetupSlot, anchor: vec3): void {
    if (!this.ready || !anchor) return;
    const eye = this.eye();
    if (slot === "rawZone") {
      this.rawZone.getTransform().setWorldPosition(anchor);
      placeRawLabel(partOf(this.rawZone, OVERLAY_PART_NAMES.rawZoneLabel), anchor);
    } else if (slot === "washSpot") {
      this.washZone.getTransform().setWorldPosition(anchor);
      placeSinkSign(partOf(this.washZone, OVERLAY_PART_NAMES.countTag), anchor, eye);
      this.views.wash.setPlaced();
    } else {
      this.saladZone.getTransform().setWorldPosition(anchor);
      placeSaladLabel(partOf(this.saladZone, OVERLAY_PART_NAMES.saladRingLabel), anchor, eye);
    }
  }

  /** Draws one rules snapshot. Called by Main every frame. */
  render(s: RulesSnapshot, aim: RawprintAim, tips: vec3[], now: number): void {
    if (!this.ready || !s) return;
    const dt = this.lastNow < 0 ? 0 : Math.min(MAX_DT_S, Math.max(0, now - this.lastNow));
    this.lastNow = now;
    const eye = this.eye();
    const V = this.views;
    this.renderOwnParts(s, now);
    V.wash.render(s, now);
    V.prints.sync(s.prints, s.wipe, eye, now);
    if (s.path.visible) V.path.show(s.path.points, s.path.drawFraction, s.path.alpha, eye);
    else V.path.hide();
    V.arrow.update(this.arrowTarget(s), now, dt);
    V.hands.render(s.hand, s.wash.progress, aim, tips, eye, now);
    V.wipe.render(now);
  }

  /** Starts (or restarts) the burst and the tick where a print was wiped. */
  playWipe(print: Print, now: number): void {
    if (!this.ready) return;
    const at = this.views.prints.getWorldPosition(print.id) || new vec3(print.point.x, print.point.y, print.point.z);
    const marks = print.marks.map((m) => new vec3(m.point.x, m.point.y, m.point.z));
    this.views.wipe.play(at, new vec3(print.normal.x, print.normal.y, print.normal.z), marks, this.eye(), now);
  }

  /** Stands the Kitchen clear card in front of the user. */
  placeClearCard(): void {
    if (this.ready) placeCard(partOf(this.washZone, OVERLAY_PART_NAMES.kitchenClearCard), this.camera.getTransform());
  }

  // ---- build ------------------------------------------------------------------------

  private buildOwnParts(light: Material): OwnParts {
    const Z = VIEW.rawZone;
    const x = Z.widthCm / 2;
    const y = Z.depthCm / 2;
    const pen = new Sketch("flat").lit(roundRect(Z.widthCm, Z.depthCm, Z.cornerRadiusCm), Z.lineCm, true);
    for (let k = 0; k < 4; k++) {
      const sx = k === 0 || k === 3 ? -1 : 1;
      const sy = k < 2 ? 1 : -1;
      const bracket: Pt[] = [{ x: sx * (x - Z.cornerCm), y: sy * y }, { x: sx * x, y: sy * y }, { x: sx * x, y: sy * (y - Z.cornerCm) }];
      pen.lit(softCorners(bracket, Z.cornerRadiusCm), Z.cornerLineCm);
    }
    const frameTint = new OverlayTint(tinted(light, this.rawPink));
    const frame = attachVisual(this.rawZoneFrame, "RawZoneFrameVisual", pen.mesh("rawZone"), frameTint.mat);

    const S = VIEW.saladRing;
    const ringPen = new Sketch("flat").lit(circle(S.radiusCm), S.lineCm, true);
    const inner = S.radiusCm + S.lineCm / 2 + S.tickGapCm;
    for (let k = 0; k < S.tickCount; k++) {
      const a = (2 * Math.PI * k) / S.tickCount;
      const dir = { x: Math.sin(a), y: Math.cos(a) };
      ringPen.line([{ x: dir.x * inner, y: dir.y * inner }, { x: dir.x * (inner + S.tickLengthCm), y: dir.y * (inner + S.tickLengthCm) }], S.tickCm);
    }
    const saladTint = new OverlayTint(tinted(light, this.readyGreen));
    const salad = attachVisual(this.saladRing, "SaladRingVisual", ringPen.mesh("saladRing"), saladTint.mat);

    const card = partOf(this.washZone, OVERLAY_PART_NAMES.kitchenClearCard);
    const markHost = childOf(card, "KitchenClearMark");
    markHost.getTransform().setLocalPosition(new vec3(0, CARD_MARK_CM.y, 0));
    const markMat = tinted(light, this.cleanCyan);
    markMat.mainPass.depthTest = false;
    const span = VIEW.print.spanOfCell;
    const mark = attachVisual(markHost, "KitchenClearMarkVisual", sprite(CARD_MARK_CM.width / span, CARD_MARK_CM.height / span, "tipLoop"), markMat);
    mark.setRenderOrder(50); // with the card's words, after the kitchen
    return {
      frame: new OverlayPart(frame),
      frameTint,
      salad: new OverlayPart(salad),
      saladT: this.saladRing.getTransform(),
      saladTint,
      cardT: card.getTransform(),
      cardMark: new OverlayPart(mark),
      cardMarkT: markHost.getTransform(),
    };
  }

  private missingInputs(): string[] {
    const refs: [string, unknown][] = [
      ["camera", this.camera],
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

  private eye(): vec3 {
    return this.camera.getTransform().getWorldPosition();
  }

  // ---- per frame --------------------------------------------------------------------

  private renderOwnParts(s: RulesSnapshot, now: number): void {
    const P = this.own;
    P.frame.show(s.setup.rawZone);
    if (s.setup.rawZone) P.frameTint.set(this.rawPink, s.cooking ? this.dimOpacity : 1);

    const state = s.saladRing;
    P.salad.show(state !== "hidden");
    if (state === "green") {
      P.saladTint.set(this.readyGreen, s.cooking ? this.dimOpacity : 1);
      P.saladT.setLocalScale(vec3.one());
    } else if (state !== "hidden") {
      // Raw hands are close: the ring beats in amber, a little wider on every beat.
      const beat = state === "amber" ? breath(now, TIMING.warnPeriodS) : 0;
      const size = 1 + VIEW.saladRing.warnGrow * beat;
      P.saladTint.set(state === "amber" ? this.warningAmber : this.rawPink, state === "amber" ? 0.75 + 0.25 * beat : 1);
      P.saladT.setLocalScale(new vec3(size, 1, size));
    }

    P.cardMark.show(s.card.visible);
    if (!s.card.visible) {
      this.cardFrom = -1;
    } else {
      if (this.cardFrom < 0) this.cardFrom = now;
      const size = Math.max(0.02, overshoot((now - this.cardFrom) / CARD_POP_S));
      P.cardMarkT.setLocalScale(new vec3(size, size, 1));
      const grow = 0.88 + 0.12 * overshoot((now - this.cardFrom) / (CARD_POP_S * 0.7));
      P.cardT.setLocalScale(new vec3(grow, grow, grow));
    }
  }

  /** What the off-view badge points at: the middle of the nearest unseen print's marks. */
  private arrowTarget(s: RulesSnapshot): vec3 | null {
    const t: Print | null = s.arrow.visible ? s.arrow.target : null;
    if (!t) return null;
    return this.views.prints.getWorldPosition(t.id) || new vec3(t.point.x, t.point.y, t.point.z);
  }
}

/** The authored child `name` of a zone root; the root itself when the scene lacks it. */
function partOf(root: SceneObject, name: string): SceneObject {
  for (let i = 0; i < root.getChildrenCount(); i++) if (root.getChild(i).name === name) return root.getChild(i);
  print("RawprintOverlay: no '" + name + "' under " + root.name);
  return root;
}
