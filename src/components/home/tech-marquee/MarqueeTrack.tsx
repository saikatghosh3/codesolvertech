import MarqueeLabel from "./MarqueeLabel";
import { MARQUEE_LOOP } from "./marquee-track-data";

/**
 * The scrolling track. Movement is a single CSS animation on this element
 * (see `animate-marquee` in globals.css), so the list is static markup that
 * the server emits once — no JS measures or drives the scroll.
 *
 * The second copy is a distinct key prefix rather than a repeated index, so
 * React can never collapse the two halves into one DOM node.
 */
export default function MarqueeTrack() {
  return (
    <div className="animate-marquee flex gap-10 sm:gap-14 whitespace-nowrap">
      {MARQUEE_LOOP.map((tech, index) => (
        <MarqueeLabel key={`${index}-${tech.label}`} tech={tech} />
      ))}
    </div>
  );
}
