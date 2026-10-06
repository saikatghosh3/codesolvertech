import { EXPERTISE_CARDS } from "./expertise-data";
import { CARD_TRACK_CLASS } from "./expertise-layout";
import ExpertiseCard from "./ExpertiseCard";

/**
 * The phase track: a CSS snap carousel on phones, a 2/4-column grid from
 * `sm` up. One server-rendered element covers both breakpoints, so the
 * section never has to measure the viewport or re-render on resize.
 */
export default function ExpertiseCardGrid() {
  return (
    <div className={CARD_TRACK_CLASS}>
      {EXPERTISE_CARDS.map((card, index) => (
        <ExpertiseCard key={card.id} card={card} index={index} />
      ))}
    </div>
  );
}
