/**
 * RawprintOverlayShapes.ts - plain geometry module (no component, no state).
 * Owns: MeshBuilder geometry in LOCAL cm for the overlay, print, path and arrow visuals; tinted
 *   material clones; the one helper that attaches a RenderMeshVisual to a new child.
 *   FLAT shapes (ring, disc, frame, ticks): local XZ plane, normal +Y (on a table at identity).
 *   FACE shapes (quad, arrow, check): local XY plane, normal +Z (standing, facing +Z, at identity).
 *   dots: orientation-free low-poly spheres. Every mesh: position(3) + normal(3, normalized) +
 *   texture0(2), Triangles, UInt16 indices, <= 65535 vertices, winding agrees with the stated normal.
 *   Bad numbers never throw: a shape degrades to a valid mesh (worst case one zero-area triangle).
 * Inputs: none (plain module, nothing wired in the Inspector).
 * Must not: hold state (no module-level mutable data, no caches); touch scene state beyond
 *   attachVisual (it only creates its own child SceneObject + RenderMeshVisual); import packages.
 */
import type { Vec3 } from "./Core/RawprintRules";

/** Per-call geometry accumulator: interleaved vertex floats, triangle indices, vertex count. */
type Geo = { v: number[]; i: number[]; n: number };

const STRIDE = 8; // position 3 + normal 3 + texture0 2
const MAX_VERTS = 65535;
const TAU = Math.PI * 2;
const EPS = 1e-9;
const DOT_LON = 6;
const DOT_LAT = 4;
const DOT_MAX = 2400;
const TAG = "[RawprintOverlayShapes] ";

// ------------------------------------------------------------------ internals

function newGeo(): Geo {
  return { v: [], i: [], n: 0 };
}

/** Finite, non-negative length: a negative value mirrors to |x|, NaN / Infinity become 0. */
function len(x: number): number {
  return isFinite(x) ? Math.abs(x) : 0;
}

/** Integer clamped to [lo, hi]; undefined or non-finite falls back to def. */
function intIn(x: number | undefined, def: number, lo: number, hi: number): number {
  const k = x === undefined || !isFinite(x) ? def : Math.floor(x);
  return Math.min(hi, Math.max(lo, k));
}

/** Appends one vertex and returns its index. */
function vert(g: Geo, x: number, y: number, z: number, nx: number, ny: number, nz: number, u: number, v: number): number {
  g.v.push(x, y, z, nx, ny, nz, u, v);
  return g.n++;
}

/** Vertex of a FLAT shape: XZ plane, normal +Y. */
function flatVert(g: Geo, x: number, z: number, u: number, v: number): number {
  return vert(g, x, 0, z, 0, 1, 0, u, v);
}

/** Vertex of a FACE shape: XY plane, normal +Z. */
function faceVert(g: Geo, x: number, y: number, u: number, v: number): number {
  return vert(g, x, y, 0, 0, 0, 1, u, v);
}

/** Triangle a-b-c, reordered when needed so its winding (CCW seen from the normal side) faces n. */
function tri(g: Geo, a: number, b: number, c: number, nx: number, ny: number, nz: number): void {
  const p = g.v;
  const A = a * STRIDE, B = b * STRIDE, C = c * STRIDE;
  const ux = p[B] - p[A], uy = p[B + 1] - p[A + 1], uz = p[B + 2] - p[A + 2];
  const wx = p[C] - p[A], wy = p[C + 1] - p[A + 1], wz = p[C + 2] - p[A + 2];
  const facing = (uy * wz - uz * wy) * nx + (uz * wx - ux * wz) * ny + (ux * wy - uy * wx) * nz;
  if (facing < 0) g.i.push(a, c, b);
  else g.i.push(a, b, c);
}

/** Two triangles over the convex perimeter a-b-c-d (either orientation), facing n. */
function quad4(g: Geo, a: number, b: number, c: number, d: number, nx: number, ny: number, nz: number): void {
  tri(g, a, b, c, nx, ny, nz);
  tri(g, a, c, d, nx, ny, nz);
}

/** Axis-aligned FLAT rectangle between (x0, z0) and (x1, z1); UV planar over a w x d box at the origin. */
function flatRect(g: Geo, x0: number, z0: number, x1: number, z1: number, w: number, d: number): void {
  const su = w > EPS ? 1 / w : 0, sv = d > EPS ? 1 / d : 0;
  const at = (x: number, z: number): number => flatVert(g, x, z, 0.5 + x * su, 0.5 - z * sv);
  quad4(g, at(x0, z0), at(x1, z0), at(x1, z1), at(x0, z1), 0, 1, 0);
}

