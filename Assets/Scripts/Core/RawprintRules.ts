/**
 * RawprintRules.ts — every Rawprint rule, in one pure module.
 *
 * Owns: hand state (clean / raw); the three setup slots (any order, cooking starts when all are
 *   set); prints (point, normal, target id, order; a touch within dedupeCm of an unwiped print
 *   is a touch ON that print, so it adds none); the dim/bright flag; the wash (a WashRing pinch
 *   held for washSeconds; letting go pauses and keeps progress; total held seconds; device
 *   route: also both hands over the sink); the salad guard (raw hands within saladGuardCm of
 *   the bowl's rim disc -> amber + chime event before any touch, green again on exit with
 *   saladExitHysteresisCm hysteresis = one save; raw while a bowl print is unwiped); wiping
 *   (clean hands only: rub >= rubTravelCm or hold >= wipeHoldSeconds; a release before that
 *   without a rub is a touch; a raw rub is a touch); the unwiped-print trap and the raw-zone
 *   "Wash again"; counters; Kitchen clear (and its hide after clearCardSeconds or dismissCard);
 *   the count tag; the edge arrow (caller's isInView, nearest to the head, +N, one ping per
 *   wash, hidden when none is off view or hands are raw); path timing; device 'World' glue
 *   (setup slots in hint order, then raw-zone rectangle / bowl rim disc classification).
 * Inputs: none. NO imports, no Lens Studio globals or types, erasable TypeScript only, so Node
 *   runs this file directly for tests/rawprint-rules.test.ts (Node 24 strips the types).
 * Must not: touch the scene, read a clock (callers pass `now` in seconds), keep references to
 *   caller objects (every incoming point is copied).
 * Size reason: deliberately large — the requester's rule keeps ALL the rules in one plain
 *   module so they can be unit-tested together with Node; splitting it would break that rule.
 */

export type Vec3 = { x: number; y: number; z: number };
export type HandState = "clean" | "raw";
export type TouchPhase = "begin" | "update" | "end";
export type SetupSlot = "rawZone" | "washSpot" | "bowl";
export type SaladRingState = "hidden" | "green" | "amber" | "raw";

export const RAWPRINT_TARGETS = {
  rawZone: "CuttingBoard",
  washSpot: "Faucet",
  bowl: "SaladBowl",
  washRing: "WashRing",
  world: "World",
  printPrefix: "Print:",
} as const;

export interface RulesTouch {
  targetId: string;
  phase: TouchPhase;
  point: Vec3;
  normal: Vec3;
  anchor?: Vec3 | null;
}

export interface RawprintRulesConfig {
  washSeconds: number; // 20
  dedupeCm: number; // 2.5, also the print hit radius
  saladGuardCm: number; // 15
  saladExitHysteresisCm: number; // 1
  bowlRimRadiusCm: number; // 14
  bowlHeightCm: number; // 10
  rawZoneSizeCm: { x: number; z: number }; // 40 x 28
  rubTravelCm: number; // 4
  wipeHoldSeconds: number; // 1
  clearCardSeconds: number; // 6
  pathDrawSeconds: number; // 2
  pathFadeSeconds: number; // 1
  washRingRadiusCm: number; // 20
  washByHandsOver: boolean; // false; true on the device route
  washHandsHeightCm: number; // 40
}

export const DEFAULT_RULES_CONFIG: RawprintRulesConfig = {
  washSeconds: 20,
  dedupeCm: 2.5,
  saladGuardCm: 15,
  saladExitHysteresisCm: 1,
  bowlRimRadiusCm: 14,
  bowlHeightCm: 10,
  rawZoneSizeCm: { x: 40, z: 28 },
  rubTravelCm: 4,
  wipeHoldSeconds: 1,
  clearCardSeconds: 6,
  pathDrawSeconds: 2,
  pathFadeSeconds: 1,
  washRingRadiusCm: 20,
  washByHandsOver: false,
  washHandsHeightCm: 40,
};

export interface Print {
  id: number;
  targetId: string;
  point: Vec3;
  normal: Vec3;
  order: number;
  createdAt: number;
}

