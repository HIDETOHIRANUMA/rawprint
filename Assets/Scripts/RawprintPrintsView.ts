/**
 * RawprintPrintsView — the raw-pink fingerprint marks left on kitchen surfaces.
 *
 * Owns:     the Print_<id> SceneObjects under the Prints container, kept in sync
 *           with the rules snapshot by print id; pooling (disabled, never
 *           destroyed — LC1); per-print dim/bright opacity and hover brighten;
 *           reporting trigger phases on each print as RawprintTouchEvents.
 * Inputs:   constructor args only (plain class, built by RawprintOverlay) —
 *           container (Prints root), printMaterial (tinted raw pink),
 *           rimMaterial (tinted rim colour), onTouch (touch-event sink).
 * Must not: hold game rules, touch kitchen objects, search the scene per frame.
 */
import type { Print, Vec3 } from "./Core/RawprintRules";
import type { RawprintTouchEvent } from "./RawprintTouchSource";
import { quad, ring, attachVisual } from "./RawprintOverlayShapes";
import { printObjectName, printTargetId, VIEW } from "./RawprintSceneContracts";
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import type { InteractorEvent } from "InteractionKit.lspkg/Core/Interactor/InteractorEvent";

type TouchPhase = RawprintTouchEvent["phase"];

/** One pooled print object. `id` is the print it shows NOW; handlers read it live. */
interface PrintSlot {
  id: number;
  active: boolean;
  root: SceneObject;
  transform: Transform;
  interactable: Interactable;
  markVisual: RenderMeshVisual;
  rimVisual: RenderMeshVisual;
  markMaterial: Material; // per-print clone of printMaterial
  rimMaterial: Material; // per-print clone of rimMaterial
  normal: vec3; // world unit normal of the surface under the print
  hovered: boolean;
  markAlpha: number; // last alpha factor written to markMaterial (-1 = never)
  rimAlpha: number; // last alpha factor written to rimMaterial (-1 = never)
  unsubscribes: (() => void)[]; // emitters live on the slot's own Interactable
}

const FLIP_DIST_SQ = 1e-6; // normal within 1e-3 of (0,0,-1)
const PARALLEL_EPS = 1e-4; // |dot(ray, normal)| below this: ray runs along the plane

export class RawprintPrintsView {
  private readonly container: SceneObject;
  private readonly printMaterial: Material;
  private readonly rimMaterial: Material;
  private readonly onTouch: (e: RawprintTouchEvent) => void;
  private readonly ready: boolean;
  private markBase: vec4 = new vec4(1, 1, 1, 1);
  private rimBase: vec4 = new vec4(1, 1, 1, 1);
  private markMesh: RenderMesh | null = null; // shared by every print; built on first create
  private rimMesh: RenderMesh | null = null;
  private readonly byId = new Map<number, PrintSlot>(); // enabled objects by print id
  private readonly slots: PrintSlot[] = []; // every object ever created
  private readonly pool: PrintSlot[] = []; // disabled objects ready for reuse
  private readonly seen = new Set<number>(); // per-sync scratch (no per-frame allocation)

  constructor(
    container: SceneObject,
    printMaterial: Material,
    rimMaterial: Material,
    onTouch: (e: RawprintTouchEvent) => void
  ) {
    this.container = container;
    this.printMaterial = printMaterial;
    this.rimMaterial = rimMaterial;
    this.onTouch = onTouch;
    this.ready =
      isLive(container) && isLive(printMaterial) && isLive(rimMaterial) && typeof onTouch === "function";
    if (!this.ready) {
      print("RawprintPrintsView: container / printMaterial / rimMaterial / onTouch missing; prints are off.");
      return;
    }
    this.markBase = copyColor(printMaterial.mainPass.baseColor);
    this.rimBase = copyColor(rimMaterial.mainPass.baseColor);
  }

  /** Every frame: one enabled object per print id; quad/rim alpha from opacity + hover. */
  sync(prints: Print[], opacity: number, now: number): void {
    if (!this.ready || !prints) return;
    const seen = this.seen;
    seen.clear();
    let kept = 0;
    for (let i = 0; i < prints.length; i++) {
      const id = prints[i].id;
      if (seen.has(id)) continue;
      seen.add(id);
      if (this.byId.has(id)) kept++;
    }
    // Release first, so a print removed this frame frees its object for one added this frame.
    if (kept < this.byId.size) this.releaseUnseen();
    for (let i = 0; i < prints.length; i++) {
      const p = prints[i];
      let slot = this.byId.get(p.id);
      if (slot === undefined) slot = this.acquire(p);
      this.applyAlpha(slot, opacity);
    }
    // `now` belongs to the frozen signature; nothing here is time-based yet.
  }

