import type { BeamTone } from "@/src/components/shared/BeamButton";

/* Static class strings for the pricing card. Split out of the card component
   so the long conditional class expressions are defined once at module load
   instead of being rebuilt on every render. */

export const CARD_FRAME = {
  popular:
    "md:-translate-y-3 z-10 p-[2px] bg-gradient-to-b from-primary via-cyan-400 to-blue-500 shadow-xl shadow-primary/20 dark:shadow-[0_0_50px_-10px_rgba(0,180,255,0.35)]",
  standard:
    "border border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20 bg-white dark:bg-[#070b16]/85 backdrop-blur-xl shadow-lg dark:shadow-xl",
};

export const CARD_FACE = {
  popular: "bg-white dark:bg-[#080d1e]/95 backdrop-blur-3xl",
  standard: "bg-white dark:bg-[#070b16]/80",
};

export const CARD_HOVER_LIFT = {
  popular: -10,
  standard: -6,
};

/** Extra static ring drawn over the beam for the standard tiers. */
export const CTA_INNER_BORDER = {
  popular: "border border-blue-400/40 dark:border-cyan-400/50",
  standard: "border border-cyan-300/50 dark:border-cyan-500/30",
};

export const CTA_FRAME_SHADOW = {
  popular:
    "shadow-lg shadow-blue-500/25 dark:shadow-[0_0_30px_rgba(14,165,233,0.45)] dark:hover:shadow-[0_0_40px_rgba(0,229,255,0.7)]",
  standard:
    "shadow-sm hover:shadow dark:shadow-[0_0_20px_rgba(0,229,255,0.2)] dark:hover:shadow-[0_0_30px_rgba(0,229,255,0.4)]",
};

export const CTA_FACE = {
  popular:
    "bg-gradient-to-r from-blue-600 via-sky-600 to-cyan-500 hover:from-blue-500 hover:via-sky-500 hover:to-cyan-400 text-white font-bold",
  standard:
    "bg-white hover:bg-slate-50 text-slate-900 dark:bg-[#070e1e] dark:hover:bg-[#0b1730] dark:text-cyan-200 dark:hover:text-white",
};

export const BADGE_TONE = {
  popular: "bg-primary/15 text-primary border border-primary/30 shadow-xs",
  standard: "bg-slate-100 dark:bg-white/[0.06] text-text-muted border border-slate-200 dark:border-white/10",
};

/** Beam tone per variant, mapped onto the shared beam gradients. */
export const CTA_BEAM_TONE: Record<"popular" | "standard", BeamTone> = {
  popular: "blue",
  standard: "sky",
};

export const SECTION_GLOW_CLASS =
  "absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[55rem] h-[30rem] bg-blue-500/5 rounded-full blur-[200px] -z-10 pointer-events-none";

export const SECTION_CORNER_GLOW_CLASS =
  "absolute top-1/4 right-10 w-[28rem] h-[28rem] bg-cyan-500/5 rounded-full blur-[180px] -z-10 pointer-events-none";
