"use client";

import { motion } from "framer-motion";

/**
 * Bottom assurance strip. Currently renders no badges, but it owns the
 * shared divider and the reveal animation, so any badge added later is a
 * one-line change to this component only.
 */
export default function PricingTrustBar() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mt-12 sm:mt-16 pt-8 border-t border-slate-200 dark:border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-mono text-text-muted text-center"
    />
  );
}
