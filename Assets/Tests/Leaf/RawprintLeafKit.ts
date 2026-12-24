/**
 * RawprintLeafKit.ts - shared LEAF helpers for the Rawprint scenarios (test code only).
 *
 * Reads the Lens through RawprintMain's read-only getters and the scene graph, and drives it with
 * RawprintLeafInteractor: LEAF's scripted DefaultLeafInteractor plus hold / rub / tap actions that
 * tolerate a target which disables itself mid-pinch (a wiped print is pooled, the Kitchen clear
 * card turns its Interactable off when pinched). Never changes Lens code or the scene setup.
 */
import {Interactable} from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable"
import type {PublicApi} from "InteractionKit.lspkg/Utils/Event"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {findInteractableByName, isEnabled} from "Leaf.lspkg/Interactors/InteractableUtils"
import {
  DEFAULT_EVENT_TIMEOUT_MS,
  awaitEventOnce,
  findSceneObjectByName,
  getColliderSize,
  nextFrame,
  sleep,
  waitUntil,
} from "Leaf.lspkg/Utils/common/Utils"
import {RawprintMain} from "../../Scripts/RawprintMain"
import {RawprintEdgeLabelUI} from "../../Scripts/RawprintEdgeLabelUI"
import {RawprintKitchenClearUI} from "../../Scripts/RawprintKitchenClearUI"
import type {RawprintCue} from "../../Scripts/RawprintAudio"

/** Interactable SceneObject names in the scene (stand-in kitchen and overlay). */
export const TARGET = {
  board: "CuttingBoardTarget",
  faucet: "FaucetTarget",
  bowl: "SaladBowlTarget",
  salt: "SaltShakerTarget",
  pepper: "PepperMillTarget",
  phone: "PhoneTarget",
  towel: "TowelTarget",
  fridge: "FridgeHandleTarget",
  worktop: "WorktopTarget",
  washRing: "WashRing",
  card: "KitchenClearCard",
} as const

/** RawprintMain.washDurationSeconds in the scene (the brief's 20 s). */
export const WASH_SECONDS = 20

/** RawprintMain's in-view radius for a print (a fingertip). */
export const PRINT_VIEW_RADIUS_CM = 1.25

/** "(x, y, z)" with one decimal, for log lines. */
export function fmt(v: vec3): string {
  return `(${v.x.toFixed(1)}, ${v.y.toFixed(1)}, ${v.z.toFixed(1)})`
}

/** RawprintMain on its root object, or null. */
export function findMain(): RawprintMain | null {
  const so = findSceneObjectByName("RawprintMain")
  if (!so) return null
  const main = so.getComponent(RawprintMain.getTypeName())
  return main && !isNull(main) ? main : null
}

/** Waits for RawprintMain on the preview route, then a few frames so every OnStart has run. */
export async function getMain(): Promise<RawprintMain> {
  await waitUntil(
    () => {
      const m = findMain()
      return m !== null && m.route === "preview"
    },
    5000,
    () => "RawprintMain is missing or not on the preview route",
  )
  for (let i = 0; i < 3; i++) await nextFrame()
  const main = findMain()
  if (!main) throw new Error("RawprintMain disappeared")
  return main
}

/** The Interactable on the SceneObject called `name`. */
export function getInteractable(name: string): Interactable {
  const it = findInteractableByName(name)
  if (!it) throw new Error(`No Interactable named "${name}" in the scene`)
  return it
}

/** Waits until `it` and its hierarchy are enabled. */
export async function waitEnabled(it: Interactable, timeoutMs: number = 2000): Promise<void> {
  await waitUntil(() => isEnabled(it), timeoutMs, () => `"${it.getSceneObject().name}" stayed disabled`)
}

/** A SceneObject under the RawprintOverlay root. */
export function overlayObject(name: string): SceneObject {
  const root = findSceneObjectByName("RawprintOverlay")
  const so = root ? findSceneObjectByName(name, root) : undefined
  if (!so) throw new Error(`No "${name}" under RawprintOverlay`)
  return so
}

/** Whether the RenderMeshVisual on overlay object `name` is on and its object is live. */
export function visualShown(name: string): boolean {
  const so = overlayObject(name)
  const rmv = so.getComponent("Component.RenderMeshVisual")
  return !!rmv && !isNull(rmv) && rmv.enabled && so.isEnabledInHierarchy
}

/** Whether overlay object `name` is enabled in the hierarchy. */
export function objectShown(name: string): boolean {
  return overlayObject(name).isEnabledInHierarchy
}

/** How many times RawprintAudio was asked to play `name`. */
export function cue(main: RawprintMain, name: RawprintCue): number {
  return main.getCuePlayCount(name)
}

/** The scene camera RawprintMain tests prints against. */
export function getCamera(): Camera {
  const so = findSceneObjectByName("Camera Object")
  const cam = so ? so.getComponent("Component.Camera") : null
  if (!cam || isNull(cam)) throw new Error('No Camera on "Camera Object"')
  return cam
}

