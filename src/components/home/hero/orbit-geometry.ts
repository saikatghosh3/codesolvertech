import type { TechIcon } from "./hero-data";

/* ------------------------------------------------------------------ */
/* Radar geometry helpers. Pure arithmetic with no JSX and no hooks, so */
/* this module is safe for either graph and never pulls client JS.     */
/* ------------------------------------------------------------------ */

const SPIN_CW = "spin-cw";
const SPIN_CCW = "spin-ccw";

/**
 * A ring and the icons riding it must rotate in opposite directions for the
 * icons to stay upright: whichever way the ring turns, the icons counter it.
 */
export function getSpinNames(reverse: boolean) {
  return reverse
    ? { ring: SPIN_CCW, icon: SPIN_CW }
    : { ring: SPIN_CW, icon: SPIN_CCW };
}

/** Even angular distribution of the icons around a ring. */
export function getIconAngle(index: number, total: number): number {
  return (index / total) * 360;
}

/**
 * Icon box grows with the glyph but stays inside a viewport-relative clamp so
 * a 48px glyph never overflows a phone screen.
 */
export function getIconBoxSize(icon: TechIcon): { width: string; height: string } {
  const max = `${icon.size + 16}px`;
  return { width: `clamp(30px, 8.5vw, ${max})`, height: `clamp(30px, 8.5vw, ${max})` };
}
