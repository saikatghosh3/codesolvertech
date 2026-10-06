import SectionHeading from "@/src/components/shared/SectionHeading";
import PricingCards from "./PricingCards";
import PricingTrustBar from "./PricingTrustBar";
import { SECTION_CORNER_GLOW_CLASS, SECTION_GLOW_CLASS } from "./pricing-layout";

/**
 * Server Component shell. The section, its two ambient glows, the container
 * and the grid wrapper all render on the server; only the tier cards
 * (scroll-reveal) and the trust bar cross the boundary.
 */
export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="defer-render pt-10 sm:pt-14 pb-16 sm:pb-20 relative overflow-hidden bg-background transition-colors duration-300"
    >
      <div className={SECTION_GLOW_CLASS} />
      <div className={SECTION_CORNER_GLOW_CLASS} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Transparent"
          accent="Pricing"
          description="Choose the right development package for your business needs. No hidden fees, just premium quality."
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch max-w-6xl mx-auto">
          <PricingCards />
        </div>

        <PricingTrustBar />
      </div>
    </section>
  );
}
