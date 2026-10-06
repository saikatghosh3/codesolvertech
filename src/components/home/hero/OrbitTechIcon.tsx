import Image from "next/image";

import type { TechIcon } from "./hero-data";
import { getIconBoxSize } from "./orbit-geometry";

/**
 * Every icon in `public/images/tech-icons` ships the same `0 0 24 24` viewBox,
 * so one intrinsic size is correct for all of them. It only sets the aspect
 * ratio (guarding against layout shift); the real rendered size comes from the
 * percentage class below, which is what keeps the glyph proportional inside the
 * viewport-clamped orbit chip.
 */
const ICON_INTRINSIC_SIZE = 64;

/**
 * One orbiting glyph. Three nested wrappers do the work: the outer one
 * positions the glyph on the ring, the middle one cancels the ring rotation,
 * and the inner one spins it the other way so the glyph stays upright while
 * still travelling around the orbit. All three are GPU transforms — no JS.
 */
export default function OrbitTechIcon({
  icon,
  angle,
  iconAnimation,
  duration,
}: {
  icon: TechIcon;
  angle: number;
  iconAnimation: string;
  duration: number;
}) {
  const box = getIconBoxSize(icon);

  return (
    <div
      className="absolute w-full h-full pointer-events-none"
      style={{ transform: `rotate(${angle}deg)` }}
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-auto">
        <div style={{ transform: `rotate(${-angle}deg)` }}>
          <div
            style={{
              animation: `${iconAnimation} ${duration}s linear infinite`,
              willChange: "transform",
            }}
          >
            <div
              className="flex items-center justify-center bg-white dark:bg-[#0c1017] rounded-full shadow-xs sm:shadow-md hover:shadow-xl border border-slate-200 dark:border-white/10 hover:scale-110 hover:border-primary transition-all cursor-pointer p-1 sm:p-2"
              style={{ width: box.width, height: box.height }}
              title={icon.name}
            >
              {/*
                `unoptimized` is deliberate and matches the Next.js SVG
                guidance: the optimiser refuses SVG unless
                `dangerouslyAllowSVG` is on (a security risk, since SVG is an
                active document format), and vector art needs no resizing or
                format conversion. `Image` still buys us intrinsic dimensions,
                async decoding, lazy-load plumbing and no layout shift, while
                the file is served straight from the CDN-cached `/public` path.
                `eager` is right because the hero is above the fold and these
                glyphs are visible on first paint.
              */}
              <Image
                src={icon.url}
                alt={icon.name}
                width={ICON_INTRINSIC_SIZE}
                height={ICON_INTRINSIC_SIZE}
                unoptimized
                loading="eager"
                draggable={false}
                className={`w-[52%] h-[52%] object-contain opacity-95 transition-opacity ${
                  icon.isMonochrome ? "dark:invert" : ""
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
