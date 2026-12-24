/**
 * RawprintKitchenClearUI.ts — the Kitchen clear card: two words, up to three numbers.
 *
 *              Kitchen clear
 *        7           1           20
 *   spots wiped  salad saved  sec washed
 *
 * Shown in front of the user when the last print is wiped, the overlay's cyan fingerprint above it. A
 * number that is 0 is left out. No frame, no backing: light stands on its
 * own on the glasses. Aimed at, it brightens; pinched, it fires onCloseKitchenClear.
 *
 * Owns: the host KitchenClearVisual, the card's touch box and Interactable (reused when the scene has
 *   them). Public: showKitchenClear(stats), hideKitchenClear(), isShown(), getText(), the event.
 * Passive view: it never hides itself and has no timer: Main answers the event with
 *   rules.dismissCard(), and the 6 s auto-hide lives in the rules.
 * Must not: move, rotate, scale, enable or disable this.sceneObject (RawprintSigns poses it).
 */
import type { ClearStats } from "./Core/RawprintRules";
import { INK, childWithLayer, createLightText, inkText, wholeCount, writeText } from "./RawprintLightTextUI";
import { Interactable } from "InteractionKit.lspkg/Components/Interaction/Interactable/Interactable";
import Event, { PublicApi } from "InteractionKit.lspkg/Utils/Event";

const TITLE = "Kitchen clear";
const TITLE_CM = 4.6;
const NUMBER_CM = 6.4;
const WORDS_CM = 2.1;
const TITLE_Y_CM = 5.4;
const NUMBER_Y_CM = -0.6;
const WORDS_Y_CM = -4.8;
const COLUMN_CM = 14;
const TOUCH_BOX_CM = { width: 44, height: 18, depth: 1 };
const IDLE = 0.92;

/** The three columns: which number, and its words (one | many). */
const COLUMNS: { key: keyof ClearStats; one: string; many: string }[] = [
  { key: "spotsWiped", one: "spot wiped", many: "spots wiped" },
  { key: "saladSaves", one: "salad saved", many: "salads saved" },
  { key: "washSeconds", one: "sec washed", many: "sec washed" },
];

@component
export class RawprintKitchenClearUI extends BaseScriptComponent {
  // The event and the view state have no field initializers on purpose: the compiled component
  // re-runs them when the engine initializes the script, which under a disabled WashZone can be its
  // first enable, after Main has subscribed or pushed. A re-made Event would drop Main's listener.
  private closeEvent?: Event<void>;
  private closeApi?: PublicApi<void>;
  private stats?: ClearStats | null;

  private hovered = false;
  private host: SceneObject | null = null;
  private title: Text | null = null;
  private readonly numbers: Text[] = [];
  private readonly words: Text[] = [];
  private interactable: Interactable | null = null;
  private collider: ColliderComponent | null = null;

  /** Fires when the card is pinched while shown. */
  get onCloseKitchenClear(): PublicApi<void> {
    if (this.closeApi === undefined) this.closeApi = this.close().publicApi();
    return this.closeApi;
  }

  onAwake(): void {
    const host = childWithLayer("KitchenClearVisual", this.sceneObject);
    this.title = createLightText({ name: "KitchenClearTitle", parent: host, text: TITLE, heightCm: TITLE_CM, color: INK.neutral, y: TITLE_Y_CM, boxWidthCm: 40, floating: true });
    for (let i = 0; i < COLUMNS.length; i++) {
      this.numbers.push(createLightText({ name: "KitchenClearNumber_" + i, parent: host, text: "", heightCm: NUMBER_CM, color: INK.clean, boxWidthCm: COLUMN_CM, floating: true }));
      this.words.push(createLightText({ name: "KitchenClearWords_" + i, parent: host, text: "", heightCm: WORDS_CM, color: INK.neutral, boxWidthCm: COLUMN_CM, floating: true }));
    }
    this.host = host;
    this.render();
    this.createEvent("OnStartEvent").bind(() => this.setUpTarget());
  }

