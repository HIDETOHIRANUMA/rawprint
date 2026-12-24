/**
 * RawprintOverlayShapes.ts — everything the overlay draws, as small meshes over one texture.
 *
 * Owns: Sketch, a pen for flat drawings in centimetres (solid lines with round ends, soft light
 *   along a line, filled discs); outline helpers (circle, arcLine, roundRect, softCorners); the
 *   skin patch that lays one mark of a print on its surface, bent around thin things; a sprite (one
 *   atlas cell on a quad); the trail's dots; and the helpers that attach a mesh with a tinted
 *   material clone.
 *   One texture does it all: Assets/Textures/RawprintMarks.png. Its "glow" cell is a Gaussian spot,
 *   so its middle texel paints solid light and a slice through it paints a halo of any strength.
 *   Drawings lie "flat" (local XZ, facing +Y, y of the drawing pointing to -Z: a table top) or
 *   stand as a "face" (local XY, facing +Z). Every mesh: position(3) + normal(3) + texture0(2),
 *   Triangles, UInt16 indices, at most 65535 vertices, winding agreeing with the normal.
 *   Bad numbers never throw: a drawing degrades to one zero-area triangle.
 * Inputs: none (plain module, nothing wired in the Inspector).
 * Must not: hold state between calls, look anything up in the scene, or import a package. It creates
 *   only the child SceneObject and RenderMeshVisual of attachVisual.
 */
import type { Mark, Vec3 } from "./Core/RawprintRules";
import { cellUv, VIEW } from "./RawprintSceneContracts";
import type { MarkCell } from "./RawprintSceneContracts";

/** A point of a drawing (cm). On a "flat" drawing y runs away from the user. */
export interface Pt {
  x: number;
  y: number;
}
export type Plane = "flat" | "face";

/** Interleaved vertex floats, triangle indices, vertex count. */
type Geo = { v: number[]; i: number[]; n: number };
type Uv = { u: number; v: number };

const STRIDE = 8; // position 3 + normal 3 + texture0 2
const MAX_VERTS = 65535;
const TAU = Math.PI * 2;
const CAP_STEPS = 8; // a round line end is half a 16-sided disc
const TAG = "[RawprintOverlayShapes] ";

/** The glow cell is exp(-(r / GLOW_WIDTH)^2), r = 1 at the rim (tools/make_marks_atlas.py). */
const GLOW_WIDTH = 0.36;
const GLOW = cellUv("glow");
const GLOW_U = (GLOW.u0 + GLOW.u1) / 2;
const GLOW_V = (GLOW.v0 + GLOW.v1) / 2;
/** Solid light: the opaque middle of the glow. */
const SOLID: Uv = { u: GLOW_U, v: GLOW_V };

// ------------------------------------------------------------------ outlines

/** A closed circle, clockwise from the top. */
export function circle(radiusCm: number, steps: number = 96): Pt[] {
  const out: Pt[] = [];
  for (let k = 0; k < steps; k++) out.push({ x: Math.sin((k / steps) * TAU) * radiusCm, y: Math.cos((k / steps) * TAU) * radiusCm });
  return out;
}

/** Part of a circle, clockwise from the top, between two angles (radians). */
export function arcLine(radiusCm: number, from: number, to: number, steps: number = 10): Pt[] {
  const out: Pt[] = [];
  for (let k = 0; k <= steps; k++) {
    const a = from + ((to - from) * k) / steps;
    out.push({ x: Math.sin(a) * radiusCm, y: Math.cos(a) * radiusCm });
  }
  return out;
}

/** The points of a line with its corners rounded to a radius (its ends stay). */
export function softCorners(points: Pt[], radiusCm: number, closed: boolean = false, steps: number = 6): Pt[] {
  const n = points.length;
  const out: Pt[] = [];
  for (let k = 0; k < n; k++) {
    const p = points[k];
    if (!closed && (k === 0 || k === n - 1)) {
      out.push(p);
      continue;
    }
    const a = points[(k + n - 1) % n];
    const b = points[(k + 1) % n];
    const la = Math.hypot(a.x - p.x, a.y - p.y);
    const lb = Math.hypot(b.x - p.x, b.y - p.y);
    const cut = Math.min(radiusCm, la / 2, lb / 2);
    const from = { x: p.x + ((a.x - p.x) / la) * cut, y: p.y + ((a.y - p.y) / la) * cut };
    const to = { x: p.x + ((b.x - p.x) / lb) * cut, y: p.y + ((b.y - p.y) / lb) * cut };
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const u = 1 - t;
      out.push({ x: u * u * from.x + 2 * u * t * p.x + t * t * to.x, y: u * u * from.y + 2 * u * t * p.y + t * t * to.y });
    }
  }
  return out;
}

