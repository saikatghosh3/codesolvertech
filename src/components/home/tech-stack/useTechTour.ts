import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { TECHNOLOGIES, type TechItem } from "./tech-data";
import { BY_ID, FIRST_OF_TAB, TOUR_INTERVAL_MS } from "./orbit-geometry";

/* Both layouts stay in the DOM (CSS toggles them), so this flag only
   decides which one runs its enter/exit animation. The server snapshot
   matches the first client render, so there is no hydration mismatch. */
const MOBILE_QUERY = "(max-width: 767px)";

function subscribeToViewport(cb: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

const readIsMobile = () => window.matchMedia(MOBILE_QUERY).matches;
const serverIsMobile = () => true;

/* Owns the entire tour state machine: which tab is active, what the user
   has explicitly selected, and the rotating auto-tour index. Every setter
   below is stable, so the memoized views below it only re-render when the
   value they display actually changes. */
export function useTechTour() {
  const [activeTab, setActiveTab] = useState<TechItem["category"]>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [tourIndex, setTourIndex] = useState(0);
  const tourContainerRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const isMobile = useSyncExternalStore(subscribeToViewport, readIsMobile, serverIsMobile);

  useEffect(() => {
    const container = tourContainerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsNearViewport(entry.isIntersecting),
      { rootMargin: "120px 0px" }
    );
    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  /* Keep the auto-tour idle offscreen and while the user has a selection. */
  useEffect(() => {
    if (!isNearViewport || selectedId) return;

    const timer = setInterval(() => {
      setTourIndex((prev) => (prev + 1) % TECHNOLOGIES.length);
    }, TOUR_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [isNearViewport, selectedId]);

  const activeTech = (selectedId ? BY_ID[selectedId] : undefined) ?? TECHNOLOGIES[tourIndex];

  const filteredTechs = useMemo(
    () => TECHNOLOGIES.filter((t) => activeTab === "all" || t.category === activeTab),
    [activeTab]
  );

  const handleTabSelect = useCallback((id: TechItem["category"]) => {
    setActiveTab(id);
    setSelectedId(FIRST_OF_TAB[id]);
  }, []);

  const selectTech = useCallback((id: string) => setSelectedId(id), []);
  const clearSelection = useCallback(() => setSelectedId(null), []);

  return {
    tourContainerRef,
    activeTab,
    activeTech,
    filteredTechs,
    isMobile,
    handleTabSelect,
    selectTech,
    clearSelection,
  };
}
