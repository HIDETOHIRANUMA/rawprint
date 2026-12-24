/**
 * page.js — the page around the Lens: loading, the title card, the head, the pointer and the guide.
 *
 * Owns: the browser window. The pointer is the wearer's hand: a click is a touch, a drag is a rub.
 *   The head turns with a drag beside the things, a right-drag, the keys or the arrows at the sides,
 *   and walks with the wheel.
 * Must not: decide anything the Lens decides. The guide only reads the Lens's getters.
 */
import * as THREE from 'three';
import { Cover } from './cover.js';
import { Guide } from './guide.js';
import { loadKitchen, loadSounds } from './assets.js';
import { placeEar, sound } from './engine.js';
import { aimMouse, mouse, pressMouse, releaseMouse } from './interaction-kit.js';
import { headTransform, lens, paint, rayThrough, setAspect, setHead, startLens, stepLens, windowPoint } from './scene.js';

/** Where the wearer stands and what is in the middle of the view (cm; eyes at the counter = 0, 0, 0). */
const AT_THE_COUNTER = { eye: [0, 0, 0], look: [6, -69, -52] };
const STEP_BACK = { eye: [12, 38, 74], look: [15, -74, -45] };
/** In a tall window: one more step back, so that the salad and the sink both fit. */
const FURTHER_BACK = { eye: [15, 48, 108], look: [15, -74, -45] };
/** Leaning in stops this far from the thing (cm). */
const NEAREST_CM = 50;
const TURN_DEG_PER_S = 48;
const LIMIT = { left: 62, right: 78, down: 24, up: 42 };
const LONGEST_FRAME_S = 0.05;
/** A machine that needs longer than this for a frame gets fewer pixels to draw, down to FEWEST_PIXELS per CSS pixel. */
const SLOW_FRAME_S = 1 / 27;
const FEWEST_PIXELS = 0.8;
const FAST = 4;

const $ = (id) => document.getElementById(id);
const stage = $('stage');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const ease = (t) => t * t * (3 - 2 * t);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---- the head -----------------------------------------------------------------------------------

const v3 = (a) => new THREE.Vector3(...a);
const head = {
  to: STEP_BACK, moved: 0, // the opening move from the counter, 0..1
  yaw: 0, pitch: 0, // turned by the visitor, degrees
  closer: 0, closerNow: 0, focus: v3(STEP_BACK.look),
  sway: new THREE.Vector2(),
  turning: { x: 0, y: 0 },

  update(dt, pointer) {
    if (started) this.moved = Math.min(1, this.moved + dt / (calm ? 0.01 : 2.4));
    const k = ease(this.moved);
    this.yaw = clamp(this.yaw - this.turning.x * TURN_DEG_PER_S * dt, -LIMIT.right, LIMIT.left);
    this.pitch = clamp(this.pitch + this.turning.y * TURN_DEG_PER_S * dt, -LIMIT.down, LIMIT.up);
    this.closerNow += (this.closer - this.closerNow) * (1 - Math.exp(-dt / 0.16));
    if (!calm && pointer.kind === 'mouse' && !pointer.down) {
      const want = pointer.inside ? new THREE.Vector2(pointer.x - 0.5, pointer.y - 0.5) : new THREE.Vector2();
      this.sway.lerp(want, 1 - Math.exp(-dt / 0.35));
    }

    const eye = v3(AT_THE_COUNTER.eye).lerp(v3(this.to.eye), k);
    const look = v3(AT_THE_COUNTER.look).lerp(v3(this.to.look), k);
    const near = this.focus.clone().add(eye.clone().sub(this.focus).setLength(NEAREST_CM));
    const c = ease(this.closerNow);
    eye.lerp(near, c);
    look.lerp(this.focus, c);
    const to = look.sub(eye);
    const yaw = (Math.atan2(-to.x, -to.z) * 180) / Math.PI + this.yaw;
    const pitch = (Math.atan2(to.y, Math.hypot(to.x, to.z)) * 180) / Math.PI + this.pitch;
    eye.x += this.sway.x * 9;
    eye.y -= this.sway.y * 5;
    setHead(eye, yaw - this.sway.x * 2.5, clamp(pitch - this.sway.y * 1.5, -89, 80));
  },

  /** Leans in toward what the pointer is on, or back out again. */
  lean(amount) {
    const at = mouse.targetHitInfo && mouse.targetHitInfo.hit.position;
    if (amount > 0 && at) this.focus.lerp(new THREE.Vector3(at.x, at.y, at.z), this.closer < 0.05 ? 1 : 0.35);
    this.closer = clamp(this.closer + amount, 0, 1);
  },

  turn(dx, dy) {
    this.yaw = clamp(this.yaw + dx, -LIMIT.right, LIMIT.left);
    this.pitch = clamp(this.pitch + dy, -LIMIT.down, LIMIT.up);
  },
};

