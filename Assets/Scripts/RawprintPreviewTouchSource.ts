/**
 * RawprintPreviewTouchSource — the preview route's touch source (route 'preview').
 * Owns:     hover + trigger start / update / end on the stand-in <Name>Target Interactables ->
 *           RawprintTouchEvents (anchor filled for CuttingBoard / Faucet / SaladBowl; a begin also
 *           carries the marks a hand would leave there, from Core/RawprintGrip); the aim = the
 *           active interactor's ray hit, else the worktop plane y = aimPlaneY; the running water
 *           (RawprintTapWater) while the wash ring is held. Mouse, simulated hand and LEAF
 *           interactors all arrive through the same Interactable events.
 *           At start in the preview route the layout table (Core/RawprintKitchenLayout, applied by
 *           RawprintKitchenPlacement) finds every target and anchor by its fixed name and places and
 *           sizes it; the wired targets / anchors are the fallback (and the device route's source).
 *           Shaped things (the table lists their visible surface parts): every touch, near or far,
 *           and the aim land on those parts (the camera -> touch ray's first entry, else the closest
 *           user-facing point). Other targets: a near-field (IK Direct) pinch arrives as a synthetic
 *           hit at the index/thumb midpoint with a zero normal, so such a hit (or any hit without a
 *           usable normal) is resolved onto the target's own collider surface; mouse ray hits keep
 *           their point and normal (Core/RawprintSurfaceHit). A resolved begin's correction is
 *           carried onto the touch's later points, so the rub travel stays the hand's travel.
 *           A shaped thing's collider also spans air (the faucet's box reaches under its neck): a ray
 *           that passes its visible parts goes on to the next thing it meets (the lever, the worktop).
 *           The worktop's hole over the sink is no surface: a touch there is no touch.
 * Inputs:   aimPlaneY, targets, rawZoneAnchor, washSpotAnchor, saladAnchor. Sits on
 *           "PreviewKitchen (stand-in)"; Main switches that root off on a device.
 * Must not: touch the overlay, the UI, the rules or any kitchen mesh but the water. It listens and
 *           reports only; every vec3 it hands out is a fresh copy, never an interactor's live
 *           vector. It never hands out a zero normal for a stand-in target.
 * Lifecycle: onAwake = input validation + event binds; placement and subscriptions are made in the
 *           OnStartEvent handler and released in the OnDestroyEvent handler.
 */
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import type { InteractorEvent } from "InteractionKit.lspkg/Core/Interactor/InteractorEvent";
import { TargetingMode } from "InteractionKit.lspkg/Core/Interactor/Interactor";
import WorldCameraFinderProvider from "InteractionKit.lspkg/Providers/CameraProvider/WorldCameraFinderProvider";
import { IK } from "InteractionKit.lspkg/IK";
import type { RawprintTouchEvent, RawprintAim, RawprintTouchSource } from "./RawprintTouchSource";
import { targetIdFromObjectName, RAWPRINT_TARGETS } from "./RawprintSceneContracts";
import type { Mark } from "./Core/RawprintRules";
import { gripMarks } from "./Core/RawprintGrip";
import { inHole } from "./Core/RawprintKitchenLayout";
import { touchSurface, touchParts, usableNormal, normalTowardEye } from "./Core/RawprintSurfaceHit";
import type { PartPoint, Vec3 } from "./Core/RawprintSurfaceHit";
import { placeKitchen, colliderShapeOf } from "./RawprintKitchenPlacement";
import type { AnchorSlot, PlacedTarget } from "./RawprintKitchenPlacement";
import { RawprintTapWater } from "./RawprintTapWater";
import { now } from "./RawprintClock";

