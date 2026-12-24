/**
 * RawprintCountTagUI.ts — the sign beside the sink: one big number and what it counts.
 *
 *   raw hands      "20"  Wash your hands      pink number
 *   washing        "13"  seconds to go        cyan number, counting down
 *   raw again      "20"  Wash again           pink number
 *   clean hands    "7"   spots to wipe        cyan number, one less per wiped print
 *
 * Passive view: it shows what Main pushes and holds no rules, counts or timers of its own. It
 * starts hidden. Setters can run before onAwake (the parent WashZone stays disabled until the
 * faucet is set), so they only cache the view state; the build applies whatever was cached.
 *
 * Owns: the host CountTagVisual with its two lines. Must not: move, rotate, scale, enable or disable
 * its own SceneObject (RawprintSigns poses it).
 */
import type { SinkStatus } from "./Core/RawprintRules";
import { INK, childWithLayer, createLightText, inkText, wholeCount, writeText } from "./RawprintLightTextUI";

const NUMBER_CM = 7.2; // em height: the figures stand 5 cm tall, readable from across the kitchen
const WORDS_CM = 2.5;
const NUMBER_Y_CM = 1.7;
const WORDS_Y_CM = -2.9;
const WIDTH_CM = 24;

@component
export class RawprintCountTagUI extends BaseScriptComponent {
  // What was pushed. No initializer on purpose: the compiled component re-runs field initializers
  // when the engine initializes the script, which under a disabled WashZone can be its first
  // enable, after Main's push. Unset reads as hidden.
  private status?: SinkStatus;

  private host: SceneObject | null = null;
  private figure: Text | null = null;
  private words: Text | null = null;

  onAwake(): void {
    const host = childWithLayer("CountTagVisual", this.sceneObject);
    this.figure = createLightText({ name: "CountTagNumber", parent: host, text: "", heightCm: NUMBER_CM, color: INK.clean, y: NUMBER_Y_CM, boxWidthCm: WIDTH_CM });
    this.words = createLightText({ name: "CountTagWords", parent: host, text: "", heightCm: WORDS_CM, color: INK.neutral, y: WORDS_Y_CM, boxWidthCm: WIDTH_CM });
    this.host = host;
    this.render();
  }

  /** Shows the sink's status line ("hidden" hides the sign). Pushed every frame: same state, no work. */
  showStatus(status: SinkStatus): void {
    const value = wholeCount(status.value);
    if (this.status && this.status.kind === status.kind && this.status.value === value) return;
    this.status = { kind: status.kind, value };
    this.render();
  }

  /** The shown words, for example "7 spots to wipe" or "Wash again"; "" while hidden. */
  getText(): string {
    const s = this.status;
    if (!s || s.kind === "hidden") return "";
    return s.kind === "toWipe" || s.kind === "washing" ? s.value + " " + wordsOf(s) : wordsOf(s);
  }

  /** Whether the sign is shown. */
  isShown(): boolean {
    return this.status !== undefined && this.status.kind !== "hidden";
  }

  private render(): void {
    if (!this.host || !this.figure || !this.words) return;
    const s = this.status;
    this.host.enabled = this.isShown();
    if (!s || s.kind === "hidden") return;
    writeText(this.figure, String(s.value));
    writeText(this.words, wordsOf(s));
    inkText(this.figure, s.kind === "wash" || s.kind === "washAgain" ? INK.raw : INK.clean, 1);
  }
}

function wordsOf(s: SinkStatus): string {
  switch (s.kind) {
    case "wash": return "Wash your hands";
    case "washAgain": return "Wash again";
    case "washing": return s.value === 1 ? "second to go" : "seconds to go";
    case "toWipe": return s.value === 1 ? "spot to wipe" : "spots to wipe";
    default: return "";
  }
}
