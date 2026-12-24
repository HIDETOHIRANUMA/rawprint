/**
 * engine.js — the small part of the Lens Studio runtime that Rawprint uses, on top of three.js.
 *
 * It lets the Lens's own scripts (Assets/Scripts) run in a browser as they are. The globals they
 * expect are defined here with Lens Studio's conventions: centimetres, +Y up, the camera looks
 * along -Z, quaternions are written (w, x, y, z), Transform.forward is +Z.
 *
 * It is not a Lens Studio emulator: whatever Rawprint does not call is missing.
 */
import * as THREE from 'three';

// The Lens blends plain sRGB numbers, as Lens Studio does. No colour management in between.
THREE.ColorManagement.enabled = false;

/** Text.size per centimetre of em-square height (Lens Studio's Text component). */
const TEXT_SIZE_PER_CM = 43.886;
/** Resolution of a word's texture: pixels per em. */
const TEXT_EM_PX = 160;
const FONT_FAMILY = 'Rawprint Lens';

// ---- math -----------------------------------------------------------------------------------

class vec2 {
  constructor(x, y) { this.x = x; this.y = y; }
}

class vec4 {
  constructor(x, y, z, w) { this.x = x; this.y = y; this.z = z; this.w = w; }
}

class vec3 {
  constructor(x, y, z) { this.x = x; this.y = y; this.z = z; }
  get length() { return Math.hypot(this.x, this.y, this.z); }
  add(b) { return new vec3(this.x + b.x, this.y + b.y, this.z + b.z); }
  sub(b) { return new vec3(this.x - b.x, this.y - b.y, this.z - b.z); }
  uniformScale(k) { return new vec3(this.x * k, this.y * k, this.z * k); }
  normalize() { return this.uniformScale(1 / (this.length || 1)); }
  dot(b) { return this.x * b.x + this.y * b.y + this.z * b.z; }
  cross(b) { return new vec3(this.y * b.z - this.z * b.y, this.z * b.x - this.x * b.z, this.x * b.y - this.y * b.x); }
  distance(b) { return this.sub(b).length; }
  static zero() { return new vec3(0, 0, 0); }
  static one() { return new vec3(1, 1, 1); }
  static up() { return new vec3(0, 1, 0); }
  static right() { return new vec3(1, 0, 0); }
  static forward() { return new vec3(0, 0, 1); }
  static back() { return new vec3(0, 0, -1); }
}

const toThree = (v) => new THREE.Vector3(v.x, v.y, v.z);
const toLens = (v) => new vec3(v.x, v.y, v.z);

class quat {
  constructor(w, x, y, z) { this.w = w; this.x = x; this.y = y; this.z = z; }
  static fromThree(q) { return new quat(q.w, q.x, q.y, q.z); }
  toThree() { return new THREE.Quaternion(this.x, this.y, this.z, this.w); }
  multiplyVec3(v) { return toLens(toThree(v).applyQuaternion(this.toThree())); }
  multiply(q) { return quat.fromThree(this.toThree().multiply(q.toThree())); }
  static quatIdentity() { return new quat(1, 0, 0, 0); }
  static angleAxis(angle, axis) {
    return quat.fromThree(new THREE.Quaternion().setFromAxisAngle(toThree(axis).normalize(), angle));
  }
  static rotationFromTo(a, b) {
    return quat.fromThree(new THREE.Quaternion().setFromUnitVectors(toThree(a).normalize(), toThree(b).normalize()));
  }
  /** +Z points along `forward`. */
  static lookAt(forward, up) {
    const z = toThree(forward).normalize();
    const x = toThree(up).cross(z);
    if (x.lengthSq() < 1e-9) x.set(1, 0, 0);
    x.normalize();
    const y = z.clone().cross(x);
    return quat.fromThree(new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)));
  }
}

class mat4 {
  constructor(m) { this.m = m; }
  multiplyPoint(p) { return toLens(toThree(p).applyMatrix4(this.m)); }
  multiplyDirection(d) {
    const e = this.m.elements;
    return new vec3(
      e[0] * d.x + e[4] * d.y + e[8] * d.z,
      e[1] * d.x + e[5] * d.y + e[9] * d.z,
      e[2] * d.x + e[6] * d.y + e[10] * d.z);
  }
  transpose() { return new mat4(this.m.clone().transpose()); }
}

// ---- scene graph ----------------------------------------------------------------------------

/** Everything the Lens and its stand-in kitchen show. */
export const scene = new THREE.Scene();
const roots = [];
const visuals = [];

