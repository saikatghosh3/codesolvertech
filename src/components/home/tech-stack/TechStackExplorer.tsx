"use client";

import { type ReactNode } from "react";
import CategoryTabs from "./CategoryTabs";
import MobileView from "./MobileView";
import DesktopOrbit from "./DesktopOrbit";
import { useTechTour } from "./useTechTour";

/* This is the single client entry point for the tech-stack explorer.
   Every module below it is pulled into the client graph by this import,
   so none of them need their own "use client" directive. Everything that
   can be static instead lives in StaticOrbitLayer, which is rendered by
   the server shell and passed in as `staticLayer`. */
export default function TechStackExplorer({ staticLayer }: { staticLayer: ReactNode }) {
  const {
    activeTab,
    activeTech,
    filteredTechs,
    isMobile,
    tourContainerRef,
    handleTabSelect,
    selectTech,
    clearSelection,
  } = useTechTour();

  return (
    <>
      <CategoryTabs activeTab={activeTab} onSelect={handleTabSelect} />

      {/* Master Glass Enclosure */}
      <div
        ref={tourContainerRef}
        className="relative p-px rounded-2xl sm:rounded-4xl bg-linear-to-b from-primary/50 via-primary/20 to-primary/30"
      >
        <div className="relative w-full rounded-[15px] sm:rounded-[31px] p-3.5 sm:p-7 overflow-hidden bg-white/95 dark:bg-[#070b16]/95 backdrop-blur-3xl">
          <MobileView
            activeTech={activeTech}
            filteredTechs={filteredTechs}
            isMobile={isMobile}
            onSelect={selectTech}
          />

          <DesktopOrbit
            activeTab={activeTab}
            activeTech={activeTech}
            staticLayer={staticLayer}
            onSelect={selectTech}
            onClearSelection={clearSelection}
          />
        </div>
      </div>
    </>
  );
}
