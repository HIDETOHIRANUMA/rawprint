/**
 * RawprintPlayback.ts - plays one fixed pointer and head path in the preview, for the demo film.
 *
 * Not part of the Lens: it was in the project only while the film was recorded, as Assets/Film/RawprintPlayback.ts
 * on an object called FilmPlayback. The pointer goes through InteractionKit's own MouseInteractor, so every touch,
 * the 20 seconds at the sink and the reveal are the Lens's own work; only the hand on the mouse is replaced, so
 * that a take can be repeated.
 *
 * Messages in (data)      { do: "setup" }         sets the three zones, then stands ready for the shot
 *                         { do: "play" }          pictures 0 to 215 in real time, for the window recording
 *                         { do: "frame", n: 12 }  picture 12 of the shot, the clock held at its time
 *                         { do: "sink" }          the first 19.68 of the 20 seconds, between picture 215 and 288
 *                         { do: "off" }           gives pointer and clock back
 * Answer (reply)          { did: the same word, n: the picture } when the preview shows the result
 * Pictures of the shot: 0 to 215 (raw hands), 288 to 395 (the ring fills, the prints light up), 30 a second.
 */
import { IK } from "InteractionKit.lspkg/IK";
import { InteractorInputType } from "InteractionKit.lspkg/Core/Interactor/Interactor";
import WorldCameraFinderProvider from "InteractionKit.lspkg/Providers/CameraProvider/WorldCameraFinderProvider";
import { holdClock } from "../Scripts/RawprintClock";

/** Seconds, then the values there; the values ease from key to key. */
type Key = number[];
/** Where the eye is, what it looks at and what the pointer points at (world cm), and the button. */
interface Clip { eye: Key[]; look: Key[]; point: Key[]; press: [number, boolean][]; gone: number }
/** The two fields of the MouseInteractor a real mouse would fill. */
interface Pointer { isDown: boolean; touchRayProvider: { cursorPosition: vec2 | null } }

const FPS = 30;
const FOV = 36.5 * Math.PI / 180;
/** Engine frames a picture needs: ray, interaction manager, Lens scripts, and one to be sure. */
const SETTLE = 4;
const SETUP: Clip = {
  eye: [[0, 0, 0, 0]],
  look: [[0, 0, -66, -62], [0.7, 0, -66, -62], [1.2, 66, -56, -70], [1.9, 66, -56, -70], [2.5, -44, -60, -58], [3.3, -44, -60, -58], [4.1, 6, -69, -52]],
  point: [[0, -10, -65, -54], [0.7, -10, -65, -54], [1.2, 73, -46, -58.5], [1.9, 73, -46, -58.5], [2.5, -48, -62, -52]],
  press: [[0.4, true], [0.55, false], [1.5, true], [1.65, false], [2.9, true], [3.05, false]], gone: 3.3,
};
const SETUP_SECONDS = 6;
const RAW_HANDS: Clip = {
  eye: [[0, 0, 0, 0], [5.5, 0, 0, 0], [7.35, 4, 32, 60]],
  look: [[0, 6, -69, -52], [2.9, 4, -69, -50], [3.55, -20, -69, -44], [4.3, -20, -69, -44], [5.1, 62, -62, -64], [5.5, 62, -62, -64], [7.35, 22, -72, -48]],
  point: [[0, 14, -70, -40], [0.15, 14, -70, -40], [0.6, -4, -65, -53], [0.95, -4, -65, -53], [1.5, 31.2, -63.5, -57.6], [1.8, 31.2, -63.5, -57.6], [2.35, 33.5, -69, -31], [2.7, 33.5, -69, -31], [3.55, -30, -70, -38], [4.3, -30, -70, -38], [5.15, 82.6, -59.5, -76], [5.6, 82.6, -59.5, -76]],
  press: [[0.7, true], [0.9, false], [1.55, true], [1.7, false], [2.4, true], [2.55, false], [3.6, true], [3.8, false], [5.2, true], [5.4, false]], gone: 5.7,
};
const RAW_HANDS_PICTURES = 216;
/** From here every print of the shot is in the picture. */
const SINK: Clip = { eye: [[0, 4, 32, 60]], look: [[0, 22, -72, -48]], point: [[0, 73, -70, -49]], press: [[0.4, true]], gone: 1e9 };
const SINK_SECONDS = 0.4 + 19.68;
const REVEAL: Clip = {
  eye: [[0, 4, 32, 60], [3.9, 28, 20, 45]], look: [[0, 22, -72, -48], [3.9, 18, -68, -57]],
  point: [[0, 73, -70, -49]], press: [[0, true], [0.42, false]], gone: 0.45,
};
const REVEAL_FROM = 288;

/** The values of a track at `t` seconds. */
function valueAt(track: Key[], t: number): number[] {
  let i = 0;
  while (i < track.length - 1 && track[i + 1][0] <= t) i++;
  if (i >= track.length - 1) return track[track.length - 1].slice(1);
  const a = track[i], b = track[i + 1];
  const k = Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0])));
  const u = k * k * (3 - 2 * k);
  return a.slice(1).map((v, q) => v + (b[q + 1] - v) * u);
}

