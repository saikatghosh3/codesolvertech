"use client";

import { Layers, ChevronDown, ChevronUp } from "lucide-react";
import { useProjects } from "./useProjects";
import { useProjectFilters } from "./useProjectFilters";
import ProjectFilters from "./ProjectFilters";
import ProjectCard from "./ProjectCard";
import ProjectsGridSkeleton from "./ProjectsGridSkeleton";
import type { Project } from "./projects-data";

function EmptyState({ activeTab }: { activeTab: "completed" | "in-progress" }) {
  const isActive = activeTab === "in-progress";

  return (
    <div className="col-span-full py-16 px-6 rounded-3xl bg-slate-50/50 dark:bg-white/[0.02] border border-dashed border-slate-200 dark:border-white/10 text-center flex flex-col items-center justify-center max-w-lg mx-auto">
      <Layers size={24} className="text-primary mb-3" />
      <h3 className="text-base font-bold text-text-main mb-1">
        {isActive ? "No Active Builds Right Now" : "No Completed Products Found"}
      </h3>
      <p className="text-xs text-text-muted leading-relaxed">
        {isActive
          ? "Currently, no client projects are in active development. When new projects start, live sprint telemetry will appear here!"
          : "No completed production releases available under this filter yet."}
      </p>
    </div>
  );
}

/**
 * Client island for the showcase grid. The section shell around it stays
 * on the server, so only the filters, grid and copy affordances ship JS.
 */
export default function ProjectsBrowser({ initialProjects }: { initialProjects?: Project[] }) {
  const { projects, isLoading } = useProjects(initialProjects);
  const {
    activeTab,
    selectedCategory,
    isExpanded,
    visibleProjects,
    totalCount,
    hasMore,
    activeStatusTotal,
    statusCounts,
    categoryCounts,
    selectTab,
    selectCategory,
    toggleExpanded,
    isCategoryVisible,
  } = useProjectFilters(projects);

  return (
    <>
      <ProjectFilters
        activeTab={activeTab}
        selectedCategory={selectedCategory}
        statusCounts={statusCounts}
        categoryCounts={categoryCounts}
        activeStatusTotal={activeStatusTotal}
        onSelectTab={selectTab}
        onSelectCategory={selectCategory}
        isCategoryVisible={isCategoryVisible}
      />

      {isLoading ? (
        <ProjectsGridSkeleton />
      ) : (
        <div className="mt-8 grid min-h-[400px] grid-cols-1 gap-6 md:mt-10 md:grid-cols-2 md:items-stretch xl:grid-cols-3">
          {totalCount === 0 ? (
            <EmptyState activeTab={activeTab} />
          ) : (
            visibleProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))
          )}
        </div>
      )}

      {!isLoading && hasMore && (
        <div className="text-center mt-12 sm:mt-16">
          <button
            type="button"
            onClick={toggleExpanded}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-primary/30 hover:border-primary bg-white/80 dark:bg-slate-900/60 backdrop-blur-md text-text-main hover:text-primary text-xs sm:text-sm font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer select-none"
          >
            <span>{isExpanded ? "Show Less" : `Explore More (${totalCount - 3} remaining)`}</span>
            {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
        </div>
      )}
    </>
  );
}
