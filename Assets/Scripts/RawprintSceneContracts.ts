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

/** The 14 stand-in meshes: each is `<Name>` with a `<Name>Mesh` child holding the GLB. */
export const STAND_IN_MESH_NAMES = [
  "Counter",
  "Backsplash",
  "CuttingBoard",
  "ChickenThighs",
  "SaladBowl",
  "SinkBasin",
  "Faucet",
  "FaucetLever",
  "SaltShaker",
  "PepperMill",
  "Phone",
  "Towel",
  "Fridge",
  "FridgeHandle",
] as const;
export const MESH_CHILD_SUFFIX = "Mesh";

/** Touch-target SceneObjects are named `<id>Target`; the touch id is the name without it. */
export const TARGET_SUFFIX = "Target";

/** The 9 stand-in touch ids, in the plan's order. */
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
  meshDir: "Assets/GeneratedMeshes/",
  fingerprintTexture: "Assets/Textures/RawprintFingerprint.png",
  lightMaterial: "Assets/Materials/RawprintLight.mat",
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

export const DERIVED_COLORS = {
  printRim: [1.0, 0.6549, 0.7725], // raw pink lightened halfway to white
  aimHighlight: [0.9569, 0.9686, 0.9804], // near-white
} as const;

// --- View sizes (cm) that are not Inspector inputs ----------------------------------------

export const VIEW = {
  rawZone: { widthCm: 40, depthCm: 28, lineCm: 0.5, cornerCm: 6, liftCm: 0.3 },
  washRing: {
    radiusCm: 20, // 40 cm across (ring centre line)
    lineCm: 1,
    tickCount: 20, // one per second of the 20 s wash
    tickLengthCm: 3, // drawn inward from the ring's inner edge
    tickWidthCm: 0.6,
    discFillAlpha: 0.12, // faint fill of the whole disc while aimed at
    hitRadiusCm: 20, // Interactable cylinder, axis Y, covers the whole disc
    hitLengthCm: 1,
  },
  saladRing: { radiusCm: 15, lineCm: 0.5 }, // 30 cm across at rim height
  print: {
    markCm: 2.5, // the ridge oval
    quadCm: 3.2, // texture quad (ridge oval + soft halo)
    liftCm: 0.2, // off the touched surface, facing out
    hitBoxCm: { x: 5, y: 5, z: 1 }, // z is along the surface normal
    rimRadiusCm: 1.4, // thin light rim just outside the ridge oval
    rimLineCm: 0.12,
    rimOvalX: 0.82, // the ridge oval is 82% as wide as tall
    hoverAlpha: 1.0, // a hovered print shows at full alpha
  },
  path: { dotCm: 0.5, spacingCm: 2, archCm: 10, maxDots: 1200 },
  arrow: { lengthCm: 4, distanceCm: 100, insetFraction: 0.12, labelOffsetCm: 4 },
  aim: { ringRadiusCm: 2.5, lineCm: 0.25, liftCm: 0.3, alpha: 0.9 }, // 5 cm near-white ring
  rawHand: { ringRadiusCm: 1.5, lineCm: 0.25, liftCm: 0.35, glowRadiusCm: 0.9, alpha: 0.85 }, // 3 cm ring
  wipe: {
    liftCm: 0.4,
    sparkleDots: 8,
    sparkleDotCm: 0.35,
    sparkleStartRadiusCm: 0.6,
    sparkleEndRadiusCm: 2.4,
    checkRingRadiusCm: 2.0,
    checkRingLineCm: 0.25,
    checkCm: 2.2,
    checkLineCm: 0.3,
  },
} as const;

// --- Timings (s) that are not Inspector inputs ---------------------------------------------

export const TIMING = {
  pulsePeriodS: 2, // wash ring raw-pink pulse
  pulseMinAlpha: 0.4,
  pulseMaxAlpha: 1.0,
  arrowEaseS: 0.25,
  sparkleS: 0.4,
  checkRingS: 1.0,
  checkFadeS: 0.3, // last part of the check ring's second
  pathDrawS: 2,
  pathFadeS: 1,
} as const;