/** A closed rectangle around the origin with round corners. */
export function roundRect(widthCm: number, heightCm: number, radiusCm: number): Pt[] {
  const x = widthCm / 2;
  const y = heightCm / 2;
  return softCorners([{ x: -x, y: y }, { x: x, y: y }, { x: x, y: -y }, { x: -x, y: -y }], radiusCm, true);
}

// ------------------------------------------------------------------ the pen

export class Sketch {
  private readonly g: Geo = { v: [], i: [], n: 0 };

  constructor(private readonly plane: Plane) {}

  /** A solid line with round ends (closed: a loop). */
  line(points: Pt[], widthCm: number, closed: boolean = false): Sketch {
    this.stroke(points, widthCm / 2, closed, SOLID, SOLID, SOLID);
    return this;
  }

  /** Soft light along a line: `alpha` in its middle, gone `reachCm` to each side. */
  glow(points: Pt[], reachCm: number, alpha: number, closed: boolean = false): Sketch {
    const a = Math.min(0.999, Math.max(0.001, alpha));
    const u = GLOW_U + GLOW_WIDTH * Math.sqrt(-Math.log(a)) * (GLOW.u1 - GLOW_U);
    this.stroke(points, reachCm, closed, { u, v: GLOW.v1 }, { u, v: GLOW.v0 }, { u, v: GLOW_V });
    return this;
  }

  /** A line made of light: the halo under it, then the solid line. */
  lit(points: Pt[], widthCm: number, closed: boolean = false): Sketch {
    return this.glow(points, widthCm * VIEW.halo.reach, VIEW.halo.alpha, closed).line(points, widthCm, closed);
  }

  /** A filled disc. */
  disc(at: Pt, radiusCm: number, steps: number = 48): Sketch {
    const c = this.vert(at.x, at.y, SOLID);
    const rim = circle(radiusCm, steps);
    const first = this.g.n;
    for (let k = 0; k < rim.length; k++) this.vert(at.x + rim[k].x, at.y + rim[k].y, SOLID);
    for (let k = 0; k < rim.length; k++) this.tri(c, first + k, first + ((k + 1) % rim.length));
    return this;
  }

  /** A soft round light: 1 in the middle, nothing at `radiusCm`. */
  spot(at: Pt, radiusCm: number): Sketch {
    const r = radiusCm;
    const a = this.vert(at.x - r, at.y - r, { u: GLOW.u0, v: GLOW.v0 });
    const b = this.vert(at.x + r, at.y - r, { u: GLOW.u1, v: GLOW.v0 });
    const c = this.vert(at.x + r, at.y + r, { u: GLOW.u1, v: GLOW.v1 });
    const d = this.vert(at.x - r, at.y + r, { u: GLOW.u0, v: GLOW.v1 });
    this.tri(a, b, c);
    this.tri(a, c, d);
    return this;
  }

  mesh(label: string): RenderMesh {
    return build(this.g, label);
  }

  /** A band of half width `hw` along the points; texture `left` / `right` at its edges, `mid` on its line. */
  private stroke(points: Pt[], hw: number, closed: boolean, left: Uv, right: Uv, mid: Uv): void {
    const p = distinct(points, closed);
    const n = p.length;
    if (n < 2 || !(hw > 0)) return;
    const base = this.g.n;
    const side: Pt[] = [];
    for (let k = 0; k < n; k++) {
      const before = closed || k > 0 ? direction(p[(k + n - 1) % n], p[k]) : direction(p[k], p[k + 1]);
      const after = closed || k < n - 1 ? direction(p[k], p[(k + 1) % n]) : before;
      let tx = before.x + after.x;
      let ty = before.y + after.y;
      const l = Math.hypot(tx, ty);
      if (l > 1e-6) {
        tx /= l;
        ty /= l;
      } else {
        tx = after.x;
        ty = after.y;
      }
      // Wider at a bend, so the band keeps its width along both legs (never more than twice).
      const w = hw / Math.max(0.5, tx * after.x + ty * after.y);
      const s = { x: -ty, y: tx };
      side.push(s);
      this.vert(p[k].x + s.x * w, p[k].y + s.y * w, left);
      this.vert(p[k].x - s.x * w, p[k].y - s.y * w, right);
    }
    const spans = closed ? n : n - 1;
    for (let k = 0; k < spans; k++) {
      const a = base + 2 * k;
      const b = base + 2 * ((k + 1) % n);
      this.tri(a, a + 1, b + 1);
      this.tri(a, b + 1, b);
    }
    if (!closed) {
      this.cap(p[0], side[0], hw, left, mid);
      this.cap(p[n - 1], { x: -side[n - 1].x, y: -side[n - 1].y }, hw, right, mid);
    }
  }