class Transform {
  constructor(node) { this.node = node; }
  world() { this.node.updateWorldMatrix(true, false); return this.node.matrixWorld; }
  parentWorld() {
    const parent = this.node.parent;
    if (parent) parent.updateWorldMatrix(true, false);
    return parent;
  }
  getWorldTransform() { return new mat4(this.world().clone()); }
  getInvertedWorldTransform() { return new mat4(this.world().clone().invert()); }
  getWorldPosition() { return toLens(new THREE.Vector3().setFromMatrixPosition(this.world())); }
  setWorldPosition(p) {
    const parent = this.parentWorld();
    const v = toThree(p);
    if (parent) v.applyMatrix4(parent.matrixWorld.clone().invert());
    this.node.position.copy(v);
  }
  getWorldRotation() { this.world(); return quat.fromThree(this.node.getWorldQuaternion(new THREE.Quaternion())); }
  setWorldRotation(q) {
    const parent = this.parentWorld();
    const p = parent ? parent.getWorldQuaternion(new THREE.Quaternion()) : new THREE.Quaternion();
    this.node.quaternion.copy(p.invert().multiply(q.toThree()));
  }
  getWorldScale() { this.world(); return toLens(this.node.getWorldScale(new THREE.Vector3())); }
  setWorldScale(s) {
    const parent = this.parentWorld();
    const p = parent ? parent.getWorldScale(new THREE.Vector3()) : new THREE.Vector3(1, 1, 1);
    this.node.scale.set(s.x / p.x, s.y / p.y, s.z / p.z);
  }
  getLocalPosition() { return toLens(this.node.position); }
  setLocalPosition(p) { this.node.position.set(p.x, p.y, p.z); }
  getLocalRotation() { return quat.fromThree(this.node.quaternion); }
  setLocalRotation(q) { this.node.quaternion.copy(q.toThree()); }
  getLocalScale() { return toLens(this.node.scale); }
  setLocalScale(s) { this.node.scale.set(s.x, s.y, s.z); }
  get right() { return this.getWorldRotation().multiplyVec3(vec3.right()); }
  get up() { return this.getWorldRotation().multiplyVec3(vec3.up()); }
  get forward() { return this.getWorldRotation().multiplyVec3(vec3.forward()); }
  get back() { return this.getWorldRotation().multiplyVec3(vec3.back()); }
}

export class SceneObject {
  constructor(name) {
    this.name = name;
    this.layer = 1;
    this.node = new THREE.Group();
    this.children = [];
    this.parent = null;
    this.components = [];
    this.transform = new Transform(this.node);
    this.on = true;
    scene.add(this.node);
    roots.push(this);
  }
  get enabled() { return this.on; }
  set enabled(v) { this.on = !!v; this.node.visible = this.on; }
  get isEnabledInHierarchy() {
    for (let so = this; so; so = so.parent) if (!so.on) return false;
    return true;
  }
  getTransform() { return this.transform; }
  getParent() { return this.parent; }
  getChildrenCount() { return this.children.length; }
  getChild(i) { return this.children[i]; }
  setParent(p) { this.adopt(p); p.node.add(this.node); }
  setParentPreserveWorldTransform(p) { this.adopt(p); p.node.updateWorldMatrix(true, false); p.node.attach(this.node); }
  adopt(p) {
    const siblings = this.parent ? this.parent.children : roots;
    const i = siblings.indexOf(this);
    if (i >= 0) siblings.splice(i, 1);
    this.parent = p;
    p.children.push(this);
  }
  createComponent(type) {
    const Kind = COMPONENTS[type];
    if (!Kind) throw new Error('engine.js has no component ' + type);
    const c = new Kind(this);
    c.type = type;
    this.components.push(c);
    return c;
  }
  addScript(script) { script.sceneObject = this; this.components.push(script); return script; }
  getComponent(type) { return this.components.find((c) => c.type === type) || null; }
  getComponents(type) { return this.components.filter((c) => c.type === type); }
}

class Component {
  constructor(so) { this.sceneObject = so; this.enabled = true; }
  getSceneObject() { return this.sceneObject; }
  getTransform() { return this.sceneObject.transform; }
}

class ColliderComponent extends Component {
  constructor(so) { super(so); this.shape = null; }
}

const COMPONENTS = { 'Physics.ColliderComponent': ColliderComponent };

/** Lets the Interaction Kit stand-in add its Interactable. */
export function registerComponent(type, Kind) { COMPONENTS[type] = Kind; }

// ---- drawing --------------------------------------------------------------------------------

const textures = {};

/** `key` is the path the scripts pass to requireAsset(). */
export function setTexture(key, texture) { textures[key] = texture; }

/** A flat, unlit three.js material: all the Lens ever draws with. */
const flat = () => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });

