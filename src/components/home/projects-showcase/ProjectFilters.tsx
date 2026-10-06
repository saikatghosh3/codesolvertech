"use client";

import { memo } from "react";
import { CATEGORIES, type ProjectCategory } from "./projects-data";
import type { ProjectStatus } from "./useProjectFilters";

const TABS: { id: ProjectStatus; label: string; dot: string }[] = [
  { id: "in-progress", label: "Active Builds", dot: "bg-cyan-300 animate-pulse" },
  { id: "completed", label: "Completed Products", dot: "bg-white" },
];

const TAB_BASE =
  "flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer";
const TAB_ACTIVE = "bg-primary text-white shadow-md shadow-primary/20";
const TAB_IDLE = "text-slate-600 dark:text-slate-400 hover:text-text-main";

/** Status tabs and category chips. Select-noned because the labels are
    controls, not prose. */
const ProjectFilters = memo(function ProjectFilters({
  activeTab,
  selectedCategory,
  statusCounts,
  categoryCounts,
  activeStatusTotal,
  onSelectTab,
  onSelectCategory,
  isCategoryVisible,
}: {
  activeTab: ProjectStatus;
  selectedCategory: ProjectCategory;
  statusCounts: Record<ProjectStatus, number>;
  categoryCounts: Map<ProjectCategory, number>;
  activeStatusTotal: number;
  onSelectTab: (tab: ProjectStatus) => void;
  onSelectCategory: (category: ProjectCategory) => void;
  isCategoryVisible: (category: ProjectCategory) => boolean;
}) {
  return (
    <>
      <div className="mx-auto flex w-fit items-center p-1.5 rounded-2xl bg-slate-100/90 dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/10 backdrop-blur-xl mt-8 shadow-inner">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelectTab(tab.id)}
              className={`${TAB_BASE} select-none ${isActive ? TAB_ACTIVE : TAB_IDLE}`}
            >
              <span className={`w-2 h-2 rounded-full ${tab.dot}`} />
              <span>{tab.label}</span>
              <span className="px-1.5 py-0.5 text-[10px] rounded bg-black/20 text-white font-bold">
                {statusCounts[tab.id]}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mt-5">
        {CATEGORIES.map((cat) => {
          if (!isCategoryVisible(cat)) return null;

          const count = cat === "All" ? activeStatusTotal : (categoryCounts.get(cat) ?? 0);
          const isSelected = selectedCategory === cat;

          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelectCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer select-none ${
                isSelected
                  ? "bg-primary/15 text-primary border border-primary/30 shadow-xs"
                  : "bg-slate-100/70 hover:bg-slate-200/70 text-slate-600 dark:bg-white/[0.03] dark:hover:bg-white/[0.06] dark:text-slate-400 border border-transparent"
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>
    </>
  );
});

export default ProjectFilters;
