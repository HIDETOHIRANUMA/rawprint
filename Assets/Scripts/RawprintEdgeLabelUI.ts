/**
 * RawprintEdgeLabelUI.ts — the "+3" inside the badge at the edge of the view: how many unwiped
 * prints are out of sight.
 *
 * Owns: one host, EdgeArrowLabelVisual, under its scene root EdgeArrowLabel, holding one near-white
 *   number. Hidden until a count arrives; a count of 0 hides it.
 * Public: setOffViewCount(count), hideEdgeLabel(); isShown() and getText() for checks.
 * Must not: move, turn, scale, enable or disable its root (RawprintEdgeArrowView keeps it in the
 *   middle of the badge), count prints, or decide when the badge shows.
 *
 * Setters may arrive before onAwake (the parent can be disabled), so they only cache the count.
 */
import { INK, childWithLayer, createLightText, wholeCount, writeText } from "./RawprintLightTextUI";

const NUMBER_CM = 3.3;
const WIDTH_CM = 5;

@component
export class RawprintEdgeLabelUI extends BaseScriptComponent {
  // Unset reads as 0 (see RawprintCountTagUI for why there is no initializer).
  private count?: number;

  private host: SceneObject | null = null;
  private label: Text | null = null;

  onAwake(): void {
    const host = childWithLayer("EdgeArrowLabelVisual", this.sceneObject);
    this.label = createLightText({ name: "EdgeArrowLabelText", parent: host, text: "", heightCm: NUMBER_CM, color: INK.neutral, boxWidthCm: WIDTH_CM, floating: true });
    this.host = host;
    this.render();
  }

  /** Shows "+N" for N prints out of view; 0 hides it. */
  setOffViewCount(count: number): void {
    const n = wholeCount(count);
    if (n === (this.count || 0)) return;
    this.count = n;
    this.render();
  }

  hideEdgeLabel(): void {
    this.setOffViewCount(0);
  }

  isShown(): boolean {
    return (this.count || 0) > 0;
  }

  /** "+3", or "" while hidden. */
  getText(): string {
    return this.isShown() ? "+" + this.count : "";
  }

  private render(): void {
    if (!this.host || !this.label) return;
    if (this.isShown()) writeText(this.label, this.getText());
    this.host.enabled = this.isShown();
  }
}
