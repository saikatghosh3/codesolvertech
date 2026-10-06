"use client";

import { motion } from "framer-motion";
import FaqAccordion from "./FaqAccordion";
import { ACCORDION_PANEL_CLASS, COLUMN_TRANSITION } from "./faq-layout";

/**
 * Right column: the question list inside its reveal wrapper. Separate from
 * `FaqAccordion` so the entrance animation is a wrapper around the stateful
 * list rather than part of it.
 */
export default function FaqAccordionColumn() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ ...COLUMN_TRANSITION, delay: 0.1 }}
      className={ACCORDION_PANEL_CLASS}
    >
      <FaqAccordion />
    </motion.div>
  );
}
