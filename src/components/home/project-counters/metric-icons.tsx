import type { ReactNode } from "react";
import { Activity, CheckCircle2, ShieldCheck, Zap } from "lucide-react";
type MetricIconName = "Activity" | "CheckCircle2" | "ShieldCheck" | "Zap";

/**
 * Icon lookup keyed by name rather than array position, so a reordered or
 * inserted metric can never pick up the wrong glyph. The nodes are built
 * once at module load.
 */
export const METRIC_ICONS: Record<MetricIconName, ReactNode> = {
  Activity: <Activity size={22} className="sm:w-6 sm:h-6" />,
  CheckCircle2: <CheckCircle2 size={22} className="sm:w-6 sm:h-6" />,
  ShieldCheck: <ShieldCheck size={22} className="sm:w-6 sm:h-6" />,
  Zap: <Zap size={22} className="sm:w-6 sm:h-6" />,
};
