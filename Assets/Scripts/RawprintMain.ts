/**
 * RawprintMain.ts — the Rawprint entry script: an orchestration table, no rules of its own.
 *
 * Owns: the route (Lens Studio editor -> preview stand-in; device -> hands + World Query, with
 *   the stand-in root switched off in onStart); the one RawprintRules instance (washByHandsOver
 *   on for the device route); feeding it touches (touch source + overlay), hand points, the head
 *   pose and the camera visibility predicate every frame; mapping rules events to overlay, UI and
 *   audio; the snapshot pushed every frame to the overlay, the sink sign, the setup hint (which
 *   trails the gaze until cooking starts), the off-view count and the zone labels; read-only
 *   getters for LEAF; the debugColliders walker.
 * Inputs: six rule tunables (sliders), debugColliders, previewSource, deviceSource,
 *   previewKitchenRoot, overlay, audio, camera and the six UI modules — all wired by the bootstrap.
 * Must not: create scene roots, reference kitchen objects (only the stand-in root, to switch it
 *   off on a device), draw text or UI widgets itself (Hard Rule 3: words live in the *UI.ts
 *   modules), or call a sibling in onAwake (cross-component work is in OnStartEvent / the
 *   first UpdateEvent, behind `started`).
 */
import { RawprintRules, statusOf } from "./Core/RawprintRules";
import type { HandState, RulesEvent, RulesSnapshot, SaladRingState, Vec3 } from "./Core/RawprintRules";
import type { RawprintTouchEvent, RawprintTouchSource } from "./RawprintTouchSource";
import { RawprintPreviewTouchSource } from "./RawprintPreviewTouchSource";
import { RawprintDeviceTouchSource } from "./RawprintDeviceTouchSource";
import { RawprintOverlay } from "./RawprintOverlay";
import { RawprintAudio } from "./RawprintAudio";
import type { RawprintCue } from "./RawprintAudio";
import { RawprintSetupHintUI } from "./RawprintSetupHintUI";
import { RawprintRawLabelUI } from "./RawprintRawLabelUI";
import { RawprintSafeLabelUI } from "./RawprintSafeLabelUI";
import { RawprintCountTagUI } from "./RawprintCountTagUI";
import { RawprintEdgeLabelUI } from "./RawprintEdgeLabelUI";
import { RawprintKitchenClearUI } from "./RawprintKitchenClearUI";
import { GazeFollower } from "./RawprintSigns";
import { now as clockNow } from "./RawprintClock";
import { TIMING, VIEW } from "./RawprintSceneContracts";

/** A print counts as in view while any part of a fingertip at its point is inside the camera frustum. */
const IN_VIEW_RADIUS_CM = 1.25;
/** The stand-in bowl's height; on a device a bowl is about as tall. */
const BOWL_HEIGHT_CM = 8.8;

function toVec3(p: Vec3): vec3 {
  return new vec3(p.x, p.y, p.z);
}

@component
export class RawprintMain extends BaseScriptComponent {
  // ---- Rule tunables (brief defaults) -----------------------------------------------------
  @input
  @widget(new SliderWidget(5, 60, 1))
  @hint("Seconds the wash ring must be held to clean the hands (brief: 20)")
  washDurationSeconds: number = 20;

  @input
  @widget(new SliderWidget(5, 40, 0.5))
  @hint("Raw hands this close (cm) to the bowl's rim turn the salad ring amber (brief: 15)")
  saladGuardCm: number = 15;

  @input
  @widget(new SliderWidget(0.5, 10, 0.5))
  @hint("A touch this close (cm) to an unwiped print adds no new print (brief: 2.5)")
  printDedupeCm: number = 2.5;

  @input
  @widget(new SliderWidget(1, 10, 0.5))
  @hint("Pinch travel (cm) across a print that counts as a rub and wipes it (brief: 4)")
  rubTravelCm: number = 4;

  @input
  @widget(new SliderWidget(0.3, 3, 0.1))
  @hint("Seconds of pinch-and-hold on a print that wipe it (brief: 1)")
  wipeHoldSeconds: number = 1;

  @input
  @widget(new SliderWidget(2, 15, 0.5))
  @hint("Seconds the Kitchen clear card stays up (brief: 6)")
  clearCardSeconds: number = 6;

  // ---- Debug: wireframe every collider (takes effect on preview restart) -----------------
  @input
  debugColliders: boolean = false;

  // ---- References (wired by the bootstrap) -------------------------------------------------
  // On 'PreviewKitchen (stand-in)': IK Interactables on the stand-in targets + the aim point.
  @input
  previewSource!: RawprintPreviewTouchSource;

