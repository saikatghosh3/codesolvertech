"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import type { FAQ } from "./faq-data";
import { ITEM_CLOSED_CLASS, ITEM_OPEN_CLASS } from "./faq-layout";
import FaqAnswerPanel from "./FaqAnswerPanel";
import FaqQuestionRow from "./FaqQuestionRow";

/**
 * One accordion entry. Memoised on `isOpen`/`onToggle`, so opening one
 * question does not re-render the other six.
 */
const FaqAccordionItem = memo(function FaqAccordionItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: FAQ;
  index: number;
  isOpen: boolean;
  onToggle: (index: number) => void;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={`rounded-2xl overflow-hidden transition-all duration-300 border ${
        isOpen ? ITEM_OPEN_CLASS : ITEM_CLOSED_CLASS
      }`}
    >
      <FaqQuestionRow
        number={String(index + 1).padStart(2, "0")}
        question={faq.question}
        isOpen={isOpen}
        onToggle={() => onToggle(index)}
      />

      <FaqAnswerPanel answer={faq.answer} isOpen={isOpen} />
    </motion.div>
  );
});

export default FaqAccordionItem;