// ---- the pointer ----------------------------------------------------------------------------------

const pointer = { x: 0.5, y: 0.5, inside: false, down: false, looking: false, kind: matchMedia('(pointer: coarse)').matches ? 'touch' : 'mouse' };
const fingers = new Map();
let pinch = 0;

const place = (e) => {
  pointer.x = e.clientX / innerWidth;
  pointer.y = e.clientY / innerHeight;
  pointer.inside = true;
  pointer.kind = e.pointerType === 'touch' ? 'touch' : 'mouse';
};
const aim = () => {
  if (!pointer.inside || pointer.looking) return aimMouse(null);
  const { origin, direction } = rayThrough(pointer.x, pointer.y);
  aimMouse(origin, direction);
};
const letGo = () => {
  if (pointer.down) releaseMouse();
  pointer.down = pointer.looking = false;
  stage.classList.remove('looking');
};
const spread = () => {
  const [a, b] = [...fingers.values()];
  return Math.hypot(a.x - b.x, a.y - b.y);
};

stage.addEventListener('pointerdown', (e) => {
  if (!started) return;
  if (sound.context && sound.context.state !== 'running') sound.context.resume(); // phones stop it while the page is away
  stage.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (fingers.size === 2) { // two fingers: the head, not a hand
    letGo();
    pointer.looking = true;
    pinch = spread();
    return;
  }
  place(e);
  aim();
  if (e.button === 0 && pressMouse()) pointer.down = true;
  else pointer.looking = true;
  stage.classList.toggle('looking', pointer.looking);
});
stage.addEventListener('pointermove', (e) => {
  const was = fingers.get(e.pointerId);
  if (was) fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointer.looking && was) {
    const degreesPerPx = 62 / innerWidth / fingers.size;
    head.turn((e.clientX - was.x) * degreesPerPx, (e.clientY - was.y) * degreesPerPx);
    if (fingers.size === 2) {
      const now = spread();
      head.lean((now - pinch) / 260);
      pinch = now;
    }
  }
  if (fingers.size < 2) place(e);
});
const lift = (e) => {
  fingers.delete(e.pointerId);
  if (fingers.size === 0) letGo();
  if (e.pointerType === 'touch') pointer.inside = false; // no finger, no hand
};
stage.addEventListener('pointerup', lift);
stage.addEventListener('pointercancel', lift);
stage.addEventListener('pointerleave', () => { if (!pointer.down) pointer.inside = false; });
stage.addEventListener('contextmenu', (e) => e.preventDefault());
stage.addEventListener('wheel', (e) => {
  e.preventDefault();
  if (started) head.lean(clamp(-e.deltaY / 450, -0.25, 0.25));
}, { passive: false });

// ---- keys and buttons -------------------------------------------------------------------------------

const KEYS = {
  ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1],
};
const held = new Set();
const steer = () => {
  head.turning = [...held].reduce((sum, k) => ({ x: sum.x + KEYS[k][0], y: sum.y + KEYS[k][1] }), { x: 0, y: 0 });
};
addEventListener('keydown', (e) => {
  if (!started || e.ctrlKey || e.metaKey || e.altKey) return;
  if (KEYS[e.code]) { held.add(e.code); steer(); e.preventDefault(); }
  if (e.code === 'KeyW') head.lean(0.12);
  if (e.code === 'KeyS') head.lean(-0.12);
  if (e.repeat) return;
  if (e.code === 'KeyF') setFast(!fast);
  if (e.code === 'KeyM') setMuted(!muted);
});
addEventListener('keyup', (e) => { if (held.delete(e.code)) steer(); });
addEventListener('blur', () => { held.clear(); steer(); letGo(); });

for (const [id, x] of [['left', -1], ['right', 1]]) {
  const turn = (on) => () => { head.turning = { x: on ? x : 0, y: 0 }; };
  $(id).addEventListener('pointerdown', turn(true));
  for (const end of ['pointerup', 'pointercancel', 'pointerleave']) $(id).addEventListener(end, turn(false));
}

