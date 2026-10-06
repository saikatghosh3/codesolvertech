import { Layers } from "lucide-react";

/* This subtree never re-renders: it has no props, no state, no event
   handlers, and its only motion is pure CSS (animate-ping/animate-pulse).
   Because it holds no "use client" directive, importing it from a Server
   Component and passing the rendered element down as a prop keeps it out
   of the client module graph entirely. */
export default function StaticOrbitLayer() {
  return (
    <>
      <svg
        viewBox="0 0 1060 520"
        className="absolute inset-0 w-full h-full pointer-events-none"
      >
        <circle
          cx="530"
          cy="260"
          r="130"
          fill="none"
          stroke="currentColor"
          strokeDasharray="3 9"
          className="text-slate-900/10 dark:text-cyan-400/15"
        />
        <circle
          cx="530"
          cy="260"
          r="230"
          fill="none"
          stroke="currentColor"
          strokeDasharray="2 12"
          className="text-slate-900/10 dark:text-white/10"
        />
      </svg>

      <div className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center w-36 sm:w-44 h-24 sm:h-28 rounded-full bg-white dark:bg-[#080d19] border border-primary/50 shadow-xl">
        <span className="absolute inset-0 rounded-full border border-primary/30 animate-ping opacity-30 pointer-events-none" />
        <div className="w-6 h-6 rounded-full bg-primary/15 text-primary flex items-center justify-center mb-1">
          <Layers size={13} className="animate-pulse" />
        </div>
        <span className="font-semibold text-xs sm:text-sm text-text-main">Codesolver<span className="text-blue-400">Tech</span></span>
        {/* <span className="font-mono text-[10px] text-primary font-semibold">studio</span> */}
      </div>
    </>
  );
}
