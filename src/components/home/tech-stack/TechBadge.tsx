import { memo } from "react";
import type { TechItem } from "./tech-data";

/* Shared between the mobile spotlight card and the desktop detail panel.
   `className` is passed whole by each caller because the two sizes differ:
   the mobile badge is larger and keeps its shadow. */
const TechBadge = memo(function TechBadge({
  tech,
  className,
}: {
  tech: TechItem;
  className: string;
}) {
  return (
    <div
      className={className}
      style={{
        backgroundColor: `${tech.color}15`,
        borderColor: `${tech.color}50`,
      }}
    >
      {tech.icon}
    </div>
  );
});

export default TechBadge;