let fast = false;
const setFast = (on) => {
  fast = on;
  $('fast').setAttribute('aria-pressed', on);
};
$('fast').addEventListener('click', () => setFast(!fast));

let muted = false;
const setMuted = (on) => {
  muted = on;
  $('sound').setAttribute('aria-pressed', !on);
  if (sound.out) sound.out.gain.setTargetAtTime(on ? 0 : 1, sound.context.currentTime, 0.02);
};
$('sound').addEventListener('click', () => setMuted(!muted));

// ---- the frame ----------------------------------------------------------------------------------------

if (pointer.kind === 'touch') $('hand').textContent = 'your finger is the hand';
const cover = new Cover($('cover'));
const guide = new Guide($('guide'), lens, () => pointer.kind);
let renderer = null;
let ready = false;
let started = false;
let opened = 0;
let last = 0;
const born = performance.now();
let ratio = Math.min(2, devicePixelRatio || 1);
let slowFor = 0;

function resize() {
  if (!started) cover.layout(innerWidth, innerHeight, Math.min(1.5, ratio), [...$('welcome').children].map((e) => e.getBoundingClientRect()).filter((b) => b.width));
  if (renderer) {
    renderer.setPixelRatio(ratio);
    renderer.setSize(innerWidth, innerHeight);
  }
  const aspect = innerWidth / innerHeight;
  setAspect(aspect);
  head.to = aspect < 1 ? FURTHER_BACK : STEP_BACK;
}
addEventListener('resize', resize);

function frame(now) {
  requestAnimationFrame(frame);
  const passed = (now - last) / 1000;
  const dt = Math.min(LONGEST_FRAME_S, passed);
  last = now;
  if (opened < 1) cover.draw((now - born) / 1000);
  if (!ready || !started) return;
  if (opened < 1) open(dt);
  else keepUp(Math.min(0.4, passed)); // a page that was in the background is not a slow machine
  head.update(dt, pointer);
  aim();
  const washing = lens.washHeldSeconds > 0 && lens.handState === 'raw';
  for (let i = fast && washing ? FAST : 1; i > 0; i--) stepLens(dt);
  placeEar(headTransform());
  paint(renderer);
  guide.update();
}

/** Draws fewer pixels when the frames have been slow for a while. */
function keepUp(passed) {
  slowFor = passed > SLOW_FRAME_S ? slowFor + passed : Math.max(0, slowFor - passed);
  if (slowFor < 1.2 || ratio <= FEWEST_PIXELS) return;
  slowFor = 0;
  ratio = Math.max(FEWEST_PIXELS, ratio * 0.8);
  resize();
}

/** The pink card runs back into one spot, and the kitchen is there. */
function open(dt) {
  opened = Math.min(1, opened + dt / (calm ? 0.01 : 1.1));
  const k = 1 - ease(opened) ** 0.8;
  $('front').style.clipPath = `circle(${k * 75}vmax at 50% 62%)`;
  if (opened === 1) $('front').remove();
}

async function boot() {
  await Promise.all([document.fonts.load('800 40px Rubik'), document.fonts.load('600 40px Rubik')]);
  resize();
  requestAnimationFrame(frame);
  renderer = new THREE.WebGLRenderer({ canvas: stage, antialias: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace; // the pictures hold finished colours
  renderer.setClearColor(0x30383a);
  resize();
  const start = $('start');
  await loadKitchen((part) => start.style.setProperty('--loaded', part));
  startLens();
  head.update(0, pointer);
  stepLens(0);
  paint(renderer); // everything is on the graphics card before the card opens
  ready = true;
  start.disabled = false;
  start.textContent = 'Start cooking';
  start.addEventListener('click', () => {
    started = true;
    last = performance.now();
    document.body.classList.add('started');
    loadSounds().catch((e) => console.warn('No sound: ' + e.message));
  }, { once: true });
}

/** For the browser's console: the Lens, its sounds, the graphics card's memory, and where a point of the kitchen (cm) is in the window (0..1). */
globalThis.rawprint = { lens, sound, windowPoint, memory: () => renderer.info.memory };

boot().catch((e) => {
  console.error(e);
  $('start').hidden = true;
  $('trouble').hidden = false;
  resize(); // the ridges run around the message
});
