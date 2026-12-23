/**
 * RawprintLightTextUI.ts — shared UI helper (ui step) for the six Rawprint *UI.ts modules.
 *
 * Every Rawprint label is light "made of light": bold text drawn by the built-in (unlit)
 * text shader, an outline in the element's brief colour (thin, but heavy on the setup hint,
 * which stands on white tiles), never dark, no backing.
 *
 * Why raw Text rather than UIKit ElementContent: UIKit 4.0's ElementContent has no public
 * outline or font-weight control and sizes text by a font-scale number with its own fit
 * modes. The installed UIKit content/theme doc keeps raw Component.Text for such needs and
 * sizes its box with UIKit's setTextRect utility, which createLightText uses.
 *
 * Text heights are em-square heights in centimetres (the brief's "text N cm tall"): in world
 * space Text.size is the em height in cm times 43.886 (StudioLib.d.ts, Text.size).
 *
 * The outline frame (count tag, Kitchen clear card) is a UIKit RoundedRectangle with a
 * transparent face and a coloured border, so it adds no backing.
 *
 * Plain functions, no state, no @component: nothing attaches this file to a SceneObject.
 */
import {RoundedRectangle} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangle"
import {RoundedRectBlendMode} from "UIKit.lspkg/Scripts/Visuals/RoundedRectangle/RoundedRectangleTypes"
import {CanvasController} from "UIKit.lspkg/Scripts/Utility/CanvasController"
import {createChildSceneObjectWithParentLayer} from "UIKit.lspkg/Scripts/Utility/SceneUtilities"
import {setTextRect} from "UIKit.lspkg/Scripts/Utility/UIKitUtilities"

/** World-space Text.size per centimetre of em-square height (StudioLib.d.ts). */
export const TEXT_SIZE_PER_CM = 43.886

/** Text.size for an em-square height in cm, kept inside Text.size's 2..800 range. */
export function textSizeForCm(heightCm: number): number {
  return Math.min(800, Math.max(2, heightCm * TEXT_SIZE_PER_CM))
}

export type LightTextOptions = {
  /** Name of the new child SceneObject. */
  name: string
  /** Parent: the module's toggled host or a layout column. The child inherits its layer. */
  parent: SceneObject
  text: string
  /** Em-square height in cm. */
  heightCm: number
  /** Layout box in local cm, centred on the new child (UIKit setTextRect). */
  boxWidthCm: number
  boxHeightCm: number
  /** Fill colour (alpha is multiplied by the opacity given to setLightTextColors). */
  fill: vec4
  /** Outline colour (same opacity rule). */
  outline: vec4
  /** OutlineSettings.size, a 0..1 strength. Default 0.3 (thin). */
  outlineStrength?: number
  /** Shrink a line that is wider than the box instead of letting it overflow. Default false. */
  shrinkToFit?: boolean
  /** Also draw the back face. Only where another module owns the facing. Default false. */
  twoSided?: boolean
  /**
   * Depth-test against the scene. Default true. Only text the opaque stand-in kitchen must never
   * hide (the edge "+N", which floats about 1 m out) turns it off, together with a renderOrder.
   */
  depthTest?: boolean
  /** Visual render order of the Text. Default: not set, so the engine default (0) stays. */
  renderOrder?: number
}

/** Creates a child SceneObject holding one bold, outlined light Text (depth-tested by default). */
export function createLightText(options: LightTextOptions): Text {
  const textObject = createChildSceneObjectWithParentLayer(options.name, options.parent)
  const text = textObject.createComponent("Component.Text") as Text
  text.text = options.text
  text.size = textSizeForCm(options.heightCm)
  text.weight = 700
  text.horizontalAlignment = HorizontalAlignment.Center
  text.verticalAlignment = VerticalAlignment.Center
  text.horizontalOverflow = options.shrinkToFit === true ? HorizontalOverflow.Shrink : HorizontalOverflow.Overflow
  text.verticalOverflow = VerticalOverflow.Overflow
  text.depthTest = options.depthTest !== false
  if (options.renderOrder !== undefined) text.setRenderOrder(options.renderOrder)
  text.twoSided = options.twoSided === true
  text.outlineSettings.enabled = true
  text.outlineSettings.size = clamp01(options.outlineStrength !== undefined ? options.outlineStrength : 0.3)
  setTextRect(text, textObject, options.boxWidthCm, options.boxHeightCm)
  setLightTextColors(text, options.fill, options.outline, 1)
  return text
}