type IKInteractor = ReturnType<typeof IK.InteractionManager.getTargetingInteractors>[number];
type TouchPhase = RawprintTouchEvent["phase"];
/** Per-target trigger state; every vector in it is this script's own copy. */
interface TouchState {
  id: string; interactor: IKInteractor | null; beginPoint: vec3; beginNormal: vec3; lastPoint: vec3; lastNormal: vec3;
  /** A resolved begin only: surface point - touch point, carried onto later touch points. */
  offset: vec3 | null;
}
/** nearField: IK Direct targeting, or no usable normal (the synthetic pinch-midpoint hit). */
interface HitCopy { interactable: Interactable; point: vec3; normal: vec3; nearField: boolean; collider: ColliderComponent | null }
/** part: the surface part it lies on (its index in the target's parts), -1 off the parts. seen: the camera ray meets it. */
interface SurfaceTouch { point: vec3; normal: vec3; part: number; seen: boolean }
/** What a hit lands on: the Interactable whose thing is touched, its id, and where. */
interface Landing { it: Interactable; id: string; at: SurfaceTouch }

const TAG = "RawprintPreviewTouchSource";
/** Big flat ground under everything else: only a ray may pick it, never a pinch at something on it. */
const RAY_ONLY_ID = "Worktop";
/** A ray passing this close (cm) to a visible part still touches it: a fingertip is wider than a ray. */
const NEAR_MISS_CM = 1.5;
function copyVec(v: vec3): vec3 { return new vec3(v.x, v.y, v.z); }
function upVec(): vec3 { return new vec3(0, 1, 0); }
function fromPlain(v: Vec3): vec3 { return new vec3(v.x, v.y, v.z); }
function emptyAim(): RawprintAim { return { point: null, normal: null, targetId: null }; }

@component
export class RawprintPreviewTouchSource extends BaseScriptComponent implements RawprintTouchSource {
  @input @widget(new SpinBoxWidget(-200, 200, 0.5)) @hint("Worktop top (world cm), used when the aim ray hits no collider")
  aimPlaneY: number = -70;
  @input @hint("The <Name>Target objects (fallback: the preview route finds them by name); touch id = name without 'Target'")
  targets: SceneObject[];
  // @allowUndefined: an unwired anchor is logged in onAwake and yields anchor null, instead of the
  // engine's "not provided" throw when the component initializes. The preview route finds them by name.
  @input @allowUndefined rawZoneAnchor: SceneObject;
  @input @allowUndefined washSpotAnchor: SceneObject;
  @input @allowUndefined saladAnchor: SceneObject;

  readonly route: "preview" | "device" = "preview";

  private sourceActive = true;
  private listener: ((e: RawprintTouchEvent) => void) | null = null;
  private targetOf = new Map<Interactable, PlacedTarget>();
  /** The target SceneObject's own ColliderComponent (found once in OnStart), for near-field hits. */
  private colliderOf = new Map<Interactable, ColliderComponent>();
  private anchorBySlot: Record<AnchorSlot, SceneObject | null> = { rawZone: null, washSpot: null, bowl: null };
  private touches = new Map<Interactable, TouchState>();
  private hoverStack: string[] = [];
  private unsubscribers: Array<() => void> = [];
  private water: RawprintTapWater | null = null;
  private aimTime = -1;
  private aimCache: RawprintAim = emptyAim();
  private aimWarned = false;
  private eyeProvider: WorldCameraFinderProvider | null = null;
  private eyeWarned = false;

  onAwake(): void {
    const t = this.targets;
    if (!t || t.length === 0) print(TAG + ": @input targets is empty; the layout table finds them by name.");
    else for (let i = 0; i < t.length; i++) if (!t[i] || isNull(t[i])) print(TAG + ": @input targets[" + i + "] is not wired; skipped.");
    if (!this.rawZoneAnchor || isNull(this.rawZoneAnchor)) print(TAG + ": @input rawZoneAnchor is not wired; CuttingBoard touches carry anchor null.");
    if (!this.washSpotAnchor || isNull(this.washSpotAnchor)) print(TAG + ": @input washSpotAnchor is not wired; Faucet touches carry anchor null.");
    if (!this.saladAnchor || isNull(this.saladAnchor)) print(TAG + ": @input saladAnchor is not wired; SaladBowl touches carry anchor null.");
    this.createEvent("OnStartEvent").bind(() => this.wireTargets());
    this.createEvent("OnDestroyEvent").bind(() => this.releaseAll());
  }

