import { memo, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { TechItem } from "./tech-data";
import { ORBITS } from "./orbit-geometry";
import TechBadge from "./TechBadge";
import OrbitNode from "./OrbitNode";

const Connector = memo(function Connector({
  path,
  tech,
  isActive,
  isDimmed,
  motionDelay,
}: {
  path: string;
  tech: TechItem;
  isActive: boolean;
  isDimmed: boolean;
  motionDelay: string;
}) {
  return (
    <g opacity={isDimmed ? 0.12 : 1} className="transition-opacity duration-300">
      <path
        d={path}
        fill="none"
        stroke={tech.color}
        strokeWidth={isActive ? "2.5" : "1.5"}
        strokeDasharray="5 7"
        strokeOpacity={isActive ? 1 : 0.4}
      />
      <circle r={isActive ? "4" : "3"} fill={tech.color} opacity={isDimmed ? 0 : 0.9}>
        <animateMotion
          path={path}
          dur={isActive ? "1.6s" : "3s"}
          repeatCount="indefinite"
          begin={motionDelay}
        />
      </circle>
    </g>
  );
});

const DetailPanel = memo(function DetailPanel({ tech }: { tech: TechItem }) {
  return (
    <div className="flex items-center gap-3.5 w-full md:w-auto">
      <TechBadge
        tech={tech}
        className="w-11 h-11 rounded-xl flex items-center justify-center border shrink-0"
      />

      <div>
        <div className="flex flex-wrap items-center gap-2 mb-0.5">
          <h4 className="font-bold text-sm sm:text-base text-text-main">{tech.name}</h4>
          <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
            {tech.role}
          </span>
          <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-primary/20 text-primary">
            {tech.metric}
          </span>
        </div>
        <p className="text-xs text-text-muted max-w-2xl">
          {tech.desc}{" "}
          <span className="text-primary font-medium">{tech.whyWeUse}</span>
        </p>
      </div>
    </div>
  );
});

/* Desktop / tablet view (>= 768px). `staticLayer` arrives as an already
   server-rendered element, so the orbit chrome costs no client JS. */
export default function DesktopOrbit({
  activeTab,
  activeTech,
  staticLayer,
  onSelect,
  onClearSelection,
}: {
  activeTab: TechItem["category"];
  activeTech: TechItem;
  staticLayer: ReactNode;
  onSelect: (id: string) => void;
  onClearSelection: () => void;
}) {
  const isDimmed = (tech: TechItem) => activeTab !== "all" && activeTab !== tech.category;

  return (
    <div className="hidden md:block" onMouseLeave={onClearSelection}>
      <div className="relative w-full aspect-1060/520 flex items-center justify-center">
        {staticLayer}

        <svg
          viewBox="0 0 1060 520"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          {ORBITS.map((orbit) => (
            <Connector
              key={orbit.tech.id}
              path={orbit.path}
              tech={orbit.tech}
              motionDelay={orbit.motionDelay}
              isActive={activeTech.id === orbit.tech.id}
              isDimmed={isDimmed(orbit.tech)}
            />
          ))}
        </svg>

        {ORBITS.map((orbit) => (
          <OrbitNode
            key={orbit.tech.id}
            tech={orbit.tech}
            left={orbit.left}
            top={orbit.top}
            floatDuration={orbit.floatDuration}
            floatOffset={orbit.floatOffset}
            isActive={activeTech.id === orbit.tech.id}
            isDimmed={isDimmed(orbit.tech)}
            onSelect={onSelect}
          />
        ))}
      </div>

      <div className="mt-4 pt-3 border-t border-black/10 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-3 bg-slate-50/70 dark:bg-white/1.5 -mx-4 sm:-mx-7 -mb-4 sm:-mb-7 p-4 sm:p-5 rounded-b-[29px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTech.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
          >
            <DetailPanel tech={activeTech} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
