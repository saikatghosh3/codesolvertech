import { FAQ_SLA_POINTS } from "./faq-data";

/* The two SLA chips under the intro copy. */
export default function FaqSlaBadges() {
  return (
    <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono mb-8">
      {FAQ_SLA_POINTS.map((point) => (
        <div
          key={point.text}
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-slate-50/80 border border-slate-200 text-slate-700 dark:bg-white/[0.03] dark:border-white/10 dark:text-white/90"
        >
          <span className={`w-2 h-2 rounded-full ${point.dotColor}`} />
          <span>{point.text}</span>
        </div>
      ))}
    </div>
  );
}
