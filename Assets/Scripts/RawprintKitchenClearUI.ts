/**
 * RawprintKitchenClearUI.ts — the Kitchen clear card (ui step module) on the scene-authored
 * KitchenClearCard root.
 *
 * A 30 x 15 cm card of light over the sink: a thin clean-cyan outline (no backing), the near-white
 * title "Kitchen clear" 3 cm tall (em height) and three near-white stat lines 1.5 cm tall
 * ("12 spots wiped", "2 salad saves", "40 wash seconds"; singular at 1, plan deviation 18). Text is
 * bold with a thin outline in the outline colour (deviation 15). Idle at 85 % opacity; aimed at, the
 * card brightens itself (deviation 13): full opacity, border and text outline 40 % toward white, the
 * border 0.3 -> 0.45 cm.
 *
 * Owns: the KitchenClearVisual host (outline frame, then a Flex column of four rows), the root's
 *   hierarchy Canvas, and the root's box collider and Interactable when the scene has none.
 * Public API: showKitchenClear(stats), hideKitchenClear(), isShown(), getText();
 *   event onCloseKitchenClear (a pinch on the card while it is shown).
 * Passive view: it shows what Main pushes and reports the pinch. It never hides itself and has no
 *   timer: Main answers the event with rules.dismissCard() and later calls hideKitchenClear(); the
 *   6 s auto-hide lives in the rules. The parent WashZone may still be disabled when Main calls in,
 *   so the setters only cache view state and render() waits for the build.
 * Must not: move, rotate, scale, enable or disable this.sceneObject (the scene owns its pose).
 *
 * Depth separation by construction (ui doctrine 6): a Hierarchy-sorted Canvas on the root, the frame
 * created before the column, and one +0.15 cm lift on the column node.
 *
 * Length: the ui step gives each element one module and no new shared helpers, so the card's view,
 * its Flex column and its pinch target live in this one file; that is why it passes 250 lines.
 */
import {FlexItem} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexItem"
import {FlexLayout} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexLayout"
import {FlexAlign, FlexDirection, FlexJustify} from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexTypes"
import type {CanvasController} from "UIKit.lspkg/Scripts/Utility/CanvasController"
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import type {RoundedRectangle} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangle"
import {Interactable} from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable"
import Event, {PublicApi} from "InteractionKit.lspkg/Utils/Event"
import {
  colorOr,
  createLightText,
  createOutlineFrame,
  ensureHierarchyCanvas,
  liftLayer,
  setLightTextColors,
  setOutlineFrameLook,
  textOr,
  towardWhite,
  wholeCount,
} from "./RawprintLightTextUI"

/** Brief words and colours: the fallbacks for @input values that were never serialized. */
const BRIEF_TITLE = "Kitchen clear"
const BRIEF_SPOTS_LABEL = "spot wiped|spots wiped"
const BRIEF_SAVES_LABEL = "salad save|salad saves"
const BRIEF_SECONDS_LABEL = "wash second|wash seconds"
const BRIEF_TEXT_COLOR = new vec4(0.9569, 0.9686, 0.9804, 1) // #F4F7FA near-white
const BRIEF_OUTLINE_COLOR = new vec4(0.2471, 0.8784, 1.0, 1) // #3FE0FF clean cyan

/** Card geometry in local cm, code constants from the brief (card 30 x 15, title 3, stats 1.5). */
const CARD_WIDTH_CM = 30
const CARD_HEIGHT_CM = 15
const CORNER_CM = 1.2
const COLUMN_WIDTH_CM = 27
const COLUMN_HEIGHT_CM = 13
const ROW_GAP_CM = 0.5
const COLUMN_LIFT_CM = 0.15
const ROW_BOX_WIDTH_CM = 27
const COLLIDER_DEPTH_CM = 1