  /** Inactive: no events, getAim() all null, [] points; hover and trigger state are forgotten. */
  setActive(active: boolean): void {
    this.sourceActive = active;
    if (!active) { this.touches.clear(); this.hoverStack.length = 0; }
    this.aimTime = -1;
  }

  setTouchListener(listener: (e: RawprintTouchEvent) => void): void { this.listener = listener; }

  /** Computed at most once per frame (keyed on getTime()). */
  getAim(): RawprintAim {
    const t = getTime();
    if (t !== this.aimTime) { this.aimTime = t; this.aimCache = this.computeAim(); }
    return this.aimCache;
  }

  getHandPoints(): vec3[] {
    const p = this.getAim().point;
    return p ? [copyVec(p)] : [];
  }

  getTipPoints(): vec3[] { return this.getHandPoints(); }

  setWashing(washing: boolean): void {
    if (this.water) this.water.run(washing, now());
  }

  // ---- OnStartEvent: place the kitchen from the table, find the Interactables, subscribe ----
  private wireTargets(): void {
    const wired = { rawZone: this.rawZoneAnchor || null, washSpot: this.washSpotAnchor || null, bowl: this.saladAnchor || null };
    // The preview route (RawprintMain's own test): the layout table finds, places and sizes the stand-in.
    const preview = global.deviceInfoSystem.isEditor();
    const kitchen = preview ? placeKitchen(this.getSceneObject(), this.targets || [], wired) : null;
    if (preview) this.water = new RawprintTapWater(this.getSceneObject());
    this.anchorBySlot = kitchen ? kitchen.anchors : wired;
    const list: PlacedTarget[] = kitchen ? kitchen.targets : (this.targets || []).map((so) => ({
      so: so, id: so && !isNull(so) ? targetIdFromObjectName(so.name) : "", parts: null, touchable: null,
    }));
    let solid = 0;
    let partCount = 0;
    const shaped: string[] = [];
    for (let i = 0; i < list.length; i++) {
      const so = list[i].so;
      if (!so || isNull(so)) continue; // reported in onAwake
      const it = this.findInteractable(so);
      if (!it) { print(TAG + ": " + so.name + " has no Interactable; skipped."); continue; }
      if (this.targetOf.has(it)) { print(TAG + ": " + so.name + " repeats a listed Interactable; skipped."); continue; }
      this.targetOf.set(it, list[i]);
      if (list[i].id === RAY_ONLY_ID) it.targetingMode = TargetingMode.Indirect;
      const parts = list[i].parts;
      if (parts && parts.length > 0) {
        partCount += parts.length;
        shaped.push(list[i].id);
      }
      const collider = so.getComponent("Physics.ColliderComponent") as ColliderComponent | null;
      if (collider && !isNull(collider)) this.colliderOf.set(it, collider);
      if (collider && !isNull(collider) && colliderShapeOf(collider)) solid++;
      else print(TAG + ": " + so.name + " has no box or cylinder collider; its near-field touches keep the pinch point.");
      this.listen(it, list[i].id, so);
    }
    print(TAG + ": listening on " + this.targetOf.size + "/" + list.length + " stand-in targets.");
    const eye = this.eyePosition(); // logs once itself when IK has no world camera
    print(TAG + ": near-field touches resolve onto " + solid + "/" + this.targetOf.size + " target colliders, " +
      (eye ? "along the world camera's ray." : "closest surface point only."));
    if (shaped.length > 0) {
      print(TAG + ": every touch on " + shaped.join(", ") + " lands on their " + partCount +
        " visible surface parts (camera ray, else the closest user-facing point).");
    }
  }