export interface ClearStats {
  spotsWiped: number;
  saladSaves: number;
  washSeconds: number; // rounded
}

export type RulesEvent =
  | { type: "zoneSet"; slot: SetupSlot; anchor: Vec3 }
  | { type: "cookingStarted" }
  | { type: "handsRaw"; cause: "rawZone" | "print"; washAgain: boolean }
  | { type: "printAdded"; print: Print }
  | { type: "saladWarning"; at: Vec3 }
  | { type: "saladSafe"; saved: boolean }
  | { type: "washCompleted"; at: Vec3; pathPoints: Vec3[]; printsLeft: number }
  | { type: "printWiped"; print: Print }
  | { type: "kitchenClear"; stats: ClearStats }
  | { type: "cardHidden"; reason: "timeout" | "pinch" }
  | { type: "offViewPing"; print: Print };

export interface RulesSnapshot {
  setup: Record<SetupSlot, boolean>;
  cooking: boolean;
  zones: Record<SetupSlot, Vec3 | null>;
  hand: HandState;
  prints: Print[]; // unwiped, in order
  printCount: number; // made since setup
  unwipedCount: number;
  spotsWiped: number;
  saladSaves: number;
  saladRing: SaladRingState;
  printsBright: boolean;
  wash: { seconds: number; progress: number; holding: boolean; totalSeconds: number; completed: number };
  countTag: { visible: boolean; mode: "count" | "washAgain"; count: number };
  card: { visible: boolean; stats: ClearStats | null };
  arrow: { visible: boolean; count: number; target: Print | null };
  path: { visible: boolean; points: Vec3[]; drawFraction: number; alpha: number };
}

// --- Internal constants (geometry the brief fixes; not tunables) -------------------------------

/** Setup order for device 'World' contacts: the hint's order (board, faucet, bowl). */
const SLOT_ORDER: SetupSlot[] = ["rawZone", "washSpot", "bowl"];
/** The brief's basin is 20 cm deep: hands down in it still count as over the sink. */
const SINK_DEPTH_CM = 20;
/** A 'World' point this far below / above the board top still lands in the raw zone. */
const RAW_ZONE_BELOW_CM = 3;
const RAW_ZONE_ABOVE_CM = 12;
/** Greens heap a little over the rim: a 'World' point this far above it still hits the bowl. */
const BOWL_ABOVE_RIM_CM = 6;
const EPS = 1e-9;

type PinchKind = "wash" | "printClean" | "inert";

interface Pinch {
  kind: PinchKind;
  printId: number; // printClean only
  startedAt: number;
  last: Vec3;
  travel: number; // cm of path while pinched
  done: boolean; // wiped / wash completed: later phases are absorbed
}

type TouchClass = "rawZone" | "bowl" | "object" | "ignore";

function copy(v: Vec3): Vec3 {
  return { x: v.x, y: v.y, z: v.z };
}

function copyOrNull(v: Vec3 | null): Vec3 | null {
  return v ? copy(v) : null;
}

function clonePrint(p: Print): Print {
  return {
    id: p.id,
    targetId: p.targetId,
    point: copy(p.point),
    normal: copy(p.normal),
    order: p.order,
    createdAt: p.createdAt,
  };
}

function dist(a: Vec3, b: Vec3): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return Math.sqrt(dx * dx + dy * dy + dz * dz);
}

function horizontalDist(a: Vec3, b: Vec3): number {
  const dx = a.x - b.x;
  const dz = a.z - b.z;
  return Math.sqrt(dx * dx + dz * dz);
}

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x;
}

function isFiniteVec(v: Vec3 | null | undefined): boolean {
  return !!v && isFinite(v.x) && isFinite(v.y) && isFinite(v.z);
}

export class RawprintRules {
  private cfg: RawprintRulesConfig;

  private setup: Record<SetupSlot, boolean> = { rawZone: false, washSpot: false, bowl: false };
  private zones: Record<SetupSlot, Vec3 | null> = { rawZone: null, washSpot: null, bowl: null };
  private cooking = false;
  private hand: HandState = "clean";

