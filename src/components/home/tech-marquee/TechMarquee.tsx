import MarqueeEdgeFades from "./MarqueeEdgeFades";
import MarqueeTrack from "./MarqueeTrack";

/**
 * Server Component. The tech strip is entirely static markup plus a CSS
 * keyframe animation, so nothing about it needs to reach the browser as
 * JavaScript.
 */
export default function TechMarquee() {
  return (
    <div className="w-full py-4 sm:py-5 bg-surface border-y border-border overflow-hidden relative flex items-center select-none">
      <MarqueeEdgeFades />
      <MarqueeTrack />
      <div className="marquee-glow" aria-hidden="true" />
    </div>
  );
}
