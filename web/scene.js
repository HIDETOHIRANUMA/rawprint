/**
 * scene.js — builds the Lens's scene from its own scripts, wired as in Assets/Scene.scene.
 *
 * Owns: the camera (the wearer's eyes), the stand-in kitchen's touch targets and water, the empty
 *   objects the overlay draws into, and one step of the Lens.
 * Must not: know the page, the mouse buttons or the browser window.
 */
import * as THREE from 'three';
import { SceneObject, Material, clock, fire, scene, syncVisuals, vec2, vec3, quat } from './engine.js';
import { Interactable, updateMouse, worldCamera } from './interaction-kit.js';
import { RawprintMain } from '../Assets/Scripts/RawprintMain';
import { RawprintOverlay } from '../Assets/Scripts/RawprintOverlay';
import { RawprintAudio } from '../Assets/Scripts/RawprintAudio';
import { RawprintPreviewTouchSource } from '../Assets/Scripts/RawprintPreviewTouchSource';
import { RawprintDeviceTouchSource } from '../Assets/Scripts/RawprintDeviceTouchSource';
import { RawprintSetupHintUI } from '../Assets/Scripts/RawprintSetupHintUI';
import { RawprintRawLabelUI } from '../Assets/Scripts/RawprintRawLabelUI';
import { RawprintSafeLabelUI } from '../Assets/Scripts/RawprintSafeLabelUI';
import { RawprintCountTagUI } from '../Assets/Scripts/RawprintCountTagUI';
import { RawprintEdgeLabelUI } from '../Assets/Scripts/RawprintEdgeLabelUI';
import { RawprintKitchenClearUI } from '../Assets/Scripts/RawprintKitchenClearUI';
import { KITCHEN_LAYOUT } from '../Assets/Scripts/Core/RawprintKitchenLayout';

/** The preview's field of view, top to bottom. A narrow window opens it, so that the worktop still fits. */
const FOV_DEG = 36.5;
const MIN_WIDTH_DEG = 52;
const DEG = Math.PI / 180;

const object = (name, parent) => {
  const so = new SceneObject(name);
  if (parent) so.setParent(parent);
  return so;
};

// ---- the wearer -------------------------------------------------------------------------------

const head = object('Camera Object');
export const camera3 = new THREE.PerspectiveCamera(FOV_DEG, 16 / 9, 5, 1500);
head.node.add(camera3);
worldCamera.transform = head.getTransform();

/** Half the height and half the width of the view, 1 cm in front of the eye. */
const halfView = () => {
  const h = Math.tan((camera3.fov * DEG) / 2);
  return { h, w: h * camera3.aspect };
};

const camera = {
  getSceneObject: () => head,
  getTransform: () => head.getTransform(),
  isSphereVisible(centre, radius) {
    const p = head.getTransform().getInvertedWorldTransform().multiplyPoint(centre);
    const { h, w } = halfView();
    if (p.z > 0) return false;
    return Math.abs(p.y) <= -p.z * h + radius * Math.hypot(1, h) && Math.abs(p.x) <= -p.z * w + radius * Math.hypot(1, w);
  },
  screenSpaceToWorldSpace(s, distance) {
    const { h, w } = halfView();
    const dir = new vec3((s.x * 2 - 1) * w, (1 - s.y * 2) * h, -1).normalize();
    return head.getTransform().getWorldTransform().multiplyPoint(dir.uniformScale(distance));
  },
  worldSpaceToScreenSpace(point) {
    const p = head.getTransform().getInvertedWorldTransform().multiplyPoint(point);
    const { h, w } = halfView();
    return new vec2(0.5 + p.x / -p.z / w / 2, 0.5 - p.y / -p.z / h / 2);
  },
};

/** Fits the view into a window of this shape. */
export function setAspect(aspect) {
  const widest = Math.tan((MIN_WIDTH_DEG * DEG) / 2) / aspect;
  camera3.aspect = aspect;
  camera3.fov = Math.max(FOV_DEG, (2 * Math.atan(widest)) / DEG);
  camera3.updateProjectionMatrix();
}

/** Stands the wearer at `eye` (cm), turned by yaw and pitch (degrees; 0, 0 looks along -Z). */
export function setHead(eye, yaw, pitch) {
  const t = head.getTransform();
  t.setWorldPosition(new vec3(eye.x, eye.y, eye.z));
  t.setWorldRotation(quat.angleAxis(yaw * DEG, vec3.up()).multiply(quat.angleAxis(pitch * DEG, vec3.right())));
}

export const headTransform = () => head.getTransform();

/** The ray through a point of the window (0..1, from the top left). */
export function rayThrough(x, y) {
  const origin = head.getTransform().getWorldPosition();
  return { origin, direction: camera.screenSpaceToWorldSpace(new vec2(x, y), 1).sub(origin).normalize() };
}

