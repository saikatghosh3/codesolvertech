import { Check, Clock3 } from "lucide-react";
import type { ExpertiseCard as ExpertiseCardData } from "./expertise-data";
import { EXPERTISE_ICONS } from "./expertise-icons";
import { CARD_SNAP_CLASS } from "./expertise-layout";

export default function ExpertiseCard({
  card,
  index,
}: {
  card: ExpertiseCardData;
  index: number;
}) {
  const Icon = EXPERTISE_ICONS[card.iconName];

  return (
    <article
      className={`${CARD_SNAP_CLASS} group relative flex min-h-102.5 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/10 sm:min-h-112.5 sm:p-6 dark:border-white/10 dark:bg-[#0b111b] dark:hover:shadow-black/30`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full opacity-0 blur-3xl transition-opacity duration-300 group-hover:opacity-20"
        style={{ backgroundColor: card.accentColor }}
      />

      <div className="relative flex items-center justify-between">
        <span
          className="font-mono text-sm font-bold tracking-[0.2em]"
          style={{ color: card.accentColor }}
        >
          {String(index + 1).padStart(2, "0")}
          <span className="ml-2 text-[10px] font-semibold tracking-[0.16em] text-text-muted">
            / 04
          </span>
        </span>
        <span
          className="grid size-12 place-items-center rounded-2xl border transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105"
          style={{
            color: card.accentColor,
            backgroundColor: `${card.accentColor}12`,
            borderColor: `${card.accentColor}30`,
          }}
        >
          <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
        </span>
      </div>

      <div className="relative mt-7">
        <h3 className="text-xl font-bold leading-snug tracking-tight text-text-main sm:text-2xl">
          {card.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-text-muted">
          {card.description}
        </p>
      </div>

      <ul className="relative mt-5 space-y-2.5">
        {card.deliverables.map((deliverable) => (
          <li
            key={deliverable}
            className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-text-main sm:text-[13px]"
          >
            <span
              className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full"
              style={{
                color: card.accentColor,
                backgroundColor: `${card.accentColor}15`,
              }}
            >
              <Check size={11} strokeWidth={3} aria-hidden="true" />
            </span>
            {deliverable}
          </li>
        ))}
      </ul>

      <div className="relative mt-auto flex items-center justify-between gap-3 border-t border-slate-200 pt-4 dark:border-white/10">
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-text-muted">
          <Clock3 size={13} aria-hidden="true" />
          Timeline
        </span>
        <span
          className="inline-flex items-center gap-1 text-right text-xs font-bold"
          style={{ color: card.accentColor }}
        >
          {card.duration}
        </span>
      </div>
    </article>
  );
}
