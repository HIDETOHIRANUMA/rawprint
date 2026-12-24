/**
 * RawprintSceneContracts.ts — the names, ids, asset paths, view sizes and timings every
 * Rawprint script, the scene bootstrap and the LEAF scenarios agree on.
 *
 * Owns: stable SceneObject names (roots, stand-in nodes, targets and their ids, anchors,
 *   overlay parts, UI roots, Print_<id>, audio emitters), the target ids (re-exported from
 *   the rules), asset paths, the brief colours as plain RGB, and the brief's view sizes and
 *   timings that are deliberately not Inspector inputs (the ~6-knob cap).
 * Inputs: none (plain module, no @component).
 * Must not: hold state, touch the scene, create objects, or import a package.
 *
 * All sizes are centimetres, all times seconds. World frame: eyes at the origin, facing -Z,
 * +Y up (see the plan's spatial_layout).
 */
import { RAWPRINT_TARGETS } from "./Core/RawprintRules";

export { RAWPRINT_TARGETS };

// --- Scene roots and controllers -------------------------------------------------------

export const ROOT_NAMES = {
  main: "RawprintMain",
  previewKitchen: "PreviewKitchen (stand-in)",
  overlay: "RawprintOverlay",
} as const;

export const CONTROLLER_NAMES = {
  deviceTouchSource: "DeviceTouchSource",
  audio: "RawprintAudio",
} as const;

// --- Stand-in kitchen (preview only; switched off on a device) -------------------------

/** The two baked models of the preview kitchen, both placed at the world origin (the user's eye). */
export const STAND_IN_MODEL_NAMES = ["PreviewKitchenModel", "PreviewWaterModel"] as const;

/** Touch-target SceneObjects are named `<id>Target`; the touch id is the name without it. */
export const TARGET_SUFFIX = "Target";

/** The 10 stand-in touch ids. */
export const STAND_IN_TARGET_IDS = [
  "CuttingBoard",
  "Faucet",
  "FaucetLever",
  "SaladBowl",
  "SaltShaker",
  "PepperMill",
  "Phone",
  "Towel",
  "FridgeHandle",
  "Worktop",
] as const;

/** "SaltShakerTarget" -> "SaltShaker"; a name without the suffix is returned unchanged. */
export function targetIdFromObjectName(name: string): string {
  return name.length > TARGET_SUFFIX.length && name.endsWith(TARGET_SUFFIX)
    ? name.substring(0, name.length - TARGET_SUFFIX.length)
    : name;
}

/** Zone-centre anchors under the stand-in: touches on their target carry this position. */
export const ANCHOR_NAMES = {
  rawZone: "RawZoneAnchor", // CuttingBoard touches (board top centre)
  washSpot: "WashSpotAnchor", // Faucet touches (sink rim centre)
  bowl: "SaladAnchor", // SaladBowl touches (bowl rim centre)
} as const;

/** The running water: the two nodes of PreviewWater.glb, and where each one turns (world cm). */
export const KITCHEN_WATER: {
  stream: string;
  ripple: string;
  spoutCm: readonly [number, number, number];
  floorCm: readonly [number, number, number];
} = {
  stream: "WaterStream",
  ripple: "WaterRipple",
  spoutCm: [73, -50.3, -58.3], // the mouth of the spray head
  floorCm: [73, -91.8, -58.3], // where the stream lands in the basin
};

// --- Overlay (light) parts, all under RawprintOverlay -----------------------------------

export const OVERLAY_PART_NAMES = {
  setupHint: "SetupHint",
  rawZone: "RawZone",
  rawZoneFrame: "RawZoneFrame",
  rawZoneLabel: "RawZoneLabel",
  washZone: "WashZone",
  washRing: "WashRing",
  countTag: "CountTag",
  kitchenClearCard: "KitchenClearCard",
  saladZone: "SaladZone",
  saladRing: "SaladRing",
  saladRingLabel: "SaladRingLabel",
  prints: "Prints",
  dottedPath: "DottedPath",
  edgeArrow: "EdgeArrow",
  edgeArrowShape: "EdgeArrowShape",
  edgeArrowLabel: "EdgeArrowLabel",
  rawHandMark: "RawHandMark",
  aimHighlight: "AimHighlight",
  wipeFx: "WipeFx",
} as const;

