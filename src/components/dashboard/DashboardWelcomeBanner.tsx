import Link from "next/link";
import { ShieldCheck, Plus, ExternalLink } from "lucide-react";

export default function DashboardWelcomeBanner() {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/[0.08] shadow-sm relative overflow-hidden">
      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-xs font-mono font-semibold mb-2">
          <ShieldCheck size={14} />
          <span>SESSION ENCRYPTED & ACTIVE</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight">
          CodeSolverTech Dashboard
        </h1>
        <p className="text-xs sm:text-sm text-text-muted mt-1 max-w-xl">
          Manage your company portfolio content, projects, leads, and operational telemetry from
          one centralized control panel.
        </p>
      </div>

      <div className="flex items-center gap-3 relative z-10 shrink-0">
        <Link
          href="/dashboard/projects/new"
          className="group/btn-new relative p-[1.5px] rounded-xl overflow-hidden inline-block transition-transform duration-300 hover:scale-105 active:scale-95 shadow-md shadow-primary/25 select-none"
        >
          <div
            className="absolute -inset-[300%] animate-border-beam-fast pointer-events-none opacity-90 group-hover/btn-new:opacity-100 transition-opacity"
            style={{
              background:
                "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 250deg, #3b82f6 290deg, #ffffff 330deg, #00e5ff 360deg)",
            }}
          />
          <div className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-[10.5px] bg-primary hover:bg-primary-dark text-white text-xs sm:text-sm font-bold transition-colors">
            <Plus size={16} className="hidden sm:inline-block" />
            <span>New Project</span>
          </div>
        </Link>

        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] dark:hover:bg-white/[0.12] text-text-main text-xs sm:text-sm font-semibold transition-colors border border-slate-200/60 dark:border-white/10"
        >
          <span>Live Site</span>
          <ExternalLink size={14} className="hidden sm:inline-block" />
        </Link>
      </div>

      <div className="absolute right-0 top-0 w-80 h-80 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
    </div>
  );
}