/** Sets fill and outline colours, both alphas multiplied by opacity (0..1). */
export function setLightTextColors(text: Text, fill: vec4, outline: vec4, opacity: number): void {
  const k = clamp01(opacity)
  text.textFill.color = new vec4(fill.r, fill.g, fill.b, fill.a * k)
  text.outlineSettings.fill.color = new vec4(outline.r, outline.g, outline.b, outline.a * k)
}

export type OutlineFrameOptions = {
  /** Name of the new child SceneObject. */
  name: string
  /** Parent: the module's toggled host. */
  parent: SceneObject
  widthCm: number
  heightCm: number
  /** Border line width in cm. */
  borderCm: number
  cornerCm: number
  color: vec4
}

/** Creates a border-only UIKit RoundedRectangle: transparent face, coloured border, no backing. */
export function createOutlineFrame(options: OutlineFrameOptions): RoundedRectangle {
  const frameObject = createChildSceneObjectWithParentLayer(options.name, options.parent)
  const frame = frameObject.createComponent(RoundedRectangle.getTypeName()) as RoundedRectangle
  // size, cornerRadius and backgroundColor are kept when set before initialize() (UIKit lifecycle doc).
  frame.size = new vec2(options.widthCm, options.heightCm)
  frame.cornerRadius = options.cornerCm
  frame.backgroundColor = new vec4(0, 0, 0, 0)
  frame.initialize()
  frame.blendMode = RoundedRectBlendMode.Normal
  frame.cullWhenTransparent = false
  frame.border = true
  setOutlineFrameLook(frame, options.color, 1, options.borderCm)
  return frame
}

/** Border colour, width (cm) and whole-frame opacity (0..1) of an outline frame. */
export function setOutlineFrameLook(frame: RoundedRectangle, color: vec4, opacity: number, borderCm: number): void {
  frame.borderSize = borderCm
  frame.borderColor = new vec4(color.r, color.g, color.b, color.a)
  frame.opacity = clamp01(opacity)
}

/**
 * Puts a hierarchy-sorted, world-unit Canvas on a screen root that stacks more than one
 * surface (outline frame + text), per the UIKit layout doc. Keep the returned controller.
 */
export function ensureHierarchyCanvas(root: SceneObject, widthCm: number, heightCm: number): CanvasController {
  const controller = new CanvasController(root)
  controller.ensure(new vec2(widthCm, heightCm))
  return controller
}

/**
 * One absolute +Z (toward the viewer) on the node that begins a stacked layer. Flex/Grid
 * write only x and y, so this survives layout (UIKit layout doc).
 */
export function liftLayer(layerRoot: SceneObject, zCm: number): void {
  const transform = layerRoot.getTransform()
  const p = transform.getLocalPosition()
  transform.setLocalPosition(new vec3(p.x, p.y, zCm))
}

/** A serialized-unset numeric @input arrives as 0: fall back to the brief value. */
export function positiveOr(value: number, fallback: number): number {
  return typeof value === "number" && isFinite(value) && value > 0 ? value : fallback
}

/** An unset string @input arrives empty: fall back to the brief words. */
export function textOr(value: string, fallback: string): string {
  return typeof value === "string" && value.length > 0 ? value : fallback
}

/** An unset colour @input arrives as (0, 0, 0, 0): fall back to the brief colour. */
export function colorOr(value: vec4, fallback: vec4): vec4 {
  return value && value.a > 0 ? value : fallback
}

/** Lightens a colour toward white by t (0..1), alpha unchanged (hover brighten). */
export function towardWhite(color: vec4, t: number): vec4 {
  const k = clamp01(t)
  return new vec4(color.r + (1 - color.r) * k, color.g + (1 - color.g) * k, color.b + (1 - color.b) * k, color.a)
}

/** A shown count: a whole number, never negative; NaN/Infinity read as 0. */
export function wholeCount(value: number): number {
  return typeof value === "number" && isFinite(value) ? Math.max(0, Math.round(value)) : 0
}

/** Fills "{n}" in a format string ("{n} to wipe" -> "5 to wipe"). */
export function formatCount(format: string, count: number): string {
  return format.indexOf("{n}") >= 0 ? format.split("{n}").join(String(count)) : String(count) + " " + format
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value))
}
