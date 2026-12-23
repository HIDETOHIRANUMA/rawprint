/**
 * RawprintWashRingView — the wash ring over the sink (plain class, no @component).
 *
 * Owns:      one own root "WashRingVisuals" under the WashRing part (aim fill disc, band, 20
 *            progress ticks, so one switch shows the set); its three material clones (band and
 *            unfilled ticks, fill, filled ticks); the wash-ring Interactable (the one already on
 *            WashRing, else a new one over a flat cylinder collider, collider first); the
 *            trigger / hover subscriptions on it; and the ring's per-frame look: the 0.8 s
 *            completion flash, the raw-pink pulse, the cooking dim, the hover fill and the tick
 *            fill. It reports ring touches as RawprintTouchEvents through onTouch.
 * Inputs:    constructor args only (no @input) — host = WashRing (child of WashZone), base =
 *            the shared light material (only cloned, never written), style = the overlay's live
 *            colour / opacity inputs, onTouch = the touch sink. Constructed by
 *            RawprintOverlay.onAwake (own objects, components and clones only); start() runs
 *            from the overlay's OnStart, release() from its OnDestroy, render() every frame.
 * Must not:  hold rules state (it draws only the snapshot it is handed); subscribe before
 *            start() (the Interactable may not have initialised in onAwake); disable WashRing
 *            or WashZone (they host UI modules); touch kitchen objects.
 */
import type { RulesSnapshot } from "./Core/RawprintRules";
import type { RawprintTouchEvent } from "./RawprintTouchSource";
import { ring, disc, ticks, tinted, attachVisual } from "./RawprintOverlayShapes";
import { OverlayPart, OverlayTint, childOf } from "./RawprintOverlayParts";
import type { OverlayStyle } from "./RawprintOverlayParts";
import { RAWPRINT_TARGETS, VIEW, TIMING } from "./RawprintSceneContracts";
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import type { InteractorEvent } from "InteractionKit.lspkg/Core/Interactor/InteractorEvent";

/** A completed wash flashes the full cyan ring for this long (s). */
const WASH_FLASH_S = 0.8;

interface TickSlot {
  rmv: RenderMeshVisual;
  filled: boolean;
}

export class RawprintWashRingView {
  private readonly host: SceneObject;
  private readonly hostTf: Transform;
  private readonly style: OverlayStyle;
  private readonly onTouch: (e: RawprintTouchEvent) => void;
  /** Wash ring band; the unfilled ticks share this material. */
  private readonly ringTint: OverlayTint;
  private readonly discTint: OverlayTint;
  private readonly tickFilled: Material;
  private readonly wash: OverlayPart;
  private readonly disc: OverlayPart;
  private readonly ticks: TickSlot[] = [];

  private interactable: Interactable | null;
  private readonly unsubs: (() => void)[] = [];
  private started = false;
  private placed = false;
  private itOn = true;
  private hovered = false;
  private lastCompleted = -1;
  private flashUntil = -1;

  constructor(host: SceneObject, base: Material, style: OverlayStyle, onTouch: (e: RawprintTouchEvent) => void) {
    this.host = host;
    this.hostTf = host.getTransform();
    this.style = style;
    this.onTouch = onTouch;
    const cyan = style.cleanCyan;
    this.ringTint = new OverlayTint(tinted(base, cyan));
    this.discTint = new OverlayTint(tinted(base, cyan));
    this.tickFilled = tinted(base, new vec4(cyan.x, cyan.y, cyan.z, 1));

    // One own root (fill, band, ticks) so one switch shows the set; the Interactable and
    // its collider stay on the host itself.
    const WR = VIEW.washRing;
    const washRoot = childOf(host, "WashRingVisuals");
    const fillVis = attachVisual(washRoot, "WashRingFill", disc(WR.radiusCm), this.discTint.mat);
    attachVisual(washRoot, "WashRingBand", ring(WR.radiusCm, WR.lineCm), this.ringTint.mat);
    const tickOuter = WR.radiusCm - WR.lineCm / 2;
    const tickMesh = ticks(1, tickOuter - WR.tickLengthCm, tickOuter, WR.tickWidthCm);
    for (let i = 0; i < WR.tickCount; i++) {
      // Tick i points along (sin theta, 0, -cos theta), theta = 2 pi i / count:
      // tick 0 at the far side, filling clockwise.
      const holder = childOf(washRoot, "WashTick_" + i);
      holder.getTransform().setLocalRotation(quat.angleAxis(-(2 * Math.PI * i) / WR.tickCount, vec3.up()));
      this.ticks.push({ rmv: attachVisual(holder, "WashTickVisual", tickMesh, this.ringTint.mat), filled: false });
    }
    this.wash = new OverlayPart(washRoot);
    this.disc = new OverlayPart(fillVis);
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
    const u = this.unsubs;
    for (let i = 0; i < u.length; i++) u[i]();
    u.length = 0;
  }

  /** The wash spot is placed: the ring becomes touchable (once started). */
  setPlaced(): void {
    this.placed = true;
    this.setInteractable(true);
  }

  /** Draws the ring for one snapshot: flash, pulse, dim, hover fill and ticks. */
  render(s: RulesSnapshot, now: number): void {
    const st = this.style;
    const dim = st.dimOpacity;

    // A completed wash flashes the full cyan ring for WASH_FLASH_S.
    const done = s.wash.completed;
    if (this.lastCompleted < 0 || done < this.lastCompleted) {
      this.lastCompleted = done;
    } else if (done > this.lastCompleted) {
      this.lastCompleted = done;
      this.flashUntil = now + WASH_FLASH_S;
    }
    const flashing = now < this.flashUntil && now >= this.flashUntil - WASH_FLASH_S;

    const washOn = s.setup.washSpot;
    this.wash.show(washOn);
    this.setInteractable(this.placed && washOn);
    if (!washOn) return;

    let col = st.cleanCyan;
    let a = 1;
    if (!flashing && s.cooking) {
      if (s.hand === "raw") {
        col = st.rawPink;
        a = pulse(now);
      } else {
        a = dim;
      }
    }
    if (this.hovered) a = 1;
    this.ringTint.set(col, a);
    this.disc.show(this.hovered);
    if (this.hovered) this.discTint.set(col, VIEW.washRing.discFillAlpha);

    const n = this.ticks.length;
    let filled = flashing ? n : Math.floor(s.wash.progress * n + 1e-6);
    filled = filled < 0 ? 0 : filled > n ? n : filled;
    for (let i = 0; i < n; i++) {
      const slot = this.ticks[i];
      const f = i < filled;
      if (slot.filled !== f) {
        slot.filled = f;
        slot.rmv.mainMaterial = f ? this.tickFilled : this.ringTint.mat;
      }
    }
  }

  // ---- touch --------------------------------------------------------------------------

  /** The Interactable already on the host, or a new one over a flat cylinder collider. */
  private findOrCreateInteractable(): Interactable | null {
    const host = this.host;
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

/** The slow raw-pink pulse: alpha between pulseMinAlpha and pulseMaxAlpha every pulsePeriodS. */
function pulse(now: number): number {
  const T = TIMING;
  const wave = 0.5 - 0.5 * Math.cos((2 * Math.PI * now) / T.pulsePeriodS);
  return T.pulseMinAlpha + (T.pulseMaxAlpha - T.pulseMinAlpha) * wave;
}
