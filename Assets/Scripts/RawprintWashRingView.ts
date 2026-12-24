/**
 * RawprintWashRingView — the wash ring over the sink (plain class, no @component).
 *
 * Owns:      one own root "WashRingVisuals" under the WashRing part (aim fill, thin closed line,
 *            20 round segments, one per second, so one switch shows the set); its material clones;
 *            the wash-ring Interactable (the one already on WashRing, else a new one over a flat
 *            cylinder collider, collider first); the trigger / hover subscriptions on it; and the
 *            ring's per-frame look: a slow pink pulse while the hands are raw, segments filling in
 *            cyan while they are held over the sink, the flash when the wash is done, a quiet thin
 *            line the rest of the time. It reports ring touches as RawprintTouchEvents.
 * Inputs:    constructor args only (no @input) — host = WashRing (child of WashZone), base = the
 *            overlay's textured light material (only cloned, never written), style = the overlay's
 *            live colour / opacity inputs, onTouch = the touch sink. Constructed by
 *            RawprintOverlay.onAwake (own objects, components and clones only); start() runs
 *            from the overlay's OnStart, release() from its OnDestroy, render() every frame.
 * Must not:  hold rules state (it draws only the snapshot it is handed); subscribe before
 *            start() (the Interactable may not have initialised in onAwake); disable WashRing
 *            or WashZone (they host UI modules); touch kitchen objects.
 */
import type { RulesSnapshot } from "./Core/RawprintRules";
import type { RawprintTouchEvent } from "./RawprintTouchSource";
import { Sketch, arcLine, attachVisual, circle, tinted } from "./RawprintOverlayShapes";
import { OverlayPart, OverlayTint, breath, childOf, easeOut } from "./RawprintOverlayParts";
import type { OverlayStyle } from "./RawprintOverlayParts";
import { RAWPRINT_TARGETS, VIEW, TIMING } from "./RawprintSceneContracts";
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import type { InteractorEvent } from "InteractionKit.lspkg/Core/Interactor/InteractorEvent";

/** What a segment shows: still to go, the second under way, done. */
type Fill = "ahead" | "now" | "done";

export class RawprintWashRingView {
  private readonly hostTf: Transform;
  private readonly lineTint: OverlayTint;
  private readonly discTint: OverlayTint;
  private readonly tints: Record<Fill, OverlayTint>;
  private readonly wash: OverlayPart;
  private readonly disc: OverlayPart;
  private readonly segmentsPart: OverlayPart;
  private readonly segments: { rmv: RenderMeshVisual; fill: Fill }[] = [];

  private interactable: Interactable | null;
  private readonly unsubs: (() => void)[] = [];
  private started = false;
  private placed = false;
  private itOn = true;
  private hovered = false;
  private lastCompleted = -1;
  private flashFrom = -Infinity;

  constructor(
    private readonly host: SceneObject,
    base: Material,
    private readonly style: OverlayStyle,
    private readonly onTouch: (e: RawprintTouchEvent) => void
  ) {
    this.hostTf = host.getTransform();
    const cyan = style.cleanCyan;
    const own = (): OverlayTint => new OverlayTint(tinted(base, cyan));
    this.lineTint = own();
    this.discTint = own();
    this.tints = { ahead: own(), now: own(), done: own() };

    const W = VIEW.washRing;
    const root = childOf(host, "WashRingVisuals");
    const disc = attachVisual(root, "WashRingFill", new Sketch("flat").disc({ x: 0, y: 0 }, W.lineRadiusCm).mesh("disc"), this.discTint.mat);
    attachVisual(root, "WashRingLine", new Sketch("flat").lit(circle(W.lineRadiusCm), W.lineCm, true).mesh("line"), this.lineTint.mat);
    const segments = childOf(root, "WashRingSegments");
    const step = (2 * Math.PI) / W.segments;
    const half = step / 2 - (W.gapCm + W.segmentCm) / 2 / W.radiusCm; // round ends stick out by half a width
    for (let i = 0; i < W.segments; i++) {
      // The first one starts at the far side; they fill clockwise.
      const mid = (i + 0.5) * step;
      const mesh = new Sketch("flat").lit(arcLine(W.radiusCm, mid - half, mid + half, 6), W.segmentCm).mesh("segment");
      this.segments.push({ rmv: attachVisual(segments, "WashSegment_" + i, mesh, this.tints.ahead.mat), fill: "ahead" });
    }
    this.wash = new OverlayPart(root);
    this.disc = new OverlayPart(disc);
    this.segmentsPart = new OverlayPart(segments);
    this.interactable = this.findOrCreateInteractable();
  }

