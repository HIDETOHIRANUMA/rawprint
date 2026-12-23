/**
 * RawprintPreviewTouchSource — the preview route's touch source (route 'preview', ring marks).
 * Owns:     hover + trigger start / update / end on the 9 stand-in <Name>Target Interactables ->
 *           RawprintTouchEvents (anchor filled for CuttingBoard / Faucet / SaladBowl); the aim =
 *           the active interactor's ray hit, else the worktop plane y = aimPlaneY. Mouse, simulated
 *           hand and LEAF interactors all arrive through the same Interactable events.
 *           At start in the preview route the layout table (Core/RawprintKitchenLayout, applied by
 *           RawprintKitchenPlacement) finds every target and anchor by its fixed name and places and
 *           sizes it; the wired targets / anchors are the fallback (and the device route's source).
 *           Thin things (the table lists their visible surface parts): every touch, near or far, and
 *           the aim land on those parts (the camera -> touch ray's first entry, else the closest
 *           user-facing point). Other targets: a near-field (IK Direct) pinch arrives as a synthetic
 *           hit at the index/thumb midpoint with a zero normal, so such a hit (or any hit without a
 *           usable normal) is resolved onto the target's own collider surface; mouse ray hits keep
 *           their point and normal (Core/RawprintSurfaceHit). A resolved begin's correction is
 *           carried onto the touch's later points, so the rub travel stays the hand's travel.
 * Inputs:   aimPlaneY, targets, rawZoneAnchor, washSpotAnchor, saladAnchor. Sits on
 *           "PreviewKitchen (stand-in)"; Main switches that root off on a device.
 * Must not: touch the overlay, the UI, the rules or any kitchen mesh. It listens and reports only;
 *           every vec3 it hands out is a fresh copy, never an interactor's live vector. It never
 *           hands out a zero normal for a stand-in target.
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
import { touchSurface, touchParts, usableNormal, normalTowardEye } from "./Core/RawprintSurfaceHit";
import type { SurfacePart, Vec3 } from "./Core/RawprintSurfaceHit";
import { placeKitchen, colliderShapeOf } from "./RawprintKitchenPlacement";
import type { AnchorSlot, PlacedTarget } from "./RawprintKitchenPlacement";

type IKInteractor = ReturnType<typeof IK.InteractionManager.getTargetingInteractors>[number];
type TouchPhase = RawprintTouchEvent["phase"];
/** Per-target trigger state; every vector in it is this script's own copy. */
interface TouchState {
  interactor: IKInteractor | null; beginPoint: vec3; beginNormal: vec3; lastPoint: vec3; lastNormal: vec3;
  /** A resolved begin only: surface point - touch point, carried onto later touch points. */
  offset: vec3 | null;
  /** The target lists visible surface parts (a thin thing). */
  thin: boolean;
}
/** nearField: IK Direct targeting, or no usable normal (the synthetic pinch-midpoint hit). */
interface HitCopy { interactable: Interactable; point: vec3; normal: vec3; nearField: boolean; collider: ColliderComponent | null }
interface SurfaceTouch { point: vec3; normal: vec3 }
/** A thin thing's target object and its visible parts (that object's frame). */
interface ThinTarget { so: SceneObject; parts: SurfacePart[] }

const TAG = "RawprintPreviewTouchSource";
function copyVec(v: vec3): vec3 { return new vec3(v.x, v.y, v.z); }
function upVec(): vec3 { return new vec3(0, 1, 0); }
function fromPlain(v: Vec3): vec3 { return new vec3(v.x, v.y, v.z); }
function emptyAim(): RawprintAim { return { point: null, normal: null, targetId: null }; }

@component
export class RawprintPreviewTouchSource extends BaseScriptComponent implements RawprintTouchSource {
  @input @widget(new SpinBoxWidget(-200, 200, 0.5)) @hint("Worktop top (world cm), used when the aim ray hits no collider")
  aimPlaneY: number = -70;
  @input @hint("The 9 <Name>Target objects (fallback: the preview route finds them by name); touch id = name without 'Target'")
  targets: SceneObject[];
  // @allowUndefined: an unwired anchor is logged in onAwake and yields anchor null, instead of the
  // engine's "not provided" throw when the component initializes. The preview route finds them by name.
  @input @allowUndefined rawZoneAnchor: SceneObject;
  @input @allowUndefined washSpotAnchor: SceneObject;
  @input @allowUndefined saladAnchor: SceneObject;