  private prints: Print[] = [];
  private nextPrintId = 1;
  private printCount = 0;
  private spotsWiped = 0;
  private saladSaves = 0;
  private saladWarning = false;

  // Wash: progress toward the current wash, total held time, completed washes.
  private washHeld = 0;
  private washTotal = 0;
  private washCompleted = 0;
  private washClock: number | null = null; // time accrued up to, while holding
  private ringHeld = false; // a live, not yet completed WashRing pinch
  private handsOver = false; // device: both hand points over the wash disc
  private handsOverSpent = false; // a wash completed with hands over: wait for them to leave

  private handPoints: Vec3[] = [];
  private pinch: Pinch | null = null;

  private countTag: { visible: boolean; mode: "count" | "washAgain"; count: number } = {
    visible: false,
    mode: "count",
    count: 0,
  };
  private card: { visible: boolean; stats: ClearStats | null; shownAt: number } = {
    visible: false,
    stats: null,
    shownAt: 0,
  };
  private arrowArmed = false; // after a wash, until hands turn raw
  private pingedThisWash = false;
  private arrow: { visible: boolean; count: number; target: Print | null } = {
    visible: false,
    count: 0,
    target: null,
  };
  private path: { visible: boolean; points: Vec3[]; startedAt: number; drawFraction: number; alpha: number } = {
    visible: false,
    points: [],
    startedAt: 0,
    drawFraction: 0,
    alpha: 0,
  };

  constructor(config?: Partial<RawprintRulesConfig>) {
    const c: RawprintRulesConfig = {
      washSeconds: DEFAULT_RULES_CONFIG.washSeconds,
      dedupeCm: DEFAULT_RULES_CONFIG.dedupeCm,
      saladGuardCm: DEFAULT_RULES_CONFIG.saladGuardCm,
      saladExitHysteresisCm: DEFAULT_RULES_CONFIG.saladExitHysteresisCm,
      bowlRimRadiusCm: DEFAULT_RULES_CONFIG.bowlRimRadiusCm,
      bowlHeightCm: DEFAULT_RULES_CONFIG.bowlHeightCm,
      rawZoneSizeCm: { x: DEFAULT_RULES_CONFIG.rawZoneSizeCm.x, z: DEFAULT_RULES_CONFIG.rawZoneSizeCm.z },
      rubTravelCm: DEFAULT_RULES_CONFIG.rubTravelCm,
      wipeHoldSeconds: DEFAULT_RULES_CONFIG.wipeHoldSeconds,
      clearCardSeconds: DEFAULT_RULES_CONFIG.clearCardSeconds,
      pathDrawSeconds: DEFAULT_RULES_CONFIG.pathDrawSeconds,
      pathFadeSeconds: DEFAULT_RULES_CONFIG.pathFadeSeconds,
      washRingRadiusCm: DEFAULT_RULES_CONFIG.washRingRadiusCm,
      washByHandsOver: DEFAULT_RULES_CONFIG.washByHandsOver,
      washHandsHeightCm: DEFAULT_RULES_CONFIG.washHandsHeightCm,
    };
    if (config) {
      const keys = Object.keys(config) as (keyof RawprintRulesConfig)[];
      for (let i = 0; i < keys.length; i++) {
        const k = keys[i];
        const v = config[k];
        if (v === undefined || v === null) continue;
        if (k === "rawZoneSizeCm") {
          const s = v as { x: number; z: number };
          c.rawZoneSizeCm = { x: s.x, z: s.z };
        } else {
          (c as unknown as Record<string, unknown>)[k] = v;
        }
      }
    }
    c.washSeconds = Math.max(0.1, c.washSeconds);
    c.dedupeCm = Math.max(0, c.dedupeCm);
    c.wipeHoldSeconds = Math.max(0, c.wipeHoldSeconds);
    this.cfg = c;
  }

  // ===== Public API ==========================================================================

