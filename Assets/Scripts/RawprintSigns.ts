/**
 * RawprintSigns.ts — where the words stand in the room (plain module).
 *
 * Owns: the poses of the SceneObjects that host the UI modules. The sink sign stands to the left of
 *   the wash ring, turned and tipped toward the user; the salad label leans at the near side of the
 *   ring; the raw label leans behind the back-left corner of its frame; the Kitchen clear card stands in
 *   front of the user wherever they are looking when the last print goes; and the setup hint trails
 *   the gaze: it stays put while the user looks near it and glides after them when they look away.
 *   All sizes are centimetres, all places are worked out from the user's eye, so the same words land
 *   right in the preview kitchen and in a real one.
 * Inputs: none (plain functions and one small class; the callers pass SceneObjects and the eye).
 * Must not: enable or disable anything, write text, or keep rules state.
 */
import { VIEW } from "./RawprintSceneContracts";

const DEG = Math.PI / 180;
const UP = vec3.up();
/** How far a standing sign tips back toward an eye above it (share of the eye's elevation). */
const TIP = 0.55;

/** The level direction from `at` to the eye; straight back (+Z) when the eye is right above. */
function towardUser(at: vec3, eye: vec3): vec3 {
  const d = new vec3(eye.x - at.x, 0, eye.z - at.z);
  return d.length > 1e-3 ? d.normalize() : new vec3(0, 0, 1);
}

/** Upright, facing the eye, tipped back by a share of the eye's elevation. */
function standing(at: vec3, eye: vec3, tip: number): quat {
  const level = towardUser(at, eye);
  const run = Math.sqrt((eye.x - at.x) * (eye.x - at.x) + (eye.z - at.z) * (eye.z - at.z));
  const lean = Math.atan2(eye.y - at.y, run) * tip;
  return quat.lookAt(level.uniformScale(Math.cos(lean)).add(UP.uniformScale(Math.sin(lean))), UP);
}

/** The count beside the sink: left of the ring as the user sees it, clear of the running water. */
export function placeSinkSign(sign: SceneObject, sink: vec3, eye: vec3): void {
  const back = towardUser(sink, eye);
  const right = new vec3(back.z, 0, -back.x); // the user's right when they face the sink
  const at = sink
    .add(right.uniformScale(-(VIEW.washRing.radiusCm + SINK_SIGN.asideCm)))
    .add(back.uniformScale(-SINK_SIGN.behindCm))
    .add(UP.uniformScale(SINK_SIGN.heightCm));
  sign.getTransform().setWorldPosition(at);
  sign.getTransform().setWorldRotation(standing(at, eye, TIP));
}
const SINK_SIGN = { asideCm: 10, behindCm: -6, heightCm: 6.5 };

/** Leaning back like a place card on a table, its face turned to `back` (level, toward the user). */
function leaning(back: vec3): quat {
  return quat.lookAt(back.uniformScale(Math.cos(LEAN)).add(UP.uniformScale(Math.sin(LEAN))), UP);
}
const LEAN = 55 * DEG;

/** The words at the near side of the salad ring. */
export function placeSaladLabel(label: SceneObject, rim: vec3, eye: vec3): void {
  const back = towardUser(rim, eye);
  const at = rim.add(back.uniformScale(VIEW.saladRing.radiusCm + 5)).add(UP.uniformScale(0.6));
  label.getTransform().setWorldPosition(at);
  label.getTransform().setWorldRotation(leaning(back));
}

/** The raw label, just behind the back-left corner of the frame. */
export function placeRawLabel(label: SceneObject, board: vec3): void {
  const Z = VIEW.rawZone;
  label.getTransform().setWorldPosition(new vec3(board.x - Z.widthCm / 2 + 3, board.y + 0.4, board.z - Z.depthCm / 2 - 2.4));
  label.getTransform().setWorldRotation(leaning(vec3.forward()));
}

/** The card, in front of the user where they are looking now, a little below eye level. */
export function placeCard(card: SceneObject, head: Transform): void {
  const eye = head.getWorldPosition();
  const at = eye.add(aheadOf(head, CARD.dropDeg).uniformScale(CARD.distanceCm));
  card.getTransform().setWorldPosition(at);
  card.getTransform().setWorldRotation(quat.lookAt(eye.sub(at).normalize(), UP));
}
const CARD = { distanceCm: 82, dropDeg: 4 };

/** The gaze direction, no steeper than a comfortable tilt, lowered by dropDeg. */
function aheadOf(head: Transform, dropDeg: number): vec3 {
  const f = head.back; // the camera looks along its local -Z
  const run = Math.max(1e-3, Math.sqrt(f.x * f.x + f.z * f.z));
  const pitch = Math.max(-38 * DEG, Math.min(12 * DEG, Math.atan2(f.y, run))) - dropDeg * DEG;
  return new vec3((f.x / run) * Math.cos(pitch), Math.sin(pitch), (f.z / run) * Math.cos(pitch));
}

/** Keeps a sign near the middle of the view without sticking to the face. */
export class GazeFollower {
  private readonly t: Transform;
  private dir: vec3 | null = null;
  private moving = false;

  constructor(sign: SceneObject, private readonly head: Transform) {
    this.t = sign.getTransform();
  }

  update(dt: number): void {
    const H = VIEW.hint;
    const want = aheadOf(this.head, H.dropDeg);
    if (this.dir === null) {
      this.dir = want;
    } else {
      const off = Math.acos(Math.max(-1, Math.min(1, this.dir.dot(want)))) / DEG;
      if (off > H.followDeg) this.moving = true;
      else if (off < 0.6) this.moving = false;
      if (this.moving) {
        const k = 1 - Math.exp(-Math.max(0, Math.min(0.1, dt)) / H.easeS);
        this.dir = this.dir.add(want.sub(this.dir).uniformScale(k)).normalize();
      }
    }
    this.t.setWorldPosition(this.head.getWorldPosition().add(this.dir.uniformScale(H.distanceCm)));
    // Square to the view, so the words stay level even while they trail to one side.
    this.t.setWorldRotation(quat.lookAt(this.head.back.uniformScale(-1), UP));
  }
}
