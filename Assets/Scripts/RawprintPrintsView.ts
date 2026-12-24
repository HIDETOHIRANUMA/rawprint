/**
 * RawprintPrintsView — the raw-pink skin marks left on kitchen things.
 *
 * Owns:     the Print_<id> SceneObjects under the Prints container, kept in sync with the rules
 *           snapshot by print id and pooled (disabled, never destroyed); on each one: a mesh per
 *           mark (fingertip, whole finger, thumb, palm) that follows the surface it lies on, the
 *           ring of light that opens around the print when the trail reaches it, the touch box over its
 *           marks, and its look: stamped down with a flash, dim while the hands are raw, bright
 *           once lit, turning cyan as it is rubbed, and once wiped a cyan ghost that fades.
 *           Reports its trigger phases as RawprintTouchEvents.
 * Inputs:   constructor args only (plain class, built by RawprintOverlay) — container (the Prints
 *           root), base (the overlay's textured light material, only cloned), style (the overlay's
 *           live colours), onTouch (touch-event sink).
 * Must not: hold game rules, touch kitchen objects, search the scene per frame.
 */
import type { Mark, MarkKind, Print, Vec3 } from "./Core/RawprintRules";
import type { RawprintTouchEvent } from "./RawprintTouchSource";
import { Sketch, attachVisual, circle, poseOf, skinPatch, tinted } from "./RawprintOverlayShapes";
import type { Pose } from "./RawprintOverlayShapes";
import { OverlayPart, OverlayTint, breath, childOf, clamp01, easeOut, facing, overshoot, rinsed, swell } from "./RawprintOverlayParts";
import type { OverlayStyle } from "./RawprintOverlayParts";
import { printObjectName, printTargetId, VIEW } from "./RawprintSceneContracts";
import type { MarkCell } from "./RawprintSceneContracts";
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import type { InteractorEvent } from "InteractionKit.lspkg/Core/Interactor/InteractorEvent";

type TouchPhase = RawprintTouchEvent["phase"];

/** One pooled print object. `id` is the print it shows NOW; handlers read it live. */
interface PrintSlot {
  id: number;
  active: boolean;
  leftAt: number; // when it was wiped: it fades as a ghost, untouchable; -1 while it is a print
  root: SceneObject;
  transform: Transform;
  box: BoxShape;
  collider: ColliderComponent;
  interactable: Interactable;
  marksRoot: SceneObject; // swells and stamps; the touch box on the root keeps its size
  marks: RenderMeshVisual[];
  markCount: number;
  tint: OverlayTint;
  beacon: RenderMeshVisual;
  beaconT: Transform;
  beaconPart: OverlayPart;
  beaconTint: OverlayTint;
  glow: RenderMeshVisual; // soft light around the print, under its marks
  glowTint: OverlayTint;
  normal: vec3; // world unit normal of the surface under the print
  centre: vec3; // world middle of its marks
  hovered: boolean;
  unsubscribes: (() => void)[]; // emitters live on the slot's own Interactable
}

/** The drawings each kind of mark takes in turn. */
const CELLS: Record<MarkKind, MarkCell[]> = {
  tip: ["tipLoop", "tipWhorl", "tipArch"],
  finger: ["fingerB", "fingerA", "fingerC", "fingerD"],
  thumb: ["thumb"],
  palm: ["palm"],
};
/** The kitchen is drawn at 0; what skips the depth test has to come after it, the marks on top of their glow. */
const ORDER = { glow: 2, marks: 3 };
const GHOST_S = 0.55; // how long a wiped print glows clean before it is gone
const WIPED_RING = 0.65; // its ring closes in to this share while it is rubbed ...
const GHOST_RING = 1.35; // ... and opens to this one as the print goes
const PARALLEL_EPS = 1e-4; // |dot(ray, normal)| below this: the ray runs along the plane

