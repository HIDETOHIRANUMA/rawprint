/**
 * RawprintDeviceTouchSource — device-route touch source: Specs hands against the world mesh.
 * NOT TESTED ON A DEVICE — no Specs was available for this build; logic only.
 *
 * Owns:     the "DeviceTouchSource" SceneObject (child of RawprintMain), device route only.
 *           InteractionKit hands + WorldQueryModule hit tests along each index finger: a fingertip
 *           within `contactCm` of the world mesh is a 'World' touch (begin / update / end) with
 *           point and normal, one hand at a time. The begin, and the updates while the rest of the
 *           hand is still landing, carry the marks of every finger and the palm that are down on that
 *           surface (Core/RawprintGrip). Hand points = index tips; tip points = the five fingertips
 *           of each tracked hand (the overlay draws the raw glow on them). Real hands hide the light
 *           behind them: InteractionKit's own hand mesh, black on glasses and so not seen, drawn first.
 * Inputs:   contactCm (number, cm) — fingertip-to-surface distance that counts as a touch.
 * Must not: touch the overlay, UI or rules (it only calls the listener it is handed); read hands in
 *           onAwake; require WorldQueryModule at module top level; throw when World Query is missing
 *           (the editor) — it prints once and stays inert. Inactive until Main activates it (device route).
 */
import type { RawprintTouchEvent, RawprintAim, RawprintTouchSource } from "./RawprintTouchSource";
import { RAWPRINT_TARGETS } from "./RawprintSceneContracts";
import { handMarks } from "./Core/RawprintGrip";
import type { FingerPose } from "./Core/RawprintGrip";
import type { Mark } from "./Core/RawprintRules";
import { IK } from "InteractionKit.lspkg/IK";
import { HandMeshType } from "InteractionKit.lspkg/Components/Interaction/HandVisual/HandVisual";

type IKHand = NonNullable<ReturnType<typeof IK.HandInputData.getHand>>;
/** One hand's hit-test bookkeeping: one request in flight at most; a newer `req` makes older answers stale. */
type HandProbe = { pending: boolean; req: number; since: number; tip: vec3 };

const TAG = "[RawprintDeviceTouchSource]";
const PROBE_HALF_CM = 4; // the ray runs from 4 cm behind the index tip to 4 cm past it
const MIN_DIR_CM = 1e-3; // a shorter tip-to-joint segment gives no usable finger direction
const STALE_SEC = 1.0; // a hit test still unanswered after this long is abandoned
const LANDING_SEC = 0.4; // the other fingers of a hand land within this long of the first
const MARK_SLACK_CM = 0.7; // they count as down a little farther off than the touching index tip
const HAND_RENDER_ORDER = -10; // before the Lens's light: a hand hides what is behind it, never the glow on its own fingertips

function copyVec(v: vec3): vec3 { return new vec3(v.x, v.y, v.z); }
function newProbe(): HandProbe { return { pending: false, req: 0, since: 0, tip: vec3.zero() }; }

@component
export class RawprintDeviceTouchSource extends BaseScriptComponent implements RawprintTouchSource {
  @input @widget(new SliderWidget(0.5, 4, 0.1)) @hint("Fingertip-to-surface distance that counts as a touch (cm)") contactCm: number = 1.5;

  readonly route: 'preview' | 'device' = 'device';

  private active = false;
  private listener: ((e: RawprintTouchEvent) => void) | null = null;
  private hands: IKHand[] = []; // [left, right] once InteractionKit answers
  private handsWarned = false;
  private covered = false; // the hand meshes were asked for
  private session: HitTestSession | null = null;
  private sessionFailed = false;
  private updateEvt: UpdateEvent | null = null;
  private probes: HandProbe[] = [newProbe(), newProbe()];
  private owner = -1; // index of the hand that owns the open contact; -1 = none
  private lastPoint: vec3 = vec3.zero();
  private lastNormal: vec3 = vec3.up();
  private anchor: vec3 | null = null;
  private beganAt = 0;

  onAwake(): void {
    this.updateEvt = this.createEvent("UpdateEvent");
    this.updateEvt.bind(() => this.tick());
    this.updateEvt.enabled = false; // runs only while active with a live session
    this.createEvent("OnStartEvent").bind(() => this.resolveHands());
    this.createEvent("OnDestroyEvent").bind(() => this.teardown());
  }

