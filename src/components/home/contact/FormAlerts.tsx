"use client";

import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, MessageCircle } from "lucide-react";

const WHATSAPP_LINK = "https://wa.me/8801628855246";

const ALERT_TRANSITION = {
  initial: { opacity: 0, y: -6 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
} as const;

/**
 * Error and success banners for the inquiry form.
 *
 * `AnimatePresence` is keyed on the message, so the banner animates in and
 * out without the form having to unmount it manually. The success banner
 * doubles as the hand-off to WhatsApp for visitors who want a faster answer.
 */
export default function FormAlerts({ error, success }: { error: string; success: string }) {
  return (
    <>
      <AnimatePresence>
        {error ? (
          <motion.div
            key="error"
            {...ALERT_TRANSITION}
            className="flex items-center gap-2 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 dark:text-red-400 text-xs font-medium"
          >
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {success ? (
          <motion.div
            key="success"
            {...ALERT_TRANSITION}
            className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm space-y-2"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                size={18}
                className="text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
              />
              <p className="leading-relaxed font-medium">{success}</p>
            </div>

            <div className="pt-2 border-t border-emerald-500/20 flex items-center justify-between">
              <span className="text-xs opacity-80">Want an instant conversation?</span>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#25D366] text-black font-bold text-xs hover:bg-[#20bd5a] transition-all"
              >
                <MessageCircle size={13} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