/** Where a point of the room (cm) is in the window (0..1, from the top left). */
export function windowPoint(x, y, z) {
  const { x: across, y: down } = camera.worldSpaceToScreenSpace(new vec3(x, y, z));
  return { x: across, y: down };
}

// ---- the scene, as in Assets/Scene.scene ----------------------------------------------------------

const kitchen = object('PreviewKitchen (stand-in)');
const targets = KITCHEN_LAYOUT.touchables.map((t) => {
  const so = object(t.name, kitchen);
  so.createComponent('Physics.ColliderComponent').shape = Shape.createBoxShape();
  so.createComponent(Interactable.getTypeName());
  return so;
});
const anchor = (slot) => object(KITCHEN_LAYOUT.anchors[slot].name, kitchen);
const anchors = { rawZone: anchor('rawZone'), washSpot: anchor('washSpot'), bowl: anchor('bowl') };
const waterModel = object('PreviewWaterModel', kitchen);

const main = object('RawprintMain');
const deviceSource = object('DeviceTouchSource', main);
const audio = object('RawprintAudio', main);

const light = object('RawprintOverlay');
const part = {};
const addPart = (name, parent = light) => (part[name] = object(name, parent));
for (const [zone, ...inside] of [
  ['RawZone', 'RawZoneFrame', 'RawZoneLabel'],
  ['WashZone', 'WashRing', 'CountTag', 'KitchenClearCard'],
  ['SaladZone', 'SaladRing', 'SaladRingLabel'],
  ['SetupHint'], ['Prints'], ['DottedPath'],
  ['EdgeArrow', 'EdgeArrowShape', 'EdgeArrowLabel'],
  ['RawHandMark'], ['AimHighlight'], ['WipeFx'],
]) {
  addPart(zone);
  for (const name of inside) addPart(name, part[zone]);
}

const scripts = [];
const attach = (so, Script, inputs = {}) => {
  const script = Object.assign(so.addScript(new Script()), inputs);
  scripts.push(script);
  return script;
};
const sfx = (cue) => requireAsset(`../GeneratedSFX/${cue}.wav`);

/** The Lens. Its read-only getters say how far the wearer has come. */
export const lens = attach(main, RawprintMain, {
  camera,
  previewKitchenRoot: kitchen,
  setupHint: attach(part.SetupHint, RawprintSetupHintUI),
  rawZoneLabel: attach(part.RawZoneLabel, RawprintRawLabelUI),
  saladRingLabel: attach(part.SaladRingLabel, RawprintSafeLabelUI),
  countTag: attach(part.CountTag, RawprintCountTagUI),
  edgeArrowLabel: attach(part.EdgeArrowLabel, RawprintEdgeLabelUI),
  kitchenClearCard: attach(part.KitchenClearCard, RawprintKitchenClearUI),
  previewSource: attach(kitchen, RawprintPreviewTouchSource, {
    targets, rawZoneAnchor: anchors.rawZone, washSpotAnchor: anchors.washSpot, saladAnchor: anchors.bowl,
  }),
  deviceSource: attach(deviceSource, RawprintDeviceTouchSource),
  audio: attach(audio, RawprintAudio, {
    saladChime: sfx('SaladChime'), offViewPing: sfx('OffViewPing'), washCompleteTone: sfx('WashCompleteTone'),
    wipeTick: sfx('WipeTick'), kitchenClearChord: sfx('KitchenClearChord'),
  }),
  overlay: attach(light, RawprintOverlay, {
    camera, printMaterial: new Material(requireAsset('../Textures/RawprintMarks.png')),
    rawZone: part.RawZone, rawZoneFrame: part.RawZoneFrame, washZone: part.WashZone, washRing: part.WashRing,
    saladZone: part.SaladZone, saladRing: part.SaladRing, prints: part.Prints, dottedPath: part.DottedPath,
    edgeArrow: part.EdgeArrow, edgeArrowShape: part.EdgeArrowShape, edgeArrowLabel: part.EdgeArrowLabel,
    rawHandMark: part.RawHandMark, aimHighlight: part.AimHighlight, wipeFx: part.WipeFx,
  }),
});

/** Hangs a mesh of the running water where the Lens looks for it. */
export function addWater(name, mesh) { object(name, waterModel).node.add(mesh); }

/** Hangs a mesh of the room into the scene. The Lens never touches it. */
export function addRoom(mesh) { scene.add(mesh); }

/** Awakes and starts every script. */
export function startLens() {
  for (const script of scripts) script.onAwake();
  fire('OnStartEvent');
}

/** One frame of the Lens, `dt` seconds long. */
export function stepLens(dt) {
  clock.time += dt;
  updateMouse();
  fire('UpdateEvent');
}

/** Paints what the wearer sees. */
export function paint(renderer) {
  syncVisuals();
  renderer.render(scene, camera3);
}
