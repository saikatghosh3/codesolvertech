import type { OrbitRing as OrbitRingData } from "./hero-data";
import { getIconAngle, getSpinNames } from "./orbit-geometry";
import OrbitTechIcon from "./OrbitTechIcon";

/**
 * One orbit ring plus its evenly distributed icons. The ring's rotation is
 * a single CSS animation on the ring itself; each icon then counter-rotates
 * so the artwork never appears upside down.
 */
export default function OrbitRing({ ring }: { ring: OrbitRingData }) {
  const { ring: ringAnimation, icon: iconAnimation } = getSpinNames(ring.reverse);

  return (
    <div
      className="absolute rounded-full border border-black/[0.08] dark:border-white/10 pointer-events-none"
      style={{
        width: `${ring.sizePercent}%`,
        height: `${ring.sizePercent}%`,
        animation: `${ringAnimation} ${ring.duration}s linear infinite`,
        willChange: "transform",
      }}
    >
      {ring.icons.map((icon, index) => (
        <OrbitTechIcon
          key={icon.name}
          icon={icon}
          angle={getIconAngle(index, ring.icons.length)}
          iconAnimation={iconAnimation}
          duration={ring.duration}
        />
      ))}
    </div>
  );
}
