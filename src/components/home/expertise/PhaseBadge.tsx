/* "PHASE n" pill in the card header. */
export default function PhaseBadge({ phase }: { phase: number }) {
  return (
    <span className="px-2 py-0.5 rounded-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[9px] font-semibold tracking-wide">
      PHASE {phase}
    </span>
  );
}