  /** One touch phase. begin starts (and classifies) a touch; update / end continue the active one. */
  touch(t: RulesTouch, now: number): RulesEvent[] {
    const ev: RulesEvent[] = [];
    if (!t || !isFiniteVec(t.point)) return ev;
    if (t.phase === "begin") this.beginTouch(t, now, ev);
    else this.continueTouch(t, now, ev);
    return ev;
  }

  /** Where the hands are (preview: the aim point; device: index tips). An empty list keeps the state. */
  setHandPoints(points: Vec3[], now: number): RulesEvent[] {
    const ev: RulesEvent[] = [];
    const next: Vec3[] = [];
    if (points) {
      for (let i = 0; i < points.length; i++) if (isFiniteVec(points[i])) next.push(copy(points[i]));
    }
    this.handPoints = next;
    if (this.cfg.washByHandsOver) {
      const over = this.cooking && this.bothHandsOverSink(next);
      if (!over) this.handsOverSpent = false;
      if (over !== this.handsOver) this.setWashInputs(this.ringHeld, over, now, ev);
    }
    this.updateSaladGuard(ev);
    return ev;
  }

  /** Per frame: wash time, hold-to-wipe, card timeout, path timing, edge arrow. */
  update(now: number, head: Vec3 | null, isInView: (p: Vec3) => boolean): RulesEvent[] {
    const ev: RulesEvent[] = [];
    this.accrueWash(now, ev);
    const p = this.pinch;
    if (p && p.kind === "printClean" && !p.done && now - p.startedAt >= this.cfg.wipeHoldSeconds - EPS) {
      p.done = true;
      this.wipe(p.printId, now, ev);
    }
    if (this.card.visible && now - this.card.shownAt >= this.cfg.clearCardSeconds - EPS) {
      this.card = { visible: false, stats: null, shownAt: this.card.shownAt };
      ev.push({ type: "cardHidden", reason: "timeout" });
    }
    this.updatePath(now);
    this.updateArrow(head, isInView, ev);
    return ev;
  }

  /** A pinch on the Kitchen clear card. */
  dismissCard(now: number): RulesEvent[] {
    if (!this.card.visible) return [];
    this.card = { visible: false, stats: null, shownAt: now };
    return [{ type: "cardHidden", reason: "pinch" }];
  }

  getState(): RulesSnapshot {
    const prints: Print[] = [];
    for (let i = 0; i < this.prints.length; i++) prints.push(clonePrint(this.prints[i]));
    const pathPoints: Vec3[] = [];
    for (let i = 0; i < this.path.points.length; i++) pathPoints.push(copy(this.path.points[i]));
    return {
      setup: { rawZone: this.setup.rawZone, washSpot: this.setup.washSpot, bowl: this.setup.bowl },
      cooking: this.cooking,
      zones: {
        rawZone: copyOrNull(this.zones.rawZone),
        washSpot: copyOrNull(this.zones.washSpot),
        bowl: copyOrNull(this.zones.bowl),
      },
      hand: this.hand,
      prints,
      printCount: this.printCount,
      unwipedCount: this.prints.length,
      spotsWiped: this.spotsWiped,
      saladSaves: this.saladSaves,
      saladRing: this.saladRingState(),
      printsBright: this.hand === "clean",
      wash: {
        seconds: this.washHeld,
        progress: clamp01(this.washHeld / this.cfg.washSeconds),
        holding: this.isHolding(),
        totalSeconds: this.washTotal,
        completed: this.washCompleted,
      },
      countTag: { visible: this.countTag.visible, mode: this.countTag.mode, count: this.countTag.count },
      card: {
        visible: this.card.visible,
        stats: this.card.visible && this.card.stats ? { ...this.card.stats } : null,
      },
      arrow: {
        visible: this.arrow.visible,
        count: this.arrow.count,
        target: this.arrow.target ? clonePrint(this.arrow.target) : null,
      },
      path: {
        visible: this.path.visible,
        points: pathPoints,
        drawFraction: this.path.drawFraction,
        alpha: this.path.alpha,
      },
    };
  }

  // ===== Touches ============================================================================

