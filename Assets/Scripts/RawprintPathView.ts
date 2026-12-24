/**
 * RawprintPathView — the dotted trail from the raw zone through each unwiped print, in order.
 *
 * Owns:     two child visuals under `root`: the trail's dots, built from the last point set (one
 *           arch per hop, higher for longer hops), and the soft light that runs at its head while
 *           it is drawn; their two material clones.
 * Inputs:   constructor args only — root (parent of the visuals), base (the overlay's textured
 *           light material, only cloned), style (the overlay's live colours). A plain class
 *           constructed by RawprintOverlay.onAwake, so the constructor touches nothing but its own
 *           visuals. show() takes WORLD-cm points in path order.
 * Must not: hold rules state or read the snapshot itself — it draws exactly the points it is
 *           given; allocate in show() when nothing changed (it runs every frame while shown).
 */
import type { Vec3 } from "./Core/RawprintRules";
import { attachVisual, dots, sprite, tinted } from "./RawprintOverlayShapes";
import { OverlayPart, OverlayTint, clamp01, facing } from "./RawprintOverlayParts";
import type { OverlayStyle } from "./RawprintOverlayParts";
import { VIEW } from "./RawprintSceneContracts";

/** Two point sets closer than this (cm, per coordinate) share one dot list. */
const SAME_CM = 0.01;
/** Arch sampling: one sample per SAMPLE_CM of chord, never fewer than MIN_SAMPLES per arch. */
const SAMPLE_CM = 0.5;
const MIN_SAMPLES = 16;

/** How high the arch of a hop of `chord` cm stands over the straight line between its ends. */
export function archOf(chord: number): number {
  const P = VIEW.path;
  return Math.min(P.archMaxCm, Math.max(P.archMinCm, chord * P.archOfChord));
}

/**
 * Dots along the chain of arches through `pts` (root-local cm): the first on pts[0], then one
 * every spacingCm of arc length, always one on the last point, at most maxDots in total.
 * Hop a -> b: p(t) = lerp(a, b, t) + (0, arch * sin(pi t), 0), t in [0, 1].
 */
function walkArches(pts: Vec3[]): Vec3[] {
  const spacing: number = VIEW.path.spacingCm;
  const cap: number = VIEW.path.maxDots;
  const first = pts[0];
  const out: Vec3[] = [{ x: first.x, y: first.y, z: first.z }];
  let px = first.x;
  let py = first.y;
  let pz = first.z;
  let carry = 0; // arc length walked since the last dot
  let capped = false;

  for (let i = 0; i + 1 < pts.length && !capped; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const dz = b.z - a.z;
    const chord = Math.sqrt(dx * dx + dy * dy + dz * dz);
    const arch = archOf(chord);
    const steps = Math.max(MIN_SAMPLES, Math.ceil(chord / SAMPLE_CM));
    for (let k = 1; k <= steps; k++) {
      const t = k / steps;
      const qx = a.x + dx * t;
      const qy = a.y + dy * t + arch * Math.sin(Math.PI * t);
      const qz = a.z + dz * t;
      let rem = Math.sqrt((qx - px) * (qx - px) + (qy - py) * (qy - py) + (qz - pz) * (qz - pz));
      while (carry + rem >= spacing) {
        const step = spacing - carry; // 0 < step <= rem
        const f = step / rem;
        px += (qx - px) * f;
        py += (qy - py) * f;
        pz += (qz - pz) * f;
        rem -= step;
        carry = 0;
        out.push({ x: px, y: py, z: pz });
        if (out.length >= cap - 1) {
          capped = true; // keep the last slot for the end point
          break;
        }
      }
      if (capped) break;
      carry += rem;
      px = qx;
      py = qy;
      pz = qz;
    }
  }

  const last = pts[pts.length - 1];
  const end: Vec3 = { x: last.x, y: last.y, z: last.z };
  // A dot within half a spacing of the end moves onto it, so the final gap stays even.
  if (!capped && out.length > 1 && carry < spacing * 0.5) out[out.length - 1] = end;
  else out.push(end);
  return out;
}

