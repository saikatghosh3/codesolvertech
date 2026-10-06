"use client";

import { useState } from "react";
import { Database, CheckCircle2, Clock, Sparkles } from "lucide-react";

export interface CategoryStat {
  category: string;
  count: number;
  percentage: number;
}

interface DashboardActivityAnalyticsProps {
  totalCount: number;
  publishedCount: number;
  draftCount: number;
  activeBuildsCount: number;
  completedBuildsCount: number;
  categories: CategoryStat[];
  isDbConnected: boolean;
}

const PALETTE = [
  "#00e5ff", // Brand Electric Cyan (Primary)
  "#10b981", // Emerald
  "#f59e0b", // Amber
  "#8b5cf6", // Purple
  "#3b82f6", // Blue
  "#ec4899", // Rose
  "#14b8a6", // Teal
  "#6366f1", // Indigo
];

const RADIUS = 54;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS; // ~339.292

export default function DashboardActivityAnalytics({
  totalCount,
  publishedCount,
  activeBuildsCount,
  completedBuildsCount,
  categories,
  isDbConnected,
}: DashboardActivityAnalyticsProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  // Compute 100% dynamic Doughnut Chart segments from database category statistics (pure and immutable)
  const segments = categories.map((cat, idx) => {
    const priorCount = categories.slice(0, idx).reduce((sum, c) => sum + c.count, 0);
    const priorPercent = totalCount > 0 ? (priorCount / totalCount) * 100 : 0;
    const percent = totalCount > 0 ? (cat.count / totalCount) * 100 : 0;
    const segmentLength = (percent / 100) * CIRCUMFERENCE;
    // Small 3px visual gap between segments if multiple categories exist
    const gap = categories.length > 1 && cat.count > 0 ? 3 : 0;
    const strokeDasharray = `${Math.max(0, segmentLength - gap)} ${CIRCUMFERENCE}`;
    const strokeDashoffset = -((priorPercent / 100) * CIRCUMFERENCE);
    const color = PALETTE[idx % PALETTE.length];

    return {
      ...cat,
      color,
      strokeDasharray,
      strokeDashoffset,
    };
  });

  const activeCategory = segments.find((s) => s.category === hoveredCategory);

  return (
    <div className="rounded-2xl bg-white dark:bg-[#080c17] border border-slate-200/90 dark:border-white/[0.08] shadow-sm p-6 flex flex-col justify-between h-full space-y-6">
      {/* 1. Dynamic Doughnut Chart */}
      <div className="space-y-4">
        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold block text-center">
          Portfolio by Category
        </span>

        {/* Circular Doughnut Canvas */}
        <div className="relative flex items-center justify-center my-2">
          <svg viewBox="0 0 160 160" className="w-40 h-40 sm:w-44 sm:h-44">
            {/* Background Track Circle */}
            <circle
              cx="80"
              cy="80"
              r={RADIUS}
              fill="transparent"
              stroke="currentColor"
              className="text-slate-100 dark:text-white/[0.05]"
              strokeWidth="14"
            />

            {/* Dynamic Slices (Rotated -90deg so 12 o'clock is starting point) */}
            <g transform="rotate(-90 80 80)">
              {segments.map((seg, idx) => {
                const isHovered = hoveredCategory === seg.category;
                return (
                  <circle
                    key={idx}
                    cx="80"
                    cy="80"
                    r={RADIUS}
                    fill="transparent"
                    stroke={seg.color}
                    strokeWidth={isHovered ? 17 : 14}
                    strokeDasharray={seg.strokeDasharray}
                    strokeDashoffset={seg.strokeDashoffset}
                    strokeLinecap={categories.length === 1 ? "round" : "butt"}
                    className="transition-all duration-300 cursor-pointer"
                    style={{
                      opacity: hoveredCategory && !isHovered ? 0.35 : 1,
                      filter: isHovered ? `drop-shadow(0 0 8px ${seg.color})` : "none",
                    }}
                    onMouseEnter={() => setHoveredCategory(seg.category)}
                    onMouseLeave={() => setHoveredCategory(null)}
                  />
                );
              })}
            </g>
          </svg>

          {/* Central Metric Value & Label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center px-4">
            <span className="text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight font-mono transition-all">
              {activeCategory ? activeCategory.count : totalCount}
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted truncate max-w-[110px] block transition-all">
              {activeCategory ? activeCategory.category : "Total Projects"}
            </span>
            <span className="text-[9px] font-mono text-primary font-semibold mt-0.5">
              {activeCategory
                ? `${activeCategory.percentage}% of portfolio`
                : `${categories.length} ${categories.length === 1 ? "Category" : "Categories"}`}
            </span>
          </div>
        </div>

        {/* Interactive Category Legend */}
        {categories.length === 0 ? (
          <p className="text-xs text-text-muted italic text-center py-2">
            No projects categorized yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {segments.map((seg, idx) => (
              <div
                key={idx}
                onMouseEnter={() => setHoveredCategory(seg.category)}
                onMouseLeave={() => setHoveredCategory(null)}
                className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${hoveredCategory === seg.category
                    ? "border-primary/50 bg-primary/5 shadow-xs"
                    : "border-slate-100 dark:border-white/[0.05] bg-slate-50/50 dark:bg-white/[0.02] hover:bg-slate-100/70 dark:hover:bg-white/[0.04]"
                  }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0 shadow-xs"
                    style={{ backgroundColor: seg.color }}
                  />
                  <span className="text-xs font-semibold text-text-main truncate">
                    {seg.category}
                  </span>
                </div>
                <div className="text-right shrink-0 font-mono text-[11px]">
                  <span className="font-bold text-text-main">{seg.count}</span>
                  <span className="text-slate-400 text-[10px] ml-1">
                    ({seg.percentage}%)
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 2. Build Lifecycle Progress (100% Dynamic) */}
      <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/60 dark:border-white/5 space-y-2.5">
        <div className="flex items-center justify-between text-xs font-semibold text-text-main">
          <span className="flex items-center gap-1.5">
            <Sparkles size={13} className="text-primary" />
            <span>Project Build Stages</span>
          </span>
          <span className="font-mono text-[11px] text-text-muted">
            {totalCount} Total
          </span>
        </div>

        {/* Dynamic Dual-Segment Progress Bar */}
        <div className="h-2 w-full rounded-full bg-slate-200/60 dark:bg-white/5 overflow-hidden flex">
          <div
            className="h-full bg-emerald-500 transition-all duration-700"
            style={{
              width: `${totalCount > 0 ? (completedBuildsCount / totalCount) * 100 : 0}%`,
            }}
            title={`Completed: ${completedBuildsCount}`}
          />
          <div
            className="h-full bg-amber-500 transition-all duration-700"
            style={{
              width: `${totalCount > 0 ? (activeBuildsCount / totalCount) * 100 : 0}%`,
            }}
            title={`Active Build: ${activeBuildsCount}`}
          />
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between text-[10px] font-mono pt-0.5 text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 size={12} className="text-emerald-500" />
            <span>Completed: {completedBuildsCount}</span>
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={12} className="text-amber-500" />
            <span>Active: {activeBuildsCount}</span>
          </span>
        </div>
      </div>

      {/* 3. Live System Telemetry */}
      <div className="pt-2 border-t border-slate-100 dark:border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-text-muted">
        <div className="flex items-center gap-1.5">
          <Database size={13} className={isDbConnected ? "text-emerald-500" : "text-amber-500"} />
          <span>{isDbConnected ? "MySQL Online" : "DB Offline"}</span>
        </div>
        <span className="text-[10px] text-primary font-semibold">
          {publishedCount} of {totalCount} Published
        </span>
      </div>
    </div>
  );
}
