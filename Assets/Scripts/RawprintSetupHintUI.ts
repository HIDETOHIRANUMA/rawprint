/**
 * RawprintSetupHintUI.ts — the setup hint (ui step module) on the scene-authored SetupHint root.
 *
 * Shows one line of light text, "Pinch the board, the faucet and the bowl": near-white bold text
 * 1.5 cm tall (em height) with a heavy clean-cyan outline, so that it holds up over the white
 * tiles, and no backing (design brief, plan deviation 15). The root stands upright on the
 * backsplash and faces the user. Its planned extent is 36 by 2 cm, so the line sits in a 36 cm box
 * and shrinks to fit rather than run past it.
 *
 * Owns: the SetupHintVisual host and its one SetupHintText line, both built in onAwake.
 * Public API: showSetupHint(), hideSetupHint(), isShown(), getText(). No events.
 * Passive view: shown from the start (the brief); Main calls hideSetupHint() once the board, the
 *   faucet and the bowl are set. The only state is whether the line is shown.
 * Must not: move, rotate, scale, enable or disable this.sceneObject (the scene owns its pose).
 *
 * A single text surface: nothing is stacked, so no canvas or depth lift is needed (ui doctrine 6).
 */
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import {colorOr, createLightText, positiveOr, textOr} from "./RawprintLightTextUI"

/** Brief values: the fallbacks for Inspector inputs that were never serialized (0, "", (0,0,0,0)). */
const BRIEF_HINT_TEXT = "Pinch the board, the faucet and the bowl"
const BRIEF_TEXT_COLOR = new vec4(0.9569, 0.9686, 0.9804, 1) // #F4F7FA near-white
const BRIEF_OUTLINE_COLOR = new vec4(0.2471, 0.8784, 1.0, 1) // #3FE0FF clean cyan
const BRIEF_TEXT_HEIGHT_CM = 1.5

/** Layout box of the line in local cm: the planned 36 cm width, 2.4 cm tall for a 1.5 cm line. */
const LINE_BOX_WIDTH_CM = 36
const LINE_BOX_HEIGHT_CM = 2.4

/**
 * A heavy clean-cyan outline: 0.7, where the other labels use 0.25 to 0.3. The hint stands 0.6 cm
 * in front of white subway tiles, and there the near-white fill alone disappears. The heavy outline
 * gives every letter a solid cyan edge, so the line holds up over the bright wall whether the
 * device display is simulated or not. It is the text's own outline, not a backing.
 */
const OUTLINE_STRENGTH = 0.7

const HOST_NAME = "SetupHintVisual"
const TEXT_NAME = "SetupHintText"

@component
export class RawprintSetupHintUI extends BaseScriptComponent {
  @input
  @hint("The one line of the setup hint")
  hintText: string = "Pinch the board, the faucet and the bowl"

  @input
  @hint("Text fill colour (brief near-white #F4F7FA)")
  @widget(new ColorWidget())
  textColor: vec4 = new vec4(0.9569, 0.9686, 0.9804, 1)

  @input
  @hint("Outline colour (brief clean cyan #3FE0FF)")
  @widget(new ColorWidget())
  outlineColor: vec4 = new vec4(0.2471, 0.8784, 1.0, 1)

  @input
  @hint("Text height in cm, the em height (brief 1.5)")
  @widget(new SliderWidget(0.5, 4, 0.1))
  textHeightCm: number = 1.5

  // Cached view state. No initializer on purpose (as in RawprintRawLabelUI): the compiled
  // component re-runs field initializers when the engine initializes the script, which can come
  // after another script's call. Unset reads as shown: the brief shows the hint from the start.
  private hidden?: boolean
  private built: boolean = false
  private host: SceneObject | null = null

  onAwake(): void {
    this.build()
    this.built = true
    this.render()
  }

  /** Shows the hint line. A call while it is already shown changes nothing. */
  showSetupHint(): void {
    if (this.isShown()) return
    this.hidden = false
    this.render()
  }

  /** Hides the hint line (Main calls this once the board, the faucet and the bowl are set). */
  hideSetupHint(): void {
    if (!this.isShown()) return
    this.hidden = true
    this.render()
  }

  /** Whether the hint line is shown. */
  isShown(): boolean {
    return this.hidden !== true
  }

  /** The hint line while shown, "" while hidden. */
  getText(): string {
    return this.isShown() ? this.lineText() : ""
  }

  /** One host under the root carries the one line; show and hide toggle only this host. */
  private build(): void {
    const host = createChildSceneObjectWithParentLayer(HOST_NAME, this.sceneObject)
    createLightText({
      name: TEXT_NAME,
      parent: host,
      text: this.lineText(),
      heightCm: positiveOr(this.textHeightCm, BRIEF_TEXT_HEIGHT_CM),
      boxWidthCm: LINE_BOX_WIDTH_CM,
      boxHeightCm: LINE_BOX_HEIGHT_CM,
      fill: colorOr(this.textColor, BRIEF_TEXT_COLOR),
      outline: colorOr(this.outlineColor, BRIEF_OUTLINE_COLOR),
      outlineStrength: OUTLINE_STRENGTH,
      shrinkToFit: true,
    })
    this.host = host
  }

  private lineText(): string {
    return textOr(this.hintText, BRIEF_HINT_TEXT)
  }

  /** Applies the view state to the host. Does nothing until the build has run. */
  private render(): void {
    if (!this.built || this.host === null) return
    this.host.enabled = this.isShown()
  }
}
