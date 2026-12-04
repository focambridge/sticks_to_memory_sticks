// Timing of one move between neighbouring screens (see reference/morph-notes.md).
import type { Effect } from "../content/screens";

/** Length of one WebGL morph, in milliseconds. */
export const MORPH_MS = 1600;

/** Linear progress 0..1 of a move after elapsedMs; the shader eases it itself. */
export function progressAt(elapsedMs: number, durationMs: number = MORPH_MS): number {
  if (!(durationMs > 0)) return 1;
  return Math.min(1, Math.max(0, elapsedMs / durationMs));
}

/** +1 when moving forwards (Next), -1 when moving backwards (Previous). */
export function moveDirection(fromIndex: number, toIndex: number): 1 | -1 {
  return toIndex > fromIndex ? 1 : -1;
}

/** A move uses the effect of the later screen of the pair, in both directions. */
export function moveEffect(effects: Effect[], fromIndex: number, toIndex: number): Effect {
  return effects[Math.max(fromIndex, toIndex)] ?? 0;
}