class Visual extends Component {
  constructor(so) {
    super(so);
    this.order = 0;
    this.drawn = null;
    visuals.push(this);
  }
  setRenderOrder(n) { this.order = n; }
  mesh3(geometry) {
    this.drawn = new THREE.Mesh(geometry, flat());
    this.drawn.frustumCulled = false;
    this.sceneObject.node.add(this.drawn);
    return this.drawn;
  }
}

class RenderMeshVisual extends Visual {
  sync() {
    if (!this.mesh || !this.mainMaterial) return;
    const m = this.drawn || this.mesh3(this.mesh.geometry);
    if (m.geometry !== this.mesh.geometry) {
      m.geometry.dispose(); // frees the old shape on the graphics card; three.js uploads it again if someone still uses it
      m.geometry = this.mesh.geometry;
    }
    const pass = this.mainMaterial.mainPass;
    const map = textures[pass.baseTex.asset];
    if (m.material.map !== map) { m.material.map = map; m.material.needsUpdate = true; }
    m.material.color.setRGB(pass.baseColor.x, pass.baseColor.y, pass.baseColor.z);
    m.material.opacity = pass.baseColor.w;
    m.material.depthTest = pass.depthTest !== false;
    m.renderOrder = this.order;
    m.visible = this.enabled;
  }
}

class Text extends Visual {
  constructor(so) {
    super(so);
    this.text = '';
    this.size = 48;
    this.textFill = { color: new vec4(1, 1, 1, 1) };
    this.depthTest = false;
    this.shown = null;
  }
  sync() {
    const m = this.drawn || this.mesh3(new THREE.PlaneGeometry(1, 1));
    const key = this.text + '|' + this.size;
    if (this.shown !== key) { this.shown = key; this.paint(m); }
    const c = this.textFill.color;
    m.material.color.setRGB(c.x, c.y, c.z);
    m.material.opacity = c.w;
    m.material.depthTest = !!this.depthTest;
    m.renderOrder = this.order;
    m.visible = this.enabled && this.text !== '';
  }
  /** Writes the word into a texture; the plane gets the word's size in centimetres, shrunk to fit its box. */
  paint(m) {
    const font = `600 ${TEXT_EM_PX}px "${FONT_FAMILY}"`;
    const canvas = document.createElement('canvas');
    const g = canvas.getContext('2d');
    g.font = font;
    const width = Math.max(2, g.measureText(this.text).width);
    canvas.width = Math.ceil(width + 20);
    canvas.height = Math.ceil(TEXT_EM_PX * 1.4);
    g.font = font;
    g.fillStyle = '#fff';
    g.textBaseline = 'alphabetic';
    g.fillText(this.text, 10, canvas.height / 2 + TEXT_EM_PX * 0.3425);
    if (m.material.map) m.material.map.dispose();
    m.material.map = lightTexture(new THREE.CanvasTexture(canvas));
    m.material.needsUpdate = true;
    const box = this.layoutRect.right - this.layoutRect.left;
    let cmPerPx = this.size / TEXT_SIZE_PER_CM / TEXT_EM_PX;
    if (width * cmPerPx > box) cmPerPx = box / width;
    m.scale.set(canvas.width * cmPerPx, canvas.height * cmPerPx, 1);
  }
}

Object.assign(COMPONENTS, { 'Component.RenderMeshVisual': RenderMeshVisual, 'Component.Text': Text });

/** Plain numbers, mip levels, and sharp at a flat angle: how every picture here is read. */
export function lightTexture(t) {
  t.colorSpace = THREE.NoColorSpace;
  t.anisotropy = 8;
  t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

/** Copies what the scripts changed since the last frame into the three.js scene. */
export function syncVisuals() { for (const v of visuals) v.sync(); }

/** The typeface of the Lens (Assets/Fonts), ready to be drawn. */
export async function loadLensFont(url) {
  const face = new FontFace(FONT_FAMILY, `url(${url})`, { weight: '600' });
  document.fonts.add(await face.load());
}

export class Material {
  constructor(baseTex) { this.mainPass = { baseColor: new vec4(1, 1, 1, 1), baseTex, depthTest: true }; }
  clone() { const m = new Material(this.mainPass.baseTex); m.mainPass = { ...this.mainPass }; return m; }
}

/** Interleaved position, normal, uv: the one layout the Lens uses. */
class MeshBuilder {
  constructor() { this.vertices = []; this.indices = []; }
  appendVerticesInterleaved(a) { for (const x of a) this.vertices.push(x); }
  appendIndices(a) { for (const x of a) this.indices.push(x); }
  isValid() { return this.vertices.length % 8 === 0 && this.vertices.every(Number.isFinite); }
  updateMesh() {}
  getMesh() {
    const all = new THREE.InterleavedBuffer(new Float32Array(this.vertices), 8);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.InterleavedBufferAttribute(all, 3, 0));
    geometry.setAttribute('uv', new THREE.InterleavedBufferAttribute(all, 2, 6));
    geometry.setIndex(this.indices);
    return { geometry };
  }
}

