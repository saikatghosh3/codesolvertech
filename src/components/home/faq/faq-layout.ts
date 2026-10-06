/* ------------------------------------------------------------------ */
/* Static class strings and the shared reveal transition for the FAQ    */
/* section. Defined once at module load so the accordion items do not   */
/* rebuild these strings on every toggle.                              */
/* ------------------------------------------------------------------ */

export const INTRO_CARD_CLASS =
  "relative overflow-hidden lg:col-span-5 lg:sticky lg:top-24 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-9 border border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-[#080d1b]/80 backdrop-blur-2xl shadow-xl shadow-slate-950/[0.04] dark:shadow-black/20";

export const ACCORDION_PANEL_CLASS =
  "lg:col-span-7 flex flex-col rounded-[2rem] sm:rounded-[2.5rem] p-4 sm:p-6 border border-slate-200/80 dark:border-white/10 bg-white/75 dark:bg-[#080d1b]/80 backdrop-blur-2xl shadow-xl shadow-slate-950/[0.04] dark:shadow-black/20";

export const ITEM_OPEN_CLASS =
  "border-primary/45 bg-primary/[0.045] dark:bg-primary/[0.08] shadow-lg shadow-primary/10";

export const ITEM_CLOSED_CLASS =
  "border-slate-200/90 dark:border-white/[0.08] hover:border-primary/35 bg-white/80 dark:bg-black/15 backdrop-blur-xl shadow-sm hover:shadow-md";

export const NUMBER_OPEN_CLASS = "bg-primary text-white border border-primary shadow-md shadow-primary/25";

export const NUMBER_CLOSED_CLASS =
  "bg-slate-100 text-slate-500 dark:bg-white/[0.04] dark:text-text-muted/70 group-hover:text-primary dark:group-hover:text-white";

export const QUESTION_OPEN_CLASS = "text-primary dark:text-white";

export const QUESTION_CLOSED_CLASS =
  "text-text-main/90 group-hover:text-primary dark:group-hover:text-white";

export const CHEVRON_OPEN_CLASS = "bg-primary text-white rotate-45 scale-110 shadow-md shadow-primary/30";

export const CHEVRON_CLOSED_CLASS =
  "bg-slate-100 border border-slate-200 text-slate-500 group-hover:text-primary group-hover:border-primary/40 dark:bg-white/[0.04] dark:border-white/10 dark:text-text-muted dark:group-hover:text-white";

export const ANSWER_CLASS =
  "px-4 sm:px-5 pb-5 sm:pb-6 text-slate-600 dark:text-text-muted/90 text-xs sm:text-[13px] leading-relaxed border-t border-primary/10 dark:border-white/5 pt-4 pl-12 sm:pl-16";

/** Shared entrance transition for both columns. */
export const COLUMN_TRANSITION = { duration: 0.5 } as const;