  private findInteractable(so: SceneObject): Interactable | null {
    const own = so.getComponent(Interactable.getTypeName()) as Interactable | null;
    if (own && !isNull(own)) return own;
    try {
      const found = IK.InteractionManager.getInteractableBySceneObject(so);
      return found && !isNull(found) ? found : null;
    } catch (err) {
      print(TAG + ": InteractionManager lookup failed for " + so.name + ": " + String(err));
      return null;
    }
  }

  private listen(it: Interactable, id: string, so: SceneObject): void {
    this.unsubscribers.push(
      it.onTriggerStart.add((e: InteractorEvent) => this.onBegin(it, id, so, e)),
      it.onTriggerUpdate.add((e: InteractorEvent) => this.onMove(it, "update", e)),
      it.onTriggerEnd.add((e: InteractorEvent) => this.onMove(it, "end", e)),
      it.onTriggerEndOutside.add((e: InteractorEvent) => this.onMove(it, "end", e)),
      it.onTriggerCanceled.add((e: InteractorEvent) => this.onMove(it, "end", e)),
      it.onHoverEnter.add((e: InteractorEvent) => this.onHover(it, id, true, e)),
      it.onHoverExit.add((e: InteractorEvent) => this.onHover(it, id, false, e))
    );
  }

  // ---- Interactable event handlers (only for events whose target is this Interactable) ----
  private onBegin(it: Interactable, id: string, so: SceneObject, e: InteractorEvent): void {
    if (e.target !== it || !this.sourceActive || !this.listener) return;
    const ix = e.interactor;
    const hit = this.hitOf(ix);
    let on: Landing;
    let offset: vec3 | null = null;
    if (hit && hit.interactable === it) {
      on = this.landing(hit, id);
      offset = on.at.point.sub(hit.point);
    } else {
      const p = this.rayPlane(ix, new vec3(0, this.aimPlaneY, 0), upVec(), false);
      // Last resort was the target's centre (inside it); a shaped thing's worktop point is not on it.
      const at = !p || this.isShaped(it) ? this.surfaceOf(it, p || copyVec(so.getTransform().getWorldPosition()), null)
        : { point: p, normal: upVec(), part: -1, seen: true };
      on = { it: it, id: id, at: at };
    }
    const at = on.at;
    if (this.overHole(on.it, at.point)) return; // nothing there to touch
    this.touches.set(it, { id: on.id, interactor: ix, beginPoint: at.point, beginNormal: at.normal, lastPoint: at.point, lastNormal: at.normal, offset: offset });
    this.emit(on.id, "begin", at.point, at.normal, this.marksAt(on.it, at));
  }

  private onMove(it: Interactable, phase: TouchPhase, e: InteractorEvent): void {
    if (e.target !== it) return;
    const st = this.touches.get(it);
    if (!st) return; // no begin seen: inactive, no listener yet, over a hole, or already ended
    if (e.interactor && st.interactor && e.interactor !== st.interactor) return;
    const shaped = this.isShaped(it);
    const hit = this.hitOf(e.interactor);
    if (hit && hit.interactable === it) {
      if (hit.nearField || shaped) {
        // The touch point keeps the rub travel, shifted by the begin's surface correction so the
        // first update adds no jump (a shaped thing's begin off its collider: from this first hit
        // on); IK's zero normal is never passed on: the begin normal is.
        if (shaped && !st.offset) st.offset = st.beginPoint.sub(hit.point);
        st.lastPoint = st.offset ? hit.point.add(st.offset) : hit.point;
        st.lastNormal = st.beginNormal;
      } else {
        st.lastPoint = hit.point;
        st.lastNormal = hit.normal;
      }
    } else {
      const p = this.rayPlane(e.interactor, st.beginPoint, st.beginNormal, false);
      if (p) { st.lastPoint = p; st.lastNormal = st.beginNormal; }
    }
    if (phase === "end") this.touches.delete(it);
    this.emit(st.id, phase, st.lastPoint, st.lastNormal);
  }

