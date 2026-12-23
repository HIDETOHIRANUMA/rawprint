/**
 * RawprintOverlay — the passive LIGHT view of the Rawprint kitchen overlay.
 *
 * Owns:      the light visuals it builds under its own part roots (raw-zone frame; wash
 *            ring with 20 progress ticks and an aim fill; salad ring; aim highlight;
 *            raw-hand mark; wipe sparkle + check), the material clones that tint them,
 *            the wash-ring Interactable, and the print / dotted-path / edge-arrow views.
 *            It places the zone roots at their anchors, draws the rules snapshot every
 *            frame, and reports wash-ring and print touches as RawprintTouchEvents.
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
 * size reason: one render pass over one snapshot drives every light part through one
 *            per-material colour cache and one clock; splitting the file would scatter
 *            that shared frame state for no reuse.
 */
import type { RulesSnapshot, SetupSlot, Vec3, Print } from "./Core/RawprintRules";
import type { RawprintTouchEvent, RawprintAim } from "./RawprintTouchSource";
import { ring, disc, frame, ticks, dots, check, tinted, attachVisual } from "./RawprintOverlayShapes";
import { RawprintPrintsView } from "./RawprintPrintsView";
import { RawprintPathView } from "./RawprintPathView";
import { RawprintEdgeArrowView } from "./RawprintEdgeArrowView";
import { RAWPRINT_TARGETS, VIEW, TIMING, DERIVED_COLORS } from "./RawprintSceneContracts";
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import type { InteractorEvent } from "InteractionKit.lspkg/Core/Interactor/InteractorEvent";

const UP = vec3.up();
const RIGHT = vec3.right();
/** Turns a flat (+Y normal) shape upside down; rotationFromTo(up, n) degenerates at n = -Y. */
const FLIP_UP = quat.angleAxis(Math.PI, RIGHT);
const ORIGIN: Vec3 = { x: 0, y: 0, z: 0 };
const GLOW_POOL = 10;
const GLOW_OUTER_ALPHA = 0.35;
const GLOW_INNER_ALPHA = 0.5;
const GLOW_INNER_LIFT_CM = 0.02;
const WASH_FLASH_S = 0.8;
const SPARKLE_END_ALPHA = 0.3;
const MAX_DT_S = 0.1;

/** Anything with an enabled switch: a RenderMeshVisual or a SceneObject this file created. */
interface Switchable {
  enabled: boolean;
}

/** One show/hide switch that writes the engine flag only when it changes. Starts hidden. */
class OverlayPart {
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
class OverlayTint {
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

interface OverlayMats {
  frame: OverlayTint;
  /** Wash ring band; the unfilled ticks share this material. */
  ring: OverlayTint;
  disc: OverlayTint;
  salad: OverlayTint;
  sparkle: OverlayTint;
  check: OverlayTint;
  tickFilled: Material;
}

interface TickSlot {
  rmv: RenderMeshVisual;
  filled: boolean;
}

interface OverlayParts {
  rawZoneTf: Transform;
  washZoneTf: Transform;
  saladZoneTf: Transform;
  washRingTf: Transform;
  camTf: Transform;
  frame: OverlayPart;
  wash: OverlayPart;
  disc: OverlayPart;
  ticks: TickSlot[];
  salad: OverlayPart;
  aim: OverlayPart;
  aimTf: Transform;
  rawRing: OverlayPart;
  rawRingTf: Transform;
  glows: OverlayPart[];
  glowTfs: Transform[];
}

interface WashTouch {
  interactable: Interactable | null;
  unsubs: (() => void)[];
  started: boolean;
  placed: boolean;
  itOn: boolean;
  hovered: boolean;
  lastCompleted: number;
  flashUntil: number;
}

interface WipeFx {
  tf: Transform;
  sparkle: OverlayPart;
  check: OverlayPart;
  dotTfs: Transform[];
  cos: number[];
  sin: number[];
  active: boolean;
  start: number;
}

interface OverlayViews {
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
  private mats!: OverlayMats;
  private parts!: OverlayParts;
  private fx!: WipeFx;
  private views!: OverlayViews;
  private wash: WashTouch = {
    interactable: null,
    unsubs: [],
    started: false,
    placed: false,
    itOn: true,
    hovered: false,
    lastCompleted: -1,
    flashUntil: -1,
  };
  private clock = { hasLast: false, lastNow: 0 };