/** The four rows, top to bottom: node name, em height and layout box height (cm). */
const ROWS = [
  {name: "KitchenClearTitle", heightCm: 3, boxHeightCm: 3.6},
  {name: "KitchenClearSpots", heightCm: 1.5, boxHeightCm: 1.9},
  {name: "KitchenClearSaves", heightCm: 1.5, boxHeightCm: 1.9},
  {name: "KitchenClearSeconds", heightCm: 1.5, boxHeightCm: 1.9},
]

/** Look: near-white text on the card (ui doctrine), idle and aimed-at states (deviation 13). */
const OUTLINE_STRENGTH = 0.3
const IDLE_OPACITY = 0.85
const IDLE_BORDER_CM = 0.3
const HOVER_OPACITY = 1
const HOVER_BORDER_CM = 0.45
const HOVER_TOWARD_WHITE = 0.4

const HOST_NAME = "KitchenClearVisual"
const OUTLINE_NAME = "KitchenClearOutline"
const COLUMN_NAME = "KitchenClearColumn"

@component
export class RawprintKitchenClearUI extends BaseScriptComponent {
  @input
  @hint("Card title (brief: Kitchen clear)")
  titleText: string = "Kitchen clear"

  @input
  @hint("Spots line words as singular|plural")
  spotsLabel: string = "spot wiped|spots wiped"

  @input
  @hint("Salad saves line words as singular|plural")
  savesLabel: string = "salad save|salad saves"

  @input
  @hint("Wash seconds line words as singular|plural")
  secondsLabel: string = "wash second|wash seconds"

  @input
  @hint("Text fill colour (brief near-white #F4F7FA)")
  @widget(new ColorWidget())
  textColor: vec4 = new vec4(0.9569, 0.9686, 0.9804, 1)

  @input
  @hint("Card outline and thin text outline colour (brief clean cyan #3FE0FF)")
  @widget(new ColorWidget())
  outlineColor: vec4 = new vec4(0.2471, 0.8784, 1.0, 1)

  // The event and the pushed view state have no field initializers on purpose (as in
  // RawprintRawLabelUI): the compiled component re-runs field initializers when the engine
  // initializes the script, which under a disabled WashZone can be its first enable, after Main
  // has subscribed or pushed. A re-made Event would drop Main's listener, so it is made on first
  // use. Unset view state reads as hidden with empty stat lines.
  private closeEvent?: Event<void>
  private closeApi?: PublicApi<void>

  /** Fires when the card is pinched while shown. Main answers with rules.dismissCard(). */
  get onCloseKitchenClear(): PublicApi<void> {
    if (this.closeApi === undefined) this.closeApi = this.getCloseEvent().publicApi()
    return this.closeApi
  }

  /** View state: only what the card displays. It starts hidden. */
  private shown?: boolean
  private statLines?: string[]
  private hovered: boolean = false

  private built: boolean = false
  private canvas: CanvasController | null = null
  private host: SceneObject | null = null
  private outlineFrame: RoundedRectangle | null = null
  private layout: FlexLayout | null = null
  private rows: Text[] = []
  private interactable: Interactable | null = null
  private collider: ColliderComponent | null = null

  onAwake(): void {
    this.build()
    this.built = true
    this.render()
    this.createEvent("OnStartEvent").bind(() => this.setUpTarget())
    this.createEvent("OnDestroyEvent").bind(() => {
      if (this.canvas !== null) this.canvas.release()
      this.canvas = null
    })
  }

  /** Shows the card with the three stat lines. A call that would change nothing rewrites nothing. */
  showKitchenClear(stats: { spotsWiped: number; saladSaves: number; washSeconds: number }): void {
    if (!stats) {
      print("[RawprintKitchenClearUI] showKitchenClear was called without stats")
      return
    }
    const lines = [
      statLine(stats.spotsWiped, textOr(this.spotsLabel, BRIEF_SPOTS_LABEL)),
      statLine(stats.saladSaves, textOr(this.savesLabel, BRIEF_SAVES_LABEL)),
      statLine(stats.washSeconds, textOr(this.secondsLabel, BRIEF_SECONDS_LABEL)),
    ]
    if (this.isShown() && lines.join("\n") === this.currentStatLines().join("\n")) return
    this.statLines = lines
    this.shown = true
    this.render()
    this.refreshLayout()
  }

