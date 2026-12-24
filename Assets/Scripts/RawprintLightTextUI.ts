/**
 * RawprintLightTextUI.ts — shared text helper for the six Rawprint *UI.ts modules.
 *
 * Owns: how every word looks. One typeface (Rubik SemiBold, SIL Open Font License: round ends like
 *   the ridges of the prints, and heavy enough to stay solid as light), plain fills, no outline, no
 *   backing. Words are near-white, the ink that stays readable as light on a bright worktop; colour
 *   belongs to the drawings and to the big numbers. A count is three times as tall as its words.
 *   Text heights are em-square heights in centimetres: in world space Text.size is the em height in
 *   cm times 43.886 (StudioLib.d.ts, Text.size); capitals and figures are 0.7 of that.
 * Inputs: none (plain functions, no state, no @component).
 * Must not: pose or show anything beyond the child it creates.
 */

/** World-space Text.size per centimetre of em-square height (StudioLib.d.ts). */
const TEXT_SIZE_PER_CM = 43.886;
const FONT = requireAsset("../Fonts/Rubik-SemiBold.ttf") as Font;

/** Signs that float in front of the user: drawn after the kitchen, before IK's cursor (100). */
const FLOATING_RENDER_ORDER = 50;

/** The brief's colours as text fills. */
export const INK = {
  neutral: new vec4(0.9569, 0.9686, 0.9804, 1), // #F4F7FA
  raw: new vec4(1.0, 0.3098, 0.5451, 1), // #FF4F8B
  clean: new vec4(0.2471, 0.8784, 1.0, 1), // #3FE0FF
} as const;

export interface LightTextOptions {
  /** Name of the new child SceneObject. */
  name: string;
  /** Parent: the module's toggled host. The child inherits its layer. */
  parent: SceneObject;
  text: string;
  /** Em-square height in cm. */
  heightCm: number;
  color: vec4;
  /** Middle of the text line in the parent's frame (cm). Default: the origin. */
  x?: number;
  y?: number;
  /** Width of the line's box; a longer line shrinks to fit. */
  boxWidthCm: number;
  /**
   * Floats in front of the user (hint, card, off-view badge): no depth test, so the opaque
   * stand-in walls never hide what the real room could not hide on the glasses.
   */
  floating?: boolean;
}

/** Creates a child SceneObject holding one centred line of light. */
export function createLightText(o: LightTextOptions): Text {
  const so = childWithLayer(o.name, o.parent);
  so.getTransform().setLocalPosition(new vec3(o.x || 0, o.y || 0, 0));
  const text = so.createComponent("Component.Text") as Text;
  text.font = FONT;
  text.text = o.text;
  text.size = Math.min(800, Math.max(2, o.heightCm * TEXT_SIZE_PER_CM));
  text.horizontalAlignment = HorizontalAlignment.Center;
  text.verticalAlignment = VerticalAlignment.Center;
  text.horizontalOverflow = HorizontalOverflow.Shrink;
  text.verticalOverflow = VerticalOverflow.Overflow;
  text.layoutRect = Rect.create(-o.boxWidthCm / 2, o.boxWidthCm / 2, -o.heightCm * 0.7, o.heightCm * 0.7);
  text.depthTest = o.floating !== true;
  if (o.floating) text.setRenderOrder(FLOATING_RENDER_ORDER);
  inkText(text, o.color, 1);
  return text;
}

/** Fill colour at an opacity (0..1). */
export function inkText(text: Text, color: vec4, opacity: number): void {
  text.textFill.color = new vec4(color.x, color.y, color.z, Math.min(1, Math.max(0, opacity)));
}

/** Writes a text only when it changes. */
export function writeText(text: Text, value: string): void {
  if (text.text !== value) text.text = value;
}

/** A child SceneObject on its parent's layer. */
export function childWithLayer(name: string, parent: SceneObject): SceneObject {
  const so = global.scene.createSceneObject(name);
  so.layer = parent.layer;
  so.setParent(parent);
  return so;
}

/** A shown count: a whole number, never negative; NaN and Infinity read as 0. */
export function wholeCount(value: number): number {
  return isFinite(value) ? Math.max(0, Math.round(value)) : 0;
}
