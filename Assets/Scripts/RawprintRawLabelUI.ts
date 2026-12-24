/**
 * RawprintRawLabelUI.ts — the word "Raw" behind the back-left corner of the raw zone.
 *
 * Passive view: showRawLabel() reveals it once the raw zone is set (there is no hide: the zone root
 * owns visibility above it); setRawLabelDimmed() quiets it while cooking.
 *
 * Owns: one host child, RawZoneLabelVisual, holding the text. Must not: move, turn, enable or disable
 * its root (RawprintSigns stands it at the board). The zone stays disabled until the board is set, so
 * the setters may run before onAwake; they only cache view state.
 */
import { INK, childWithLayer, createLightText, inkText } from "./RawprintLightTextUI";

const WORD_CM = 2.6;
const WIDTH_CM = 7;
const DIM = 0.7;

@component
export class RawprintRawLabelUI extends BaseScriptComponent {
  // Unset reads as false (see RawprintCountTagUI for why there are no initializers).
  private shown?: boolean;
  private dimmed?: boolean;

  private host: SceneObject | null = null;
  private word: Text | null = null;

  onAwake(): void {
    const host = childWithLayer("RawZoneLabelVisual", this.sceneObject);
    this.word = createLightText({ name: "RawZoneLabelText", parent: host, text: "Raw", heightCm: WORD_CM, color: INK.neutral, boxWidthCm: WIDTH_CM });
    this.host = host;
    this.render();
  }

  showRawLabel(): void {
    this.shown = true;
    this.render();
  }

  setRawLabelDimmed(dimmed: boolean): void {
    if (dimmed === this.isDimmed()) return;
    this.dimmed = dimmed;
    this.render();
  }

  isShown(): boolean {
    return this.shown === true;
  }

  isDimmed(): boolean {
    return this.dimmed === true;
  }

  private render(): void {
    if (!this.host || !this.word) return;
    inkText(this.word, INK.neutral, this.isDimmed() ? DIM : 1);
    this.host.enabled = this.isShown();
  }
}
