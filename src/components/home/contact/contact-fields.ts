/* ------------------------------------------------------------------ */
/* Shared class strings for the contact form. Built once at module     */
/* load so typing in a field never rebuilds them.                      */
/* ------------------------------------------------------------------ */

export const INPUT_CLASS =
  "w-full bg-slate-50 dark:bg-background/80 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm text-text-main focus:outline-none focus:border-primary transition-colors placeholder:text-slate-400 dark:placeholder:text-text-muted/40";

export const TEXTAREA_CLASS = `${INPUT_CLASS} resize-none leading-relaxed`;

export const LABEL_CLASS =
  "text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-text-muted/90";

export const FORM_PANEL_CLASS =
  "lg:col-span-7 glass-card p-5 sm:p-8 md:p-10 rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-white/10 shadow-lg relative";

export const SUBMIT_FRAME_CLASS = "shadow-lg shadow-blue-500/20 dark:shadow-[0_0_25px_rgba(0,229,255,0.25)]";

export const SUBMIT_FACE_CLASS =
  "py-3.5 sm:py-4 px-4 bg-gradient-to-r from-blue-600 via-sky-600 to-cyan-500 hover:from-blue-500 hover:via-sky-500 hover:to-cyan-400 text-white font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2.5";