  /** World position of the enabled object for `id` (a new vec3), or null when it has none. */
  getWorldPosition(id: number): vec3 | null {
    const slot = this.byId.get(id);
    return slot !== undefined ? slot.transform.getWorldPosition() : null;
  }

  // ---- pool ------------------------------------------------------------------

  private releaseUnseen(): void {
    const slots = this.slots;
    for (let i = 0; i < slots.length; i++) {
      const s = slots[i];
      if (s.active && !this.seen.has(s.id)) this.release(s);
    }
  }

  private release(s: PrintSlot): void {
    this.byId.delete(s.id);
    s.active = false;
    s.hovered = false;
    s.root.enabled = false;
    this.pool.push(s);
  }

  private acquire(p: Print): PrintSlot {
    const pooled = this.pool.pop();
    const s = pooled !== undefined ? pooled : this.create(p.id);
    s.id = p.id;
    s.root.name = printObjectName(p.id);
    this.place(s, p.point, p.normal); // prints never move once placed
    s.hovered = false;
    s.active = true;
    s.root.enabled = true;
    this.byId.set(p.id, s);
    return s;
  }

  private create(id: number): PrintSlot {
    const V = VIEW.print;
    if (this.markMesh === null) this.markMesh = quad(V.quadCm, V.quadCm);
    if (this.rimMesh === null) this.rimMesh = ring(V.rimRadiusCm, V.rimLineCm);
    // Built while still at the (enabled) scene root, so the Interactable's onAwake
    // runs inline even if the container is hidden right now; parented at the end.
    const root = global.scene.createSceneObject(printObjectName(id));
    const markMaterial = this.printMaterial.clone();
    const rimMaterial = this.rimMaterial.clone();
    const markVisual = attachVisual(root, "PrintMark", this.markMesh, markMaterial);
    const rimVisual = attachVisual(root, "PrintRim", this.rimMesh, rimMaterial);
    const rimT = rimVisual.getSceneObject().getTransform();
    rimT.setLocalRotation(quat.angleAxis(Math.PI / 2, vec3.right())); // ring's +Y normal -> +Z
    rimT.setLocalScale(new vec3(V.rimOvalX, 1, 1)); // ridge oval: 82% as wide as tall
    // Coplanar transparent layers can swap sort order frame to frame: lift the rim 0.02 cm
    // along the print normal and draw it after the mark, so it always sits on top.
    rimT.setLocalPosition(new vec3(0, 0, 0.02));
    rimVisual.setRenderOrder(markVisual.getRenderOrder() + 1);
    // Collider FIRST: the Interactable's inline onAwake registers the collider it finds.
    const collider = root.createComponent("Physics.ColliderComponent") as ColliderComponent;
    const box = Shape.createBoxShape();
    box.size = new vec3(V.hitBoxCm.x, V.hitBoxCm.y, V.hitBoxCm.z); // thin along local Z = the normal
    collider.shape = box;
    const interactable = root.createComponent(Interactable.getTypeName()) as Interactable;
    root.setParent(this.container);
    const slot: PrintSlot = {
      id,
      active: false,
      root,
      transform: root.getTransform(),
      interactable,
      markVisual,
      rimVisual,
      markMaterial,
      rimMaterial,
      normal: vec3.forward(),
      hovered: false,
      markAlpha: -1,
      rimAlpha: -1,
      unsubscribes: [],
    };
    this.subscribe(slot);
    this.slots.push(slot);
    return slot;
  }