  readonly route: "preview" | "device" = "preview";
  readonly markStyle: "ring" | "glow" = "ring";

  private sourceActive = true;
  private listener: ((e: RawprintTouchEvent) => void) | null = null;
  private idByInteractable = new Map<Interactable, string>();
  /** The target SceneObject's own ColliderComponent (found once in OnStart), for near-field hits. */
  private colliderByInteractable = new Map<Interactable, ColliderComponent>();
  /** Thin things: every touch on them lands on these visible parts. */
  private thinByInteractable = new Map<Interactable, ThinTarget>();
  private anchorBySlot: Record<AnchorSlot, SceneObject | null> = { rawZone: null, washSpot: null, bowl: null };
  private touches = new Map<Interactable, TouchState>();
  private hoverStack: string[] = [];
  private unsubscribers: Array<() => void> = [];
  private aimTime = -1;
  private aimCache: RawprintAim = emptyAim();
  private aimWarned = false;
  private eyeProvider: WorldCameraFinderProvider | null = null;
  private eyeWarned = false;

  onAwake(): void {
    const t = this.targets;
    if (!t || t.length === 0) print(TAG + ": @input targets is empty; no stand-in target will raise touches.");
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
    const now = getTime();
    if (now !== this.aimTime) { this.aimTime = now; this.aimCache = this.computeAim(); }
    return this.aimCache;
  }

  getHandPoints(): vec3[] {
    const p = this.getAim().point;
    return p ? [copyVec(p)] : [];
  }

  getMarkPoints(): vec3[] { return this.getHandPoints(); }

