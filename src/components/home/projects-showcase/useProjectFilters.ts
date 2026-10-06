"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, type Project, type ProjectCategory } from "./projects-data";

const COLLAPSED_LIMIT = 3;

export type ProjectStatus = "completed" | "in-progress";

/**
 * Owns all showcase filter state and derives everything the UI renders.
 *
 * `visibleProjects` is memoized on the inputs that actually affect it, so
 * toggling the expand button or switching tabs does not re-filter the
 * whole list. Counts come back pre-computed because the tab bar and the
 * category chips both need them.
 */
export function useProjectFilters(projects: Project[]) {
  const [activeTab, setActiveTab] = useState<ProjectStatus>("completed");
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [isExpanded, setIsExpanded] = useState(false);

  const statusCounts = useMemo(() => {
    // Single pass: two separate filters walked the list twice and allocated
    // an intermediate array each time.
    const counts = { "in-progress": 0, completed: 0 };
    for (const project of projects) counts[project.status] += 1;
    return counts;
  }, [projects]);

  const statusFiltered = useMemo(
    () => projects.filter((p) => p.status === activeTab),
    [projects, activeTab]
  );

  /* Category counts are scoped to the active status tab, so the chip
     counts always agree with the list the user is looking at. */
  const categoryCounts = useMemo(() => {
    const counts = new Map<ProjectCategory, number>();
    for (const project of statusFiltered) {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
    }
    return counts;
  }, [statusFiltered]);

  const currentList = useMemo(
    () =>
      selectedCategory === "All"
        ? statusFiltered
        : statusFiltered.filter((p) => p.category === selectedCategory),
    [statusFiltered, selectedCategory]
  );

  const visibleProjects = useMemo(
    () => (isExpanded ? currentList : currentList.slice(0, COLLAPSED_LIMIT)),
    [currentList, isExpanded]
  );

  const hasMore = currentList.length > COLLAPSED_LIMIT;
  const activeStatusTotal = statusFiltered.length;

  function selectTab(tab: ProjectStatus) {
    setActiveTab(tab);
    setIsExpanded(false);
  }

  function selectCategory(category: ProjectCategory) {
    setSelectedCategory(category);
    setIsExpanded(false);
  }

  return {
    activeTab,
    selectedCategory,
    isExpanded,
    visibleProjects,
    totalCount: currentList.length,
    hasMore,
    activeStatusTotal,
    statusCounts,
    categoryCounts,
    selectTab,
    selectCategory,
    toggleExpanded: () => setIsExpanded((prev) => !prev),
    isCategoryVisible: (category: ProjectCategory) =>
      category === "All" || (categoryCounts.get(category) ?? 0) > 0,
  };
}

export { COLLAPSED_LIMIT, CATEGORIES };