  private beginTouch(t: RulesTouch, now: number, ev: RulesEvent[]): void {
    const point = copy(t.point);
    const normal = isFiniteVec(t.normal) ? copy(t.normal) : { x: 0, y: 1, z: 0 };
    if (!this.cooking) {
      this.setupTouch(t.targetId, t.anchor && isFiniteVec(t.anchor) ? t.anchor : null, point, ev);
      return;
    }
    // A begin while another pinch is open: that pinch's end never arrived (or a second hand).
    if (this.pinch) this.dropPinch(now, ev);

    if (t.targetId === RAWPRINT_TARGETS.washRing) {
      this.pinch = { kind: "wash", printId: -1, startedAt: now, last: point, travel: 0, done: false };
      this.setWashInputs(true, this.handsOver, now, ev);
      return;
    }

    const onPrint = this.printHit(t.targetId, point);
    if (onPrint) {
      // Clean: a wipe if it is rubbed or held, else (on release) the unwiped-print trap.
      // Raw: just a touch on an existing print — no wipe and no new print.
      this.pinch = {
        kind: this.hand === "clean" ? "printClean" : "inert",
        printId: onPrint.id,
        startedAt: now,
        last: point,
        travel: 0,
        done: false,
      };
      return;
    }

    this.pinch = { kind: "inert", printId: -1, startedAt: now, last: point, travel: 0, done: false };
    const cls = this.classify(t.targetId, point);
    if (cls === "ignore") return;
    if (cls === "rawZone") {
      if (this.hand === "clean") this.makeRaw("rawZone", this.prints.length > 0, ev);
      return; // raw-zone touches never add a print
    }
    if (this.hand !== "raw") return; // clean hands touching anything else: nothing
    const targetId = cls === "bowl" ? RAWPRINT_TARGETS.bowl : t.targetId;
    this.addPrint(targetId, point, normal, now, ev);
  }

  private continueTouch(t: RulesTouch, now: number, ev: RulesEvent[]): void {
    const p = this.pinch;
    if (!p) return; // an update / end with no open begin (setup taps, a pooled print's late cancel)
    const point = copy(t.point);
    p.travel += dist(p.last, point);
    p.last = point;
    if (p.kind === "printClean" && !p.done) {
      if (p.travel >= this.cfg.rubTravelCm - EPS || now - p.startedAt >= this.cfg.wipeHoldSeconds - EPS) {
        p.done = true;
        this.wipe(p.printId, now, ev);
      }
    } else if (p.kind === "wash") {
      this.accrueWash(now, ev);
    }
    if (t.phase === "end") this.endPinch(now, ev);
  }

  private endPinch(now: number, ev: RulesEvent[]): void {
    const p = this.pinch;
    this.pinch = null;
    if (!p) return;
    if (p.kind === "wash") {
      this.setWashInputs(false, this.handsOver, now, ev);
      return;
    }
    if (p.kind === "printClean" && !p.done) {
      // Let go within the hold time without a rub: a touch, not a wipe -> raw again, no print.
      if (this.hand === "clean" && this.findPrint(p.printId) >= 0) this.makeRaw("print", true, ev);
    }
  }

  /** A new begin replaced an open pinch: settle the wash clock, drop anything else unresolved. */
  private dropPinch(now: number, ev: RulesEvent[]): void {
    const p = this.pinch;
    this.pinch = null;
    if (p && p.kind === "wash") this.setWashInputs(false, this.handsOver, now, ev);
  }

  private setupTouch(targetId: string, anchor: Vec3 | null, point: Vec3, ev: RulesEvent[]): void {
    let slot: SetupSlot | null = null;
    if (targetId === RAWPRINT_TARGETS.rawZone) slot = "rawZone";
    else if (targetId === RAWPRINT_TARGETS.washSpot) slot = "washSpot";
    else if (targetId === RAWPRINT_TARGETS.bowl) slot = "bowl";
    else if (targetId === RAWPRINT_TARGETS.world) {
      for (let i = 0; i < SLOT_ORDER.length; i++) {
        if (!this.setup[SLOT_ORDER[i]]) {
          slot = SLOT_ORDER[i];
          break;
        }
      }
    }
    if (slot === null || this.setup[slot]) return; // other touches do nothing during setup
    const at = copy(anchor ? anchor : point);
    this.setup[slot] = true;
    this.zones[slot] = at;
    ev.push({ type: "zoneSet", slot, anchor: copy(at) });
    if (this.setup.rawZone && this.setup.washSpot && this.setup.bowl) {
      this.cooking = true;
      ev.push({ type: "cookingStarted" });
    }
  }