  /** OnStart: subscribe to the ring's trigger and hover events; off until setPlaced(). */
  start(): void {
    this.started = true;
    const it = this.interactable;
    if (!it || isNull(it)) return;
    if (!it.onTriggerStart || !it.onHoverEnter) {
      print("RawprintOverlay: the wash ring Interactable has not initialised; wash-ring touch is off.");
      this.interactable = null;
      return;
    }
    this.unsubs.push(
      it.onTriggerStart.add((e: InteractorEvent) => this.ringTouch(e, "begin")),
      it.onTriggerUpdate.add((e: InteractorEvent) => this.ringTouch(e, "update")),
      it.onTriggerEnd.add((e: InteractorEvent) => this.ringTouch(e, "end")),
      it.onTriggerEndOutside.add((e: InteractorEvent) => this.ringTouch(e, "end")),
      it.onTriggerCanceled.add((e: InteractorEvent) => this.ringTouch(e, "end")),
      it.onHoverEnter.add((e: InteractorEvent) => {
        if (e.target === it) this.hovered = true;
      }),
      it.onHoverExit.add((e: InteractorEvent) => {
        if (e.target === it) this.hovered = false;
      })
    );
    // Off until setPlaced(); Main's OnStart may already have placed it.
    it.enabled = this.placed;
    this.itOn = this.placed;
    if (!this.placed) this.hovered = false;
  }

  /** OnDestroy: drop every subscription start() made. */
  release(): void {
    for (let i = 0; i < this.unsubs.length; i++) this.unsubs[i]();
    this.unsubs.length = 0;
  }

  /** The wash spot is placed: the ring becomes touchable (once started). */
  setPlaced(): void {
    this.placed = true;
    this.setInteractable(true);
  }

  /** Draws the ring for one snapshot. */
  render(s: RulesSnapshot, now: number): void {
    const done = s.wash.completed;
    if (this.lastCompleted >= 0 && done > this.lastCompleted) this.flashFrom = now;
    this.lastCompleted = done;

    const on = s.setup.washSpot;
    this.wash.show(on);
    this.setInteractable(this.placed && on);
    if (!on) return;

    const st = this.style;
    const W = VIEW.washRing;
    const sinceDone = now - this.flashFrom;
    const flashing = sinceDone >= 0 && sinceDone < TIMING.washFlashS;
    const washing = s.wash.holding || s.wash.seconds > 0;
    const raw = s.cooking && s.hand === "raw";

    // Which colour, and how loud: the ring speaks up only when there is something to wash.
    const col = raw && !washing && !flashing ? st.rawPink : st.cleanCyan;
    const beat = TIMING.pulseMinAlpha + (TIMING.pulseMaxAlpha - TIMING.pulseMinAlpha) * breath(now, TIMING.pulsePeriodS);
    const fade = flashing ? 1 - easeOut(sinceDone / TIMING.washFlashS) : 0;
    const quiet = s.cooking && !raw && !washing;
    this.segmentsPart.show(!quiet || flashing);
    this.lineTint.set(col, this.hovered || washing || flashing ? 1 : raw ? beat : s.cooking ? st.dimOpacity : 1);
    this.disc.show(this.hovered && !quiet);
    if (this.hovered && !quiet) this.discTint.set(col, W.discAlpha);

    const n = this.segments.length;
    const run = s.wash.progress * n;
    const full = flashing ? n : Math.floor(run + 1e-6);
    const part = run - Math.floor(run + 1e-6);
    this.tints.ahead.set(col, washing ? W.unlitAlpha : raw ? beat : 1);
    this.tints.now.set(col, W.unlitAlpha + (1 - W.unlitAlpha) * Math.max(0, part));
    this.tints.done.set(st.cleanCyan, flashing ? fade : 1);
    for (let i = 0; i < n; i++) {
      const slot = this.segments[i];
      const fill: Fill = i < full ? "done" : washing && i === full ? "now" : "ahead";
      if (slot.fill !== fill) {
        slot.fill = fill;
        slot.rmv.mainMaterial = this.tints[fill].mat;
      }
    }
  }

  // ---- touch --------------------------------------------------------------------------

  /** The Interactable already on the host, or a new one over a flat cylinder collider. */
  private findOrCreateInteractable(): Interactable | null {
    const host = this.host;
    const found = host.getComponent(Interactable.getTypeName()) as Interactable | null;
    if (found && !isNull(found)) return found;
    const W = VIEW.washRing;
    const collider = host.createComponent("Physics.ColliderComponent") as ColliderComponent;
    const cyl = Shape.createCylinderShape();
    cyl.radius = W.hitRadiusCm;
    cyl.length = W.hitLengthCm;
    cyl.axis = Axis.Y;
    collider.shape = cyl;
    return host.createComponent(Interactable.getTypeName()) as Interactable;
  }

  private ringTouch(e: InteractorEvent, phase: RawprintTouchEvent["phase"]): void {
    const it = this.interactable;
    if (!it || e.target !== it) return;
    this.onTouch({
      targetId: RAWPRINT_TARGETS.washRing,
      phase,
      point: this.ringPoint(e, it),
      normal: new vec3(0, 1, 0),
      anchor: null,
    });
  }

  /** The ring hit, else the interactor ray on the ring's horizontal plane, else the ring centre. */
  private ringPoint(e: InteractorEvent, it: Interactable): vec3 {
    const ringPos = this.hostTf.getWorldPosition();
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
  private setInteractable(on: boolean): void {
    if (!this.started || !this.interactable || this.itOn === on) return;
    this.itOn = on;
    this.interactable.enabled = on;
    if (!on) this.hovered = false;
  }
}