// ---- sound ----------------------------------------------------------------------------------

/** Set once the visitor has started the Lens: browsers allow sound only after a click. */
export const sound = { context: null, out: null, tracks: {}, ear: null };

/** Where the head is and how it is turned, for the sounds that come from a place. */
export function placeEar(cameraTransform) {
  if (!sound.context) return;
  sound.ear = cameraTransform.getInvertedWorldTransform();
}

class AudioComponent extends Component {
  constructor(so) {
    super(so);
    this.volume = 1;
    this.audioTrack = null;
    this.spatialAudio = { enabled: false, positionEffect: { enabled: false } };
    this.source = null;
  }
  isPlaying() { return !!this.source; }
  stop() { if (this.source) { this.source.onended = null; this.source.stop(); this.source = null; } }
  play() {
    const { context, out, ear } = sound;
    const track = this.audioTrack && sound.tracks[this.audioTrack.asset];
    if (!context || !track) return;
    const source = context.createBufferSource();
    source.buffer = track;
    const gain = context.createGain();
    gain.gain.value = this.volume;
    let last = source.connect(gain);
    if (ear && this.spatialAudio.positionEffect.enabled) {
      const p = ear.multiplyPoint(this.getTransform().getWorldPosition()).normalize();
      const side = new PannerNode(context, { panningModel: 'HRTF', positionX: p.x, positionY: p.y, positionZ: p.z });
      last = last.connect(side);
    }
    last.connect(out);
    source.onended = () => { if (this.source === source) this.source = null; };
    source.start();
    this.source = source;
  }
}

COMPONENTS['Component.AudioComponent'] = AudioComponent;

// ---- scripts --------------------------------------------------------------------------------

const events = [];

class BaseScriptComponent {
  getSceneObject() { return this.sceneObject; }
  getTransform() { return this.sceneObject.transform; }
  createEvent(name) {
    const e = { name, enabled: true, callback: null, bind(callback) { this.callback = callback; } };
    events.push(e);
    return e;
  }
}

/** Calls every script that listens to the Lens Studio event `name`. */
export function fire(name) {
  for (const e of [...events]) if (e.name === name && e.enabled && e.callback) e.callback({});
}

/** The Lens clock, in seconds. Whoever runs the Lens moves it. */
export const clock = { time: 0 };

const decorator = () => {};
const makeDecorator = () => decorator;

Object.assign(globalThis, {
  vec2, vec3, vec4, quat, mat4, MeshBuilder, BaseScriptComponent,
  getTime: () => clock.time,
  isNull: (x) => x === null || x === undefined,
  print: (message) => console.log('[lens] ' + message),
  requireAsset: (path) => ({ asset: path }),
  // What the Inspector would read. Here the values in the code count.
  component: (Class) => { Class.getTypeName = () => 'script:' + Class.name; return Class; },
  input: decorator, allowUndefined: decorator, widget: makeDecorator, hint: makeDecorator,
  ColorWidget: class {}, SliderWidget: class {}, SpinBoxWidget: class {},
  MeshTopology: { Triangles: 0 }, MeshIndexType: { UInt16: 0 }, Axis: { X: 0, Y: 1, Z: 2 },
  HorizontalAlignment: { Center: 0 }, VerticalAlignment: { Center: 0 },
  HorizontalOverflow: { Shrink: 0 }, VerticalOverflow: { Overflow: 0 },
  Audio: { PlaybackMode: { LowLatency: 0 } },
  Rect: { create: (left, right, bottom, top) => ({ left, right, bottom, top }) },
  Shape: {
    createBoxShape: () => ({ kind: 'box', size: vec3.one(), getTypeName: () => 'Physics.BoxShape' }),
    createCylinderShape: () => ({ kind: 'cylinder', axis: 1, radius: 1, length: 1, getTypeName: () => 'Physics.CylinderShape' }),
  },
  global: {
    scene: {
      createSceneObject: (name) => new SceneObject(name),
      getRootObjectsCount: () => roots.length,
      getRootObject: (i) => roots[i],
    },
    deviceInfoSystem: { isEditor: () => true }, // the preview route: a mouse and the stand-in kitchen
  },
});

export { vec2, vec3, quat };
