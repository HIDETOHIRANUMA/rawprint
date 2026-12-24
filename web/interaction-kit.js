/**
 * interaction-kit.js — the parts of Snap's Interaction Kit that Rawprint's scripts import, for one pointer.
 *
 * web/build.mjs points the scripts' "InteractionKit.lspkg/..." imports at this file. The shapes and
 * names follow the kit: an Interactable per target, hover and trigger events, one mouse interactor
 * whose ray hits the nearest collider. There are no hands here, so the kit's hand meshes are never found.
 */
import { registerComponent, vec3 } from './engine.js';

export const TargetingMode = { None: 0, Direct: 1, Indirect: 2, Poke: 4, All: 7 };
export const HandMeshType = { None: 'None', Full: 'Full' };

export class Event {
  constructor() { this.listeners = []; }
  add(listener) { this.listeners.push(listener); return () => this.remove(listener); }
  remove(listener) {
    const i = this.listeners.indexOf(listener);
    if (i >= 0) this.listeners.splice(i, 1);
  }
  invoke(arg) { for (const listener of [...this.listeners]) listener(arg); }
  publicApi() { return { add: (listener) => this.add(listener), remove: (listener) => this.remove(listener) }; }
}

const interactables = [];

export class Interactable {
  constructor(so) {
    this.sceneObject = so;
    this.enabled = true;
    this.targetingMode = TargetingMode.All;
    this.onHoverEnter = new Event();
    this.onHoverExit = new Event();
    this.onTriggerStart = new Event();
    this.onTriggerUpdate = new Event();
    this.onTriggerEnd = new Event();
    this.onTriggerEndOutside = new Event();
    this.onTriggerCanceled = new Event();
    interactables.push(this);
  }
  getSceneObject() { return this.sceneObject; }
  static getTypeName() { return 'InteractionKit.Interactable'; }
}
registerComponent(Interactable.getTypeName(), Interactable);

/** The mouse, or a finger on a touch screen. */
export const mouse = {
  activeTargetingMode: TargetingMode.Indirect,
  isTriggering: false,
  targetHitInfo: null,
  startPoint: null, // the ray, in world centimetres; null while the pointer is away
  direction: null,
};

export const IK = {
  InteractionManager: {
    getTargetingInteractors: () => [mouse],
    getInteractableBySceneObject: (so) => interactables.find((it) => it.sceneObject === so) || null,
  },
  HandInputData: { getHand: () => null },
};

/** Set by scene.js: where the wearer looks from. */
export const worldCamera = { transform: null };
export class WorldCameraFinderProvider {
  static getInstance() { return { getWorldPosition: () => worldCamera.transform.getWorldPosition() }; }
}

// ---- the mouse interactor -------------------------------------------------------------------

let hovered = null;
let pressed = null;

const event = (it) => ({ target: it, interactable: it, interactor: mouse });

/** Points the ray; null takes the pointer away. */
export function aimMouse(origin, direction) {
  mouse.startPoint = origin;
  mouse.direction = origin ? direction : null;
}

/** Once per frame, before the scripts' own update. */
export function updateMouse() {
  const it = findTarget();
  if (pressed) {
    pressed.onTriggerUpdate.invoke(event(pressed));
  } else if (it !== hovered) {
    if (hovered) hovered.onHoverExit.invoke(event(hovered));
    hovered = it;
    if (it) it.onHoverEnter.invoke(event(it));
  }
}

/** Presses what the ray points at; false when there is nothing to touch. */
export function pressMouse() {
  pressed = findTarget();
  mouse.isTriggering = !!pressed;
  if (pressed) pressed.onTriggerStart.invoke(event(pressed));
  return !!pressed;
}

export function releaseMouse() {
  mouse.isTriggering = false;
  const it = pressed;
  pressed = null;
  if (it) it.onTriggerEnd.invoke(event(it));
}

function findTarget() {
  mouse.targetHitInfo = null;
  if (!mouse.startPoint) return null;
  let nearest = null;
  for (const it of interactables) {
    if (!it.enabled || !it.sceneObject.isEnabledInHierarchy) continue;
    for (const collider of it.sceneObject.getComponents('Physics.ColliderComponent')) {
      const hit = collider.enabled && collider.shape && castRay(collider);
      if (hit && (!nearest || hit.distance < nearest.hit.distance)) nearest = { interactable: it, targetMode: TargetingMode.All, hit };
    }
  }
  mouse.targetHitInfo = nearest;
  return nearest && nearest.interactable;
}

/** The mouse ray against a box or an upright cylinder, in the collider's own frame. */
function castRay(collider) {
  const transform = collider.getTransform();
  const toLocal = transform.getInvertedWorldTransform();
  const o = toLocal.multiplyPoint(mouse.startPoint);
  const d = toLocal.multiplyDirection(mouse.direction);
  const shape = collider.shape;
  const span = { from: 0, to: Infinity, normal: null };
  const inside = shape.kind === 'box'
    ? slab(span, 'x', o, d, shape.size.x / 2) && slab(span, 'y', o, d, shape.size.y / 2) && slab(span, 'z', o, d, shape.size.z / 2)
    : tube(span, o, d, shape.radius) && slab(span, 'y', o, d, shape.length / 2);
  if (!inside || !span.normal) return null;
  return {
    collider,
    distance: span.from,
    position: mouse.startPoint.add(mouse.direction.uniformScale(span.from)),
    normal: transform.getWorldTransform().multiplyDirection(span.normal).normalize(),
  };
}

/** Narrows the span of the ray to what lies between -half and +half on one axis; false when nothing is left. */
function slab(span, axis, o, d, half) {
  if (Math.abs(d[axis]) < 1e-9) return Math.abs(o[axis]) <= half;
  const side = d[axis] > 0 ? -1 : 1;
  const enter = (side * half - o[axis]) / d[axis];
  const leave = (-side * half - o[axis]) / d[axis];
  if (enter > span.from) {
    span.from = enter;
    span.normal = new vec3(axis === 'x' ? side : 0, axis === 'y' ? side : 0, axis === 'z' ? side : 0);
  }
  span.to = Math.min(span.to, leave);
  return span.from <= span.to;
}

/** The same for an endless tube around the y axis. */
function tube(span, o, d, radius) {
  const a = d.x * d.x + d.z * d.z;
  const b = o.x * d.x + o.z * d.z;
  const c = o.x * o.x + o.z * o.z - radius * radius;
  const root = b * b - a * c;
  if (a < 1e-12 || root <= 0) return false;
  const enter = (-b - Math.sqrt(root)) / a;
  if (enter > span.from) {
    span.from = enter;
    span.normal = new vec3((o.x + enter * d.x) / radius, 0, (o.z + enter * d.z) / radius);
  }
  span.to = Math.min(span.to, (-b + Math.sqrt(root)) / a);
  return span.from <= span.to;
}
