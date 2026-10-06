import { memo } from "react";
import { motion } from "framer-motion";
import type { TechItem } from "./tech-data";

const OrbitNode = memo(function OrbitNode({
  tech,
  isActive,
  isDimmed,
  left,
  top,
  floatDuration,
  floatOffset,
  onSelect,
}: {
  tech: TechItem;
  isActive: boolean;
  isDimmed: boolean;
  left: string;
  top: string;
  floatDuration: number;
  floatOffset: number;
  onSelect: (id: string) => void;
}) {
  const select = () => onSelect(tech.id);

  return (
    <motion.div
      onMouseEnter={select}
      onClick={select}
      animate={{ y: [0, floatOffset, 0] }}
      transition={{ duration: floatDuration, repeat: Infinity, ease: "easeInOut" }}
      className={`absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer select-none transition-opacity ${
        isDimmed ? "opacity-20 pointer-events-none" : "opacity-100"
      }`}
      style={{ left, top }}
    >
      <div
        className={`w-11 sm:w-14 h-11 sm:h-14 rounded-full flex items-center justify-center transition-all ${
          isActive ? "scale-110 shadow-lg" : "hover:scale-105"
        }`}
        style={{ boxShadow: isActive ? `0 0 20px ${tech.glowColor}` : undefined }}
      >
        <div
          className={`w-full h-full rounded-full flex items-center justify-center border shadow-xs ${
            isActive
              ? "bg-primary/10 border-primary"
              : "bg-white dark:bg-[#090e1a] border-slate-200 dark:border-white/10"
          }`}
        >
          {tech.icon}
        </div>
        <span className="absolute -top-1 -right-1 px-1 rounded text-[8px] font-mono border bg-white dark:bg-[#090e1a] border-slate-200 dark:border-white/10 text-text-muted">
          {tech.version}
        </span>
      </div>
      <div className="text-center mt-1">
        <span
          className={`text-[10px] sm:text-xs font-mono font-medium ${
            isActive ? "text-primary font-bold" : "text-text-muted"
          }`}
        >
          {tech.shortLabel}
        </span>
      </div>
    </motion.div>
  );
});

export default OrbitNode;
