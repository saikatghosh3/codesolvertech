/**
 * Pure hero constants and shapes. No "use client": this module holds no JSX,
 * no hooks and no browser APIs, so it is safe in either module graph and is
 * evaluated once at module load rather than inside render.
 */

/** Deep link used by both hero CTAs. */
export const WHATSAPP_LINK =
  "https://wa.me/8801628855246?text=Hello%20CodeSolver!%20I%20am%20interested%20in%20your%20services.";

export interface TechIcon {
  name: string;
  url: string;
  size: number;
  /** Rendered with `dark:invert` so the black glyph reads on dark surfaces. */
  isMonochrome: boolean;
}

export interface OrbitRing {
  /** Ring diameter as a percentage of the radar box. */
  sizePercent: number;
  /** Seconds for one full revolution. */
  duration: number;
  /** Counter-clockwise ring; the icons then spin the other way to stay upright. */
  reverse: boolean;
  icons: TechIcon[];
}