  private classify(targetId: string, point: Vec3): TouchClass {
    if (targetId === RAWPRINT_TARGETS.rawZone) return "rawZone";
    if (targetId === RAWPRINT_TARGETS.bowl) return "bowl";
    if (targetId.indexOf(RAWPRINT_TARGETS.printPrefix) === 0) return "ignore"; // a print already wiped
    if (targetId === RAWPRINT_TARGETS.world) {
      if (this.inRawZone(point)) return "rawZone";
      if (this.inBowl(point)) return "bowl";
    }
    return "object";
  }

  private inRawZone(p: Vec3): boolean {
    const z = this.zones.rawZone;
    if (!z) return false;
    return (
      Math.abs(p.x - z.x) <= this.cfg.rawZoneSizeCm.x / 2 + EPS &&
      Math.abs(p.z - z.z) <= this.cfg.rawZoneSizeCm.z / 2 + EPS &&
      p.y >= z.y - RAW_ZONE_BELOW_CM &&
      p.y <= z.y + RAW_ZONE_ABOVE_CM
    );
  }

  private inBowl(p: Vec3): boolean {
    const b = this.zones.bowl;
    if (!b) return false;
    return (
      horizontalDist(p, b) <= this.cfg.bowlRimRadiusCm + EPS &&
      p.y >= b.y - this.cfg.bowlHeightCm &&
      p.y <= b.y + BOWL_ABOVE_RIM_CM
    );
  }

  /** The unwiped print this touch lands on: by 'Print:<id>', else the nearest within dedupeCm. */
  private printHit(targetId: string, point: Vec3): Print | null {
    if (targetId.indexOf(RAWPRINT_TARGETS.printPrefix) === 0) {
      const id = parseInt(targetId.substring(RAWPRINT_TARGETS.printPrefix.length), 10);
      const i = isNaN(id) ? -1 : this.findPrint(id);
      return i >= 0 ? this.prints[i] : null;
    }
    let best: Print | null = null;
    let bestD = this.cfg.dedupeCm + EPS;
    for (let i = 0; i < this.prints.length; i++) {
      const d = dist(this.prints[i].point, point);
      if (d <= bestD) {
        bestD = d;
        best = this.prints[i];
      }
    }
    return best;
  }

  private findPrint(id: number): number {
    for (let i = 0; i < this.prints.length; i++) if (this.prints[i].id === id) return i;
    return -1;
  }

  private hasBowlPrint(): boolean {
    for (let i = 0; i < this.prints.length; i++) if (this.prints[i].targetId === RAWPRINT_TARGETS.bowl) return true;
    return false;
  }

  // ===== Hand state, prints, wipes =========================================================

  private makeRaw(cause: "rawZone" | "print", washAgain: boolean, ev: RulesEvent[]): void {
    this.hand = "raw";
    this.arrowArmed = false;
    this.arrow = { visible: false, count: 0, target: null };
    if (washAgain) this.countTag = { visible: true, mode: "washAgain", count: this.prints.length };
    ev.push({ type: "handsRaw", cause, washAgain });
  }

  private addPrint(targetId: string, point: Vec3, normal: Vec3, now: number, ev: RulesEvent[]): void {
    this.printCount++;
    const p: Print = {
      id: this.nextPrintId++,
      targetId,
      point: copy(point),
      normal: copy(normal),
      order: this.printCount,
      createdAt: now,
    };
    this.prints.push(p);
    if (this.countTag.visible) this.countTag.count = this.prints.length;
    // Raw hands touched the bowl anyway: the ring turns raw (no save for this approach).
    if (targetId === RAWPRINT_TARGETS.bowl) this.saladWarning = false;
    ev.push({ type: "printAdded", print: clonePrint(p) });
  }

