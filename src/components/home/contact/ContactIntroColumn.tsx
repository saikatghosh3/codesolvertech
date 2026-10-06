"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

/**
 * Reveal wrapper for the contact intro column.
 *
 * `framer-motion` must run in the browser, so the animation wrapper is a
 * Client Component — but the intro copy is passed in as already-rendered
 * output, so the copy itself stays out of the client module graph.
 */
export default function ContactIntroColumn({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="lg:col-span-5"
    >
      {children}
    </motion.div>
  );
}
