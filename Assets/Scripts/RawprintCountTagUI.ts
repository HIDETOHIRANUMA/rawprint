/**
 * RawprintCountTagUI.ts — the count tag (ui step, element countTag).
 *
 * A 10 x 5 cm tag standing on the deck 10 cm left of the faucet, facing the user: a thin light
 * outline around near-white bold text 2 cm tall. "N to wipe" draws the outline (and the text's
 * outline) in clean cyan, "Wash again" in raw pink. Light only, no backing. It starts hidden.
 *
 * Passive view: it shows what Main pushes and holds no rules or counts of its own. Setters can run
 * before onAwake (the parent WashZone stays disabled until the faucet is set), so each setter only
 * caches the view state and calls render(); render() waits for the build, and the build applies
 * whatever was cached.
 *
 * Owns: the one shown/hidden host CountTagVisual, its outline (CountTagOutline) and its text
 * (CountTagText). Must not: move, rotate, scale, enable or disable its own SceneObject (CountTag).
 */
import type {CanvasController} from "UIKit.lspkg/Scripts/Utility/CanvasController"
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import type {RoundedRectangle} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangle"
import {
  colorOr,
  createLightText,
  createOutlineFrame,
  ensureHierarchyCanvas,
  formatCount,
  liftLayer,
  positiveOr,
  setLightTextColors,
  setOutlineFrameLook,
  textOr,
  wholeCount
} from "./RawprintLightTextUI"

/** Which wording the tag shows; it also picks the outline colour. */
type CountTagMode = "count" | "washAgain"

// Tag size (brief: 10 x 5 cm) and its thin light outline.
const TAG_WIDTH_CM = 10
const TAG_HEIGHT_CM = 5
const OUTLINE_BORDER_CM = 0.25
const OUTLINE_CORNER_CM = 0.8
// Text box inside the outline: a line wider than the box shrinks to fit instead of crossing the outline.
const TEXT_BOX_WIDTH_CM = 8.8
const TEXT_BOX_HEIGHT_CM = 3
const TEXT_OUTLINE_STRENGTH = 0.3
// One +Z lift on the text node; the hierarchy-sorted Canvas draws the text after the outline.
const TEXT_LIFT_CM = 0.1

// Brief values for @inputs that arrive unset.
const DEFAULT_COUNT_FORMAT = "{n} to wipe"
const DEFAULT_WASH_AGAIN_TEXT = "Wash again"
const DEFAULT_TEXT_HEIGHT_CM = 2
const NEAR_WHITE = new vec4(0.9569, 0.9686, 0.9804, 1)
const CLEAN_CYAN = new vec4(0.2471, 0.8784, 1.0, 1)
const RAW_PINK = new vec4(1.0, 0.3098, 0.5451, 1)

@component
export class RawprintCountTagUI extends BaseScriptComponent {
  @input
  @hint("Count wording. {n} becomes the number of prints left.")
  countFormat: string = "{n} to wipe"

  @input
  @hint("Wording when the hands are raw again while prints are left.")
  washAgainText: string = "Wash again"

  @input
  @hint("Text fill, near-white #F4F7FA.")
  @widget(new ColorWidget())
  textColor: vec4 = new vec4(0.9569, 0.9686, 0.9804, 1)

  @input
  @hint("Outline and text outline while counting, clean cyan #3FE0FF.")
  @widget(new ColorWidget())
  countColor: vec4 = new vec4(0.2471, 0.8784, 1.0, 1)

  @input
  @hint("Outline and text outline for Wash again, raw pink #FF4F8B.")
  @widget(new ColorWidget())
  washAgainColor: vec4 = new vec4(1.0, 0.3098, 0.5451, 1)

  @input
  @hint("Text height in cm (em square). A line wider than the tag shrinks to fit.")
  @widget(new SliderWidget(0.5, 4, 0.1))
  textHeightCm: number = 2

  // View state: what was pushed, cached until the build, then applied by render(). No
  // initializer on purpose (as in RawprintRawLabelUI): the compiled component re-runs field
  // initializers when the engine initializes the script, which under a disabled WashZone can be
  // its first enable, after Main's push. Unset reads as hidden, counting, no text.
  private shown?: boolean
  private mode?: CountTagMode
  private tagText?: string

