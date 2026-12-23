/**
 * RawprintPreviewTouchSource — the preview route's touch source (route 'preview', ring marks).
 * Owns:     hover + trigger start / update / end on the 9 stand-in <Name>Target Interactables ->
 *           RawprintTouchEvents (anchor filled for CuttingBoard / Faucet / SaladBowl); the aim =
 *           the active interactor's ray hit, else the worktop plane y = aimPlaneY. Mouse, simulated
 *           hand and LEAF interactors all arrive through the same Interactable events.
 * Inputs:   aimPlaneY, targets, rawZoneAnchor, washSpotAnchor, saladAnchor. Sits on
 *           "PreviewKitchen (stand-in)"; Main switches that root off on a device.
 * Must not: touch the overlay, the UI, the rules or any kitchen mesh. It listens and reports only;
 *           every vec3 it hands out is a fresh copy, never an interactor's live vector.
 * Lifecycle: onAwake = input validation + event binds; subscriptions are made in the OnStartEvent
 *           handler and released in the OnDestroyEvent handler.
 */
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import type { InteractorEvent } from "InteractionKit.lspkg/Core/Interactor/InteractorEvent";
import { IK } from "InteractionKit.lspkg/IK";
import type { RawprintTouchEvent, RawprintAim, RawprintTouchSource } from "./RawprintTouchSource";
import { targetIdFromObjectName, RAWPRINT_TARGETS } from "./RawprintSceneContracts";

type IKInteractor = ReturnType<typeof IK.InteractionManager.getTargetingInteractors>[number];
type TouchPhase = RawprintTouchEvent["phase"];
/** Per-target trigger state; every vector in it is this script's own copy. */
interface TouchState {
  interactor: IKInteractor | null; beginPoint: vec3; beginNormal: vec3; lastPoint: vec3; lastNormal: vec3;
}
interface HitCopy { interactable: Interactable; point: vec3; normal: vec3 }

const TAG = "RawprintPreviewTouchSource";
function copyVec(v: vec3): vec3 { return new vec3(v.x, v.y, v.z); }
function upVec(): vec3 { return new vec3(0, 1, 0); }
function emptyAim(): RawprintAim { return { point: null, normal: null, targetId: null }; }

@component
export class RawprintPreviewTouchSource extends BaseScriptComponent implements RawprintTouchSource {
  @input @widget(new SpinBoxWidget(-200, 200, 0.5)) @hint("Worktop top (world cm), used when the aim ray hits no collider")
  aimPlaneY: number = -70;
  @input @hint("The 9 <Name>Target objects; touch id = name without 'Target'")
  targets: SceneObject[];
  // @allowUndefined: an unwired anchor is logged in onAwake and yields anchor null, instead of the
  // engine's "not provided" throw when the component initializes.
  @input @allowUndefined rawZoneAnchor: SceneObject;
  @input @allowUndefined washSpotAnchor: SceneObject;
  @input @allowUndefined saladAnchor: SceneObject;

  readonly route: "preview" | "device" = "preview";
  readonly markStyle: "ring" | "glow" = "ring";

  private sourceActive = true;
  private listener: ((e: RawprintTouchEvent) => void) | null = null;
  private idByInteractable = new Map<Interactable, string>();
  private touches = new Map<Interactable, TouchState>();
  private hoverStack: string[] = [];
  private unsubscribers: Array<() => void> = [];
  private aimTime = -1;
  private aimCache: RawprintAim = emptyAim();
  private aimWarned = false;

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

  // ---- OnStartEvent: find the 9 Interactables and subscribe -------------------------------
  private wireTargets(): void {
    const list = this.targets || [];
    for (let i = 0; i < list.length; i++) {
      const so = list[i];
      if (!so || isNull(so)) continue; // reported in onAwake
      const it = this.findInteractable(so);
      if (!it) { print(TAG + ": " + so.name + " has no Interactable; skipped."); continue; }
      if (this.idByInteractable.has(it)) { print(TAG + ": " + so.name + " repeats a listed Interactable; skipped."); continue; }
      const id = targetIdFromObjectName(so.name);
      this.idByInteractable.set(it, id);
      this.listen(it, id, so);
    }
    print(TAG + ": listening on " + this.idByInteractable.size + "/" + list.length + " stand-in targets.");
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
    let point = onIt ? onIt.point : this.rayPlane(ix, new vec3(0, this.aimPlaneY, 0), upVec(), false);
    if (!point) point = copyVec(so.getTransform().getWorldPosition());
    const normal = onIt ? onIt.normal : upVec();
    this.touches.set(it, { interactor: ix, beginPoint: point, beginNormal: normal, lastPoint: point, lastNormal: normal });
    this.emit(id, "begin", point, normal);
  }

  private onMove(it: Interactable, id: string, phase: TouchPhase, e: InteractorEvent): void {
    if (e.target !== it) return;
    const st = this.touches.get(it);
    if (!st) return; // no begin seen: inactive, no listener yet, or already ended
    if (e.interactor && st.interactor && e.interactor !== st.interactor) return;
    const hit = this.hitOf(e.interactor);
    if (hit && hit.interactable === it) {
      st.lastPoint = hit.point;
      st.lastNormal = hit.normal;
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
    const normal = info.hit.normal ? copyVec(info.hit.normal) : upVec();
    return { interactable: info.interactable, point: copyVec(info.hit.position), normal: normal };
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

  private anchorFor(id: string): vec3 | null {
    let so: SceneObject | null = null;
    if (id === RAWPRINT_TARGETS.rawZone) so = this.rawZoneAnchor;
    else if (id === RAWPRINT_TARGETS.washSpot) so = this.washSpotAnchor;
    else if (id === RAWPRINT_TARGETS.bowl) so = this.saladAnchor;
    if (!so || isNull(so)) return null;
    return copyVec(so.getTransform().getWorldPosition());
  }

  // ---- OnDestroyEvent: release every subscription (LC10) ----------------------------------
  private releaseAll(): void {
    for (let i = 0; i < this.unsubscribers.length; i++) {
      try { this.unsubscribers[i](); } catch (err) { /* Interactable already gone during teardown */ }
    }
    this.unsubscribers = [];
    this.idByInteractable.clear(); this.touches.clear(); this.hoverStack.length = 0;
    this.listener = null;
  }
}
