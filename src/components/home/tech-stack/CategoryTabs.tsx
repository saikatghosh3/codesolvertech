import { memo } from "react";
import { motion } from "framer-motion";
import type { TechItem } from "./tech-data";
import { TABS } from "./orbit-geometry";

const SPRING = { type: "spring" as const, stiffness: 420, damping: 34, mass: 0.7 };

/* `onSelect` is a stable useCallback from useTechTour, so this memo holds
   across the 2.1s tour tick and the tab row only re-renders on real
   tab changes. */
const CategoryTabs = memo(function CategoryTabs({
  activeTab,
  onSelect,
}: {
  activeTab: TechItem["category"];
  onSelect: (id: TechItem["category"]) => void;
}) {
  return (
    <div
      role="tablist"
      className="flex items-center justify-start sm:justify-center gap-2 sm:gap-2.5 my-5 sm:my-6 overflow-x-auto no-scrollbar px-1 py-1 max-w-full"
    >
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(tab.id)}
            className={`relative shrink-0 cursor-pointer select-none whitespace-nowrap rounded-full border border-transparent px-4 sm:px-5 py-2 text-[13px] sm:text-sm font-semibold tracking-tight transition-colors duration-200 ${
              isActive
                ? "text-white dark:text-background"
                : "glass text-text-muted hover:text-primary hover:border-primary/40 dark:hover:border-primary/30"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="tech-tab-pill"
                transition={SPRING}
                className="absolute inset-0 z-0 rounded-full bg-primary"
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
});

export default CategoryTabs;