  onAwake(): void {
    const missing = this.missingInputs();
    if (missing.length > 0) {
      print("RawprintOverlay: not ready, @input not wired: " + missing.join(", ") + " (the overlay stays dark).");
      return;
    }
    this.mats = this.buildMats();
    this.parts = this.buildParts();
    this.fx = this.buildWipe();
    const rim = DERIVED_COLORS.printRim;
    this.views = {
      prints: new RawprintPrintsView(
        this.prints,
        tinted(this.printMaterial, this.rawPink),
        tinted(this.lightMaterial, new vec4(rim[0], rim[1], rim[2], 1)),
        (e) => this.emit(e)
      ),
      path: new RawprintPathView(this.dottedPath, tinted(this.lightMaterial, this.rawPink)),
      arrow: new RawprintEdgeArrowView(
        this.edgeArrow,
        this.edgeArrowShape,
        this.edgeArrowLabel,
        this.camera,
        tinted(this.lightMaterial, this.rawPink)
      ),
    };
    this.wash.interactable = this.ringInteractable();
    this.createEvent("OnStartEvent").bind(() => this.handleStart());
    this.createEvent("OnDestroyEvent").bind(() => this.handleDestroy());
    this.ready = true;
  }

  /** Main sets this once; touches that arrive before it is set are dropped. */
  setTouchListener(listener: (e: RawprintTouchEvent) => void): void {
    this.listener = listener;
  }

