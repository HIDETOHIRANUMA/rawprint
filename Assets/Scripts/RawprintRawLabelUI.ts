/**
 * RawprintRawLabelUI.ts — the "RAW" label in the back-left corner of the raw-zone outline.
 *
 * Passive view (ui step). It shows what Main pushes and holds no rules:
 *   showRawLabel()            reveals the label once the raw zone is set. There is no hide:
 *                             once shown, it stays (the zone root owns visibility above it).
 *   setRawLabelDimmed(dimmed) dims it to dimOpacity while cooking (brief: about 40%).
 *
 * Look (brief; plan deviations 14-15): bold raw-pink light text with a thin outline in the
 * same pink, no backing, nothing dark. The shared helper RawprintLightTextUI draws it.
 *
 * Structure: the scene-authored root RawZoneLabel lies flat 0.3 cm above the board (it carries
 * rotation x -90) and is posed only by the scene. onAwake adds one host child,
 * RawZoneLabelVisual, holding the single text node RawZoneLabelText at identity, so the text
 * faces the root's +Z (up) and reads from the user's side. Showing toggles only that host.
 * One surface stacks nothing, so no depth offset is needed.
 *
 * The raw zone stays disabled until the board is set, so onAwake can run after Main has
 * already called the setters. They only cache view state; render() applies it once the host
 * exists. Equal-state calls return without touching anything.
 */
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import {colorOr, createLightText, positiveOr, setLightTextColors, textOr} from "./RawprintLightTextUI"

/** Brief words. */
const DEFAULT_LABEL_TEXT = "RAW"
/** Brief raw pink #FF4F8B. */
const RAW_PINK = new vec4(1.0, 0.3098, 0.5451, 1)
/** Brief: label text 1.5 cm tall (em-square height). */
const DEFAULT_TEXT_HEIGHT_CM = 1.5
/** Brief: the raw zone dims to about 40% while cooking. */
const DEFAULT_DIM_OPACITY = 0.4
/** Text layout box in the root's local cm (the plan's label area is 4 x 1.5 cm). */
const BOX_WIDTH_CM = 4
const BOX_HEIGHT_CM = 2
/** Coloured labels: a thin outline in their own colour (ui doctrine). */
const OUTLINE_STRENGTH = 0.25

@component
export class RawprintRawLabelUI extends BaseScriptComponent {
  @input
  @hint("Label words (brief: RAW)")
  labelText: string = "RAW"

  @input
  @hint("Fill and outline colour (brief: raw pink #FF4F8B)")
  @widget(new ColorWidget())
  labelColor: vec4 = new vec4(1.0, 0.3098, 0.5451, 1)

  @input
  @hint("Text height in cm, em square (brief: 1.5)")
  @widget(new SliderWidget(0.5, 4, 0.1))
  textHeightCm: number = 1.5

  @input
  @hint("Opacity while dimmed during cooking (brief: about 0.4)")
  @widget(new SliderWidget(0.1, 1, 0.05))
  dimOpacity: number = 0.4

  private host: SceneObject | null = null
  private text: Text | null = null
  private built: boolean = false

  // Cached view state. No initializer on purpose: the compiled component re-runs field
  // initializers when the engine initializes the script, which under a disabled zone can be
  // its first enable, after Main's call. Unset reads as false.
  private shown?: boolean
  private dimmed?: boolean

  onAwake(): void {
    const host = createChildSceneObjectWithParentLayer("RawZoneLabelVisual", this.sceneObject)
    const color = colorOr(this.labelColor, RAW_PINK)
    this.text = createLightText({
      name: "RawZoneLabelText",
      parent: host,
      text: textOr(this.labelText, DEFAULT_LABEL_TEXT),
      heightCm: positiveOr(this.textHeightCm, DEFAULT_TEXT_HEIGHT_CM),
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

  /** Reveals the label (the raw zone is set). There is no hide: once shown, it stays. */
  showRawLabel(): void {
    if (this.shown === true) {
      return
    }
    this.shown = true
    this.render()
  }

  /** Dims the label to dimOpacity while cooking; full opacity otherwise. */
  setRawLabelDimmed(dimmed: boolean): void {
    const next = dimmed === true
    if (next === (this.dimmed === true)) {
      return
    }
    this.dimmed = next
    this.render()
  }

  /** True once showRawLabel() has been called. */
  isShown(): boolean {
    return this.shown === true
  }

  /** True while the label is dimmed. */
  isDimmed(): boolean {
    return this.dimmed === true
  }

  private render(): void {
    if (!this.built || this.host === null || this.text === null) {
      return
    }
    const color = colorOr(this.labelColor, RAW_PINK)
    const opacity = this.dimmed === true ? positiveOr(this.dimOpacity, DEFAULT_DIM_OPACITY) : 1
    setLightTextColors(this.text, color, color, opacity)
    this.host.enabled = this.shown === true
  }
}
