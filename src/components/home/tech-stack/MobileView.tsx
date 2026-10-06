import { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { TechItem } from "./tech-data";
import TechBadge from "./TechBadge";

const SpotlightCard = memo(function SpotlightCard({ tech }: { tech: TechItem }) {
  return (
    <div className="rounded-xl p-4 bg-slate-50 dark:bg-white/[0.03] border border-black/10 dark:border-white/10 relative overflow-hidden">
      <div
        className="absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl opacity-30 pointer-events-none"
        style={{ backgroundColor: tech.color }}
      />

      <div className="flex items-start gap-3.5 mb-3">
        <TechBadge
          tech={tech}
          className="w-12 h-12 rounded-xl flex items-center justify-center border shrink-0 shadow-md"
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1 mb-1">
            <h3 className="font-bold text-base text-text-main truncate">{tech.name}</h3>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded border border-primary/20 bg-primary/10 text-primary shrink-0">
              {tech.version}
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
              {tech.role}
            </span>
            <span
              className="text-[10px] font-mono px-2 py-0.5 rounded border"
              style={{
                color: tech.color,
                borderColor: `${tech.color}40`,
                backgroundColor: `${tech.color}10`,
              }}
            >
              {tech.metric}
            </span>
          </div>
        </div>
      </div>

      <p className="text-xs text-text-muted leading-relaxed">
        {tech.desc}{" "}
        <span className="text-primary font-medium">{tech.whyWeUse}</span>
      </p>
    </div>
  );
});

const DockButton = memo(function DockButton({
  tech,
  isActive,
  onSelect,
}: {
  tech: TechItem;
  isActive: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <button
      onClick={() => onSelect(tech.id)}
      className={`flex flex-col items-center justify-center p-2 rounded-xl transition-colors duration-200 border cursor-pointer select-none ${
        isActive
          ? "bg-primary/10"
          : "bg-slate-50/80 dark:bg-white/[0.02] border-black/5 dark:border-white/10 hover:border-primary/30"
      }`}
      style={{
        borderColor: isActive ? tech.color : undefined,
        boxShadow: isActive ? `0 0 14px ${tech.glowColor}` : undefined,
      }}
    >
      <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-1">{tech.icon}</div>
      <span
        className={`text-[9px] font-mono font-medium truncate w-full text-center ${
          isActive ? "text-primary font-bold" : "text-text-muted"
        }`}
      >
        {tech.shortLabel}
      </span>
    </button>
  );
});

/* Touch-optimized mobile view (< 768px). The enter/exit animation is
   mounted only on a real mobile viewport: the static snapshot path
   renders the same card with no transition, which keeps the desktop
   branch from paying for it. */
export default function MobileView({
  activeTech,
  filteredTechs,
  isMobile,
  onSelect,
}: {
  activeTech: TechItem;
  filteredTechs: TechItem[];
  isMobile: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="block md:hidden">
      {isMobile ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTech.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mb-4"
          >
            <SpotlightCard tech={activeTech} />
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="mb-4">
          <SpotlightCard tech={activeTech} />
        </div>
      )}

      <div className="pt-1">
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-[11px] font-mono text-text-muted">Tap to inspect engine:</span>
          <span className="text-[11px] font-mono text-primary font-medium">
            {filteredTechs.length} available
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {filteredTechs.map((tech) => (
            <DockButton
              key={tech.id}
              tech={tech}
              isActive={activeTech.id === tech.id}
              onSelect={onSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
