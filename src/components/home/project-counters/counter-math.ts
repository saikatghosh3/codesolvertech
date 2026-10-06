/* ------------------------------------------------------------------ */
/* Count-up math. Pure functions, no hooks and no browser APIs, so    */
/* this module is graph-agnostic and the easing can be unit-reasoned   */
/* in isolation.                                                       */
/* ------------------------------------------------------------------ */

/** Cubic ease-out: fast start, gentle settle. Progress is 0..1. */
export function easeOutCubic(progress: number): number {
  return 1 - Math.pow(1 - progress, 3);
}

/** Clamps a raw elapsed/total ratio into 0..1. */
export function clampProgress(elapsedMs: number, totalMs: number): number {
  if (totalMs <= 0) return 1;
  return Math.min(elapsedMs / totalMs, 1);
}

/**
 * Formats the current animated value the same way at every step, including
 * the final frame, so the number never visibly reflows on completion.
 */
export function formatCount(current: number, isDecimal?: boolean): string {
  return isDecimal ? current.toFixed(1) : Math.floor(current).toString();
}
