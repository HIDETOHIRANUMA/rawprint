/**
 * RawprintSafeLabelUI.ts — the words at the near side of the salad ring.
 *
 *   green   "Ready to eat"   the food in the bowl will not be cooked: keep raw hands away
 *   amber   "Wash first"     raw hands are closing in
 *   raw     "Touched"        raw hands touched the bowl; stays until that print is wiped
 *
 * It names what the ring guards and what to do, the ring carries the colour; it never says the food is safe, because Rawprint
 * counts touches and cannot see germs.
 *
 * Passive view: renders what Main pushes. Hidden until showSafeLabel(); the green words can be dimmed
 * while cooking, the other two never are. Owns one host child, SaladRingLabelVisual. Must not: move,
 * turn, enable or disable its root (RawprintSigns poses it). SaladZone stays disabled until the bowl
 * is set, so the setters may run before onAwake; they only cache view state.
 */
import { INK, childWithLayer, createLightText, inkText, writeText } from "./RawprintLightTextUI";

export type SaladWords = "green" | "amber" | "raw";

const WORDS: Record<SaladWords, string> = {
  green: "Ready to eat",
  amber: "Wash first",
  raw: "Touched",
};
const WORDS_CM = 2.6;
const WIDTH_CM = 22;
const DIM = 0.7;

@component
export class RawprintSafeLabelUI extends BaseScriptComponent {
  // Unset reads as hidden, green, not dimmed (see RawprintCountTagUI for why there are no initializers).
  private shown?: boolean;
  private state?: SaladWords;
  private dimmed?: boolean;

  private host: SceneObject | null = null;
  private words: Text | null = null;

  onAwake(): void {
    const host = childWithLayer("SaladRingLabelVisual", this.sceneObject);
    this.words = createLightText({ name: "SaladRingLabelText", parent: host, text: WORDS.green, heightCm: WORDS_CM, color: INK.neutral, boxWidthCm: WIDTH_CM });
    this.host = host;
    this.render();
  }

  showSafeLabel(): void {
    this.shown = true;
    this.render();
  }

  setSafeLabelState(state: SaladWords): void {
    if (state === this.getState()) return;
    this.state = state;
    this.render();
  }

  setSafeLabelDimmed(dimmed: boolean): void {
    if (dimmed === this.isDimmed()) return;
    this.dimmed = dimmed;
    this.render();
  }

  isShown(): boolean {
    return this.shown === true;
  }

  getState(): SaladWords {
    return this.state || "green";
  }

  isDimmed(): boolean {
    return this.dimmed === true;
  }

  /** The shown words, "" while hidden. */
  getText(): string {
    return this.isShown() ? WORDS[this.getState()] : "";
  }

  private render(): void {
    if (!this.host || !this.words) return;
    writeText(this.words, WORDS[this.getState()]);
    inkText(this.words, INK.neutral, this.isDimmed() && this.getState() === "green" ? DIM : 1);
    this.host.enabled = this.isShown();
  }
}
