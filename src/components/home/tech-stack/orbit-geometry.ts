import { TECHNOLOGIES, type TechItem } from "./tech-data";

/* ------------------------------------------------------------------ */
/* Pure data and geometry. No "use client": this module holds no JSX,  */
/* no hooks and no browser APIs, so it is safe for either module       */
/* graph. Everything here is computed once at module load and never    */
/* inside render, because the tour re-renders every TOUR_INTERVAL_MS.   */
/* ------------------------------------------------------------------ */

export const TOUR_INTERVAL_MS = 2100;

export const CANVAS_W = 1060;
export const CANVAS_H = 520;

export const TABS: { id: TechItem["category"]; label: string }[] = [
  { id: "all", label: "All Ecosystem (10)" },
  { id: "frontend", label: "Frontend & UI" },
  { id: "backend", label: "Backend & APIs" },
  { id: "cloud", label: "Cloud & DevOps" },
];

/* Smooth SVG curve generator between center hub and orbital node. */
function getCurve(x: number, y: number) {
  const isLeft = x < CANVAS_W / 2;
  const hubX = isLeft ? 440 : 620;
  const hubY = 260 + (y - 260) * 0.12;
  return `M ${hubX} ${hubY} C ${isLeft ? hubX - 120 : hubX + 120} ${hubY}, ${isLeft ? x + 90 : x - 90} ${y}, ${x} ${y}`;
}

export type Orbit = {
  tech: TechItem;
  path: string;
  left: string;
  top: string;
  motionDelay: string;
  floatDuration: number;
  floatOffset: number;
};

export const ORBITS: Orbit[] = TECHNOLOGIES.map((tech, index) => ({
  tech,
  path: getCurve(tech.x, tech.y),
  left: `${(tech.x / CANVAS_W) * 100}%`,
  top: `${(tech.y / CANVAS_H) * 100}%`,
  motionDelay: `${(index * 0.3) % 2.5}s`,
  floatDuration: 3.5 + (index % 3),
  floatOffset: index % 2 === 0 ? -4 : 4,
}));

/* O(1) lookups instead of scanning the array on every render. */
export const BY_ID: Record<string, TechItem> = Object.fromEntries(
  TECHNOLOGIES.map((tech) => [tech.id, tech])
);

/* First technology of each category, resolved once. */
export const FIRST_OF_TAB: Record<TechItem["category"], string> = {
  all: TECHNOLOGIES[0].id,
  frontend: TECHNOLOGIES.find((t) => t.category === "frontend")!.id,
  backend: TECHNOLOGIES.find((t) => t.category === "backend")!.id,
  cloud: TECHNOLOGIES.find((t) => t.category === "cloud")!.id,
};
