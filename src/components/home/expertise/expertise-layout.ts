/* ------------------------------------------------------------------ */
/* Layout tokens for the expertise row.                                */
/*                                                                     */
/* One element serves both breakpoints: on phones it is a CSS snap     */
/* carousel, from `sm` up the snap utilities are dropped and it becomes  */
/* a 2- then 4-column grid. Because the switch is pure CSS there is no   */
/* resize listener and no state to justify a client component.          */
/* ------------------------------------------------------------------ */

export const CARD_TRACK_CLASS =
  "flex cursor-pointer sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar pb-3 sm:pb-0 -mx-4 px-4 sm:mx-0 sm:px-0";

export const CARD_SNAP_CLASS = "group w-[85vw] max-w-[320px] sm:w-auto snap-center shrink-0 sm:shrink";