/** The "+N" label component of the edge arrow. */
export function getEdgeLabel(): RawprintEdgeLabelUI {
  const label = overlayObject("EdgeArrowLabel").getComponent(RawprintEdgeLabelUI.getTypeName())
  if (!label || isNull(label)) throw new Error("No RawprintEdgeLabelUI on EdgeArrowLabel")
  return label
}

/** The Kitchen clear card component. */
export function getCardUI(): RawprintKitchenClearUI {
  const card = overlayObject("KitchenClearCard").getComponent(RawprintKitchenClearUI.getTypeName())
  if (!card || isNull(card)) throw new Error("No RawprintKitchenClearUI on KitchenClearCard")
  return card
}

/** Unwiped prints the camera cannot see, counted the way RawprintMain counts them. */
export function countOffView(main: RawprintMain, camera: Camera): number {
  const pts = main.getPrintPositions()
  let n = 0
  for (let i = 0; i < pts.length; i++) if (!camera.isSphereVisible(pts[i], PRINT_VIEW_RADIUS_CM)) n++
  return n
}

/** Whether an unwiped print sits within `cm` of `p`. */
export function hasPrintNear(main: RawprintMain, p: vec3, cm: number = 0.5): boolean {
  const pts = main.getPrintPositions()
  for (let i = 0; i < pts.length; i++) if (pts[i].distance(p) <= cm) return true
  return false
}

/** The live print SceneObject nearest `point` (its root sits in the middle of the hand's marks). */
export function printNear(point: vec3, maxCm: number = 6): {so: SceneObject; interactable: Interactable} {
  const container = overlayObject("Prints")
  let best: SceneObject | null = null
  let bestD = Infinity
  for (let i = 0; i < container.getChildrenCount(); i++) {
    const child = container.getChild(i)
    if (!child.enabled) continue
    const d = child.getTransform().getWorldPosition().distance(point)
    if (d < bestD) {
      bestD = d
      best = child
    }
  }
  if (!best || bestD > maxCm) {
    throw new Error(`No live print within ${maxCm} cm of ${fmt(point)} (nearest ${bestD.toFixed(2)} cm)`)
  }
  const it = best.getComponent(Interactable.getTypeName())
  if (!it || isNull(it)) throw new Error(`Print "${best.name}" has no Interactable`)
  return {so: best, interactable: it}
}

/**
 * World cm from `p` to the closest collider of `it`, measured to the collider's box in its own
 * frame (a cylinder counts as its bounding box); 0 on or inside it.
 */
export function distanceToColliderCm(it: Interactable, p: vec3): number {
  let best = Infinity
  const colliders = it.colliders
  for (let i = 0; i < colliders.length; i++) {
    const c = colliders[i]
    const tr = c.getSceneObject().getTransform()
    const q = tr.getInvertedWorldTransform().multiplyPoint(p)
    const half = getColliderSize(c).uniformScale(0.5)
    const s = tr.getWorldScale()
    const ex = Math.max(0, Math.abs(q.x) - half.x) * Math.abs(s.x)
    const ey = Math.max(0, Math.abs(q.y) - half.y) * Math.abs(s.y)
    const ez = Math.max(0, Math.abs(q.z) - half.z) * Math.abs(s.z)
    best = Math.min(best, Math.sqrt(ex * ex + ey * ey + ez * ez))
  }
  return best
}

/** Polls `until` once per frame; resolves true when it holds, false after `maxMs`. */
export async function pollFrames(until: () => boolean, maxMs: number): Promise<boolean> {
  const t0 = getTime()
  while (true) {
    if (until()) return true
    if ((getTime() - t0) * 1000 >= maxMs) return false
    await nextFrame()
  }
}

/** Sleeps until the Lens clock reaches `t` seconds. */
export async function sleepUntil(t: number): Promise<void> {
  const ms = (t - getTime()) * 1000
  if (ms > 0) await sleep(ms)
}

/** Resolves true if `event` fires within `timeoutMs`, else false. Never rejects on timeout. */
function firedWithin<T>(event: PublicApi<T>, timeoutMs: number): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    let settled = false
    const finish = (value: boolean): void => {
      if (settled) return
      settled = true
      off()
      resolve(value)
    }
    const off = event.add(() => finish(true))
    sleep(timeoutMs).then(
      () => finish(false),
      () => finish(false),
    )
  })
}

/**
 * LEAF's scripted interactor (ray-targeted, no reach model) with the actions these scenarios
 * repeat. Every awaited IK event times out after DEFAULT_EVENT_TIMEOUT_MS instead of hanging.
 */
export class RawprintLeafInteractor extends DefaultLeafInteractor {
  constructor(name: string = "RawprintLeafInteractor") {
    super(name)
    this.eventTimeoutMs = DEFAULT_EVENT_TIMEOUT_MS
  }

  /** Aims at `target` without pinching until `until()` holds or `maxMs` passes. Returns whether it held. */
  async hoverUntil(target: Interactable, until: () => boolean, maxMs: number): Promise<boolean> {
    await this.enterHover(target)
    const ok = await pollFrames(until, maxMs)
    await this.exitHover()
    return ok
  }

