import { ArrowRight } from "lucide-react";
import { BeamLink, type BeamTone } from "@/src/components/shared/BeamButton";
import { scrollToDestination } from "@/src/components/shared/smooth-scroll";
import type { PricingVariant } from "./pricing-view-model";
import { CTA_FACE, CTA_FRAME_SHADOW, CTA_INNER_BORDER } from "./pricing-layout";

/**
 * Tier call to action. Every tier routes to the contact form anchor, so the
 * link is real (crawlable, middle-clickable) and the rotating border comes
 * from the shared beam primitive.
 */
export default function PricingCta({
  variant,
  beamTone,
  label,
}: {
  variant: PricingVariant;
  beamTone: BeamTone;
  label: string;
}) {
  return (
    <BeamLink
      href="#contact"
      scroll={false}
      onClick={() => scrollToDestination("#contact")}
      tone={beamTone}
      group="btn"
      frameClassName={`w-full sm:rounded-2xl ${CTA_FRAME_SHADOW[variant]}`}
      innerBorderClassName={`sm:rounded-2xl ${CTA_INNER_BORDER[variant]}`}
      faceClassName={`py-3 sm:py-3.5 px-4 sm:rounded-[14.5px] font-semibold text-xs sm:text-sm transition-all duration-300 flex items-center justify-center gap-2 ${CTA_FACE[variant]}`}
    >
      <span>{label}</span>
      <ArrowRight
        size={14}
        className="transition-transform duration-300 group-hover/btn:translate-x-1"
      />
    </BeamLink>
  );
}