/** SceneObjects that host the six UI modules (owned by the ui step). */
export const UI_ROOT_NAMES = {
  setupHint: "SetupHint",
  rawLabel: "RawZoneLabel",
  safeLabel: "SaladRingLabel",
  countTag: "CountTag",
  edgeLabel: "EdgeArrowLabel",
  kitchenClear: "KitchenClearCard",
} as const;

// --- Prints --------------------------------------------------------------------------

export const PRINT_OBJECT_PREFIX = "Print_";

/** SceneObject name of a print: Print_<id>. */
export function printObjectName(id: number): string {
  return PRINT_OBJECT_PREFIX + id;
}

/** Touch id of a print: "Print:<id>". */
export function printTargetId(id: number): string {
  return RAWPRINT_TARGETS.printPrefix + id;
}

/** "Print:12" -> 12; anything else -> null. */
export function parsePrintTargetId(targetId: string): number | null {
  if (targetId.indexOf(RAWPRINT_TARGETS.printPrefix) !== 0) return null;
  const n = parseInt(targetId.substring(RAWPRINT_TARGETS.printPrefix.length), 10);
  return isNaN(n) ? null : n;
}

// --- The drawings in RawprintMarks.png ----------------------------------------------------

/** Side of the square atlas (px). */
export const MARK_ATLAS_PX = 1024;

/**
 * Where each drawing sits: x, y, width, height in pixels from the top left. The same table as CELLS
 * in tools/make_marks_atlas.py, which draws them.
 */
export const MARK_CELLS = {
  palm: [0, 0, 512, 512],
  tipLoop: [512, 0, 256, 256],
  tipWhorl: [768, 0, 256, 256],
  thumb: [512, 256, 256, 256],
  tipArch: [768, 256, 256, 256],
  fingerA: [0, 512, 128, 512],
  fingerB: [128, 512, 128, 512],
  fingerC: [256, 512, 128, 512],
  fingerD: [384, 512, 128, 512],
  glow: [512, 512, 256, 256],
  sparkle: [768, 512, 256, 256],
} as const;

export type MarkCell = keyof typeof MARK_CELLS;

/** A cell as texture coordinates: left, bottom, right, top (v runs up). */
export function cellUv(cell: MarkCell): { u0: number; v0: number; u1: number; v1: number } {
  const c = MARK_CELLS[cell];
  const s = MARK_ATLAS_PX;
  return { u0: c[0] / s, v0: 1 - (c[1] + c[3]) / s, u1: (c[0] + c[2]) / s, v1: 1 - c[1] / s };
}

// --- Audio ------------------------------------------------------------------------------

export const AUDIO_CUE_NAMES = [
  "SaladChime",
  "OffViewPing",
  "WashCompleteTone",
  "WipeTick",
  "KitchenClearChord",
] as const;

/** Runtime emitter SceneObject of a cue: "<Cue>Audio" (e.g. SaladChimeAudio). */
export function audioEmitterName(cue: string): string {
  return cue + "Audio";
}

// --- Asset paths (project-relative) ------------------------------------------------------

export const ASSET_PATHS = {
  sfx: {
    SaladChime: "Assets/GeneratedSFX/SaladChime.wav",
    OffViewPing: "Assets/GeneratedSFX/OffViewPing.wav",
    WashCompleteTone: "Assets/GeneratedSFX/WashCompleteTone.wav",
    WipeTick: "Assets/GeneratedSFX/WipeTick.wav",
    KitchenClearChord: "Assets/GeneratedSFX/KitchenClearChord.wav",
  },
  previewKitchen: "Assets/PreviewKitchen/PreviewKitchen.glb",
  previewWater: "Assets/PreviewKitchen/PreviewWater.glb",
  marksTexture: "Assets/Textures/RawprintMarks.png",
  font: "Assets/Fonts/Rubik-SemiBold.ttf",
  printMaterial: "Assets/Materials/RawprintPrint.mat",
} as const;

// --- Colours (plain linear-ish RGB 0..1; the Overlay's ColorWidget inputs default to these) ---

export const BRIEF_COLORS = {
  rawPink: [1.0, 0.3098, 0.5451], // #FF4F8B
  cleanCyan: [0.2471, 0.8784, 1.0], // #3FE0FF
  readyGreen: [0.3569, 0.8784, 0.5412], // #5BE08A
  warningAmber: [1.0, 0.702, 0.251], // #FFB340
  neutralText: [0.9569, 0.9686, 0.9804], // #F4F7FA
} as const;

