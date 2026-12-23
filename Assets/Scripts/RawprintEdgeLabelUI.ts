/**
 * RawprintEdgeLabelUI.ts — the "+N" beside the edge arrow (ui step, element edgeArrowLabel).
 *
 * Owns: one host, EdgeArrowLabelVisual, under its scene root EdgeArrowLabel, holding one bold
 *   raw-pink light text ("+9", "+99") that counts the prints out of view.
 * Inputs: labelFormat ("+{n}"), labelColor (raw pink #FF4F8B), textHeightCm (1.5 cm em height).
 * Public: setOffViewCount(count), hideEdgeLabel(); read-only isShown() and getText() for checks.
 * Must not: move, turn, scale, enable or disable its root. RawprintEdgeArrowView places the root
 *   beside the 4 cm arrow, keeps it on the view-centre side and turns it to face the head, and
 *   the EdgeArrow parent may be disabled while no arrow is needed. It never counts prints or
 *   decides when the arrow shows: it renders the count it is given.
 *
 * Lifecycle: with the parent disabled, onAwake can run late, so a setter may arrive before the
 * build. Setters only cache the view state and call render(); render() waits for the build, and
 * onAwake re-applies the cached state once the host exists (UIKit lifecycle: cache, re-apply).
 *
 * Starts hidden. A count of 0 (or less, or NaN) hides the label: it never shows "+0".
 * The text is two-sided because RawprintEdgeArrowView owns the facing.
 * One surface only, so it needs no Canvas, depth lift or layout.
 *
 * The only light text that does not depth-test. The label floats with the arrow about 1 m out, which
 * at the start pose is 5 to 13 cm behind the opaque stand-in backsplash (front face z -85), so a
 * depth-tested label would be hidden in the preview. The overlay is light that the real room never
 * hides on the device, so the text skips the depth test and draws after the kitchen (renderOrder 50).
 */
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import {colorOr, createLightText, formatCount, positiveOr, textOr, wholeCount} from "./RawprintLightTextUI"

/** Brief values, used when an input arrives unset ("", 0 or (0, 0, 0, 0)). */
const DEFAULT_LABEL_FORMAT = "+{n}"
const DEFAULT_LABEL_COLOR = new vec4(1.0, 0.3098, 0.5451, 1) // raw pink #FF4F8B
const DEFAULT_TEXT_HEIGHT_CM = 1.5

/** The root is 3.5 x 1.5 cm; the text box is 2 cm tall so a 1.5 cm em line sits inside it. */
const BOX_WIDTH_CM = 3.5
const BOX_HEIGHT_CM = 2
/** Coloured labels (RAW, SAFE, +N) are outlined thinly in their own colour. */
const OUTLINE_STRENGTH = 0.25
/**
 * Draws after the stand-in kitchen and the other overlay parts (render order 0) and after IK's ray
 * lines (20), but before IK's cursor (100) and hand mesh (9999), so the pinch cursor stays on top.
 */
const LABEL_RENDER_ORDER = 50

const HOST_NAME = "EdgeArrowLabelVisual"
const TEXT_NAME = "EdgeArrowLabelText"

@component
export class RawprintEdgeLabelUI extends BaseScriptComponent {
  @input
  @hint("Words beside the edge arrow; {n} becomes the number of prints out of view")
  labelFormat: string = "+{n}"

  @input
  @hint("Colour of the text and its thin outline (brief raw pink #FF4F8B)")
  @widget(new ColorWidget())
  labelColor: vec4 = new vec4(1.0, 0.3098, 0.5451, 1)

  @input
  @hint("Text height in cm (em square); the brief asks for 1.5 cm at about 1 m")
  @widget(new SliderWidget(0.5, 4, 0.1))
  textHeightCm: number = 1.5

  // View state: only what the label displays. Setters write it; render() applies it. No
  // initializer on purpose (as in RawprintRawLabelUI): the compiled component re-runs field
  // initializers when the engine initializes the script, which under a disabled EdgeArrow can be
  // its first enable, after Main's push. Unset reads as hidden with no count.
  private shown?: boolean
  private count?: number

  // Built in onAwake.
  private built = false
  private host: SceneObject | null = null
  private labelText: Text | null = null

  onAwake(): void {
    const host = createChildSceneObjectWithParentLayer(HOST_NAME, this.sceneObject)
    const color = colorOr(this.labelColor, DEFAULT_LABEL_COLOR)
    this.labelText = createLightText({
      name: TEXT_NAME,
      parent: host,
      text: this.getText(),
      heightCm: positiveOr(this.textHeightCm, DEFAULT_TEXT_HEIGHT_CM),
      boxWidthCm: BOX_WIDTH_CM,
      boxHeightCm: BOX_HEIGHT_CM,
      fill: color,
      outline: color,
      outlineStrength: OUTLINE_STRENGTH,
      twoSided: true,
      depthTest: false,
      renderOrder: LABEL_RENDER_ORDER,
    })
    this.host = host
    this.built = true
    this.render()
  }

  /** Shows "+N" for N prints out of view. A count that rounds to 0 hides the label instead. */
  setOffViewCount(count: number): void {
    const n = wholeCount(count)
    if (n <= 0) {
      this.applyState(false, 0)
      return
    }
    this.applyState(true, n)
  }

  /** Hides the label. */
  hideEdgeLabel(): void {
    this.applyState(false, 0)
  }

  /** Whether this label is showing (its own host; the EdgeArrow parent's visibility is not included). */
  isShown(): boolean {
    return this.shown === true
  }

  /** The shown string, for example "+9", or "" while hidden. */
  getText(): string {
    return this.isShown() ? formatCount(textOr(this.labelFormat, DEFAULT_LABEL_FORMAT), this.currentCount()) : ""
  }

  /** The pushed count; unset reads as 0. */
  private currentCount(): number {
    return this.count !== undefined ? this.count : 0
  }

  /** Caches the view state; the same state again (pushed every frame) rewrites nothing. */
  private applyState(shown: boolean, count: number): void {
    if (shown === this.isShown() && count === this.currentCount()) {
      return
    }
    this.shown = shown
    this.count = count
    this.render()
  }

  /** Applies the cached state to the built host: wording first, then the one show/hide toggle. */
  private render(): void {
    if (!this.built || this.host === null || this.labelText === null) {
      return
    }
    const shown = this.isShown()
    if (shown) {
      const next = this.getText()
      if (this.labelText.text !== next) {
        this.labelText.text = next
      }
    }
    if (this.host.enabled !== shown) {
      this.host.enabled = shown
    }
  }
}