/** FACE stroke quad from A to B, half width hw, extended e0 before A and e1 past B; UV 0.5 + p * inv. */
function stroke(g: Geo, ax: number, ay: number, bx: number, by: number, e0: number, e1: number, hw: number, inv: number): void {
  const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx * dx + dy * dy);
  if (l <= EPS) return;
  const tx = dx / l, ty = dy / l, nx = -ty * hw, ny = tx * hw;
  const sx = ax - tx * e0, sy = ay - ty * e0, ex = bx + tx * e1, ey = by + ty * e1;
  const at = (x: number, y: number): number => faceVert(g, x, y, 0.5 + x * inv, 0.5 + y * inv);
  quad4(g, at(sx - nx, sy - ny), at(ex - nx, ey - ny), at(ex + nx, ey + ny), at(sx + nx, sy + ny), 0, 0, 1);
}

/** Triangle facing away from the origin (along its centroid direction). */
function outward(g: Geo, a: number, b: number, c: number): void {
  const p = g.v;
  const A = a * STRIDE, B = b * STRIDE, C = c * STRIDE;
  tri(g, a, b, c, p[A] + p[B] + p[C], p[A + 1] + p[B + 1] + p[C + 1], p[A + 2] + p[B + 2] + p[C + 2]);
}

/** Unit low-poly sphere at the origin: pole, 3 rings of 6, pole = 20 vertices, 36 outward triangles. */
function sphereTemplate(): Geo {
  const g = newGeo();
  const north = vert(g, 0, 1, 0, 0, 1, 0, 0.5, 1);
  for (let la = 1; la < DOT_LAT; la++) {
    const phi = (la / DOT_LAT) * Math.PI, y = Math.cos(phi), s = Math.sin(phi);
    for (let lo = 0; lo < DOT_LON; lo++) {
      const th = (lo / DOT_LON) * TAU, x = Math.sin(th) * s, z = -Math.cos(th) * s;
      vert(g, x, y, z, x, y, z, lo / DOT_LON, 1 - la / DOT_LAT);
    }
  }
  const south = vert(g, 0, -1, 0, 0, -1, 0, 0.5, 0);
  const last = 1 + (DOT_LAT - 2) * DOT_LON;
  for (let lo = 0; lo < DOT_LON; lo++) {
    const next = (lo + 1) % DOT_LON;
    outward(g, north, 1 + lo, 1 + next);
    for (let la = 0; la < DOT_LAT - 2; la++) {
      const a = 1 + la * DOT_LON + lo, b = 1 + la * DOT_LON + next;
      outward(g, a, a + DOT_LON, b + DOT_LON);
      outward(g, a, b + DOT_LON, b);
    }
    outward(g, south, last + lo, last + next);
  }
  return g;
}

/** One zero-area triangle (three vertices at the origin): the smallest valid mesh, for empty input. */
function degenerate(): Geo {
  return { v: [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0], i: [0, 1, 2], n: 3 };
}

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

/** Uploads the geometry; empty, oversize or invalid data becomes the degenerate mesh, never a crash. */
function build(g: Geo, label: string): RenderMesh {
  if (g.n > MAX_VERTS) print(TAG + label + ": " + g.n + " vertices exceeds " + MAX_VERTS + "; using an empty mesh");
  const src = g.n > MAX_VERTS || g.n === 0 || g.i.length === 0 ? degenerate() : g;
  let b = builderFor(src);
  if (!b.isValid()) {
    print(TAG + label + ": mesh data invalid; using an empty mesh");
    b = builderFor(degenerate());
  }
  b.updateMesh();
  return b.getMesh();
}

// ------------------------------------------------------------------ FLAT shapes (XZ plane, normal +Y)

/**
 * Annulus centred at the origin; radiusCm is the band's centre line, the band spans
 * radiusCm - widthCm/2 .. radiusCm + widthCm/2. Default 64 segments.
 * UV: u runs 0..1 clockwise from -Z (seen from above), v = 0 inner edge .. 1 outer edge.
 */
export function ring(radiusCm: number, widthCm: number, segments?: number): RenderMesh {
  const seg = intIn(segments, 64, 3, 4096);
  const half = len(widthCm) / 2;
  const r0 = Math.max(0, len(radiusCm) - half), r1 = len(radiusCm) + half;
  const g = newGeo();
  for (let k = 0; k <= seg; k++) {
    const t = (k / seg) * TAU, dx = Math.sin(t), dz = -Math.cos(t);
    flatVert(g, dx * r0, dz * r0, k / seg, 0);
    flatVert(g, dx * r1, dz * r1, k / seg, 1);
  }
  for (let k = 0; k < seg; k++) quad4(g, 2 * k, 2 * k + 1, 2 * k + 3, 2 * k + 2, 0, 1, 0);
  return build(g, "ring");
}

