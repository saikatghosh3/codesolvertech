"use client";

import { PRICING_CARDS } from "./pricing-view-model";
import PricingCard from "./PricingCard";

/**
 * Client island for the tier grid — the only reason this section needs the
 * browser is the staggered scroll-reveal on each card.
 */
export default function PricingCards() {
  return (
    <>
      {PRICING_CARDS.map((tier, index) => (
        <PricingCard key={tier.id} tier={tier} index={index} />
      ))}
    </>
  );
}