  // On RawprintMain/DeviceTouchSource: index-finger World Query contacts (device route).
  @input
  deviceSource!: RawprintDeviceTouchSource;

  // The 'PreviewKitchen (stand-in)' root, switched off on a real device.
  @input
  previewKitchenRoot!: SceneObject;

  @input
  overlay!: RawprintOverlay;

  @input
  audio!: RawprintAudio;

  @input
  camera!: Camera;

  @input
  setupHint!: RawprintSetupHintUI;

  @input
  rawZoneLabel!: RawprintRawLabelUI;

  @input
  saladRingLabel!: RawprintSafeLabelUI;

  @input
  countTag!: RawprintCountTagUI;

  @input
  edgeArrowLabel!: RawprintEdgeLabelUI;

  @input
  kitchenClearCard!: RawprintKitchenClearUI;

  // ---- State -----------------------------------------------------------------------------
  private rules: RawprintRules | null = null;
  private source: RawprintTouchSource | null = null;
  private routeName: "preview" | "device" = "preview";
  private ready = false; // every reference was wired
  private started = false; // OnStartEvent ran: siblings may be called
  private primed = false; // the first UpdateEvent ran: every sibling's onStart has run too
  private lastSafeKey = "";
  private lastRawDim: boolean | null = null;
  private debugWalkPending = false;
  private unsubscribeCard: (() => void) | null = null;
  private fallbackSnapshot: RulesSnapshot | null = null;
  private readonly viewProbe: vec3 = new vec3(0, 0, 0);
  private hintFollower: GazeFollower | null = null;
  private lastTick = -1;

  /** The rules' visibility predicate: the camera frustum (allocation-free). */
  private readonly isInView = (p: Vec3): boolean => {
    const v = this.viewProbe;
    v.x = p.x; v.y = p.y; v.z = p.z;
    return this.camera.isSphereVisible(v, IN_VIEW_RADIUS_CM);
  };

  // ===== Lifecycle ==========================================================================

  onAwake(): void {
    const missing = this.missingRefs();
    if (missing.length > 0) {
      print("[RawprintMain] not wired: " + missing.join(", ") + " — Rawprint stays inert (wire them on RawprintMain).");
      return;
    }
    this.ready = true;
    this.routeName = global.deviceInfoSystem.isEditor() ? "preview" : "device";
    this.rules = new RawprintRules({
      washSeconds: this.washDurationSeconds,
      saladGuardCm: this.saladGuardCm,
      dedupeCm: this.printDedupeCm,
      rubTravelCm: this.rubTravelCm,
      wipeHoldSeconds: this.wipeHoldSeconds,
      clearCardSeconds: this.clearCardSeconds,
      clearDelaySeconds: TIMING.clearDelayS,
      washByHandsOver: this.routeName === "device",
      washRingRadiusCm: VIEW.washRing.radiusCm,
      bowlHeightCm: BOWL_HEIGHT_CM,
    });
    this.createEvent("OnStartEvent").bind(() => this.handleStart());
    this.createEvent("UpdateEvent").bind(() => this.tick());
    this.createEvent("OnDestroyEvent").bind(() => this.teardown());
  }

  /** Every sibling has awoken: pick the route, subscribe to touches and the card pinch. */
  private handleStart(): void {
    if (!this.ready || !this.rules) return;
    if (this.routeName === "device") {
      this.previewSource.setActive(false);
      this.previewKitchenRoot.enabled = false; // the stand-in kitchen is preview-only
      this.deviceSource.setActive(true);
      this.source = this.deviceSource;
    } else {
      this.deviceSource.setActive(false);
      this.previewSource.setActive(true);
      this.source = this.previewSource;
    }
    this.source.setTouchListener((e) => this.onTouch(e));
    this.overlay.setTouchListener((e) => this.onTouch(e));
    this.unsubscribeCard = this.kitchenClearCard.onCloseKitchenClear.add(() => this.onCardPinched());
    this.hintFollower = new GazeFollower(this.setupHint.getSceneObject(), this.camera.getTransform());
    this.started = true;
    print("[RawprintMain] route: " + this.routeName + (this.routeName === "device" ? " (stand-in kitchen off)" : ""));
  }