  /** Half a disc past a line end, from the `side` edge around to the other one. */
  private cap(at: Pt, side: Pt, hw: number, rim: Uv, mid: Uv): void {
    const c = this.vert(at.x, at.y, mid);
    const first = this.g.n;
    for (let k = 0; k <= CAP_STEPS; k++) {
      const a = (k / CAP_STEPS) * Math.PI;
      const co = Math.cos(a);
      const si = Math.sin(a);
      this.vert(at.x + (side.x * co - side.y * si) * hw, at.y + (side.x * si + side.y * co) * hw, rim);
    }
    for (let k = 0; k < CAP_STEPS; k++) this.tri(c, first + k, first + k + 1);
  }

  private vert(x: number, y: number, uv: Uv): number {
    if (this.plane === "flat") return vertex(this.g, x, 0, -y, 0, 1, 0, uv.u, uv.v);
    return vertex(this.g, x, y, 0, 0, 0, 1, uv.u, uv.v);
  }

  /** A triangle, turned if needed so it faces the drawing's normal. */
  private tri(a: number, b: number, c: number): void {
    const v = this.g.v;
    const second = this.plane === "flat" ? 2 : 1;
    const up = this.plane === "flat" ? -1 : 1;
    const ax = v[a * STRIDE], ay = up * v[a * STRIDE + second];
    const bx = v[b * STRIDE], by = up * v[b * STRIDE + second];
    const cx = v[c * STRIDE], cy = up * v[c * STRIDE + second];
    if ((bx - ax) * (cy - ay) - (by - ay) * (cx - ax) < 0) this.g.i.push(a, c, b);
    else this.g.i.push(a, b, c);
  }
}

// ------------------------------------------------------------------ skin

/** An orthonormal frame: a print's root sits at `at`, facing `z`. */
export interface Pose {
  at: Vec3;
  x: Vec3;
  y: Vec3;
  z: Vec3;
}

/**
 * One mark of a print as a small grid in the frame of its print's root, `liftCm` off the surface.
 * On a round thing (mark.axis, mark.radiusCm) the grid bends around the axis, so a fingertip wraps
 * a tap lever the way skin does.
 */
export function skinPatch(mark: Mark, cell: MarkCell, root: Pose, liftCm: number, steps: number): RenderMesh {
  const n = unit(mark.normal);
  const along = unit(reject(mark.along, n));
  const across = cross(along, n); // to the right of the way the finger points
  const span = VIEW.print.spanOfCell;
  const hl = mark.lengthCm / span / 2;
  const hw = mark.widthCm / span / 2;
  const uv = cellUv(cell);
  const bent = mark.axis !== null && mark.radiusCm > 0;
  const axis = bent ? unit(reject(mark.axis as Vec3, n)) : along;
  const around = cross(axis, n);
  const r = mark.radiusCm;

  const g: Geo = { v: [], i: [], n: 0 };
  for (let j = 0; j <= steps; j++) {
    for (let i = 0; i <= steps; i++) {
      const s = -1 + (2 * i) / steps;
      const t = -1 + (2 * j) / steps;
      const flat = add(scale(across, s * hw), scale(along, t * hl));
      let offset: Vec3;
      let normal: Vec3;
      if (bent) {
        const a = dot(flat, axis);
        const turn = dot(flat, around) / r;
        const c = Math.cos(turn);
        const sn = Math.sin(turn);
        offset = add(add(scale(axis, a), scale(around, (r + liftCm) * sn)), scale(n, (r + liftCm) * c - r));
        normal = add(scale(n, c), scale(around, sn));
      } else {
        offset = add(flat, scale(n, liftCm));
        normal = n;
      }
      const p = into(root, sub(add(mark.point, offset), root.at));
      const q = into(root, normal);
      const u = mark.left ? 1 - i / steps : i / steps;
      vertex(g, p.x, p.y, p.z, q.x, q.y, q.z, uv.u0 + (uv.u1 - uv.u0) * u, uv.v0 + (uv.v1 - uv.v0) * (j / steps));
    }
  }
  const row = steps + 1;
  for (let j = 0; j < steps; j++) {
    for (let i = 0; i < steps; i++) {
      const a = j * row + i; // i runs across (right), j along: counter-clockwise seen from outside
      g.i.push(a, a + 1, a + row + 1, a, a + row + 1, a + row);
    }
  }
  return build(g, "skinPatch");
}