  /** Hides the card (Main calls this after rules.dismissCard() or the rules' 6 s timeout). */
  hideKitchenClear(): void {
    if (!this.isShown()) return
    this.shown = false
    this.render()
  }

  /** Whether the card is shown. */
  isShown(): boolean {
    return this.shown === true
  }

  /** The four shown lines joined with "\n", or "" while hidden. */
  getText(): string {
    return this.isShown() ? this.lineTexts().join("\n") : ""
  }

  /** One host under the root carries the frame and the column; show and hide toggle only it. */
  private build(): void {
    this.canvas = ensureHierarchyCanvas(this.sceneObject, CARD_WIDTH_CM, CARD_HEIGHT_CM)
    const host = createChildSceneObjectWithParentLayer(HOST_NAME, this.sceneObject)
    // First the border-only UIKit RoundedRectangle, then the column: the Hierarchy sort draws
    // the text over the border.
    this.outlineFrame = createOutlineFrame({
      name: OUTLINE_NAME,
      parent: host,
      widthCm: CARD_WIDTH_CM,
      heightCm: CARD_HEIGHT_CM,
      borderCm: IDLE_BORDER_CM,
      cornerCm: CORNER_CM,
      color: colorOr(this.outlineColor, BRIEF_OUTLINE_COLOR),
    })
    const column = createChildSceneObjectWithParentLayer(COLUMN_NAME, host)
    liftLayer(column, COLUMN_LIFT_CM)
    const layout = column.createComponent(FlexLayout.getTypeName()) as FlexLayout
    layout.direction = FlexDirection.Column
    layout.justifyContent = FlexJustify.Center
    layout.alignItems = FlexAlign.Center
    layout.width = COLUMN_WIDTH_CM
    layout.height = COLUMN_HEIGHT_CM
    layout.rowGap = ROW_GAP_CM
    const texts = this.lineTexts()
    for (let i = 0; i < ROWS.length; i++) {
      this.rows.push(this.createRow(column, ROWS[i].name, texts[i], ROWS[i].heightCm, ROWS[i].boxHeightCm))
    }
    this.layout = layout
    this.host = host
    this.refreshLayout()
  }

  /** One centred light-text row whose FlexItem is pinned to its box and never shrinks. */
  private createRow(column: SceneObject, name: string, text: string, heightCm: number, boxHeightCm: number): Text {
    const row = createLightText({
      name: name,
      parent: column,
      text: text,
      heightCm: heightCm,
      boxWidthCm: ROW_BOX_WIDTH_CM,
      boxHeightCm: boxHeightCm,
      fill: colorOr(this.textColor, BRIEF_TEXT_COLOR),
      outline: colorOr(this.outlineColor, BRIEF_OUTLINE_COLOR),
      outlineStrength: OUTLINE_STRENGTH,
      shrinkToFit: true,
    })
    const item = row.getSceneObject().createComponent(FlexItem.getTypeName()) as FlexItem
    item.overrideWidth = ROW_BOX_WIDTH_CM
    item.overrideHeight = boxHeightCm
    item.flexShrink = 0
    return row
  }

  /** A layout finds its children only at start and only enabled ones: rescan, then lay out now. */
  private refreshLayout(): void {
    if (!this.layout) return
    this.layout.refreshChildren()
    this.layout.forceLayout()
  }

  private lineTexts(): string[] {
    return [textOr(this.titleText, BRIEF_TITLE)].concat(this.currentStatLines())
  }