  private onHover(it: Interactable, id: string, entering: boolean, e: InteractorEvent): void {
    if (e.target !== it || !this.sourceActive) return;
    if (entering) { this.hoverStack.push(id); return; }
    const k = this.hoverStack.lastIndexOf(id);
    if (k >= 0) this.hoverStack.splice(k, 1);
  }

  private emit(id: string, phase: TouchPhase, point: vec3, normal: vec3, marks?: Mark[]): void {
    const listener = this.listener;
    if (!this.sourceActive || !listener) return;
    const ev: RawprintTouchEvent = {
      targetId: id, phase: phase, point: copyVec(point), normal: copyVec(normal), anchor: this.anchorFor(id), marks: marks,
    };
    try {
      listener(ev);
    } catch (err) {
      print(TAG + ": touch listener threw on " + id + " " + phase + ": " + String(err));
    }
  }

  // ---- Aim and geometry -----------------------------------------------------------------
  private computeAim(): RawprintAim {
    if (!this.sourceActive) return emptyAim();
    let list: IKInteractor[] = [];
    try {
      list = IK.InteractionManager.getTargetingInteractors() || [];
    } catch (err) {
      if (!this.aimWarned) print(TAG + ": getTargetingInteractors failed (" + String(err) + "); aim stays empty.");
      this.aimWarned = true;
      return emptyAim();
    }
    let pick: IKInteractor | null = null;
    for (let i = 0; i < list.length && !pick; i++) if (list[i] && list[i].isTriggering) pick = list[i];
    for (let i = 0; i < list.length && !pick; i++) if (list[i] && list[i].targetHitInfo) pick = list[i];
    if (!pick && list.length > 0) pick = list[0];
    if (!pick) return emptyAim();
    const hit = this.hitOf(pick);
    if (hit) {
      const target = this.targetOf.get(hit.interactable); // a print or the wash ring -> none
      if (!target) return { point: hit.point, normal: hit.normal, targetId: null };
      const on = this.landing(hit, target.id); // the aim ring and the raw glow sit where a touch would land
      return { point: on.at.point, normal: on.at.normal, targetId: this.overHole(on.it, on.at.point) ? null : on.id };
    }
    const p = this.rayPlane(pick, new vec3(0, this.aimPlaneY, 0), upVec(), true);
    return p ? { point: p, normal: upVec(), targetId: this.hoveredId() } : emptyAim();
  }

  private hoveredId(): string | null { const n = this.hoverStack.length; return n > 0 ? this.hoverStack[n - 1] : null; }

  /** The table lists the target's visible surface parts. */
  private isShaped(it: Interactable): boolean {
    const t = this.targetOf.get(it);
    return !!t && !!t.parts && t.parts.length > 0;
  }

  /**
   * The interactor's current hit, copied out of its live vectors. How it is targeting comes from the
   * interactor itself: the mouse can reach everything, so its hits carry every mode at once, Direct too.
   */
  private hitOf(ix: IKInteractor | null): HitCopy | null {
    const info = ix ? ix.targetHitInfo : null;
    if (!ix || !info || !info.hit || !info.hit.position) return null;
    const raw = info.hit.normal;
    const normal = raw ? copyVec(raw) : upVec();
    const nearField = (ix.activeTargetingMode & TargetingMode.Direct) !== 0 || !usableNormal(raw);
    const collider = info.hit.collider && !isNull(info.hit.collider) ? info.hit.collider : null;
    return { interactable: info.interactable, point: copyVec(info.hit.position), normal: normal, nearField: nearField, collider: collider };
  }