/** Filled disc centred at the origin, default 48 segments. UV: planar, u along +X, v toward -Z. */
export function disc(radiusCm: number, segments?: number): RenderMesh {
  const seg = intIn(segments, 48, 3, 4096);
  const r = len(radiusCm), s = r > EPS ? 0.5 / r : 0;
  const g = newGeo();
  const c = flatVert(g, 0, 0, 0.5, 0.5);
  for (let k = 0; k < seg; k++) {
    const t = (k / seg) * TAU, x = Math.sin(t) * r, z = -Math.cos(t) * r;
    flatVert(g, x, z, 0.5 + x * s, 0.5 - z * s);
  }
  for (let k = 0; k < seg; k++) tri(g, c, 1 + k, 1 + ((k + 1) % seg), 0, 1, 0);
  return build(g, "disc");
}

/**
 * Rectangle outline centred at the origin: OUTER size widthCm (X) by depthCm (Z), lineCm drawn
 * inward from the outer edge (4 non-overlapping quads), plus an L bracket at each corner: arms
 * cornerCm long along both edges, 2 x lineCm wide inward. The bracket quads overlap the outline
 * (drawn twice, so the corners read brighter) but not each other: the X arm covers the corner
 * square, the Z arm continues past it. UV: planar over the outer box, u along +X, v toward -Z.
 */
export function frame(widthCm: number, depthCm: number, lineCm: number, cornerCm: number): RenderMesh {
  const w = len(widthCm), d = len(depthCm), hx = w / 2, hz = d / 2;
  const lim = Math.min(hx, hz);
  const l = Math.min(len(lineCm), lim);
  const g = newGeo();
  flatRect(g, -hx, -hz, hx, -hz + l, w, d); // far edge, full width
  flatRect(g, -hx, hz - l, hx, hz, w, d); // near edge, full width
  flatRect(g, -hx, -hz + l, -hx + l, hz - l, w, d); // left edge, between the two
  flatRect(g, hx - l, -hz + l, hx, hz - l, w, d); // right edge, between the two
  const c = len(cornerCm);
  if (c > EPS && l > EPS) {
    const a = Math.min(2 * l, lim);
    const ax = Math.min(Math.max(c, a), hx), az = Math.min(Math.max(c, a), hz);
    for (let sx = -1; sx <= 1; sx += 2) {
      for (let sz = -1; sz <= 1; sz += 2) {
        flatRect(g, sx * hx, sz * hz, sx * (hx - ax), sz * (hz - a), w, d);
        if (az - a > EPS) flatRect(g, sx * hx, sz * (hz - a), sx * (hx - a), sz * (hz - az), w, d);
      }
    }
  }
  return build(g, "frame");
}

/**
 * count radial bars from innerCm to outerCm, each widthCm wide. Tick i points along
 * (sin(theta_i), 0, -cos(theta_i)) with theta_i = i * 2PI / count: tick 0 points to -Z, increasing
 * i runs clockwise seen from above; ticks(1, ...) is one bar toward -Z.
 * UV per tick: u = 0..1 across the bar, v = 0 inner end .. 1 outer end.
 */
export function ticks(count: number, innerCm: number, outerCm: number, widthCm: number): RenderMesh {
  const n = intIn(count, 0, 0, 16000);
  const r0 = len(innerCm), r1 = len(outerCm), hw = len(widthCm) / 2;
  const g = newGeo();
  for (let k = 0; k < n; k++) {
    const t = (k * TAU) / n, dx = Math.sin(t), dz = -Math.cos(t);
    const px = -dz * hw, pz = dx * hw; // half width, across the bar
    const a = flatVert(g, dx * r0 - px, dz * r0 - pz, 0, 0);
    const b = flatVert(g, dx * r0 + px, dz * r0 + pz, 1, 0);
    const c = flatVert(g, dx * r1 + px, dz * r1 + pz, 1, 1);
    const e = flatVert(g, dx * r1 - px, dz * r1 - pz, 0, 1);
    quad4(g, a, b, c, e, 0, 1, 0);
  }
  return build(g, "ticks");
}

// ------------------------------------------------------------------ FACE shapes (XY plane, normal +Z)

