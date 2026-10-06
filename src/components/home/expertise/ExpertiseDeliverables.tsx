/* Chips listing what a phase delivers, each dotted with the phase accent. */
export default function ExpertiseDeliverables({
  items,
  accentColor,
}: {
  items: string[];
  accentColor: string;
}) {
  return (
    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-black/5 dark:border-white/5 mb-4">
      {items.map((item) => (
        <span
          key={item}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 dark:bg-white/5 text-text-main"
        >
          <span className="w-1 h-1 rounded-full" style={{ backgroundColor: accentColor }} />
          <span>{item}</span>
        </span>
      ))}
    </div>
  );
}
