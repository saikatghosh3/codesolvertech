"use client";

import { motion } from "framer-motion";
import type { ResolvedTier } from "./pricing-view-model";
import { CARD_FACE, CARD_FRAME, CARD_HOVER_LIFT } from "./pricing-layout";
import PricingCardHeader from "./PricingCardHeader";
import PricingCta from "./PricingCta";
import PricingFeatureList from "./PricingFeatureList";
import PricingPrice from "./PricingPrice";

/**
 * One pricing tier.
 *
 * The card is a Client Component purely for the scroll-reveal and hover
 * lift; every colour decision is pre-resolved on `ResolvedTier`, so the
 * render body is a straight lookup with no branching on tier data.
 */
export default function PricingCard({ tier, index }: { tier: ResolvedTier; index: number }) {
  const { variant, accent, beamTone } = tier;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      whileHover={{ y: CARD_HOVER_LIFT[variant] }}
      className={`relative rounded-3xl flex flex-col justify-between transition-all duration-300 ${CARD_FRAME[variant]}`}
    >
      <div
        className={`w-full h-full rounded-[22px] sm:rounded-[30px] p-5 sm:p-8 flex flex-col justify-between relative overflow-hidden ${CARD_FACE[variant]}`}
      >
        <div
          className="absolute -top-20 -right-20 w-44 h-44 rounded-full blur-3xl pointer-events-none -z-10"
          style={{ background: `radial-gradient(circle, ${accent}25 0%, transparent 70%)` }}
        />

        {variant === "standard" ? (
          <div
            className="absolute top-0 left-0 right-0 h-0.5 opacity-40 group-hover:opacity-100 transition-opacity"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${accent} 50%, transparent 100%)`,
            }}
          />
        ) : null}

        <PricingCardHeader name={tier.name} badge={tier.badge} variant={variant} />

        <PricingPrice price={tier.price} billingText={tier.billingText} />

        <p className="text-xs text-text-muted leading-relaxed mb-6 pb-5 border-b border-slate-100 dark:border-white/5">
          {tier.description}
        </p>

        <PricingFeatureList features={tier.features} accent={accent} />

        <PricingCta variant={variant} beamTone={beamTone} label={tier.buttonText || "Get Started"} />
      </div>
    </motion.div>
  );
}
