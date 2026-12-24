/**
 * RawprintClock.ts — the one clock every Rawprint script reads.
 *
 * Owns: the time (seconds). It is the Lens clock, getTime(), unless someone sets it by hand: the
 *   preview film was captured frame by frame, and each frame moved the clock itself, so that every
 *   animation stayed in step with the picture.
 * Must not: do anything else. Module state on purpose: there is one time.
 */
let held: number | null = null;

/** The time now, in seconds. */
export function now(): number {
  return held !== null ? held : getTime();
}

/** Holds the clock at `t` seconds; null gives it back to the Lens. */
export function holdClock(t: number | null): void {
  held = t;
}