@component
export class RawprintPlayback extends BaseScriptComponent {
  private camera: Camera | null = null;
  private pointer: Pointer | null = null;
  /** What is being played: a clip, the time in it, and how the time moves on. */
  private clip: Clip | null = null;
  private clipStart = 0;
  private clipEnd = 0;
  private mode: "idle" | "live" | "steps" | "shown" = "idle";
  /** The held clock (s), and its value at the start of the clip. */
  private held = 0;
  private heldStart = 0;
  private settle = 0;
  private answer: (() => void) | null = null;

  onAwake(): void {
    this.createEvent("MessageEvent").bind((e: MessageEvent) => {
      const d = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
      if (!d || typeof d.do !== "string") return;
      const token = e.replyToken;
      this.answer = () => e.reply({ did: d.do, n: d.n === undefined ? -1 : d.n }, token);
      this.start(d.do, Number(d.n));
    });
    this.createEvent("UpdateEvent").bind(() => this.update());
  }

  private start(what: string, n: number): void {
    if (!this.take()) return;
    if (what === "off") { this.release(); this.finish(); return; }
    if (what === "setup" || what === "play") {
      holdClock(null);
      this.clip = what === "setup" ? SETUP : RAW_HANDS;
      this.clipStart = getTime();
      this.clipEnd = what === "setup" ? SETUP_SECONDS : RAW_HANDS_PICTURES / FPS;
      this.mode = "live";
      return;
    }
    if (what === "frame") {
      const reveal = n >= REVEAL_FROM;
      const k = reveal ? n - REVEAL_FROM : n;
      if (k === 0) this.heldStart = reveal ? this.held : getTime();
      this.held = this.heldStart + (k + 1) / FPS;
      holdClock(this.held);
      this.place(reveal ? REVEAL : RAW_HANDS, k / FPS, k);
      this.settle = SETTLE;
      this.mode = "shown";
      return;
    }
    if (what === "sink") { // one thirtieth of a second for every engine frame, no picture needed
      this.clip = SINK; this.heldStart = this.held; this.clipEnd = SINK_SECONDS; this.mode = "steps";
    }
  }

  private update(): void {
    if (this.mode === "live" && this.clip) {
      const t = getTime() - this.clipStart;
      this.place(this.clip, t, -1);
      if (t >= this.clipEnd) { this.mode = "idle"; this.finish(); }
    } else if (this.mode === "steps" && this.clip) {
      const t = this.held - this.heldStart;
      if (t >= this.clipEnd - 0.001) { this.mode = "idle"; this.finish(); return; }
      this.place(this.clip, t, -1);
      this.held += 1 / FPS;
      holdClock(this.held);
    } else if (this.mode === "shown" && --this.settle <= 0) {
      this.mode = "idle";
      this.finish();
    }
  }

  /** Head, pointer and button at `t` seconds of a clip; `k` = the picture, when pictures are counted. */
  private place(clip: Clip, t: number, k: number): void {
    const cam = this.camera, pointer = this.pointer;
    if (!cam || !pointer) return;
    const e = valueAt(clip.eye, t), l = valueAt(clip.look, t), p = valueAt(clip.point, t);
    const eye = new vec3(e[0], e[1], e[2]);
    const tr = cam.getSceneObject().getTransform();
    tr.setWorldPosition(eye);
    tr.setWorldRotation(quat.lookAt(eye.sub(new vec3(l[0], l[1], l[2])), vec3.up()));
    pointer.touchRayProvider.cursorPosition = t > clip.gone ? null : cam.worldSpaceToScreenSpace(new vec3(p[0], p[1], p[2]));
    let down = false;
    for (const [at, on] of clip.press) if (k >= 0 ? Math.round(at * FPS) <= k : at <= t) down = on;
    pointer.isDown = down;
  }

  /** The camera and the mouse pointer of the scene; the head no longer follows the simulator. */
  private take(): boolean {
    if (this.camera && this.pointer) return true;
    const cam = WorldCameraFinderProvider.getInstance().getComponent();
    const mouse = IK.InteractionManager.getInteractorsByType(InteractorInputType.Mouse)[0];
    if (!cam || !mouse) { print("[RawprintPlayback] no camera or no mouse interactor"); return false; }
    const tracking = cam.getSceneObject().getComponent("Component.DeviceTracking");
    if (tracking && !isNull(tracking)) tracking.enabled = false;
    cam.devicePropertyUsage = Camera.DeviceProperty.None;
    cam.fov = FOV;
    cam.aspect = 16 / 9;
    this.camera = cam;
    this.pointer = mouse as unknown as Pointer;
    return true;
  }

  private release(): void {
    if (this.pointer) { this.pointer.isDown = false; this.pointer.touchRayProvider.cursorPosition = null; }
    holdClock(null);
    this.mode = "idle";
  }

  private finish(): void {
    const a = this.answer;
    this.answer = null;
    if (a) a();
  }
}
