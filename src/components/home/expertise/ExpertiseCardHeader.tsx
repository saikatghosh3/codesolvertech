import type { LucideIcon } from "lucide-react";
import PhaseBadge from "./PhaseBadge";

/**
 * Card header: the accent-tinted icon tile and the phase pill. The tile's
 * colour comes from inline custom properties, so the four phases can each
 * carry their own accent without a combinatorial set of Tailwind classes.
 */
export default function ExpertiseCardHeader({
  Icon,
  accentColor,
  phase,
}: {
  Icon: LucideIcon;
  accentColor: string;
  phase: number;
}) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div
        className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center border transition-transform duration-300 group-hover:scale-105"
        style={{
          backgroundColor: `${accentColor}15`,
          borderColor: `${accentColor}40`,
          color: accentColor,
        }}
      >
        <Icon size={20} />
      </div>

      <PhaseBadge phase={phase} />
    </div>
  );
}