  /** Moves a zone root to its anchor; visibility comes from render(). */
  placeZone(slot: SetupSlot, anchor: vec3): void {
    if (!this.ready || !anchor) return;
    const P = this.parts;
    if (slot === "rawZone") {
      P.rawZoneTf.setWorldPosition(anchor);
    } else if (slot === "washSpot") {
      P.washZoneTf.setWorldPosition(anchor);
      this.wash.placed = true;
      this.setRingInteractable(true);
    } else if (slot === "bowl") {
      P.saladZoneTf.setWorldPosition(anchor);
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

    this.renderZones(s, now);
    this.views.prints.sync(s.prints, s.printsBright ? 1 : this.rawPrintOpacity, now);
    if (s.path.visible) this.views.path.show(s.path.points, s.path.drawFraction, s.path.alpha);
    else this.views.path.hide();
    this.renderArrow(s, dt);
    this.renderAim(aim);
    this.renderRawHand(s, aim, markPoints, markStyle);
    this.renderWipe();
  }

  /** Starts (or restarts) the wipe sparkle + check at a wiped print. */
  playWipe(point: vec3, normal: vec3): void {
    if (!this.ready || !point) return;
    const n = unitOrUp(normal);
    const fx = this.fx;
    fx.tf.setWorldPosition(point.add(n.uniformScale(VIEW.wipe.liftCm)));
    fx.tf.setWorldRotation(upTo(n));
    fx.start = getTime();
    fx.active = true;
  }

  // ---- build: own objects and own material clones only --------------------------------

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

  private buildMats(): OverlayMats {
    const base = this.lightMaterial;
    const cyan = this.cleanCyan;
    return {
      frame: new OverlayTint(tinted(base, this.rawPink)),
      ring: new OverlayTint(tinted(base, cyan)),
      disc: new OverlayTint(tinted(base, cyan)),
      salad: new OverlayTint(tinted(base, this.readyGreen)),
      sparkle: new OverlayTint(tinted(base, cyan)),
      check: new OverlayTint(tinted(base, cyan)),
      tickFilled: tinted(base, new vec4(cyan.x, cyan.y, cyan.z, 1)),
    };
  }

  private buildParts(): OverlayParts {
    const M = this.mats;
    const base = this.lightMaterial;
    const pink = this.rawPink;

    const RZ = VIEW.rawZone;
    const frameVis = attachVisual(
      this.rawZoneFrame,
      "RawZoneFrameVisual",
      frame(RZ.widthCm, RZ.depthCm, RZ.lineCm, RZ.cornerCm),
      M.frame.mat
    );

    // Wash ring: one own root (fill, band, ticks) so one switch shows the set; the
    // Interactable and its collider stay on washRing itself.
    const WR = VIEW.washRing;
    const washRoot = this.child(this.washRing, "WashRingVisuals");
    const fillVis = attachVisual(washRoot, "WashRingFill", disc(WR.radiusCm), M.disc.mat);
    attachVisual(washRoot, "WashRingBand", ring(WR.radiusCm, WR.lineCm), M.ring.mat);
    const tickOuter = WR.radiusCm - WR.lineCm / 2;
    const tickMesh = ticks(1, tickOuter - WR.tickLengthCm, tickOuter, WR.tickWidthCm);
    const tickSlots: TickSlot[] = [];
    for (let i = 0; i < WR.tickCount; i++) {
      // Tick i points along (sin theta, 0, -cos theta), theta = 2 pi i / count:
      // tick 0 at the far side, filling clockwise.
      const holder = this.child(washRoot, "WashTick_" + i);
      holder.getTransform().setLocalRotation(quat.angleAxis(-(2 * Math.PI * i) / WR.tickCount, UP));
      tickSlots.push({ rmv: attachVisual(holder, "WashTickVisual", tickMesh, M.ring.mat), filled: false });
    }

    const SR = VIEW.saladRing;
    const saladVis = attachVisual(this.saladRing, "SaladRingVisual", ring(SR.radiusCm, SR.lineCm), M.salad.mat);

    const A = VIEW.aim;
    const ac = DERIVED_COLORS.aimHighlight;
    const aimVis = attachVisual(
      this.aimHighlight,
      "AimRing",
      ring(A.ringRadiusCm, A.lineCm),
      tinted(base, new vec4(ac[0], ac[1], ac[2], A.alpha))
    );

    const RH = VIEW.rawHand;
    const rawVis = attachVisual(
      this.rawHandMark,
      "RawHandRing",
      ring(RH.ringRadiusCm, RH.lineCm),
      tinted(base, new vec4(pink.x, pink.y, pink.z, RH.alpha))
    );
    const outerMat = tinted(base, new vec4(pink.x, pink.y, pink.z, GLOW_OUTER_ALPHA));
    const innerMat = tinted(base, new vec4(pink.x, pink.y, pink.z, GLOW_INNER_ALPHA));
    const outerMesh = disc(RH.glowRadiusCm);
    const innerMesh = disc(RH.glowRadiusCm / 2);
    const glows: OverlayPart[] = [];
    const glowTfs: Transform[] = [];
    for (let i = 0; i < GLOW_POOL; i++) {
      const g = this.child(this.rawHandMark, "RawHandGlow_" + i);
      const outer = attachVisual(g, "GlowOuter", outerMesh, outerMat);
      const inner = attachVisual(outer.getSceneObject(), "GlowInner", innerMesh, innerMat);
      inner.getSceneObject().getTransform().setLocalPosition(new vec3(0, GLOW_INNER_LIFT_CM, 0));
      glows.push(new OverlayPart(g));
      glowTfs.push(g.getTransform());
    }

    return {
      rawZoneTf: this.rawZone.getTransform(),
      washZoneTf: this.washZone.getTransform(),
      saladZoneTf: this.saladZone.getTransform(),
      washRingTf: this.washRing.getTransform(),
      camTf: this.camera.getTransform(),
      frame: new OverlayPart(frameVis),
      wash: new OverlayPart(washRoot),
      disc: new OverlayPart(fillVis),
      ticks: tickSlots,
      salad: new OverlayPart(saladVis),
      aim: new OverlayPart(aimVis),
      aimTf: aimVis.getSceneObject().getTransform(),
      rawRing: new OverlayPart(rawVis),
      rawRingTf: rawVis.getSceneObject().getTransform(),
      glows,
      glowTfs,
    };
  }

  private buildWipe(): WipeFx {
    const WP = VIEW.wipe;
    const sparkleRoot = this.child(this.wipeFx, "WipeSparkle");
    const dotMesh = dots([ORIGIN], WP.sparkleDotCm);
    const dotTfs: Transform[] = [];
    const cos: number[] = [];
    const sin: number[] = [];
    for (let k = 0; k < WP.sparkleDots; k++) {
      const a = (2 * Math.PI * k) / WP.sparkleDots;
      const d = this.child(sparkleRoot, "WipeSparkleDot_" + k);
      attachVisual(d, "WipeSparkleDotVisual", dotMesh, this.mats.sparkle.mat);
      dotTfs.push(d.getTransform());
      cos.push(Math.cos(a));
      sin.push(Math.sin(a));
    }

    const checkRoot = this.child(this.wipeFx, "WipeCheck");
    attachVisual(checkRoot, "WipeCheckRing", ring(WP.checkRingRadiusCm, WP.checkRingLineCm), this.mats.check.mat);
    // check() is a face shape (XY, +Z normal): lay it flat in XZ with its top toward -Z.
    const face = this.child(checkRoot, "WipeCheckFace");
    face.getTransform().setLocalRotation(quat.angleAxis(-Math.PI / 2, RIGHT));
    attachVisual(face, "WipeCheckMark", check(WP.checkCm, WP.checkLineCm), this.mats.check.mat);

    return {
      tf: this.wipeFx.getTransform(),
      sparkle: new OverlayPart(sparkleRoot),
      check: new OverlayPart(checkRoot),
      dotTfs,
      cos,
      sin,
      active: false,
      start: 0,
    };
  }

  /** The Interactable already on washRing, or a new one over a flat cylinder collider. */
  private ringInteractable(): Interactable | null {
    const host = this.washRing;
    const found = host.getComponent(Interactable.getTypeName()) as Interactable | null;
    if (found && !isNull(found)) return found;
    const WR = VIEW.washRing;
    const collider = host.createComponent("Physics.ColliderComponent") as ColliderComponent;
    const cyl = Shape.createCylinderShape();
    cyl.radius = WR.hitRadiusCm;
    cyl.length = WR.hitLengthCm;
    cyl.axis = Axis.Y;
    collider.shape = cyl;
    return host.createComponent(Interactable.getTypeName()) as Interactable;
  }

  private child(parent: SceneObject, name: string): SceneObject {
    const o = global.scene.createSceneObject(name);
    o.setParent(parent);
    return o;
  }

  // ---- wash-ring touch: subscribed in OnStart, released on destroy ------------------

  private handleStart(): void {
    const w = this.wash;
    w.started = true;
    const it = w.interactable;
    if (!it || isNull(it)) return;
    if (!it.onTriggerStart || !it.onHoverEnter) {
      print("RawprintOverlay: the wash ring Interactable has not initialised; wash-ring touch is off.");
      w.interactable = null;
      return;
    }
    w.unsubs.push(
      it.onTriggerStart.add((e: InteractorEvent) => this.ringTouch(e, "begin")),
      it.onTriggerUpdate.add((e: InteractorEvent) => this.ringTouch(e, "update")),
      it.onTriggerEnd.add((e: InteractorEvent) => this.ringTouch(e, "end")),
      it.onTriggerEndOutside.add((e: InteractorEvent) => this.ringTouch(e, "end")),
      it.onTriggerCanceled.add((e: InteractorEvent) => this.ringTouch(e, "end")),
      it.onHoverEnter.add((e: InteractorEvent) => {
        if (e.target === it) this.wash.hovered = true;
      }),
      it.onHoverExit.add((e: InteractorEvent) => {
        if (e.target === it) this.wash.hovered = false;
      })
    );
    // Off until placeZone('washSpot'); Main's OnStart may already have placed it.
    it.enabled = w.placed;
    w.itOn = w.placed;
    if (!w.placed) w.hovered = false;
  }

  private handleDestroy(): void {
    const u = this.wash.unsubs;
    for (let i = 0; i < u.length; i++) u[i]();
    u.length = 0;
  }

  private ringTouch(e: InteractorEvent, phase: RawprintTouchEvent["phase"]): void {
    const it = this.wash.interactable;
    if (!it || e.target !== it) return;
    this.emit({
      targetId: RAWPRINT_TARGETS.washRing,
      phase,
      point: this.ringPoint(e, it),
      normal: new vec3(0, 1, 0),
      anchor: null,
    });
  }

  /** The ring hit, else the interactor ray on the ring's horizontal plane, else the ring centre. */
  private ringPoint(e: InteractorEvent, it: Interactable): vec3 {
    const ringPos = this.parts.washRingTf.getWorldPosition();
    const src = e.interactor;
    if (src) {
      const info = src.targetHitInfo;
      if (info && info.interactable === it && info.hit) {
        const p = info.hit.position;
        return new vec3(p.x, p.y, p.z);
      }
      const o = src.startPoint;
      const d = src.direction;
      if (o && d && Math.abs(d.y) > 1e-6) {
        const t = (ringPos.y - o.y) / d.y;
        if (t > 0) return new vec3(o.x + d.x * t, ringPos.y, o.z + d.z * t);
      }
    }
    return new vec3(ringPos.x, ringPos.y, ringPos.z);
  }

  /** The ring is touchable only once placed and while it is shown. */
  private setRingInteractable(on: boolean): void {
    const w = this.wash;
    if (!w.started || !w.interactable || w.itOn === on) return;
    w.itOn = on;
    w.interactable.enabled = on;
    if (!on) w.hovered = false;
  }

  private emit(e: RawprintTouchEvent): void {
    if (this.listener) this.listener(e);
  }

  // ---- per frame --------------------------------------------------------------------

  private renderZones(s: RulesSnapshot, now: number): void {
    const P = this.parts;
    const M = this.mats;
    const w = this.wash;
    const dim = this.dimOpacity;

    const rawOn = s.setup.rawZone;
    P.frame.show(rawOn);
    if (rawOn) M.frame.set(this.rawPink, s.cooking ? dim : 1);

    // A completed wash flashes the full cyan ring for WASH_FLASH_S.
    const done = s.wash.completed;
    if (w.lastCompleted < 0 || done < w.lastCompleted) {
      w.lastCompleted = done;
    } else if (done > w.lastCompleted) {
      w.lastCompleted = done;
      w.flashUntil = now + WASH_FLASH_S;
    }
    const flashing = now < w.flashUntil && now >= w.flashUntil - WASH_FLASH_S;

    const washOn = s.setup.washSpot;
    P.wash.show(washOn);
    this.setRingInteractable(w.placed && washOn);
    if (washOn) {
      let col = this.cleanCyan;
      let a = 1;
      if (!flashing && s.cooking) {
        if (s.hand === "raw") {
          col = this.rawPink;
          a = this.pulse(now);
        } else {
          a = dim;
        }
      }
      if (w.hovered) a = 1;
      M.ring.set(col, a);
      P.disc.show(w.hovered);
      if (w.hovered) M.disc.set(col, VIEW.washRing.discFillAlpha);

      const n = P.ticks.length;
      let filled = flashing ? n : Math.floor(s.wash.progress * n + 1e-6);
      filled = filled < 0 ? 0 : filled > n ? n : filled;
      for (let i = 0; i < n; i++) {
        const slot = P.ticks[i];
        const f = i < filled;
        if (slot.filled !== f) {
          slot.filled = f;
          slot.rmv.mainMaterial = f ? M.tickFilled : M.ring.mat;
        }
      }
    }

    const sr = s.saladRing;
    const saladOn = s.setup.bowl && sr !== "hidden";
    P.salad.show(saladOn);
    if (saladOn) {
      if (sr === "green") M.salad.set(this.readyGreen, s.cooking ? dim : 1);
      else if (sr === "amber") M.salad.set(this.warningAmber, 1);
      else M.salad.set(this.rawPink, 1);
    }
  }

  private renderArrow(s: RulesSnapshot, dt: number): void {
    let target: vec3 | null = null;
    const t: Print | null = s.arrow.visible ? s.arrow.target : null;
    if (t) target = this.views.prints.getWorldPosition(t.id) ?? new vec3(t.point.x, t.point.y, t.point.z);
    this.views.arrow.update(target, dt);
  }

  private renderAim(aim: RawprintAim): void {
    const P = this.parts;
    const p = aim ? aim.point : null;
    const on = !!p && aim.targetId != null;
    if (on && p) {
      const n = unitOrUp(aim.normal);
      P.aimTf.setWorldPosition(p.add(n.uniformScale(VIEW.aim.liftCm)));
      P.aimTf.setWorldRotation(upTo(n));
    }
    P.aim.show(on);
  }

  private renderRawHand(s: RulesSnapshot, aim: RawprintAim, pts: vec3[], style: "ring" | "glow"): void {
    const P = this.parts;
    const raw = s.hand === "raw";
    const count = pts ? pts.length : 0;

    const ringOn = raw && style === "ring" && count > 0 && !!pts[0];
    if (ringOn) {
      const n = unitOrUp(aim ? aim.normal : null);
      P.rawRingTf.setWorldPosition(pts[0].add(n.uniformScale(VIEW.rawHand.liftCm)));
      P.rawRingTf.setWorldRotation(upTo(n));
    }
    P.rawRing.show(ringOn);

    const glowCount = raw && style === "glow" ? Math.min(count, P.glows.length) : 0;
    if (glowCount > 0) {
      const cam = P.camTf.getWorldPosition();
      for (let i = 0; i < glowCount; i++) {
        const p = pts[i];
        const tf = P.glowTfs[i];
        tf.setWorldPosition(p);
        const toCam = cam.sub(p);
        const len = toCam.length;
        tf.setWorldRotation(len > 1e-4 ? upTo(toCam.uniformScale(1 / len)) : quat.quatIdentity());
        P.glows[i].show(true);
      }
    }
    for (let i = glowCount; i < P.glows.length; i++) P.glows[i].show(false);
  }

  /** Sparkle spreads and fades for sparkleS, then the check ring holds and fades out. */
  private renderWipe(): void {
    const fx = this.fx;
    if (!fx.active) return;
    const S = TIMING.sparkleS;
    const C = TIMING.checkRingS;
    const F = TIMING.checkFadeS;
    const t = getTime() - fx.start;
    if (t < S) {
      const u = t > 0 ? t / S : 0;
      const ease = 1 - (1 - u) * (1 - u);
      const W = VIEW.wipe;
      const r = W.sparkleStartRadiusCm + (W.sparkleEndRadiusCm - W.sparkleStartRadiusCm) * ease;
      for (let k = 0; k < fx.dotTfs.length; k++) {
        fx.dotTfs[k].setLocalPosition(new vec3(fx.cos[k] * r, 0, fx.sin[k] * r));
      }
      this.mats.sparkle.set(this.cleanCyan, 1 - (1 - SPARKLE_END_ALPHA) * u);
      fx.sparkle.show(true);
      fx.check.show(false);
    } else if (t < S + C) {
      const left = S + C - t;
      this.mats.check.set(this.cleanCyan, left < F ? left / F : 1);
      fx.sparkle.show(false);
      fx.check.show(true);
    } else {
      fx.sparkle.show(false);
      fx.check.show(false);
      fx.active = false;
    }
  }

  private pulse(now: number): number {
    const T = TIMING;
    const wave = 0.5 - 0.5 * Math.cos((2 * Math.PI * now) / T.pulsePeriodS);
    return T.pulseMinAlpha + (T.pulseMaxAlpha - T.pulseMinAlpha) * wave;
  }
}

/** n normalised, or world up when n is missing or zero. */
function unitOrUp(n: vec3 | null): vec3 {
  if (!n) return UP;
  const len = n.length;
  return len > 1e-6 ? n.uniformScale(1 / len) : UP;
}

/** Rotation that lays a flat (+Y normal) shape onto unit normal n. */
function upTo(n: vec3): quat {
  return n.y < -0.9999 ? FLIP_UP : quat.rotationFromTo(UP, n);
}
