/* Timeline row pinned to the bottom of the card. */
export default function ExpertiseCardFooter({ duration }: { duration: string }) {
  return (
    <div className="relative pt-3 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-[11px] text-text-muted mt-auto">
      <span>Timeline</span>
      <span className="font-semibold text-text-main">{duration}</span>
    </div>
  );
}