  private tick(): void {
    if (!this.started || !this.rules || !this.source) return;
    if (!this.primed) {
      this.primed = true; // every sibling's onStart has run: their runtime colliders exist now
      if (this.debugColliders) this.walkAllRoots(true);
    }
    const now = clockNow();
    const dt = this.lastTick < 0 ? 0 : now - this.lastTick;
    this.lastTick = now;
    const rules = this.rules;
    const source = this.source;
    this.handleEvents(rules.setHandPoints(source.getHandPoints(), now));
    const head = this.camera.getSceneObject().getTransform().getWorldPosition();
    this.handleEvents(rules.update(now, head, this.isInView));
    const s = rules.getState();
    source.setWashing(s.wash.holding);
    this.overlay.render(s, source.getAim(), source.getTipPoints(), now);
    if (this.hintFollower && this.setupHint.isShown()) this.hintFollower.update(dt);
    this.pushUi(s);
    if (this.debugWalkPending) {
      this.debugWalkPending = false; // a print was added: its collider exists after render()
      this.setColliderDebugAll(this.overlay.getSceneObject(), true);
    }
  }

  private teardown(): void {
    if (this.unsubscribeCard) this.unsubscribeCard();
    this.unsubscribeCard = null;
  }

  // ===== Input -> rules ======================================================================

  private onTouch(e: RawprintTouchEvent): void {
    if (!this.started || !this.rules) return;
    const ev = this.rules.touch(
      { targetId: e.targetId, phase: e.phase, point: e.point, normal: e.normal, anchor: e.anchor, marks: e.marks },
      clockNow()
    );
    this.handleEvents(ev);
  }

  private onCardPinched(): void {
    if (!this.started || !this.rules) return;
    this.handleEvents(this.rules.dismissCard(clockNow()));
  }

  // ===== Rules events -> overlay, UI, audio ==================================================

  private handleEvents(ev: RulesEvent[]): void {
    for (let i = 0; i < ev.length; i++) {
      const e = ev[i];
      switch (e.type) {
        case "zoneSet":
          this.overlay.placeZone(e.slot, toVec3(e.anchor));
          if (e.slot === "rawZone") this.rawZoneLabel.showRawLabel();
          else if (e.slot === "bowl") this.saladRingLabel.showSafeLabel();
          break;
        case "cookingStarted":
          this.setupHint.hideSetupHint(); // the label dims follow from the snapshot (pushUi)
          break;
        case "printAdded":
          if (this.debugColliders) this.debugWalkPending = true;
          break;
        case "saladWarning":
          this.audio.play("SaladChime", toVec3(e.at));
          break;
        case "handsRaw": // clean hands on a print that was never wiped: the same warning as at the salad
          if (e.cause === "print") this.audio.play("SaladChime", toVec3(e.at));
          break;
        case "washCompleted":
          this.audio.play("WashCompleteTone", toVec3(e.at));
          break;
        case "printLit":
          this.audio.playNote(e.print.note, toVec3(e.print.point)); // from where it is, so the ones behind you are heard
          break;
        case "printWiped":
          this.overlay.playWipe(e.print, clockNow());
          this.audio.play("WipeTick", toVec3(e.print.point));
          this.audio.playNote(e.print.note, toVec3(e.print.point));
          break;
        case "kitchenClear":
          this.overlay.placeClearCard();
          this.kitchenClearCard.showKitchenClear(e.stats);
          this.audio.play("KitchenClearChord", this.kitchenClearCard.getSceneObject().getTransform().getWorldPosition());
          break;
        case "cardHidden":
          this.kitchenClearCard.hideKitchenClear();
          break;
        case "offViewPing":
          this.audio.play("OffViewPing", toVec3(e.print.point));
          break;
        default:
          break; // saladSafe: shown through the snapshot
      }
    }
  }

  /** The words. The modules ignore a push that changes nothing. */
  private pushUi(s: RulesSnapshot): void {
    this.setupHint.setProgress(s.setup);
    this.countTag.showStatus(statusOf(s));
    this.edgeArrowLabel.setOffViewCount(s.arrow.visible ? s.arrow.count : 0);

    if (s.setup.rawZone && this.lastRawDim !== s.cooking) {
      this.lastRawDim = s.cooking;
      this.rawZoneLabel.setRawLabelDimmed(s.cooking); // zone visuals dim while cooking
    }

    const ring = s.saladRing;
    if (ring !== "hidden") {
      const dim = s.cooking && ring === "green"; // amber / raw stay at full brightness
      const safeKey = ring + (dim ? ":dim" : ":full");
      if (safeKey !== this.lastSafeKey) {
        this.lastSafeKey = safeKey;
        this.saladRingLabel.setSafeLabelState(ring);
        this.saladRingLabel.setSafeLabelDimmed(dim);
      }
    }
  }