  // ---- OnStartEvent: place the kitchen from the table, find the 9 Interactables, subscribe ----
  private wireTargets(): void {
    const wired = { rawZone: this.rawZoneAnchor || null, washSpot: this.washSpotAnchor || null, bowl: this.saladAnchor || null };
    // The preview route (RawprintMain's own test): the layout table finds, places and sizes the stand-in.
    const kitchen = global.deviceInfoSystem.isEditor() ? placeKitchen(this.getSceneObject(), this.targets || [], wired) : null;
    this.anchorBySlot = kitchen ? kitchen.anchors : wired;
    const list: PlacedTarget[] = kitchen ? kitchen.targets : (this.targets || []).map((so) => ({
      so: so, id: so && !isNull(so) ? targetIdFromObjectName(so.name) : "", parts: null,
    }));
    let boxes = 0;
    let cylinders = 0;
    let partCount = 0;
    const thin: string[] = [];
    for (let i = 0; i < list.length; i++) {
      const so = list[i].so;
      if (!so || isNull(so)) continue; // reported in onAwake
      const it = this.findInteractable(so);
      if (!it) { print(TAG + ": " + so.name + " has no Interactable; skipped."); continue; }
      if (this.idByInteractable.has(it)) { print(TAG + ": " + so.name + " repeats a listed Interactable; skipped."); continue; }
      const id = list[i].id;
      this.idByInteractable.set(it, id);
      const parts = list[i].parts;
      if (parts && parts.length > 0) {
        this.thinByInteractable.set(it, { so: so, parts: parts });
        partCount += parts.length;
        thin.push(id);
      }
      const collider = so.getComponent("Physics.ColliderComponent") as ColliderComponent | null;
      const shape = collider && !isNull(collider) ? colliderShapeOf(collider) : null;
      if (collider && !isNull(collider)) this.colliderByInteractable.set(it, collider);
      if (shape && shape.kind === "box") boxes++;
      else if (shape) cylinders++;
      else print(TAG + ": " + so.name + " has no box or cylinder collider; its near-field touches keep the pinch point.");
      this.listen(it, id, so);
    }
    print(TAG + ": listening on " + this.idByInteractable.size + "/" + list.length + " stand-in targets.");
    const eye = this.eyePosition(); // logs once itself when IK has no world camera
    print(TAG + ": near-field touches resolve onto " + (boxes + cylinders) + "/" + this.idByInteractable.size +
      " target colliders (" + boxes + " box, " + cylinders + " cylinder), " +
      (eye ? "along the world camera's ray." : "closest surface point only."));
    if (thin.length > 0) {
      print(TAG + ": every touch on " + thin.join(", ") + " lands on their " + partCount +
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
      it.onTriggerUpdate.add((e: InteractorEvent) => this.onMove(it, id, "update", e)),
      it.onTriggerEnd.add((e: InteractorEvent) => this.onMove(it, id, "end", e)),
      it.onTriggerEndOutside.add((e: InteractorEvent) => this.onMove(it, id, "end", e)),
      it.onTriggerCanceled.add((e: InteractorEvent) => this.onMove(it, id, "end", e)),
      it.onHoverEnter.add((e: InteractorEvent) => this.onHover(it, id, true, e)),
      it.onHoverExit.add((e: InteractorEvent) => this.onHover(it, id, false, e))
    );
  }

  // ---- Interactable event handlers (only for events whose target is this Interactable) ----
  private onBegin(it: Interactable, id: string, so: SceneObject, e: InteractorEvent): void {
    if (e.target !== it || !this.sourceActive || !this.listener) return;
    const ix = e.interactor;
    const hit = this.hitOf(ix);
    const onIt = hit && hit.interactable === it ? hit : null;
    const thin = this.thinByInteractable.has(it);
    let point: vec3 | null = null;
    let normal = upVec();
    let offset: vec3 | null = null;
    if (onIt && (onIt.nearField || thin)) {
      // Near-field pinch (IK's hit is the pinch midpoint with a zero normal), or any hit on a thin
      // thing (its collider is larger than what is seen): the touched visible surface.
      const s = this.surfaceOf(it, onIt.point, onIt.collider);
      point = s.point;
      normal = s.normal;
      offset = s.point.sub(onIt.point);
    } else if (onIt) {
      point = onIt.point; // mouse / far-field ray hit on a solid stand-in: its own point and normal
      normal = onIt.normal;
    } else {
      point = this.rayPlane(ix, new vec3(0, this.aimPlaneY, 0), upVec(), false);
      if (!point || thin) {
        // Last resort was the target's centre (inside it); a thin thing's worktop point is not on it.
        const s = this.surfaceOf(it, point || copyVec(so.getTransform().getWorldPosition()), null);
        point = s.point;
        normal = s.normal;
      }
    }
    this.touches.set(it, { interactor: ix, beginPoint: point, beginNormal: normal, lastPoint: point, lastNormal: normal, offset: offset, thin: thin });
    this.emit(id, "begin", point, normal);
  }

  private onMove(it: Interactable, id: string, phase: TouchPhase, e: InteractorEvent): void {
    if (e.target !== it) return;
    const st = this.touches.get(it);
    if (!st) return; // no begin seen: inactive, no listener yet, or already ended
    if (e.interactor && st.interactor && e.interactor !== st.interactor) return;
    const hit = this.hitOf(e.interactor);
    if (hit && hit.interactable === it) {
      if (hit.nearField || st.thin) {
        // The touch point keeps the rub travel, shifted by the begin's surface correction so the
        // first update adds no jump (a thin thing's begin off its collider: from this first hit on);
        // IK's zero normal is never passed on: the begin normal is.
        if (st.thin && !st.offset) st.offset = st.beginPoint.sub(hit.point);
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
    this.emit(id, phase, st.lastPoint, st.lastNormal);
  }

  private onHover(it: Interactable, id: string, entering: boolean, e: InteractorEvent): void {
    if (e.target !== it || !this.sourceActive) return;
    if (entering) { this.hoverStack.push(id); return; }
    const k = this.hoverStack.lastIndexOf(id);
    if (k >= 0) this.hoverStack.splice(k, 1);
  }

  private emit(id: string, phase: TouchPhase, point: vec3, normal: vec3): void {
    const listener = this.listener;
    if (!this.sourceActive || !listener) return;
    const ev: RawprintTouchEvent = {
      targetId: id, phase: phase, point: copyVec(point), normal: copyVec(normal), anchor: this.anchorFor(id),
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
      const id = this.idByInteractable.get(hit.interactable); // a print or the wash ring -> null
      if (id !== undefined && (hit.nearField || this.thinByInteractable.has(hit.interactable))) {
        const s = this.surfaceOf(hit.interactable, hit.point, hit.collider); // aim + raw-hand rings
        return { point: s.point, normal: s.normal, targetId: id };
      }
      return { point: hit.point, normal: hit.normal, targetId: id !== undefined ? id : null };
    }
    const p = this.rayPlane(pick, new vec3(0, this.aimPlaneY, 0), upVec(), true);
    return p ? { point: p, normal: upVec(), targetId: this.hoveredId() } : emptyAim();
  }

  private hoveredId(): string | null { const n = this.hoverStack.length; return n > 0 ? this.hoverStack[n - 1] : null; }

  /** The interactor's current ray hit, copied out of its live vectors. */
  private hitOf(ix: IKInteractor | null): HitCopy | null {
    const info = ix ? ix.targetHitInfo : null;
    if (!info || !info.hit || !info.hit.position) return null;
    const raw = info.hit.normal;
    const normal = raw ? copyVec(raw) : upVec();
    const nearField = (info.targetMode & TargetingMode.Direct) !== 0 || !usableNormal(raw);
    const collider = info.hit.collider && !isNull(info.hit.collider) ? info.hit.collider : null;
    return { interactable: info.interactable, point: copyVec(info.hit.position), normal: normal, nearField: nearField, collider: collider };
  }

  /**
   * A touch at `pinch` on stand-in target `it` -> the touched point (world) with its outward normal:
   * a thin thing's visible parts (touchParts), else its own collider (touchSurface): the camera ray's
   * entry, else the closest (user-facing) surface point. Never a zero normal: last resort (eye - point), else up.
   */
  private surfaceOf(it: Interactable, pinch: vec3, hitCollider: ColliderComponent | null): SurfaceTouch {
    const eye = this.eyePosition();
    const thin = this.thinByInteractable.get(it);
    const own = this.colliderByInteractable.get(it);
    const collider = own && !isNull(own) ? own : hitCollider;
    const shape = !thin && collider && !isNull(collider) ? colliderShapeOf(collider) : null;
    const so = thin ? thin.so : shape && collider ? collider.getSceneObject() : null;
    if (so && !isNull(so)) {
      const tr = so.getTransform();
      const toLocal = tr.getInvertedWorldTransform();
      const eyeL = eye ? toLocal.multiplyPoint(eye) : null;
      const local = thin ? touchParts(thin.parts, eyeL, toLocal.multiplyPoint(pinch))
        : shape ? touchSurface(shape, eyeL, toLocal.multiplyPoint(pinch)) : null;
      if (local) {
        const point = tr.getWorldTransform().multiplyPoint(fromPlain(local.point));
        // Normals map by the inverse transpose, so a scaled collider keeps its true face normal.
        const n = toLocal.transpose().multiplyDirection(fromPlain(local.normal));
        return { point: point, normal: usableNormal(n) ? n.normalize() : fromPlain(normalTowardEye(eye, point)) };
      }
    }
    return { point: copyVec(pinch), normal: fromPlain(normalTowardEye(eye, pinch)) };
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

  /** The anchor found by name in the preview route (else the wired one) for CuttingBoard / Faucet / SaladBowl. */
  private anchorFor(id: string): vec3 | null {
    const slot: AnchorSlot | null = id === RAWPRINT_TARGETS.rawZone ? "rawZone"
      : id === RAWPRINT_TARGETS.washSpot ? "washSpot" : id === RAWPRINT_TARGETS.bowl ? "bowl" : null;
    const so = slot ? this.anchorBySlot[slot] : null;
    if (!so || isNull(so)) return null;
    return copyVec(so.getTransform().getWorldPosition());
  }

  // ---- OnDestroyEvent: release every subscription (LC10) ----------------------------------
  private releaseAll(): void {
    for (let i = 0; i < this.unsubscribers.length; i++) {
      try { this.unsubscribers[i](); } catch (err) { /* Interactable already gone during teardown */ }
    }
    this.unsubscribers = [];
    this.idByInteractable.clear(); this.colliderByInteractable.clear(); this.thinByInteractable.clear();
    this.touches.clear(); this.hoverStack.length = 0;
    this.listener = null;
  }
}
