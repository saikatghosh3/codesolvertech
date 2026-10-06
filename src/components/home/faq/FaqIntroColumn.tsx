"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { COLUMN_TRANSITION, INTRO_CARD_CLASS } from "./faq-layout";

/**
 * Reveal wrapper for the FAQ intro column.
 *
 * `framer-motion` is a Client Component library, so the animation wrapper
 * has to live on the client — but the intro copy itself is passed in as
 * already-rendered output, which keeps its markup and copy server-side.
 */
export default function FaqIntroColumn({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={COLUMN_TRANSITION}
      className={INTRO_CARD_CLASS}
    >
      {children}
    </motion.div>
  );
}