  /**
   * What a hit on a stand-in target lands on. A ray hit on a solid thing: its own point. A near-field
   * pinch (IK's hit is the pinch midpoint with a zero normal): the visible surface next to it. A ray
   * into a shaped thing's collider: the nearest thing whose visible surface the ray meets or passes
   * within a fingertip; when there is none, the closest point of the thing itself.
   */
  private landing(hit: HitCopy, id: string): Landing {
    const it = hit.interactable;
    if (!hit.nearField && !this.isShaped(it)) return { it: it, id: id, at: { point: hit.point, normal: hit.normal, part: -1, seen: true } };
    const own: Landing = { it: it, id: id, at: this.surfaceOf(it, hit.point, hit.collider) };
    const eye = this.eyePosition();
    if (hit.nearField || own.at.seen || !eye) return own;
    const dir = hit.point.sub(eye).normalize();
    let best: Landing | null = null;
    let nearest = Infinity;
    this.targetOf.forEach((target, other) => {
      const at = other === it ? own.at : this.surfaceOf(other, hit.point, null);
      const along = at.point.sub(eye).dot(dir);
      const miss = at.point.distance(eye.add(dir.uniformScale(along)));
      if (miss > NEAR_MISS_CM || along >= nearest || this.overHole(other, at.point)) return;
      nearest = along;
      best = { it: other, id: target.id, at: at };
    });
    return best || own;
  }

  /**
   * A touch at `pinch` on stand-in target `it` -> the touched point (world) with its outward normal:
   * a shaped thing's visible parts (touchParts), else its own collider (touchSurface): the camera ray's
   * entry, else the closest (user-facing) surface point. Never a zero normal: last resort (eye - point), else up.
   */
  private surfaceOf(it: Interactable, pinch: vec3, hitCollider: ColliderComponent | null): SurfaceTouch {
    const eye = this.eyePosition();
    const target = this.targetOf.get(it);
    const parts = target && target.parts && target.parts.length > 0 ? target.parts : null;
    const own = this.colliderOf.get(it);
    const collider = own && !isNull(own) ? own : hitCollider;
    const shape = !parts && collider && !isNull(collider) ? colliderShapeOf(collider) : null;
    const so = parts && target ? target.so : shape && collider ? collider.getSceneObject() : null;
    if (so && !isNull(so)) {
      const tr = so.getTransform();
      const toLocal = tr.getInvertedWorldTransform();
      const eyeL = eye ? toLocal.multiplyPoint(eye) : null;
      const onPart = parts ? touchParts(parts, eyeL, toLocal.multiplyPoint(pinch)) : null;
      const local = onPart || (shape ? touchSurface(shape, eyeL, toLocal.multiplyPoint(pinch)) : null);
      if (local) {
        const point = tr.getWorldTransform().multiplyPoint(fromPlain(local.point));
        // Normals map by the inverse transpose, so a scaled collider keeps its true face normal.
        const n = toLocal.transpose().multiplyDirection(fromPlain(local.normal));
        return { point: point, normal: usableNormal(n) ? n.normalize() : fromPlain(normalTowardEye(eye, point)), part: onPart ? onPart.part : -1, seen: local.via === "ray" };
      }
    }
    return { point: copyVec(pinch), normal: fromPlain(normalTowardEye(eye, pinch)), part: -1, seen: false };
  }

  // ---- The layout table's frame: the object's own, moved by its collider's centre ---------------

  /** The skin a hand leaves at this touch (world cm), from the target's grip; undefined off the table. */
  private marksAt(it: Interactable, at: SurfaceTouch): Mark[] | undefined {
    const t = this.targetOf.get(it);
    if (!t || !t.touchable || isNull(t.so)) return undefined;
    const tr = t.so.getTransform();
    const toLocal = tr.getInvertedWorldTransform();
    const c = this.centreOf(t);
    const eye = this.eyePosition();
    const point = toLocal.multiplyPoint(at.point).add(c);
    const normal = toLocal.multiplyDirection(at.normal).normalize();
    const part: PartPoint | null = at.part >= 0 ? { point: point, normal: normal, via: "ray", part: at.part } : null;
    const marks = gripMarks(t.touchable, point, normal, part, eye ? toLocal.multiplyPoint(eye).add(c) : null);
    const toWorld = tr.getWorldTransform();
    const dir = (d: Vec3): vec3 => toWorld.multiplyDirection(fromPlain(d)).normalize();
    return marks.map((m): Mark => ({
      point: toWorld.multiplyPoint(fromPlain(m.point).sub(c)),
      normal: dir(m.normal),
      along: dir(m.along),
      kind: m.kind, widthCm: m.widthCm, lengthCm: m.lengthCm,
      axis: m.axis ? dir(m.axis) : null, radiusCm: m.radiusCm,
    }));
  }