// --- View sizes (cm) that are not Inspector inputs ----------------------------------------

export const VIEW = {
  /** Soft light around a drawn line: the halo reaches this many line widths to each side. */
  halo: { reach: 3.2, alpha: 0.34 },
  rawZone: { widthCm: 40, depthCm: 28, lineCm: 0.22, cornerCm: 5.5, cornerLineCm: 0.75, cornerRadiusCm: 2.2, liftCm: 0.3 },
  washRing: {
    radiusCm: 18, // 36 cm across at the middle of the segments: fits a 40 cm deep basin
    segments: 20, // one per second of the 20 s wash
    segmentCm: 1.0, // how wide a segment is ...
    gapCm: 1.9, // ... and the gap to the next one
    lineCm: 0.16, // the thin closed line inside the segments
    lineRadiusCm: 16.6,
    unlitAlpha: 0.24,
    discAlpha: 0.1, // faint fill of the whole disc while aimed at
    hitRadiusCm: 19.5, // Interactable cylinder, axis Y, covers the whole disc
    hitLengthCm: 1,
  },
  saladRing: { radiusCm: 15.8, lineCm: 0.42, tickCount: 60, tickLengthCm: 0.8, tickCm: 0.16, tickGapCm: 0.7, warnGrow: 0.05 },
  print: {
    spanOfCell: 0.84, // the drawn skin fills this part of its atlas cell
    liftCm: 0.12, // off the touched surface, facing out
    gridSteps: 10, // a mark is a grid this fine, so it can wrap around a thin tube
    hitPadCm: 1.4, // the touch box reaches this far past the marks ...
    hitMinCm: 5, // ... and is never smaller than this
    hitDepthCm: 1,
    stampS: 0.32, // a fresh mark presses down from stampScale to 1 and flashes
    stampScale: 1.35,
    flashS: 0.9,
    litPopS: 0.5, // the swell as the trail reaches a print
    litPopScale: 1.2,
    beaconMinCm: 3.4, // the ring that opens around a lit print ...
    beaconPadCm: 1.3, // ... stands this far off its marks
    beaconLineCm: 0.2,
    beaconAlpha: 0.6,
    glowOfRing: 1.5, // the soft light around a lit print reaches this many ring radii ...
    glowAlpha: 0.8, // ... this strong in its middle, next to the ring
    beaconBreathS: 2.4,
  },
  path: { dotCm: 0.5, spacingCm: 2.2, archOfChord: 0.2, archMinCm: 2.5, archMaxCm: 11, maxDots: 1200, headGlowCm: 3 },
  arrow: { badgeRadiusCm: 3.1, haloCm: 1.3, lineCm: 0.34, pointerCm: 1.7, distanceCm: 100, insetFraction: 0.13 },
  aim: { ringRadiusCm: 1.3, lineCm: 0.14, liftCm: 0.25, alpha: 0.75 }, // small near-white ring under the mouse
  rawHand: { glowRadiusCm: 2.2, liftCm: 0.35, alpha: 0.9 },
  hint: { distanceCm: 95, dropDeg: 8, followDeg: 10, easeS: 0.3 }, // the setup hint trails the gaze
  wipe: {
    liftCm: 0.4,
    sparkles: 15,
    sparkleCm: 2.6, // widest sparkle, tip to tip
    startRadiusCm: 0.8,
    endRadiusCm: 5.2,
    ringRadiusCm: 2.6,
    ringLineCm: 0.26,
    checkCm: 3,
    checkLineCm: 0.42,
  },
} as const;

// --- Timings (s) that are not Inspector inputs ---------------------------------------------

export const TIMING = {
  pulsePeriodS: 2, // wash ring raw-pink pulse
  pulseMinAlpha: 0.5,
  pulseMaxAlpha: 1.0,
  warnPeriodS: 0.7, // salad ring while raw hands are too close
  arrowEaseS: 0.25,
  arrowNudgeS: 1.2, // the pointer of the off-view badge nudges outward once per period
  sparkleS: 0.7,
  checkS: 1.15,
  checkFadeS: 0.35, // last part of the check's time
  washFlashS: 0.9, // the full ring after a finished wash
  clearDelayS: 0.6, // the last wipe's light first, then the Kitchen clear card
} as const;