  setActive(active: boolean): void {
    if (active === this.active) return;
    this.active = active;
    if (active) {
      this.coverWithHands();
      if (this.ensureSession()) this.runSession(true);
    } else {
      this.runSession(false);
      this.dropPending();
      this.endContact();
    }
    if (this.updateEvt) this.updateEvt.enabled = this.active && this.session !== null;
  }

  setTouchListener(listener: (e: RawprintTouchEvent) => void): void {
    this.listener = listener;
  }

  getAim(): RawprintAim {
    let pick: IKHand | null = null; // the dominant tracked hand, else the first tracked one
    for (const h of this.resolveHands()) if (h.isTracked() && (pick === null || h.isDominantHand)) pick = h;
    return { point: pick ? copyVec(pick.indexTip.position) : null, normal: null, targetId: null };
  }

  getHandPoints(): vec3[] {
    const out: vec3[] = [];
    for (const h of this.resolveHands()) if (h.isTracked()) out.push(copyVec(h.indexTip.position));
    return out;
  }

  /** Real water runs by itself. */
  setWashing(_washing: boolean): void {}

  getTipPoints(): vec3[] {
    const out: vec3[] = [];
    for (const h of this.resolveHands()) {
      if (!h.isTracked()) continue;
      out.push(copyVec(h.thumbTip.position), copyVec(h.indexTip.position), copyVec(h.middleTip.position),
        copyVec(h.ringTip.position), copyVec(h.pinkyTip.position));
    }
    return out;
  }

  /** Caches InteractionKit's two TrackedHands; first called from OnStartEvent, never in onAwake. */
  private resolveHands(): IKHand[] {
    if (this.hands.length > 0) return this.hands;
    try {
      const left = IK.HandInputData.getHand("left");
      const right = IK.HandInputData.getHand("right");
      if (left && right) this.hands = [left, right];
    } catch (e) {
      if (!this.handsWarned) print(TAG + " InteractionKit hand data is unavailable: " + String(e));
      this.handsWarned = true;
    }
    return this.hands;
  }

  /** Loads InteractionKit's hand meshes once; they come with a render order after everything else. */
  private coverWithHands(): void {
    if (this.covered) return;
    for (const h of this.resolveHands()) {
      const visuals = h.getHandVisuals();
      if (!visuals) continue;
      this.covered = true;
      visuals.onReady.add(() => { if (visuals.handMeshFull) visuals.handMeshFull.setRenderOrder(HAND_RENDER_ORDER); });
      visuals.meshType = HandMeshType.Full;
    }
  }

  /** Creates the hit-test session on the first activation; any failure leaves the source inert. */
  private ensureSession(): boolean {
    if (this.session !== null || this.sessionFailed) return this.session !== null;
    try {
      const wq = require("LensStudio:WorldQueryModule") as WorldQueryModule;
      const opts = HitTestSessionOptions.create();
      opts.filter = true;
      const session = wq.createHitTestSessionWithOptions(opts);
      if (!session) throw new Error("no hit test session");
      this.session = session;
    } catch (e) {
      this.failSession(e);
    }
    return this.session !== null;
  }

  private runSession(start: boolean): void {
    const session = this.session;
    try {
      if (session !== null && start) session.start();
      else if (session !== null) session.stop();
    } catch (e) {
      this.failSession(e);
    }
  }

  /** World Query is missing or threw: drop hit-test state, end any contact, print once, stay inert. */
  private failSession(e: unknown): void {
    this.session = null;
    if (this.updateEvt) this.updateEvt.enabled = false;
    this.dropPending();
    this.endContact();
    if (!this.sessionFailed) print(TAG + " World Query is unavailable here (" + String(e) + "); device touches stay off.");
    this.sessionFailed = true;
  }