  private wipe(printId: number, now: number, ev: RulesEvent[]): void {
    const i = this.findPrint(printId);
    if (i < 0) return;
    const p = this.prints[i];
    this.prints.splice(i, 1);
    this.spotsWiped++;
    ev.push({ type: "printWiped", print: clonePrint(p) });
    if (p.targetId === RAWPRINT_TARGETS.bowl && !this.hasBowlPrint()) ev.push({ type: "saladSafe", saved: false });
    this.countTag.count = this.prints.length;
    if (this.path.visible) {
      if (this.prints.length > 0) this.path.points = this.currentPathPoints();
      else this.hidePath();
    }
    if (this.prints.length === 0) this.showKitchenClear(now, ev);
  }

  private showKitchenClear(now: number, ev: RulesEvent[]): void {
    const stats: ClearStats = {
      spotsWiped: this.spotsWiped,
      saladSaves: this.saladSaves,
      washSeconds: Math.round(this.washTotal),
    };
    this.card = { visible: true, stats, shownAt: now };
    this.countTag = { visible: false, mode: "count", count: 0 };
    this.spotsWiped = 0; // counts prints wiped since setup or the last Kitchen clear
    this.arrow = { visible: false, count: 0, target: null };
    ev.push({ type: "kitchenClear", stats: { spotsWiped: stats.spotsWiped, saladSaves: stats.saladSaves, washSeconds: stats.washSeconds } });
  }

  // ===== Wash ==============================================================================

  private isHolding(): boolean {
    return this.cooking && (this.ringHeld || (this.handsOver && !this.handsOverSpent));
  }

  /** Settle the clock under the old inputs, then switch to the new ones. */
  private setWashInputs(ringHeld: boolean, handsOver: boolean, now: number, ev: RulesEvent[]): void {
    this.accrueWash(now, ev);
    this.ringHeld = ringHeld && !(this.pinch !== null && this.pinch.kind === "wash" && this.pinch.done);
    this.handsOver = handsOver;
    if (this.isHolding()) {
      if (this.washClock === null) this.washClock = now;
    } else {
      this.washClock = null;
    }
  }

  private accrueWash(now: number, ev: RulesEvent[]): void {
    if (this.washClock === null) return;
    if (!this.isHolding()) {
      this.washClock = null;
      return;
    }
    const dt = now - this.washClock;
    this.washClock = now;
    if (!(dt > 0)) return;
    const used = Math.min(dt, this.cfg.washSeconds - this.washHeld);
    this.washHeld += used;
    this.washTotal += used;
    if (this.washHeld >= this.cfg.washSeconds - 1e-6) this.completeWash(now, ev);
  }

  private completeWash(now: number, ev: RulesEvent[]): void {
    this.washHeld = 0;
    this.washCompleted++;
    this.washClock = null;
    if (this.pinch && this.pinch.kind === "wash") this.pinch.done = true;
    this.ringHeld = false;
    if (this.handsOver) this.handsOverSpent = true;
    this.hand = "clean";
    if (this.saladWarning) {
      this.saladWarning = false;
      ev.push({ type: "saladSafe", saved: false });
    }
    this.arrowArmed = true;
    this.pingedThisWash = false;
    const printsLeft = this.prints.length;
    const pathPoints = printsLeft > 0 ? this.currentPathPoints() : [];
    if (printsLeft > 0) {
      this.path = { visible: true, points: pathPoints, startedAt: now, drawFraction: 0, alpha: 1 };
      this.countTag = { visible: true, mode: "count", count: printsLeft };
    }
    const at = this.zones.washSpot ? copy(this.zones.washSpot) : { x: 0, y: 0, z: 0 };
    const eventPoints: Vec3[] = [];
    for (let i = 0; i < pathPoints.length; i++) eventPoints.push(copy(pathPoints[i]));
    ev.push({ type: "washCompleted", at, pathPoints: eventPoints, printsLeft });
    if (printsLeft === 0) this.showKitchenClear(now, ev);
  }