export class RawprintPathView {
  private readonly dotsVisual: RenderMeshVisual;
  private readonly dotsTint: OverlayTint;
  private readonly dotsPart: OverlayPart;
  private readonly headT: Transform;
  private readonly headTint: OverlayTint;
  private readonly headPart: OverlayPart;
  /** WORLD-cm points (flat x, y, z) the dot list was built from: the cache key. */
  private readonly key: number[] = [];
  /** Every dot of the current path, root-local cm, in walk order. */
  private all: Vec3[] = [];
  /** Dots currently in the mesh; -1 = the mesh does not match `all`. */
  private meshCount = -1;

  constructor(private readonly root: SceneObject, base: Material, private readonly style: OverlayStyle) {
    this.dotsTint = new OverlayTint(tinted(base, style.rawPink));
    this.dotsVisual = attachVisual(root, "DottedPathDots", dots([], VIEW.path.dotCm), this.dotsTint.mat);
    this.dotsPart = new OverlayPart(this.dotsVisual);
    this.headTint = new OverlayTint(tinted(base, style.rawPink));
    const size = 2 * VIEW.path.headGlowCm;
    const head = attachVisual(root, "DottedPathHead", sprite(size, size, "glow"), this.headTint.mat);
    this.headT = head.getSceneObject().getTransform();
    this.headPart = new OverlayPart(head);
  }

  /** Show the first drawFraction of the dotted path through `points` (WORLD cm), at alpha. */
  show(points: Vec3[], drawFraction: number, alpha: number, eye: vec3): void {
    if (this.pointsChanged(points)) this.rebuild(points);
    const total = this.all.length;
    const visible = Math.min(total, Math.floor(clamp01(drawFraction) * total + 1e-6));
    if (visible > 0 && visible !== this.meshCount) {
      this.dotsVisual.mesh = dots(this.all.slice(0, visible), VIEW.path.dotCm);
      this.meshCount = visible;
    }
    const a = clamp01(alpha);
    this.dotsPart.show(visible > 0);
    this.dotsTint.set(this.style.rawPink, a);

    const running = visible > 0 && drawFraction < 1;
    this.headPart.show(running);
    if (running) {
      const q = this.all[visible - 1];
      const at = this.root.getTransform().getWorldTransform().multiplyPoint(new vec3(q.x, q.y, q.z));
      this.headT.setWorldPosition(at);
      this.headT.setWorldRotation(facing(at, eye));
      this.headTint.set(this.style.rawPink, a);
    }
  }

  /** Hide the path. The caches stay: a later show() with the same points does not rebuild. */
  hide(): void {
    this.dotsPart.show(false);
    this.headPart.show(false);
  }

  private pointsChanged(points: Vec3[]): boolean {
    const key = this.key;
    const n = points.length;
    if (key.length !== n * 3) return true;
    for (let i = 0, j = 0; i < n; i++, j += 3) {
      const p = points[i];
      if (Math.abs(p.x - key[j]) > SAME_CM || Math.abs(p.y - key[j + 1]) > SAME_CM || Math.abs(p.z - key[j + 2]) > SAME_CM) {
        return true;
      }
    }
    return false;
  }

  private rebuild(points: Vec3[]): void {
    const n = points.length;
    const key = this.key;
    key.length = n * 3;
    for (let i = 0, j = 0; i < n; i++, j += 3) {
      key[j] = points[i].x;
      key[j + 1] = points[i].y;
      key[j + 2] = points[i].z;
    }
    this.meshCount = -1;
    if (n < 2) {
      this.all = [];
      return;
    }
    // WORLD -> root-local (the visual sits at identity under root, so root-local = visual-local).
    const inv = this.root.getTransform().getInvertedWorldTransform();
    const local: Vec3[] = [];
    for (let i = 0; i < n; i++) {
      const q = inv.multiplyPoint(new vec3(points[i].x, points[i].y, points[i].z));
      local.push({ x: q.x, y: q.y, z: q.z });
    }
    this.all = walkArches(local);
  }
}