  /** Per frame while active: at most one hit test in flight per tracked hand, along its index finger. */
  private tick(): void {
    const session = this.session;
    if (!this.active || session === null) return;
    const hands = this.resolveHands();
    for (let i = 0; i < hands.length; i++) {
      const hand = hands[i];
      const probe = this.probes[i];
      if (!hand.isTracked()) {
        if (this.owner === i) this.endContact(); // a hand lost mid-contact ends it
        continue;
      }
      const now = getTime();
      if (probe.pending && now - probe.since < STALE_SEC) continue;
      const tip = hand.indexTip.position;
      const along = tip.sub(hand.indexUpperJoint.position);
      const len = along.length;
      if (len < MIN_DIR_CM) continue;
      const reach = along.uniformScale(PROBE_HALF_CM / len); // dir * 4 cm
      const req = ++probe.req;
      probe.pending = true; probe.since = now; probe.tip = copyVec(tip);
      try {
        session.hitTest(tip.sub(reach), tip.add(reach), (hit) => this.onHit(i, req, hit));
      } catch (e) {
        return this.failSession(e);
      }
    }
  }

  private onHit(i: number, req: number, hit: WorldQueryHitTestResult | null | undefined): void {
    const probe = this.probes[i];
    if (req !== probe.req) return; // superseded, abandoned, or from before setActive(false)
    probe.pending = false;
    if (!this.active) return;
    const hand = this.hands[i];
    const limit = this.contactCm > 0 ? this.contactCm : 1.5;
    if (hit && hand && hand.isTracked() && hit.position.distance(probe.tip) <= limit) {
      if (this.owner === -1 || this.owner === i) this.touch(i, hit.position, hit.normal); // else: other hand owns it
    } else if (this.owner === i) {
      this.endContact();
    }
  }

  /** Contact for hand `i`: 'begin' (anchor = this point) when it takes the contact, 'update' after. */
  private touch(i: number, point: vec3, normal: vec3): void {
    this.lastPoint = copyVec(point);
    this.lastNormal = normal.length > 1e-6 ? normal.normalize() : vec3.up();
    const begin = this.owner !== i;
    if (begin) { this.owner = i; this.anchor = copyVec(point); this.beganAt = getTime(); }
    const landing = begin || getTime() - this.beganAt <= LANDING_SEC;
    this.emit(begin ? "begin" : "update", landing ? this.marksOf(this.hands[i]) : undefined);
  }

  /** The skin of this hand that is down on the touched surface. */
  private marksOf(h: IKHand): Mark[] | undefined {
    const finger = (kind: FingerPose["kind"], tip: vec3, upper: vec3, mid: vec3): FingerPose => ({ kind, tip, upper, mid });
    const centre = h.getPalmCenter();
    const marks = handMarks({
      fingers: [
        finger("tip", h.indexTip.position, h.indexUpperJoint.position, h.indexMidJoint.position),
        finger("tip", h.middleTip.position, h.middleUpperJoint.position, h.middleMidJoint.position),
        finger("tip", h.ringTip.position, h.ringUpperJoint.position, h.ringMidJoint.position),
        finger("tip", h.pinkyTip.position, h.pinkyUpperJoint.position, h.pinkyMidJoint.position),
        finger("thumb", h.thumbTip.position, h.thumbMidJoint.position, h.thumbKnuckle.position),
      ],
      palm: centre ? { centre, ahead: h.middleKnuckle.position.sub(h.wrist.position) } : null,
      left: h.handType === "left",
    }, this.lastPoint, this.lastNormal, (this.contactCm > 0 ? this.contactCm : 1.5) + MARK_SLACK_CM);
    return marks.length > 0 ? marks : undefined;
  }

  private endContact(): void {
    if (this.owner === -1) return;
    this.owner = -1;
    this.emit("end"); // carries the last point / normal and the begin anchor
    this.anchor = null;
  }

  private emit(phase: RawprintTouchEvent["phase"], marks?: Mark[]): void {
    if (!this.listener) return;
    const anchor = this.anchor ? copyVec(this.anchor) : null;
    const e: RawprintTouchEvent = { targetId: RAWPRINT_TARGETS.world, phase: phase,
      point: copyVec(this.lastPoint), normal: copyVec(this.lastNormal), anchor: anchor, marks: marks };
    this.listener(e);
  }

  private dropPending(): void {
    for (const probe of this.probes) { probe.req++; probe.pending = false; }
  }

  private teardown(): void {
    this.listener = null;
    if (this.active) this.runSession(false);
    this.active = false;
    this.dropPending();
    this.session = null;
  }
}