export class RawprintPrintsView {
  private readonly byId = new Map<number, PrintSlot>(); // enabled objects by print id
  private readonly slots: PrintSlot[] = []; // every object ever created
  private readonly pool: PrintSlot[] = []; // disabled objects ready for reuse
  private readonly seen = new Set<number>(); // per-sync scratch (no per-frame allocation)

  constructor(
    private readonly container: SceneObject,
    private readonly base: Material,
    private readonly style: OverlayStyle,
    private readonly onTouch: (e: RawprintTouchEvent) => void
  ) {}

  /** Every frame: one enabled object per print id, posed once, its look from the rules' times. */
  sync(prints: Print[], wipe: { printId: number; progress: number }, eye: vec3, now: number): void {
    const seen = this.seen;
    seen.clear();
    let kept = 0;
    for (let i = 0; i < prints.length; i++) {
      if (seen.has(prints[i].id)) continue;
      seen.add(prints[i].id);
      if (this.byId.has(prints[i].id)) kept++;
    }
    // Release first, so a print removed this frame frees its object for one added this frame.
    if (kept < this.byId.size) this.releaseUnseen(now);
    for (let i = 0; i < prints.length; i++) {
      const p = prints[i];
      let slot = this.byId.get(p.id);
      if (slot === undefined) slot = this.acquire(p);
      else if (slot.markCount !== p.marks.length) this.shape(slot, p); // more fingers landed
      this.look(slot, p, wipe.printId === p.id ? wipe.progress : 0, eye, now);
    }
    this.fadeGhosts(now);
  }

  /** World middle of the print's marks (a new vec3), or null when it has none on show. */
  getWorldPosition(id: number): vec3 | null {
    const slot = this.byId.get(id);
    return slot !== undefined ? new vec3(slot.centre.x, slot.centre.y, slot.centre.z) : null;
  }

  // ---- pool ------------------------------------------------------------------