  /** The world point lies over an opening of the target (the sink in the worktop). */
  private overHole(it: Interactable, point: vec3): boolean {
    const t = this.targetOf.get(it);
    if (!t || !t.touchable || !t.touchable.holes || isNull(t.so)) return false;
    return inHole(t.touchable.holes, t.so.getTransform().getInvertedWorldTransform().multiplyPoint(point).add(this.centreOf(t)));
  }

  private centreOf(t: PlacedTarget): vec3 {
    const c = t.touchable ? t.touchable.collider.centre : undefined;
    return c ? fromPlain(c) : new vec3(0, 0, 0);
  }

  /** World position of the camera IK targets with, or null when there is none. */
  private eyePosition(): vec3 | null {
    try {
      if (!this.eyeProvider) this.eyeProvider = WorldCameraFinderProvider.getInstance();
      const p = this.eyeProvider.getWorldPosition();
      return p ? copyVec(p) : null;
    } catch (err) {
      if (!this.eyeWarned) print(TAG + ": world camera unavailable (" + String(err) + "); near-field touches use the closest surface point.");
      this.eyeWarned = true;
      return null;
    }
  }

  /** Ray (startPoint, normalized direction) against the plane through planePoint with normal n. */
  private rayPlane(ix: IKInteractor | null, planePoint: vec3, n: vec3, downOnly: boolean): vec3 | null {
    if (!ix || !ix.startPoint || !ix.direction) return null;
    const s = ix.startPoint;
    const d = ix.direction;
    const len = Math.sqrt(d.x * d.x + d.y * d.y + d.z * d.z);
    if (len < 1e-6) return null;
    const dx = d.x / len, dy = d.y / len, dz = d.z / len;
    const denom = dx * n.x + dy * n.y + dz * n.z;
    if (downOnly ? denom > -1e-4 : Math.abs(denom) < 1e-4) return null;
    const t = ((planePoint.x - s.x) * n.x + (planePoint.y - s.y) * n.y + (planePoint.z - s.z) * n.z) / denom;
    if (!(t > 0)) return null;
    return new vec3(s.x + dx * t, s.y + dy * t, s.z + dz * t);
  }

  /** The anchor found by name in the preview route (else the wired one) for the board, the faucet (or its lever) and the bowl. */
  private anchorFor(id: string): vec3 | null {
    const slot: AnchorSlot | null = id === RAWPRINT_TARGETS.rawZone ? "rawZone"
      : id === RAWPRINT_TARGETS.washSpot || id === RAWPRINT_TARGETS.washSpotLever ? "washSpot" : id === RAWPRINT_TARGETS.bowl ? "bowl" : null;
    const so = slot ? this.anchorBySlot[slot] : null;
    if (!so || isNull(so)) return null;
    return copyVec(so.getTransform().getWorldPosition());
  }

  // ---- OnDestroyEvent: release every subscription ------------------------------------------
  private releaseAll(): void {
    for (let i = 0; i < this.unsubscribers.length; i++) {
      try { this.unsubscribers[i](); } catch (err) { /* Interactable already gone during teardown */ }
    }
    this.unsubscribers = [];
    this.targetOf.clear(); this.colliderOf.clear();
    this.touches.clear(); this.hoverStack.length = 0;
    this.listener = null;
    this.water = null;
  }
}