  /** The pushed stat lines; unset reads as three empty lines. */
  private currentStatLines(): string[] {
    return this.statLines !== undefined ? this.statLines : ["", "", ""]
  }

  /** Applies the view state. Does nothing until the build has run. */
  private render(): void {
    if (!this.built || this.host === null || this.outlineFrame === null) return
    const shown = this.isShown()
    if (!shown) this.hovered = false
    const lit = shown && this.hovered
    const outline = colorOr(this.outlineColor, BRIEF_OUTLINE_COLOR)
    const accent = lit ? towardWhite(outline, HOVER_TOWARD_WHITE) : outline
    const opacity = lit ? HOVER_OPACITY : IDLE_OPACITY
    const fill = colorOr(this.textColor, BRIEF_TEXT_COLOR)
    const texts = this.lineTexts()
    setOutlineFrameLook(this.outlineFrame, accent, opacity, lit ? HOVER_BORDER_CM : IDLE_BORDER_CM)
    for (let i = 0; i < this.rows.length; i++) {
      if (this.rows[i].text !== texts[i]) this.rows[i].text = texts[i]
      setLightTextColors(this.rows[i], fill, accent, opacity)
    }
    this.host.enabled = shown
    // The pinch target is on only while the card is shown.
    if (this.interactable !== null && this.interactable.enabled !== shown) {
      this.interactable.enabled = shown
    }
    if (this.collider !== null && this.collider.enabled !== shown) {
      this.collider.enabled = shown
    }
  }

  /**
   * OnStart, after every component on the root has awoken: reuse the root's collider and
   * Interactable or create what is missing, then subscribe once. The collider comes first because
   * an Interactable discovers the colliders on its SceneObject when it registers (IK README).
   */
  private setUpTarget(): void {
    if (this.interactable !== null) return
    this.collider = this.findOrCreateCollider()
    const found = this.sceneObject.getComponent(Interactable.getTypeName()) as Interactable | null
    const interactable = !isNull(found)
      ? found
      : (this.sceneObject.createComponent(Interactable.getTypeName()) as Interactable)
    interactable.onTriggerStart.add(() => {
      if (this.isShown()) this.getCloseEvent().invoke()
    })
    interactable.onHoverEnter.add(() => this.setHovered(true))
    interactable.onHoverExit.add(() => this.setHovered(false))
    this.interactable = interactable
    this.render()
  }

  /**
   * The root's collider, or a new 30 x 15 x 1 cm box. intangible stays at its default (false), as
   * Hard Rule 6.1 requires: in the Lens Studio preview InteractionKit casts with
   * Physics.createGlobalProbe(), whose filter skips intangible colliders, so an intangible card
   * could never be pinched. The box has no body, so it stays static and pushes nothing.
   */
  private findOrCreateCollider(): ColliderComponent {
    const found = this.sceneObject.getComponent("Physics.ColliderComponent")
    if (!isNull(found)) return found
    const collider = this.sceneObject.createComponent("Physics.ColliderComponent") as ColliderComponent
    collider.fitVisual = false
    const box = Shape.createBoxShape()
    box.size = new vec3(CARD_WIDTH_CM, CARD_HEIGHT_CM, COLLIDER_DEPTH_CM)
    collider.shape = box
    return collider
  }

  /** The close event, made on first use (see the field comment). */
  private getCloseEvent(): Event<void> {
    if (this.closeEvent === undefined) this.closeEvent = new Event<void>()
    return this.closeEvent
  }

  private setHovered(value: boolean): void {
    if (this.hovered === value) return
    this.hovered = value
    this.render()
  }
}

/** "12 spots wiped" or "1 spot wiped": a whole count, then the label's singular or plural words. */
function statLine(value: number, label: string): string {
  const n = wholeCount(value)
  const words = label.split("|").map((w) => w.trim())
  const singular = words[0] || words[1] || ""
  const plural = words[1] || words[0] || ""
  return `${n} ${n === 1 ? singular : plural}`
}
