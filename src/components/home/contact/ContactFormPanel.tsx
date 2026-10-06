"use client";

import { motion } from "framer-motion";
import ContactForm from "./ContactForm";
import { FORM_PANEL_CLASS } from "./contact-fields";

/**
 * Right column: the inquiry panel.
 *
 * A Client Component only because of the scroll-reveal and the form state it
 * contains. The panel chrome (glass card, heading, lede) is static markup
 * that the server could equally have emitted.
 */
export default function ContactFormPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={FORM_PANEL_CLASS}
    >
      <div className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
          <h3 className="text-xl sm:text-2xl font-bold text-text-main">
            Tell Us About Your Vision
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-text-muted">
          Submit this form to send your inquiry directly to our engineering team inbox.
        </p>
      </div>

      <ContactForm />
    </motion.div>
  );
}
