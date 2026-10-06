"use client";

import { faqs } from "./faq-data";
import FaqAccordionItem from "./FaqAccordionItem";
import { useFaqAccordion } from "./useFaqAccordion";

/**
 * Client island holding the accordion state.
 *
 * The copy itself comes from `faq-data`, which has no "use client" and is
 * therefore shared with the server graph; only the open/close state and the
 * expand/collapse animation require the browser.
 */
export default function FaqAccordion() {
  const { openIndex, toggle } = useFaqAccordion(0);

  return (
    <div className="space-y-2.5 sm:space-y-3">
      {faqs.map((faq, index) => (
        <FaqAccordionItem
          key={faq.id}
          faq={faq}
          index={index}
          isOpen={openIndex === index}
          onToggle={toggle}
        />
      ))}
    </div>
  );
}