  // ===== Read-only getters for LEAF ==========================================================

  get handState(): HandState { return this.snapshot().hand; }
  get printCount(): number { return this.snapshot().printCount; }
  get unwipedCount(): number { return this.snapshot().unwipedCount; }
  get spotsWiped(): number { return this.snapshot().spotsWiped; }
  get saladSaves(): number { return this.snapshot().saladSaves; }
  get saladRingState(): SaladRingState { return this.snapshot().saladRing; }
  /** 0..1 progress of the current wash. */
  get washProgress(): number { return this.snapshot().wash.progress; }
  get washHeldSeconds(): number { return this.snapshot().wash.seconds; }
  get washTotalSeconds(): number { return this.snapshot().wash.totalSeconds; }
  /** The sink sign's words ('7 spots to wipe', 'Wash again'); '' when hidden (from the UI module). */
  get countTagText(): string { return this.started ? this.countTag.getText() : ""; }
  /** What the card module shows (the rules' flag before start). */
  get cardVisible(): boolean { return this.started ? this.kitchenClearCard.isShown() : this.snapshot().card.visible; }
  get arrowVisible(): boolean { return this.snapshot().arrow.visible; }
  get arrowCount(): number { return this.snapshot().arrow.count; }
  get rawZoneSet(): boolean { return this.snapshot().setup.rawZone; }
  get washSpotSet(): boolean { return this.snapshot().setup.washSpot; }
  get bowlSet(): boolean { return this.snapshot().setup.bowl; }
  get cookingStarted(): boolean { return this.snapshot().cooking; }
  get setupHintVisible(): boolean { return this.started ? this.setupHint.isShown() : !this.snapshot().cooking; }
  get printsBright(): boolean { return this.snapshot().printsBright; }
  get pathVisible(): boolean { return this.snapshot().path.visible; }
  get pathAlpha(): number { return this.snapshot().path.alpha; }
  get route(): "preview" | "device" { return this.routeName; }
  /** World positions (cm) of the unwiped prints, in order. */
  getPrintPositions(): vec3[] {
    const prints = this.snapshot().prints;
    const out: vec3[] = [];
    for (let i = 0; i < prints.length; i++) out.push(toVec3(prints[i].point));
    return out;
  }
  getCuePlayCount(cue: RawprintCue): number {
    return this.started ? this.audio.getPlayCount(cue) : 0;
  }

  // ===== Helpers =============================================================================

  private snapshot(): RulesSnapshot {
    if (this.rules) return this.rules.getState();
    if (!this.fallbackSnapshot) this.fallbackSnapshot = new RawprintRules().getState();
    return this.fallbackSnapshot;
  }

  /** Names of the reference inputs that are missing or destroyed (reads own fields only). */
  private missingRefs(): string[] {
    const refs: [string, unknown][] = [
      ["previewSource", this.previewSource],
      ["deviceSource", this.deviceSource],
      ["previewKitchenRoot", this.previewKitchenRoot],
      ["overlay", this.overlay],
      ["audio", this.audio],
      ["camera", this.camera],
      ["setupHint", this.setupHint],
      ["rawZoneLabel", this.rawZoneLabel],
      ["saladRingLabel", this.saladRingLabel],
      ["countTag", this.countTag],
      ["edgeArrowLabel", this.edgeArrowLabel],
      ["kitchenClearCard", this.kitchenClearCard],
    ];
    const missing: string[] = [];
    for (let i = 0; i < refs.length; i++) {
      const v = refs[i][1];
      if (v === undefined || v === null || isNull(v)) missing.push(refs[i][0]);
    }
    return missing;
  }

  private walkAllRoots(enable: boolean): void {
    const n = global.scene.getRootObjectsCount();
    for (let i = 0; i < n; i++) this.setColliderDebugAll(global.scene.getRootObject(i), enable);
  }

  /** Hard Rule 6.7: wireframe every collider / body under obj. */
  private setColliderDebugAll(obj: SceneObject, enable: boolean): void {
    const colliders = obj.getComponents("Physics.ColliderComponent");
    for (let i = 0; i < colliders.length; i++) colliders[i].debugDrawEnabled = enable;
    const bodies = obj.getComponents("Physics.BodyComponent");
    for (let i = 0; i < bodies.length; i++) bodies[i].debugDrawEnabled = enable;
    const n = obj.getChildrenCount();
    for (let i = 0; i < n; i++) this.setColliderDebugAll(obj.getChild(i), enable);
  }
}