  showKitchenClear(stats: ClearStats): void {
    this.stats = {
      spotsWiped: wholeCount(stats.spotsWiped),
      saladSaves: wholeCount(stats.saladSaves),
      washSeconds: wholeCount(stats.washSeconds),
    };
    this.render();
  }

  hideKitchenClear(): void {
    this.stats = null;
    this.hovered = false;
    this.render();
  }

  isShown(): boolean {
    return !!this.stats;
  }

  /** The title and its lines joined with "\n" ("7 spots wiped"), or "" while hidden. */
  getText(): string {
    const s = this.stats;
    return s ? [TITLE].concat(columnsOf(s).map((c) => s[c.key] + " " + (s[c.key] === 1 ? c.one : c.many))).join("\n") : "";
  }

  private render(): void {
    if (!this.host || !this.title) return;
    const s = this.stats;
    if (s) {
      const glow = this.hovered ? 1 : IDLE;
      inkText(this.title, INK.neutral, glow);
      const shown = columnsOf(s);
      for (let i = 0; i < COLUMNS.length; i++) {
        const n = s[COLUMNS[i].key];
        const place = shown.indexOf(COLUMNS[i]);
        const x = (place - (shown.length - 1) / 2) * COLUMN_CM;
        this.numbers[i].getSceneObject().enabled = place >= 0;
        this.words[i].getSceneObject().enabled = place >= 0;
        this.numbers[i].getTransform().setLocalPosition(new vec3(x, NUMBER_Y_CM, 0));
        this.words[i].getTransform().setLocalPosition(new vec3(x, WORDS_Y_CM, 0));
        writeText(this.numbers[i], String(n));
        writeText(this.words[i], n === 1 ? COLUMNS[i].one : COLUMNS[i].many);
        inkText(this.numbers[i], INK.clean, glow);
        inkText(this.words[i], INK.neutral, glow);
      }
    }
    const shown = this.isShown();
    this.host.enabled = shown;
    // The pinch target is on only while the card is shown.
    if (this.interactable && this.interactable.enabled !== shown) this.interactable.enabled = shown;
    if (this.collider && this.collider.enabled !== shown) this.collider.enabled = shown;
  }

  /**
   * OnStart, after every component on the root has awoken: reuse the root's collider and
   * Interactable or create what is missing, then subscribe once. The collider comes first because
   * an Interactable discovers the colliders on its SceneObject when it registers.
   */
  private setUpTarget(): void {
    this.collider = this.sceneObject.getComponent("Physics.ColliderComponent") as ColliderComponent | null;
    if (!this.collider || isNull(this.collider)) {
      this.collider = this.sceneObject.createComponent("Physics.ColliderComponent") as ColliderComponent;
      this.collider.fitVisual = false;
    }
    const box = Shape.createBoxShape();
    box.size = new vec3(TOUCH_BOX_CM.width, TOUCH_BOX_CM.height, TOUCH_BOX_CM.depth);
    this.collider.shape = box;
    const found = this.sceneObject.getComponent(Interactable.getTypeName()) as Interactable | null;
    const it = found && !isNull(found) ? found : (this.sceneObject.createComponent(Interactable.getTypeName()) as Interactable);
    it.onTriggerStart.add(() => {
      if (this.isShown()) this.close().invoke();
    });
    it.onHoverEnter.add(() => this.setHovered(true));
    it.onHoverExit.add(() => this.setHovered(false));
    this.interactable = it;
    this.render();
  }

  /** The close event, made on first use (see the field comment). */
  private close(): Event<void> {
    if (this.closeEvent === undefined) this.closeEvent = new Event<void>();
    return this.closeEvent;
  }

  private setHovered(value: boolean): void {
    if (this.hovered === value) return;
    this.hovered = value;
    this.render();
  }
}

/** The columns with something to count. */
function columnsOf(s: ClearStats): typeof COLUMNS {
  return COLUMNS.filter((c) => s[c.key] > 0);
}