/** Centred quad, widthCm along X, heightCm along Y. UV (0,0) bottom-left (-X,-Y) .. (1,1) top-right. */
export function quad(widthCm: number, heightCm: number): RenderMesh {
  const hw = len(widthCm) / 2, hh = len(heightCm) / 2;
  const g = newGeo();
  const bl = faceVert(g, -hw, -hh, 0, 0), br = faceVert(g, hw, -hh, 1, 0);
  const tr = faceVert(g, hw, hh, 1, 1), tl = faceVert(g, -hw, hh, 0, 1);
  quad4(g, bl, br, tr, tl, 0, 0, 1);
  return build(g, "quad");
}

/**
 * Flat arrow pointing +X, lengthCm long and centred (tail -L/2, tip +L/2): head 0.45 L long and
 * 0.6 L wide at its base, shaft 0.22 L wide from the tail to the head base. The head is a fan from
 * the tip that shares the shaft's end edge (no T-junction, no overlap). UV: planar over the bounds.
 */
export function arrow(lengthCm: number): RenderMesh {
  const L = len(lengthCm);
  const tail = -0.5 * L, tip = 0.5 * L, base = tip - 0.45 * L;
  const sh = 0.11 * L, hh = 0.3 * L;
  const su = L > EPS ? 1 / L : 0, sv = L > EPS ? 1 / (0.6 * L) : 0;
  const g = newGeo();
  const at = (x: number, y: number): number => faceVert(g, x, y, (x - tail) * su, (y + hh) * sv);
  const t0 = at(tail, -sh), t1 = at(tail, sh), b0 = at(base, -sh), b1 = at(base, sh);
  const h0 = at(base, -hh), h1 = at(base, hh), p = at(tip, 0);
  quad4(g, t0, b0, b1, t1, 0, 0, 1); // shaft
  tri(g, p, h1, b1, 0, 0, 1); // head, upper flank
  tri(g, p, b1, b0, 0, 0, 1); // head, middle (on the shaft's end edge)
  tri(g, p, b0, h0, 0, 0, 1); // head, lower flank
  return build(g, "arrow");
}

/**
 * Check mark fitting a sizeCm square centred at the origin, stroke width lineCm: short stroke
 * (-0.38s, 0.02s) -> (-0.10s, -0.28s), long stroke (-0.10s, -0.28s) -> (0.40s, 0.32s). Each stroke
 * runs lineCm/2 past the joint, so the two quads overlap there. UV: planar over the square.
 */
export function check(sizeCm: number, lineCm: number): RenderMesh {
  const s = len(sizeCm), hw = len(lineCm) / 2, inv = s > EPS ? 1 / s : 0;
  const g = newGeo();
  stroke(g, -0.38 * s, 0.02 * s, -0.1 * s, -0.28 * s, 0, hw, hw, inv);
  stroke(g, -0.1 * s, -0.28 * s, 0.4 * s, 0.32 * s, hw, 0, hw, inv);
  return build(g, "check");
}

// ------------------------------------------------------------------ dots (orientation-free)

/**
 * One low-poly sphere (6 longitude x 4 latitude, 20 vertices) of diameter dotCm at each LOCAL point.
 * Uses at most the first 2400 points; non-finite points are skipped. No points -> one zero-area
 * triangle, so the visual stays valid while hidden.
 */
export function dots(points: Vec3[], dotCm: number): RenderMesh {
  const count = points ? Math.min(points.length, DOT_MAX) : 0;
  if (count === 0) return build(newGeo(), "dots");
  const t = sphereTemplate(), tv = t.v, ti = t.i, stride = t.n * STRIDE, r = len(dotCm) / 2;
  const v: number[] = new Array(count * stride);
  const ix: number[] = new Array(count * ti.length);
  let used = 0;
  for (let k = 0; k < count; k++) {
    const p = points[k];
    if (!p || !isFinite(p.x) || !isFinite(p.y) || !isFinite(p.z)) continue;
    const vo = used * stride, io = used * ti.length, base = used * t.n;
    for (let j = 0; j < stride; j += STRIDE) {
      v[vo + j] = p.x + tv[j] * r;
      v[vo + j + 1] = p.y + tv[j + 1] * r;
      v[vo + j + 2] = p.z + tv[j + 2] * r;
      for (let q = 3; q < STRIDE; q++) v[vo + j + q] = tv[j + q];
    }
    for (let j = 0; j < ti.length; j++) ix[io + j] = base + ti[j];
    used++;
  }
  v.length = used * stride;
  ix.length = used * ti.length;
  return build({ v: v, i: ix, n: used * t.n }, "dots");
}

// ------------------------------------------------------------------ materials + attach

/** Clone of base with mainPass.baseColor = color (the project's Unlit materials; alpha multiplies texture alpha). */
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
