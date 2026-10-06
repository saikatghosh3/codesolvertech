import { FolderKanban, CheckCircle2, Clock, Star } from "lucide-react";

interface DashboardStatsCardsProps {
  totalCount: number;
  publishedCount: number;
  draftCount: number;
  featuredCount: number;
  isDbConnected: boolean;
}

export default function DashboardStatsCards({
  totalCount,
  publishedCount,
  draftCount,
  featuredCount,
  isDbConnected,
}: DashboardStatsCardsProps) {
  // Real mathematical ratios computed from database data
  const publishedRatio = totalCount > 0 ? Math.round((publishedCount / totalCount) * 100) : 0;
  const draftRatio = totalCount > 0 ? Math.round((draftCount / totalCount) * 100) : 0;
  const featuredRatio = totalCount > 0 ? Math.round((featuredCount / totalCount) * 100) : 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {/* 1. Total Projects Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#080c17] border border-primary/30 dark:border-primary/30 shadow-[0_0_20px_rgba(0,229,255,0.06)] hover:border-primary/60 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              TOTAL PROJECTS
            </span>
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <FolderKanban size={16} />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-text-main">
            {totalCount}
          </div>
          <span className="text-[11px] font-medium text-text-muted mt-1 block">
            {isDbConnected ? "Connected to MySQL Database" : "Database Standby"}
          </span>
        </div>

        {/* Dynamic Multi-Segment Progress Bar */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/[0.04] space-y-2">
          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/5 overflow-hidden flex">
            <div
              className="h-full bg-primary transition-all duration-700"
              style={{ width: `${publishedRatio}%` }}
              title={`Published: ${publishedRatio}%`}
            />
            <div
              className="h-full bg-amber-500 transition-all duration-700"
              style={{ width: `${draftRatio}%` }}
              title={`Drafts: ${draftRatio}%`}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {publishedCount} Live
            </span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
              {draftCount} Drafts
            </span>
          </div>
        </div>
      </div>

      {/* 2. Published Live Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#080c17] border border-emerald-500/30 dark:border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.06)] hover:border-emerald-500/60 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              PUBLISHED LIVE
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
              <CheckCircle2 size={16} />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-text-main">
            {publishedCount}
          </div>
          <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 mt-1 block">
            Publicly Visible
          </span>
        </div>

        {/* Dynamic Percentage Bar */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/[0.04] space-y-2">
          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/5 overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full transition-all duration-700 shadow-[0_0_8px_rgba(16,185,129,0.5)]"
              style={{ width: `${Math.max(5, publishedRatio)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
            <span>Production Share</span>
            <span className="font-bold">{publishedRatio}%</span>
          </div>
        </div>
      </div>

      {/* 3. Drafts / Builds Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#080c17] border border-amber-500/30 dark:border-amber-500/30 shadow-[0_0_20px_rgba(245,158,11,0.06)] hover:border-amber-500/60 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              DRAFTS / BUILDS
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-500 flex items-center justify-center">
              <Clock size={16} />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-text-main">
            {draftCount}
          </div>
          <span className="text-[11px] font-medium text-amber-600 dark:text-amber-400 mt-1 block">
            Private Work In Progress
          </span>
        </div>

        {/* Dynamic Percentage Bar */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/[0.04] space-y-2">
          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/5 overflow-hidden">
            <div
              className="h-full bg-amber-500 rounded-full transition-all duration-700 shadow-[0_0_8px_rgba(245,158,11,0.5)]"
              style={{ width: `${Math.max(draftCount > 0 ? 5 : 0, draftRatio)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-amber-600 dark:text-amber-400">
            <span>In Pipeline</span>
            <span className="font-bold">{draftRatio}%</span>
          </div>
        </div>
      </div>

      {/* 4. Featured Spotlights Card */}
      <div className="p-5 rounded-2xl bg-white dark:bg-[#080c17] border border-cyan-400/30 dark:border-primary/30 shadow-[0_0_20px_rgba(0,229,255,0.06)] hover:border-primary/60 transition-all flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              FEATURED SPOTLIGHTS
            </span>
            <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
              <Star size={16} />
            </div>
          </div>
          <div className="text-3xl sm:text-4xl font-extrabold text-text-main">
            {featuredCount}
          </div>
          <span className="text-[11px] font-medium text-cyan-600 dark:text-primary mt-1 block">
            Highlighted On Showcase
          </span>
        </div>

        {/* Dynamic Percentage Bar */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-white/[0.04] space-y-2">
          <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-white/5 overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-700 shadow-[0_0_8px_rgba(0,229,255,0.5)]"
              style={{ width: `${Math.max(featuredCount > 0 ? 5 : 0, featuredRatio)}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-mono text-cyan-600 dark:text-primary">
            <span>Showcase Share</span>
            <span className="font-bold">{featuredRatio}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
