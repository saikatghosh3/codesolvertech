import { ORBIT_RINGS } from "./hero-orbit-data";
import HeroRadarCore from "./HeroRadarCore";
import OrbitRing from "./OrbitRing";

/**
 * Right column: the orbiting tech radar.
 *
 * Every animation is a GPU-accelerated CSS keyframe declared in
 * globals.css, so the whole radar renders on the server and ships no
 * client JavaScript at all.
 */
export default function HeroRadar() {
  return (
    <div className="w-full flex items-center justify-center">
      <div className="relative w-full aspect-square max-w-[260px] sm:max-w-[400px] lg:max-w-[560px] mx-auto flex items-center justify-center my-0 sm:my-6 lg:my-0">
        <HeroRadarCore />

        {ORBIT_RINGS.map((ring, index) => (
          <OrbitRing key={`ring-${index}`} ring={ring} />
        ))}
      </div>
    </div>
  );
}
