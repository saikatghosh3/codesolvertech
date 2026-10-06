import { pricingTiers, type PricingTier } from "./pricing-data";
import { CTA_BEAM_TONE } from "./pricing-layout";

/**
 * A pricing tier with every render-time decision already resolved.
 *
 * The accent colour, beam tone and the whole `"popular" | "standard"`
 * branch are computed once at module load instead of inside the card, so
 * the card body is a pure lookup and the client bundle carries no repeated
 * conditional logic.
 */
export type PricingVariant = "popular" | "standard";

export interface ResolvedTier extends PricingTier {
  variant: PricingVariant;
  /** Falls back to a default so `accentColor` is never undefined below. */
  accent: string;
  beamTone: (typeof CTA_BEAM_TONE)[PricingVariant];
}

const DEFAULT_ACCENT: Record<PricingVariant, string> = {
  popular: "#0284c7",
  standard: "#0ea5e9",
};

export const PRICING_CARDS: ResolvedTier[] = pricingTiers.map((tier) => {
  const variant: PricingVariant = tier.isPopular ? "popular" : "standard";

  return {
    ...tier,
    variant,
    accent: tier.accentColor ?? DEFAULT_ACCENT[variant],
    beamTone: CTA_BEAM_TONE[variant],
  };
});