// ------------------------------------------------------------------ sprite and dots

/** One atlas cell on a standing quad (facing +Z), centred at the origin. */
export function sprite(widthCm: number, heightCm: number, cell: MarkCell): RenderMesh {
  const uv = cellUv(cell);
  const x = widthCm / 2;
  const y = heightCm / 2;
  const g: Geo = { v: [], i: [], n: 0 };
  vertex(g, -x, -y, 0, 0, 0, 1, uv.u0, uv.v0);
  vertex(g, x, -y, 0, 0, 0, 1, uv.u1, uv.v0);
  vertex(g, x, y, 0, 0, 0, 1, uv.u1, uv.v1);
  vertex(g, -x, y, 0, 0, 0, 1, uv.u0, uv.v1);
  g.i.push(0, 1, 2, 0, 2, 3);
  return build(g, "sprite");
}

const DOT_LON = 6;
const DOT_LAT = 4;
const DOT_MAX = 2400;

/** A small round bead (low-poly sphere) of diameter dotCm at each local point. */
export function dots(points: Vec3[], dotCm: number): RenderMesh {
  const g: Geo = { v: [], i: [], n: 0 };
  const count = Math.min(points.length, DOT_MAX);
  for (let k = 0; k < count; k++) {
    const p = points[k];
    if (isFinite(p.x) && isFinite(p.y) && isFinite(p.z)) bead(g, p, dotCm / 2);
  }
  return build(g, "dots");
}

function bead(g: Geo, at: Vec3, r: number): void {
  const put = (x: number, y: number, z: number): number =>
    vertex(g, at.x + x * r, at.y + y * r, at.z + z * r, x, y, z, SOLID.u, SOLID.v);
  const north = put(0, 1, 0);
  for (let la = 1; la < DOT_LAT; la++) {
    const phi = (la / DOT_LAT) * Math.PI;
    for (let lo = 0; lo < DOT_LON; lo++) {
      const th = (lo / DOT_LON) * TAU;
      put(Math.sin(th) * Math.sin(phi), Math.cos(phi), Math.cos(th) * Math.sin(phi));
    }
  }
  const south = put(0, -1, 0);
  for (let lo = 0; lo < DOT_LON; lo++) {
    const next = (lo + 1) % DOT_LON;
    g.i.push(north, north + 1 + lo, north + 1 + next);
    for (let la = 0; la < DOT_LAT - 2; la++) {
      const a = north + 1 + la * DOT_LON + lo;
      const b = north + 1 + la * DOT_LON + next;
      g.i.push(a, a + DOT_LON, b + DOT_LON, a, b + DOT_LON, b);
    }
    const last = north + 1 + (DOT_LAT - 2) * DOT_LON;
    g.i.push(south, last + next, last + lo);
  }
}

// ------------------------------------------------------------------ materials + attach

/** Clone of base with mainPass.baseColor = color (alpha multiplies the texture's alpha). */
export function tinted(base: Material, color: vec4): Material {
  if (!base) throw new Error(TAG + "tinted: base material is missing");
  const m = base.clone();
  m.mainPass.baseColor = color;
  return m;
}

