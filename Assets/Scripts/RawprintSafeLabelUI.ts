/**
 * RawprintSafeLabelUI.ts — the "SAFE" label at the front of the salad ring (ui step).
 *
 * Owns: one light text lying flat at rim height in front of the 30 cm salad ring, tinted with
 *   the ring state: ready-to-eat green, warning amber while raw hands are near the bowl, raw
 *   pink after a raw touch until that print is wiped.
 * Root: SaladRingLabel, scene-authored under SaladZone, lying flat (rotation x -90). Other code
 *   owns the root's pose and the zone's visibility: this module never moves, rotates, scales,
 *   enables or disables the root. Everything it draws sits under one host, SaladRingLabelVisual.
 * Shows: hidden until showSafeLabel(); there is no hide. While cooking, setSafeLabelDimmed(true)
 *   dims the green label to dimOpacity; amber and raw pink keep full brightness so the warning
 *   is seen (plan deviations[12]).
 * Passive view: renders what Main pushes and reports nothing back. No rules, no counting, no
 *   timers, no events.
 * Order: SaladZone stays disabled until the bowl is set, so setters can arrive before onAwake.
 *   Each setter caches view state and calls render(), which waits for the build.
 * Depth: a single text surface, so nothing stacks and no layer lift is needed.
 */
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import {colorOr, createLightText, positiveOr, setLightTextColors, textOr} from "./RawprintLightTextUI"

// Brief values, used whenever an @input arrives unset.
const BRIEF_LABEL = "SAFE"
const BRIEF_TEXT_HEIGHT_CM = 1.5
const BRIEF_DIM_OPACITY = 0.4
const BRIEF_GREEN = new vec4(0.3569, 0.8784, 0.5412, 1) // ready-to-eat green #5BE08A
const BRIEF_AMBER = new vec4(1.0, 0.702, 0.251, 1) // warning amber #FFB340
const BRIEF_RAW = new vec4(1.0, 0.3098, 0.5451, 1) // raw pink #FF4F8B

// Text layout box in local cm, centred on the root: the plan's 5 cm label, 2 cm tall so the
// 1.5 cm em square fits inside it.
const BOX_WIDTH_CM = 5
const BOX_HEIGHT_CM = 2
// A coloured label: the outline is the fill colour (shared UI doctrine).
const OUTLINE_STRENGTH = 0.25

@component
export class RawprintSafeLabelUI extends BaseScriptComponent {
  @input
  @hint("Word on the label; the brief says SAFE")
  labelText: string = "SAFE"

  @input
  @hint("Safe: ready-to-eat green")
  @widget(new ColorWidget())
  greenColor: vec4 = new vec4(0.3569, 0.8784, 0.5412, 1)

  @input
  @hint("Raw hands near the bowl: warning amber")
  @widget(new ColorWidget())
  amberColor: vec4 = new vec4(1.0, 0.702, 0.251, 1)

  @input
  @hint("Raw hands touched the bowl: raw pink until that print is wiped")
  @widget(new ColorWidget())
  rawColor: vec4 = new vec4(1.0, 0.3098, 0.5451, 1)

  @input
  @hint("Text height in cm, em square")
  @widget(new SliderWidget(0.5, 4, 0.1))
  textHeightCm: number = 1.5

  @input
  @hint("Green label opacity while cooking; amber and raw pink stay at full brightness")
  @widget(new SliderWidget(0.1, 1, 0.05))
  dimOpacity: number = 0.4

  private host: SceneObject | null = null
  private text: Text | null = null
  private built = false
  // Cached view state. No initializer on purpose (as in RawprintRawLabelUI): the compiled
  // component re-runs field initializers when the engine initializes the script, which under a
  // disabled SaladZone can be its first enable, after Main's call. Unset reads as hidden, green,
  // not dimmed.
  private shown?: boolean
  private state?: "green" | "amber" | "raw"
  private dimmed?: boolean
  private reportedUnknownState = false

  onAwake(): void {
    const host = createChildSceneObjectWithParentLayer("SaladRingLabelVisual", this.sceneObject)
    const color = this.stateColor()
    this.text = createLightText({
      name: "SaladRingLabelText",
      parent: host,
      text: textOr(this.labelText, BRIEF_LABEL),
      heightCm: positiveOr(this.textHeightCm, BRIEF_TEXT_HEIGHT_CM),
      boxWidthCm: BOX_WIDTH_CM,
      boxHeightCm: BOX_HEIGHT_CM,
      fill: color,
      outline: color,
      outlineStrength: OUTLINE_STRENGTH,
      shrinkToFit: false,
    })
    this.host = host
    this.built = true
    this.render()
  }

  /** Shows the label. It stays shown: the API has no hide. */
  showSafeLabel(): void {
    if (this.shown) return
    this.shown = true
    this.render()
  }

  /** Tints the label with the ring state. Any other value is ignored. */
  setSafeLabelState(state: "green" | "amber" | "raw"): void {
    if (state !== "green" && state !== "amber" && state !== "raw") {
      if (!this.reportedUnknownState) {
        this.reportedUnknownState = true
        print("[RawprintSafeLabelUI] setSafeLabelState ignored an unknown state: " + String(state))
      }
      return
    }
    if (state === this.getState()) return
    this.state = state
    this.render()
  }

  /** While cooking: the green label dims to dimOpacity; amber and raw pink stay at full brightness. */
  setSafeLabelDimmed(dimmed: boolean): void {
    const next = dimmed === true
    if (next === this.isDimmed()) return
    this.dimmed = next
    this.render()
  }

  /** Whether showSafeLabel() has been called. */
  isShown(): boolean {
    return this.shown === true
  }

  /** The ring state the label shows. */
  getState(): "green" | "amber" | "raw" {
    return this.state !== undefined ? this.state : "green"
  }

  /** The pushed dimmed flag; it lowers the opacity only while the state is green. */
  isDimmed(): boolean {
    return this.dimmed === true
  }

  private render(): void {
    if (!this.built || this.host === null || this.text === null) return
    this.host.enabled = this.isShown()
    const color = this.stateColor()
    const opacity = this.isDimmed() && this.getState() === "green" ? positiveOr(this.dimOpacity, BRIEF_DIM_OPACITY) : 1
    setLightTextColors(this.text, color, color, opacity)
  }

  private stateColor(): vec4 {
    if (this.state === "amber") return colorOr(this.amberColor, BRIEF_AMBER)
    if (this.state === "raw") return colorOr(this.rawColor, BRIEF_RAW)
    return colorOr(this.greenColor, BRIEF_GREEN)
  }
}
