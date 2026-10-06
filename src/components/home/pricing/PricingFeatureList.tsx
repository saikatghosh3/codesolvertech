import { Check } from "lucide-react";

/**
 * "Included Capabilities" checklist. Each check disc reuses the tier accent
 * through a custom property rather than a per-tier Tailwind class.
 */
export default function PricingFeatureList({ features, accent }: { features: string[]; accent: string }) {
  return (
    <div className="space-y-3 mb-8 flex-1">
      <p className="text-[11px] font-mono uppercase tracking-wider text-text-muted/70 font-semibold mb-2">
        Included Capabilities
      </p>

      {features.map((feature, index) => (
        <div key={index} className="flex items-start gap-2.5 text-xs text-text-main">
          <div
            className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
            style={{ backgroundColor: `${accent}15`, color: accent }}
          >
            <Check size={11} strokeWidth={3} />
          </div>
          <span className="leading-snug">{feature}</span>
        </div>
      ))}
    </div>
  );
}
