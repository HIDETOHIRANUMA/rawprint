/**
 * RawprintTouchSource.ts — the touch-source contract shared by the preview stand-in and the
 * device route, plus the touch event the overlay reports for its own light targets.
 *
 * Owns: types only (RawprintTouchEvent, RawprintAim, RawprintTouchSource).
 * Inputs: none. Imports only types from Core/RawprintRules; no package imports.
 * Must not: contain runtime code.
 */
import type { Mark, TouchPhase } from "./Core/RawprintRules";

/** One touch phase on a target. Ids: stand-in "<Name>", "WashRing", "Print:<id>", "World". */
export interface RawprintTouchEvent {
  targetId: string;
  phase: TouchPhase;
  /** World cm. */
  point: vec3;
  /** World, unit length, pointing out of the touched surface. */
  normal: vec3;
  /** Zone centre for setup touches (preview: the stand-in anchors; device: the contact point). */
  anchor: vec3 | null;
  /** The skin on the surface, one mark per fingertip or palm (world cm); missing: one fingertip. */
  marks?: Mark[];
}

/** Where the hand / mouse aims this frame. targetId is a stand-in id, or null off the stand-in. */
export interface RawprintAim {
  point: vec3 | null;
  normal: vec3 | null;
  targetId: string | null;
}

export interface RawprintTouchSource {
  readonly route: "preview" | "device";
  setActive(active: boolean): void;
  setTouchListener(listener: (e: RawprintTouchEvent) => void): void;
  getAim(): RawprintAim;
  /** Points the salad guard measures (preview: [aim point]; device: index tips). */
  getHandPoints(): vec3[];
  /** Points the raw glow is drawn at (preview: [aim point]; device: fingertips). */
  getTipPoints(): vec3[];
  /** The wash ring is being held: the preview kitchen turns its water on. */
  setWashing(washing: boolean): void;
}