  // Built in onAwake.
  private built: boolean = false
  private canvasController: CanvasController | null = null
  private host: SceneObject | null = null
  private outline: RoundedRectangle | null = null
  private label: Text | null = null

  onAwake(): void {
    this.build()
  }

  /** Shows countFormat with {n} = count as a whole number ("5 to wipe"), outlined in clean cyan. */
  public showCount(count: number): void {
    const format = textOr(this.countFormat, DEFAULT_COUNT_FORMAT)
    this.apply(true, "count", formatCount(format, wholeCount(count)))
  }

  /** Shows "Wash again", outlined in raw pink. */
  public showWashAgain(): void {
    this.apply(true, "washAgain", textOr(this.washAgainText, DEFAULT_WASH_AGAIN_TEXT))
  }

  /** Hides the tag. */
  public hideCountTag(): void {
    this.apply(false, this.currentMode(), this.currentText())
  }

  /** The shown string, or "" while hidden. */
  public getText(): string {
    return this.isShown() ? this.currentText() : ""
  }

  /** Whether the tag is shown. */
  public isShown(): boolean {
    return this.shown === true
  }

  /** The pushed mode; unset reads as counting. */
  private currentMode(): CountTagMode {
    return this.mode === "washAgain" ? "washAgain" : "count"
  }

  /** The pushed string; unset reads as no text. */
  private currentText(): string {
    return this.tagText !== undefined ? this.tagText : ""
  }

  /** Caches a view state. The same state as now rewrites nothing (Main may push it every frame). */
  private apply(shown: boolean, mode: CountTagMode, text: string): void {
    if (shown === this.isShown() && mode === this.currentMode() && text === this.currentText()) {
      return
    }
    this.shown = shown
    this.mode = mode
    this.tagText = text
    this.render()
  }

  private build(): void {
    if (this.built) {
      return
    }
    // Two stacked surfaces (outline, then text): a hierarchy-sorted Canvas on the root plus one +Z lift.
    this.canvasController = ensureHierarchyCanvas(this.sceneObject, TAG_WIDTH_CM, TAG_HEIGHT_CM)
    const host = createChildSceneObjectWithParentLayer("CountTagVisual", this.sceneObject)
    // The outline first, so the hierarchy sort draws the text over it.
    this.outline = createOutlineFrame({
      name: "CountTagOutline",
      parent: host,
      widthCm: TAG_WIDTH_CM,
      heightCm: TAG_HEIGHT_CM,
      borderCm: OUTLINE_BORDER_CM,
      cornerCm: OUTLINE_CORNER_CM,
      color: this.accentColor()
    })
    this.label = createLightText({
      name: "CountTagText",
      parent: host,
      text: this.currentText(),
      heightCm: positiveOr(this.textHeightCm, DEFAULT_TEXT_HEIGHT_CM),
      boxWidthCm: TEXT_BOX_WIDTH_CM,
      boxHeightCm: TEXT_BOX_HEIGHT_CM,
      fill: this.fillColor(),
      outline: this.accentColor(),
      outlineStrength: TEXT_OUTLINE_STRENGTH,
      shrinkToFit: true
    })
    liftLayer(this.label.getSceneObject(), TEXT_LIFT_CM)
    this.host = host
    this.built = true
    // Applies the cached state; with nothing pushed yet this hides the host (the tag starts hidden).
    this.render()
  }

  /** Applies the cached view state once built. Showing and hiding toggle the one host only. */
  private render(): void {
    if (!this.built || this.host === null || this.outline === null || this.label === null) {
      return
    }
    const accent = this.accentColor()
    setOutlineFrameLook(this.outline, accent, 1, OUTLINE_BORDER_CM)
    setLightTextColors(this.label, this.fillColor(), accent, 1)
    const text = this.currentText()
    if (this.label.text !== text) {
      this.label.text = text
    }
    this.host.enabled = this.isShown()
  }

  /** Text fill: always the near-white text colour. */
  private fillColor(): vec4 {
    return colorOr(this.textColor, NEAR_WHITE)
  }

  /** Outline colour of the current mode: clean cyan while counting, raw pink for Wash again. */
  private accentColor(): vec4 {
    return this.currentMode() === "washAgain" ? colorOr(this.washAgainColor, RAW_PINK) : colorOr(this.countColor, CLEAN_CYAN)
  }
}
