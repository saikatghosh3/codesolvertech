"use client";

import { Plus } from "lucide-react";
import {
  CHEVRON_CLOSED_CLASS,
  CHEVRON_OPEN_CLASS,
  NUMBER_CLOSED_CLASS,
  NUMBER_OPEN_CLASS,
  QUESTION_CLOSED_CLASS,
  QUESTION_OPEN_CLASS,
} from "./faq-layout";

/**
 * The clickable question row: index badge, question text and the rotating
 * plus. Kept separate from the collapsible answer so the row's props stay
 * minimal and the chevron's rotation is CSS, not a second animation.
 */
export default function FaqQuestionRow({
  number,
  question,
  isOpen,
  onToggle,
}: {
  number: string;
  question: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      onClick={onToggle}
      className="w-full px-4 sm:px-5 py-4 flex items-center justify-between text-left focus:outline-none gap-3 select-none group cursor-pointer"
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <span
          className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition-colors ${
            isOpen ? NUMBER_OPEN_CLASS : NUMBER_CLOSED_CLASS
          }`}
        >
          {number}
        </span>

        <span
          className={`text-sm sm:text-base font-bold transition-colors leading-snug ${
            isOpen ? QUESTION_OPEN_CLASS : QUESTION_CLOSED_CLASS
          }`}
        >
          {question}
        </span>
      </div>

      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
          isOpen ? CHEVRON_OPEN_CLASS : CHEVRON_CLOSED_CLASS
        }`}
      >
        <Plus size={16} strokeWidth={2.5} />
      </div>
    </button>
  );
}
