import type { LucideIcon } from "lucide-react";
import { Lightbulb, PenTool, Code2, Rocket } from "lucide-react";
import type { ExpertiseCard } from "./expertise-data";

/* Keyed by iconName rather than array position, so a card added or reordered
   in the data can never pick up the wrong icon. */
export const EXPERTISE_ICONS: Record<ExpertiseCard["iconName"], LucideIcon> = {
  Lightbulb,
  PenTool,
  Code2,
  Rocket,
};