  /**
   * Pose: lifted liftCm off the surface along the normal; local +Z mapped onto the normal.
   * A zero or non-finite normal falls back to up (0, 1, 0), so no print is ever unoriented.
   */
  private place(s: PrintSlot, point: Vec3, normal: Vec3): void {
    let n = new vec3(normal.x, normal.y, normal.z);
    const len = n.length;
    n = isFinite(len) && len > 1e-6 ? n.uniformScale(1 / len) : vec3.up();
    s.normal = n;
    const lift = VIEW.print.liftCm;
    s.transform.setWorldPosition(new vec3(point.x + n.x * lift, point.y + n.y * lift, point.z + n.z * lift));
    const dz = n.z + 1;
    const towardMinusZ = n.x * n.x + n.y * n.y + dz * dz < FLIP_DIST_SQ;
    s.transform.setWorldRotation(
      towardMinusZ ? quat.angleAxis(Math.PI, vec3.up()) : quat.rotationFromTo(vec3.forward(), n)
    );
  }

  // ---- look ------------------------------------------------------------------

  /** Writes a material only when that print's alpha factor actually changed. */
  private applyAlpha(s: PrintSlot, opacity: number): void {
    const markA = s.hovered ? VIEW.print.hoverAlpha : opacity;
    const rimA = s.hovered ? 1 : opacity;
    if (markA !== s.markAlpha) {
      s.markAlpha = markA;
      s.markMaterial.mainPass.baseColor = withAlpha(this.markBase, markA);
    }
    if (rimA !== s.rimAlpha) {
      s.rimAlpha = rimA;
      s.rimMaterial.mainPass.baseColor = withAlpha(this.rimBase, rimA);
    }
  }

  // ---- touch -----------------------------------------------------------------

  /** Once per object, at creation. Handlers read the slot's CURRENT id, so reuse is safe. */
  private subscribe(slot: PrintSlot): void {
    const target = slot.interactable;
    slot.unsubscribes.push(
      target.onHoverEnter.add((e: InteractorEvent) => {
        if (e && e.target === target) slot.hovered = true;
      }),
      target.onHoverExit.add((e: InteractorEvent) => {
        if (e && e.target === target) slot.hovered = false;
      }),
      target.onTriggerStart.add((e: InteractorEvent) => this.report(slot, "begin", e)),
      target.onTriggerUpdate.add((e: InteractorEvent) => this.report(slot, "update", e)),
      target.onTriggerEnd.add((e: InteractorEvent) => this.report(slot, "end", e)),
      target.onTriggerEndOutside.add((e: InteractorEvent) => this.report(slot, "end", e)),
      target.onTriggerCanceled.add((e: InteractorEvent) => this.report(slot, "end", e))
    );
  }

  private report(slot: PrintSlot, phase: TouchPhase, e: InteractorEvent): void {
    if (!e || e.target !== slot.interactable) return;
    const n = slot.normal;
    this.onTouch({
      targetId: printTargetId(slot.id),
      phase,
      point: this.touchPoint(slot, e),
      normal: new vec3(n.x, n.y, n.z),
      anchor: null,
    });
  }

  /**
   * The interactor ray on the print's plane — keeps moving while a held trigger drags
   * off the 5 cm box, so a click-and-drag reads as a rub. Fallbacks: the ray's collider
   * hit, then the print root. Always a new vec3.
   */
  private touchPoint(slot: PrintSlot, e: InteractorEvent): vec3 {
    const planePoint = slot.transform.getWorldPosition(); // a fresh vec3
    const interactor = e.interactor;
    const origin = interactor ? interactor.startPoint : null;
    const rawDir = interactor ? interactor.direction : null;
    if (origin && rawDir) {
      const dir = rawDir.normalize();
      const n = slot.normal;
      const denom = dir.dot(n);
      if (Math.abs(denom) > PARALLEL_EPS) {
        const t = planePoint.sub(origin).dot(n) / denom;
        if (t > 0) return origin.add(dir.uniformScale(t));
      }
    }
    const info = interactor ? interactor.targetHitInfo : null;
    const hitPos = info && info.hit ? info.hit.position : null;
    if (hitPos) return new vec3(hitPos.x, hitPos.y, hitPos.z);
    return planePoint;
  }
}

function isLive(o: unknown): boolean {
  return o !== undefined && o !== null && !isNull(o);
}

function copyColor(c: vec4 | null | undefined): vec4 {
  return c ? new vec4(c.r, c.g, c.b, c.a) : new vec4(1, 1, 1, 1);
}

function withAlpha(base: vec4, alpha: number): vec4 {
  return new vec4(base.r, base.g, base.b, base.a * alpha);
}
