"use client";

import { memo } from "react";
import { Lock, Copy, Check } from "lucide-react";
import type { Project } from "./projects-data";
import { getProjectLiveHref, getProjectSlug } from "./project-url";

/**
 * Decorative browser chrome above each card preview. The address bar is
 * interactive (click to copy) so it is a real button rather than a div,
 * which also makes it reachable by keyboard.
 */
const BrowserBar = memo(function BrowserBar({
  project,
  isInProgress,
  copied,
  onCopy,
}: {
  project: Project;
  isInProgress: boolean;
  copied: boolean;
  onCopy: () => void;
}) {
  const slug = getProjectSlug(project);
  const liveHref = getProjectLiveHref(project);
  let address = `codesolvertech.com${liveHref}`;
  if (liveHref.startsWith("http")) {
    try {
      address = new URL(liveHref).host;
    } catch {
      address = `codesolvertech.com/projects/${slug}`;
    }
  }

  return (
    <div className="px-4 py-2.5 bg-slate-100/90 dark:bg-[#060a13] border-b border-slate-200 dark:border-white/[0.06] flex items-center justify-between text-xs">
      <div className="flex items-center gap-1.5" aria-hidden>
        <span className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
      </div>

      <button
        type="button"
        onClick={onCopy}
        title="Click to copy project URL"
        className="group/addr flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-white/90 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-[10px] text-slate-500 hover:text-primary hover:border-primary/40 transition-all max-w-[170px] sm:max-w-[220px] truncate cursor-pointer"
      >
        <Lock className="w-2.5 h-2.5 text-primary shrink-0" />
        <span className="truncate">{address}</span>
        {copied ? (
          <Check size={10} className="text-emerald-500 shrink-0 ml-0.5" />
        ) : (
          <Copy size={10} className="text-slate-400 group-hover/addr:text-primary shrink-0 ml-0.5 transition-colors" />
        )}
      </button>

      <span
        className={`px-2 py-0.5 text-[9px] font-semibold rounded-full ${
          isInProgress
            ? "bg-primary/10 text-primary border border-primary/25"
            : "bg-cyan-500/10 text-cyan-500 border border-cyan-500/25"
        }`}
      >
        {isInProgress ? "ACTIVE BUILD" : "COMPLETED"}
      </span>
    </div>
  );
});

export default BrowserBar;