  private bothHandsOverSink(points: Vec3[]): boolean {
    const w = this.zones.washSpot;
    if (!w) return false;
    let over = 0;
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const dy = p.y - w.y;
      if (horizontalDist(p, w) <= this.cfg.washRingRadiusCm + EPS && dy >= -SINK_DEPTH_CM && dy <= this.cfg.washHandsHeightCm) over++;
    }
    return over >= 2;
  }

  // ===== Salad guard ========================================================================

  /** Distance from p to the bowl's rim disc (radius bowlRimRadiusCm at rim height). */
  private distToRimDisc(p: Vec3, rim: Vec3): number {
    const e = Math.max(0, horizontalDist(p, rim) - this.cfg.bowlRimRadiusCm);
    const dy = p.y - rim.y;
    return Math.sqrt(e * e + dy * dy);
  }

  private updateSaladGuard(ev: RulesEvent[]): void {
    const bowl = this.zones.bowl;
    if (!this.cooking || !bowl) return;
    if (this.hand !== "raw" || this.hasBowlPrint()) return; // clean hands never warn; a raw ring stays raw
    if (this.handPoints.length === 0) return; // no hand point keeps the state
    let d = Infinity;
    for (let i = 0; i < this.handPoints.length; i++) d = Math.min(d, this.distToRimDisc(this.handPoints[i], bowl));
    if (!this.saladWarning && d <= this.cfg.saladGuardCm + EPS) {
      this.saladWarning = true;
      ev.push({ type: "saladWarning", at: copy(bowl) });
    } else if (this.saladWarning && d > this.cfg.saladGuardCm + this.cfg.saladExitHysteresisCm) {
      this.saladWarning = false;
      this.saladSaves++;
      ev.push({ type: "saladSafe", saved: true });
    }
  }

  private saladRingState(): SaladRingState {
    if (!this.setup.bowl) return "hidden";
    if (this.hasBowlPrint()) return "raw";
    return this.saladWarning ? "amber" : "green";
  }

  // ===== Path and edge arrow ===============================================================

  private currentPathPoints(): Vec3[] {
    const pts: Vec3[] = [];
    if (this.zones.rawZone) pts.push(copy(this.zones.rawZone));
    for (let i = 0; i < this.prints.length; i++) pts.push(copy(this.prints[i].point));
    return pts;
  }

  private hidePath(): void {
    this.path = { visible: false, points: [], startedAt: this.path.startedAt, drawFraction: 0, alpha: 0 };
  }

  private updatePath(now: number): void {
    if (!this.path.visible) return;
    const e = now - this.path.startedAt;
    const draw = this.cfg.pathDrawSeconds;
    const fade = this.cfg.pathFadeSeconds;
    if (e >= draw + fade - EPS) {
      this.hidePath();
      return;
    }
    this.path.drawFraction = draw > 0 ? clamp01(e / draw) : 1;
    this.path.alpha = e <= draw ? 1 : fade > 0 ? clamp01(1 - (e - draw) / fade) : 0;
  }

  private updateArrow(head: Vec3 | null, isInView: (p: Vec3) => boolean, ev: RulesEvent[]): void {
    if (!this.arrowArmed || this.hand !== "clean" || this.prints.length === 0) {
      if (this.arrow.visible) this.arrow = { visible: false, count: 0, target: null };
      return;
    }
    let count = 0;
    let best: Print | null = null;
    let bestD = Infinity;
    for (let i = 0; i < this.prints.length; i++) {
      const p = this.prints[i];
      if (isInView(copy(p.point))) continue;
      count++;
      const d = head ? dist(head, p.point) : p.order; // no head pose: the oldest off-view print
      if (d < bestD) {
        bestD = d;
        best = p;
      }
    }
    if (count === 0 || !best) {
      if (this.arrow.visible) this.arrow = { visible: false, count: 0, target: null };
      return;
    }
    this.arrow = { visible: true, count, target: best };
    if (!this.pingedThisWash) {
      this.pingedThisWash = true;
      ev.push({ type: "offViewPing", print: clonePrint(best) });
    }
  }
}
