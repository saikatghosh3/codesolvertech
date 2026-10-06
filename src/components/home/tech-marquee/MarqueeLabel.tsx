import Image from "next/image";
import type { MarqueeTech } from "./tech-marquee-data";

/* One tech in the scrolling strip: brand mark plus its name. Static markup
   with a CSS colour transition, rendered on the server, so the strip ships
   no JavaScript and the SVG is fetched once and shared by both halves of the
   loop rather than duplicated per copy. */
export default function MarqueeLabel({ tech }: { tech: MarqueeTech }) {
  return (
    <span className="flex items-center gap-2.5 sm:gap-3 text-lg font-bold text-text-muted/50 hover:text-primary transition-colors cursor-default">
      <Image
        src={tech.icon}
        alt=""
        aria-hidden="true"
        width={26}
        height={26}
        unoptimized
        className={`shrink-0 ${tech.invertDark ? "dark:invert" : ""}`}
      />
      {tech.label}
    </span>
  );
}
