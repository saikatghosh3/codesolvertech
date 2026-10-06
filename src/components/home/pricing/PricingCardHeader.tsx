import { BADGE_TONE } from "./pricing-layout";

/** Tier name plus its optional badge, tinted by variant. */
export default function PricingCardHeader({
  name,
  badge,
  variant,
}: {
  name: string;
  badge?: string;
  variant: "popular" | "standard";
}) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-xl font-bold text-text-main tracking-tight">{name}</h3>

      {badge ? (
        <span
          className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full font-bold ${BADGE_TONE[variant]}`}
        >
          {badge}
        </span>
      ) : null}
    </div>
  );
}
