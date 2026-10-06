"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ANSWER_CLASS } from "./faq-layout";

/**
 * Collapsible answer body.
 *
 * `initial={false}` on AnimatePresence stops the first render from playing
 * the open animation, so a question that is open by default (index 0) does
 * not animate on load.
 */
export default function FaqAnswerPanel({ answer, isOpen }: { answer: string; isOpen: boolean }) {
  return (
    <AnimatePresence initial={false}>
      {isOpen ? (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeInOut" }}
        >
          <div className={ANSWER_CLASS}>
            <p>{answer}</p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