  private releaseUnseen(now: number): void {
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i];
      if (!s.active || this.seen.has(s.id)) continue;
      this.byId.delete(s.id);
      s.active = false;
      s.hovered = false;
      s.collider.enabled = false; // nothing to touch any more
      s.leftAt = now;
    }
  }

  /** A wiped print's skin stays for a moment as clean light, then its object is free again. */
  private fadeGhosts(now: number): void {
    for (let i = 0; i < this.slots.length; i++) {
      const s = this.slots[i];
      if (s.leftAt < 0) continue;
      const u = clamp01((now - s.leftAt) / GHOST_S);
      if (u < 1) {
        const size = 1 + 0.08 * easeOut(u);
        s.tint.set(this.style.cleanCyan, 1 - u);
        s.marksRoot.getTransform().setLocalScale(new vec3(size, size, 1));
        const ring = WIPED_RING + (GHOST_RING - WIPED_RING) * easeOut(u);
        s.beaconT.setWorldScale(new vec3(ring, ring, 1));
        s.beaconTint.set(this.style.cleanCyan, 1 - u);
        s.glowTint.set(this.style.cleanCyan, VIEW.print.glowAlpha * (1 - u));
        continue;
      }
      s.leftAt = -1;
      s.root.enabled = false;
      this.pool.push(s);
    }
  }

  private acquire(p: Print): PrintSlot {
    const s = this.pool.pop() || this.create(p.id);
    s.id = p.id;
    s.root.name = printObjectName(p.id);
    this.shape(s, p);
    s.hovered = false;
    s.active = true;
    s.collider.enabled = true;
    s.root.enabled = true;
    this.byId.set(p.id, s);
    return s;
  }

  private create(id: number): PrintSlot {
    // Built while still at the (enabled) scene root, so the Interactable's onAwake
    // runs inline even if the container is hidden right now; parented at the end.
    const root = global.scene.createSceneObject(printObjectName(id));
    const marksRoot = childOf(root, "PrintMarks");
    const beaconTint = new OverlayTint(tinted(this.base, this.style.rawPink));
    beaconTint.mat.mainPass.depthTest = false; // it faces the eye: the thing it marks would cut it
    const beaconRoot = childOf(root, "PrintBeacon");
    const beacon = attachVisual(beaconRoot, "PrintRing", new Sketch("face").mesh("beacon"), beaconTint.mat);
    beacon.setRenderOrder(ORDER.marks);
    const glowTint = new OverlayTint(tinted(this.base, this.style.rawPink));
    glowTint.mat.mainPass.depthTest = false;
    const glow = attachVisual(beaconRoot, "PrintGlow", new Sketch("face").mesh("glow"), glowTint.mat);
    glow.setRenderOrder(ORDER.glow);
    // Collider FIRST: the Interactable's inline onAwake registers the collider it finds.
    const collider = root.createComponent("Physics.ColliderComponent") as ColliderComponent;
    const box = Shape.createBoxShape();
    collider.shape = box;
    const interactable = root.createComponent(Interactable.getTypeName()) as Interactable;
    root.setParent(this.container);
    const slot: PrintSlot = {
      id,
      active: false,
      leftAt: -1,
      root,
      transform: root.getTransform(),
      box,
      collider,
      interactable,
      marksRoot,
      marks: [],
      markCount: 0,
      tint: new OverlayTint(tinted(this.base, this.style.rawPink)),
      beacon,
      beaconT: beaconRoot.getTransform(),
      beaconPart: new OverlayPart(beaconRoot),
      beaconTint,
      glow,
      glowTint,
      normal: vec3.up(),
      centre: vec3.zero(),
      hovered: false,
      unsubscribes: [],
    };
    this.subscribe(slot);
    this.slots.push(slot);
    return slot;
  }

  // ---- shape ------------------------------------------------------------------

  /** Poses the root over the middle of the marks, facing out, and lays every mark on its surface. */
  private shape(s: PrintSlot, p: Print): void {
    const V = VIEW.print;
    const touched = poseOf(p.point, p.normal, p.marks[0].along);
    const b = boundsOf(p.marks, touched);
    const mid = fromFrame(touched, (b.lo.x + b.hi.x) / 2, (b.lo.y + b.hi.y) / 2, (b.lo.z + b.hi.z) / 2);
    const pose: Pose = { at: mid, x: touched.x, y: touched.y, z: touched.z };
    s.normal = new vec3(pose.z.x, pose.z.y, pose.z.z);
    s.centre = new vec3(mid.x, mid.y, mid.z);
    s.transform.setWorldPosition(s.centre);
    s.transform.setWorldRotation(quat.lookAt(s.normal, new vec3(pose.y.x, pose.y.y, pose.y.z)));
    s.box.size = new vec3(
      Math.max(V.hitMinCm, b.hi.x - b.lo.x + 2 * V.hitPadCm),
      Math.max(V.hitMinCm, b.hi.y - b.lo.y + 2 * V.hitPadCm),
      b.hi.z - b.lo.z + V.hitDepthCm
    );

    const used: Record<MarkKind, number> = { tip: p.id, finger: 0, thumb: 0, palm: 0 };
    for (let i = 0; i < p.marks.length; i++) {
      const m = p.marks[i];
      const cells = CELLS[m.kind];
      const mesh = skinPatch(m, cells[used[m.kind]++ % cells.length], pose, V.liftCm, V.gridSteps);
      if (i < s.marks.length) {
        s.marks[i].mesh = mesh;
        s.marks[i].enabled = true;
      } else {
        const v = attachVisual(s.marksRoot, "PrintMark_" + i, mesh, s.tint.mat);
        v.setRenderOrder(ORDER.marks);
        s.marks.push(v);
      }
    }
    for (let i = p.marks.length; i < s.marks.length; i++) s.marks[i].enabled = false;
    s.markCount = p.marks.length;

    const reach = Math.max(V.beaconMinCm, Math.hypot(b.hi.x - b.lo.x, b.hi.y - b.lo.y) / 2 + V.beaconPadCm);
    s.beacon.mesh = new Sketch("face").lit(circle(reach), V.beaconLineCm, true).mesh("beacon");
    s.glow.mesh = new Sketch("face").spot({ x: 0, y: 0 }, reach * V.glowOfRing).mesh("glow");
  }

  // ---- look ------------------------------------------------------------------

  private look(s: PrintSlot, p: Print, wiped: number, eye: vec3, now: number): void {
    const V = VIEW.print;
    const st = this.style;
    const age = now - p.createdAt;
    const lit = p.litAt >= 0 && now >= p.litAt;
    const since = now - p.litAt;

    let size = 1 + (V.stampScale - 1) * (1 - easeOut(age / V.stampS));
    let alpha = st.rawPrintOpacity + (1 - st.rawPrintOpacity) * (1 - easeOut(age / V.flashS));
    if (lit) {
      alpha = 1;
      size *= 1 + (V.litPopScale - 1) * swell(since / V.litPopS);
    }
    if (s.hovered) alpha = 1;
    const k = clamp01(wiped);
    s.tint.set(k > 0 ? rinsed(st.rawPink, st.cleanCyan, k) : st.rawPink, alpha);
    s.marksRoot.getTransform().setLocalScale(new vec3(size, size, 1));

    s.beaconPart.show(lit);
    if (!lit) return;
    s.beaconT.setWorldPosition(s.centre);
    s.beaconT.setWorldRotation(facing(s.centre, eye));
    const open = Math.max(0.05, overshoot(since / V.litPopS)) * (1 - (1 - WIPED_RING) * k);
    s.beaconT.setWorldScale(new vec3(open, open, 1));
    const rest = V.beaconAlpha * (0.7 + 0.3 * breath(now - p.litAt, V.beaconBreathS));
    const glow = s.hovered || k > 0 ? 1 : rest + (1 - rest) * (1 - easeOut(since / V.flashS));
    const color = k > 0 ? rinsed(st.rawPink, st.cleanCyan, k) : st.rawPink;
    s.beaconTint.set(color, glow);
    s.glowTint.set(color, V.glowAlpha * glow);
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
   * off the touch box, so a click-and-drag reads as a rub. Fallbacks: the ray's collider
   * hit, then the print's middle. Always a new vec3.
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

/** The box around every mark, in the frame `f` (each mark counted as flat). */
function boundsOf(marks: Mark[], f: Pose): { lo: Vec3; hi: Vec3 } {
  const lo = { x: Infinity, y: Infinity, z: Infinity };
  const hi = { x: -Infinity, y: -Infinity, z: -Infinity };
  for (let i = 0; i < marks.length; i++) {
    const m = marks[i];
    const own = poseOf(m.point, m.normal, m.along);
    for (let c = 0; c < 4; c++) {
      const s = ((c & 1 ? 1 : -1) * m.widthCm) / 2;
      const t = ((c & 2 ? 1 : -1) * m.lengthCm) / 2;
      const d = {
        x: m.point.x + own.x.x * s + own.y.x * t - f.at.x,
        y: m.point.y + own.x.y * s + own.y.y * t - f.at.y,
        z: m.point.z + own.x.z * s + own.y.z * t - f.at.z,
      };
      const q = {
        x: d.x * f.x.x + d.y * f.x.y + d.z * f.x.z,
        y: d.x * f.y.x + d.y * f.y.y + d.z * f.y.z,
        z: d.x * f.z.x + d.y * f.z.y + d.z * f.z.z,
      };
      lo.x = Math.min(lo.x, q.x); lo.y = Math.min(lo.y, q.y); lo.z = Math.min(lo.z, q.z);
      hi.x = Math.max(hi.x, q.x); hi.y = Math.max(hi.y, q.y); hi.z = Math.max(hi.z, q.z);
    }
  }
  return { lo, hi };
}

function fromFrame(f: Pose, x: number, y: number, z: number): Vec3 {
  return {
    x: f.at.x + f.x.x * x + f.y.x * y + f.z.x * z,
    y: f.at.y + f.x.y * x + f.y.y * y + f.z.y * z,
    z: f.at.z + f.x.z * x + f.y.z * y + f.z.z * z,
  };
}
