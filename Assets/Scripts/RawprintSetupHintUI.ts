/**
 * RawprintSetupHintUI.ts — the setup hint: one step at a time, three beads for the three steps.
 *
 *   "Touch the cutting board"  >  "Touch the faucet"  >  "Touch the salad bowl"
 *
 * Passive view: shown from the start; Main tells it which of the three things are set (any order
 * works: the hint always asks for the first one still missing) and hides it when cooking starts.
 *
 * Owns: the host SetupHintVisual with one line of text and the three beads. Must not: move, turn,
 * scale, enable or disable its root (RawprintSigns keeps it in front of the user).
 */
import type { SetupSlot } from "./Core/RawprintRules";
import { INK, childWithLayer, createLightText, inkText, writeText } from "./RawprintLightTextUI";

const STEPS: { slot: SetupSlot; text: string }[] = [
  { slot: "rawZone", text: "Touch the cutting board" },
  { slot: "washSpot", text: "Touch the faucet" },
  { slot: "bowl", text: "Touch the salad bowl" },
];
const LINE_CM = 2.9;
const WIDTH_CM = 48;
const BEAD_CM = 3.4; // em height of the bullet character that draws a bead
const BEAD_GAP_CM = 2.2;
const BEAD_Y_CM = -3.1;
const BEAD_AHEAD_ALPHA = 0.35;

@component
export class RawprintSetupHintUI extends BaseScriptComponent {
  // Unset reads as shown with nothing done (see RawprintCountTagUI for why there are no initializers).
  private hidden?: boolean;
  private done?: Record<SetupSlot, boolean>;

  private host: SceneObject | null = null;
  private line: Text | null = null;
  private readonly beads: Text[] = [];

  onAwake(): void {
    const host = childWithLayer("SetupHintVisual", this.sceneObject);
    this.line = createLightText({ name: "SetupHintText", parent: host, text: STEPS[0].text, heightCm: LINE_CM, color: INK.neutral, boxWidthCm: WIDTH_CM, floating: true });
    for (let i = 0; i < STEPS.length; i++) {
      this.beads.push(createLightText({
        name: "SetupHintBead_" + i, parent: host, text: "\u2022", heightCm: BEAD_CM, color: INK.neutral,
        x: (i - (STEPS.length - 1) / 2) * BEAD_GAP_CM, y: BEAD_Y_CM, boxWidthCm: BEAD_CM, floating: true,
      }));
    }
    this.host = host;
    this.render();
  }

  /** Which of the three things are set. Pushed every frame: the same state again does no work. */
  setProgress(done: Record<SetupSlot, boolean>): void {
    const d = this.done;
    if (d && d.rawZone === done.rawZone && d.washSpot === done.washSpot && d.bowl === done.bowl) return;
    this.done = { rawZone: done.rawZone, washSpot: done.washSpot, bowl: done.bowl };
    this.render();
  }

  showSetupHint(): void {
    if (this.isShown()) return;
    this.hidden = false;
    this.render();
  }

  hideSetupHint(): void {
    if (!this.isShown()) return;
    this.hidden = true;
    this.render();
  }

  isShown(): boolean {
    return this.hidden !== true;
  }

  /** The step on show, "" while hidden. */
  getText(): string {
    return this.isShown() ? STEPS[this.step()].text : "";
  }

  /** The first step still missing (the last one when none is). */
  private step(): number {
    for (let i = 0; i < STEPS.length; i++) if (!this.done || !this.done[STEPS[i].slot]) return i;
    return STEPS.length - 1;
  }

  private render(): void {
    if (!this.host || !this.line) return;
    const now = this.step();
    writeText(this.line, STEPS[now].text);
    for (let i = 0; i < this.beads.length; i++) {
      const done = this.done !== undefined && this.done[STEPS[i].slot];
      if (done) inkText(this.beads[i], INK.clean, 1);
      else inkText(this.beads[i], INK.neutral, i === now ? 1 : BEAD_AHEAD_ALPHA);
    }
    this.host.enabled = this.isShown();
  }
}