  /**
   * Pinches `target` and keeps holding until `until()` holds or `maxMs` passes, calling
   * `onFrame` every held frame. Returns the milliseconds held.
   */
  async hold(target: Interactable, maxMs: number, until?: () => boolean, onFrame?: () => void): Promise<number> {
    await this.press(target)
    const t0 = getTime()
    while ((getTime() - t0) * 1000 < maxMs) {
      if (onFrame) onFrame()
      if (until && until()) break
      await nextFrame()
    }
    const heldMs = (getTime() - t0) * 1000
    await this.release(target)
    return heldMs
  }

  /**
   * Pinches `target` and slides the whole ray `stepCm` per frame along `direction` (in the
   * print's plane, so the touched point moves by the same amount) until `until()` holds or
   * `maxMs` passes. Returns the milliseconds pinched and the cm slid.
   */
  async rub(
    target: Interactable,
    direction: vec3,
    stepCm: number,
    maxMs: number,
    until: () => boolean,
  ): Promise<{ms: number; travelCm: number}> {
    await this.press(target)
    const step = direction.normalize().uniformScale(stepCm)
    const t0 = getTime()
    let travel = 0
    while ((getTime() - t0) * 1000 < maxMs && !until()) {
      this.startPoint = this.startPoint.add(step)
      this.endPoint = this.endPoint.add(step)
      travel += stepCm
      await nextFrame()
    }
    const ms = (getTime() - t0) * 1000
    await this.release(target)
    return {ms, travelCm: travel}
  }

  /** A short pinch that also works on a target that turns itself off when pinched. */
  async tap(target: Interactable): Promise<void> {
    await this.press(target)
    await nextFrame()
    await this.release(target)
  }

  private async press(target: Interactable): Promise<void> {
    await this.enterHover(target)
    await nextFrame()
    const started = awaitEventOnce(target.onTriggerStart, {
      timeoutMs: this.eventTimeoutMs,
      description: `onTriggerStart on "${target.getSceneObject().name}"`,
    })
    this.startSelecting()
    await started
  }

  private async release(target: Interactable): Promise<void> {
    const ended = isEnabled(target) ? firedWithin(target.onTriggerEnd, 1000) : Promise.resolve(false)
    this.stopSelecting()
    await nextFrame()
    await ended
    if (isEnabled(target)) {
      await this.exitHover()
    } else {
      // A pooled print or a hidden card sends no hover exit: just stop aiming at it.
      this.overrideInteractable = undefined
      await nextFrame()
    }
  }
}

/** Pinches the board, the faucet and the bowl (whichever is not set yet) and waits for cooking. */
export async function ensureSetup(main: RawprintMain, ix: RawprintLeafInteractor): Promise<void> {
  if (main.cookingStarted) return
  if (!main.rawZoneSet) await ix.trigger(getInteractable(TARGET.board))
  if (!main.washSpotSet) await ix.trigger(getInteractable(TARGET.faucet))
  if (!main.bowlSet) await ix.trigger(getInteractable(TARGET.bowl))
  await waitUntil(
    () => main.cookingStarted,
    3000,
    () => `setup: rawZone ${main.rawZoneSet}, washSpot ${main.washSpotSet}, bowl ${main.bowlSet}`,
  )
}

/** Touches the raw zone (the cutting board) so the hands turn raw. */
export async function makeHandsRaw(main: RawprintMain, ix: RawprintLeafInteractor): Promise<void> {
  if (main.handState === "raw") return
  await ix.trigger(getInteractable(TARGET.board))
  await waitUntil(() => main.handState === "raw", 2000, () => `hands stayed ${main.handState} after the board touch`)
}

/** Raw hands touch `name`; waits for the new print and returns its position. */
export async function addPrint(main: RawprintMain, ix: RawprintLeafInteractor, name: string): Promise<vec3> {
  const before = main.printCount
  await ix.trigger(getInteractable(name))
  await waitUntil(
    () => main.printCount === before + 1,
    2000,
    () => `printCount ${main.printCount} (was ${before}) after touching ${name}`,
  )
  const pts = main.getPrintPositions()
  return pts[pts.length - 1]
}

/** Holds the wash ring until the wash completes. Returns the milliseconds held. */
export async function washFully(
  main: RawprintMain,
  ix: RawprintLeafInteractor,
  onFrame?: () => void,
): Promise<number> {
  const ring = getInteractable(TARGET.washRing)
  await waitEnabled(ring)
  const tones = cue(main, "WashCompleteTone")
  const remainingMs = (WASH_SECONDS - main.washHeldSeconds) * 1000
  const ms = await ix.hold(ring, remainingMs + 1500, () => cue(main, "WashCompleteTone") > tones, onFrame)
  await waitUntil(() => main.handState === "clean", 1000, () => `hands ${main.handState} after holding the ring ${ms.toFixed(0)} ms`)
  return ms
}