/** New child SceneObject `name` under parent at identity local transform, carrying a RenderMeshVisual. */
export function attachVisual(parent: SceneObject, name: string, mesh: RenderMesh, material: Material): RenderMeshVisual {
  if (!parent) throw new Error(TAG + "attachVisual: parent is missing for '" + name + "'");
  const so = global.scene.createSceneObject(name);
  so.setParent(parent);
  const tr = so.getTransform();
  tr.setLocalPosition(new vec3(0, 0, 0));
  tr.setLocalRotation(quat.quatIdentity());
  tr.setLocalScale(new vec3(1, 1, 1));
  const v = so.createComponent("Component.RenderMeshVisual") as RenderMeshVisual;
  v.mesh = mesh;
  v.mainMaterial = material;
  return v;
}

// ------------------------------------------------------------------ internals

function vertex(g: Geo, x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, v: number): number {
  g.v.push(x, y, z, nx, ny, nz, u, v);
  return g.n++;
}

/** The points without repeats and bad numbers (a repeat has no direction). */
function distinct(points: Pt[], closed: boolean): Pt[] {
  const out: Pt[] = [];
  for (let k = 0; k < points.length; k++) {
    const p = points[k];
    if (!isFinite(p.x) || !isFinite(p.y)) continue;
    const q = out[out.length - 1];
    if (!q || Math.hypot(p.x - q.x, p.y - q.y) > 1e-5) out.push(p);
  }
  if (closed && out.length > 2) {
    const a = out[0];
    const b = out[out.length - 1];
    if (Math.hypot(a.x - b.x, a.y - b.y) <= 1e-5) out.pop();
  }
  return out;
}

function direction(a: Pt, b: Pt): Pt {
  const l = Math.hypot(b.x - a.x, b.y - a.y);
  return { x: (b.x - a.x) / l, y: (b.y - a.y) / l };
}

function add(a: Vec3, b: Vec3): Vec3 { return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z }; }
function sub(a: Vec3, b: Vec3): Vec3 { return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z }; }
function scale(a: Vec3, k: number): Vec3 { return { x: a.x * k, y: a.y * k, z: a.z * k }; }
function dot(a: Vec3, b: Vec3): number { return a.x * b.x + a.y * b.y + a.z * b.z; }
function cross(a: Vec3, b: Vec3): Vec3 {
  return { x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x };
}
function unit(a: Vec3): Vec3 {
  const l = Math.sqrt(dot(a, a));
  return l > 1e-9 ? scale(a, 1 / l) : { x: 0, y: 1, z: 0 };
}
/** a without its part along the unit vector n; any direction in n's plane when nothing is left. */
function reject(a: Vec3, n: Vec3): Vec3 {
  const d = sub(a, scale(n, dot(a, n)));
  if (dot(d, d) > 1e-9) return d;
  return cross(n, Math.abs(n.y) < 0.9 ? { x: 0, y: 1, z: 0 } : { x: 1, y: 0, z: 0 });
}
function into(pose: Pose, v: Vec3): Vec3 { return { x: dot(v, pose.x), y: dot(v, pose.y), z: dot(v, pose.z) }; }

/** The frame of a print: facing the surface normal, y along the finger. */
export function poseOf(point: Vec3, normal: Vec3, along: Vec3): Pose {
  const z = unit(normal);
  const y = unit(reject(along, z));
  return { at: { x: point.x, y: point.y, z: point.z }, x: cross(y, z), y, z };
}

/** Uploads the geometry; empty, oversize or invalid data becomes one zero-area triangle, never a crash. */
function build(g: Geo, label: string): RenderMesh {
  if (g.n > MAX_VERTS) print(TAG + label + ": " + g.n + " vertices exceeds " + MAX_VERTS + "; using an empty mesh");
  const usable = g.n > 0 && g.n <= MAX_VERTS && g.i.length > 0;
  let b = builderFor(usable ? g : EMPTY);
  if (!b.isValid()) {
    print(TAG + label + ": mesh data invalid; using an empty mesh");
    b = builderFor(EMPTY);
  }
  b.updateMesh();
  return b.getMesh();
}

const EMPTY: Geo = { v: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], i: [0, 1, 2], n: 3 };

function builderFor(g: Geo): MeshBuilder {
  const b = new MeshBuilder([
    { name: "position", components: 3 },
    { name: "normal", components: 3, normalized: true },
    { name: "texture0", components: 2 },
  ]);
  b.topology = MeshTopology.Triangles;
  b.indexType = MeshIndexType.UInt16;
  b.appendVerticesInterleaved(g.v);
  b.appendIndices(g.i);
  return b;
}
