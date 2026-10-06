import { MessageCircle, Phone } from "lucide-react";
import { BeamLink } from "@/src/components/shared/BeamButton";
import { WHATSAPP_LINK } from "./hero-data";

/* ------------------------------------------------------------------ */
/* Both CTAs point at the same pre-filled WhatsApp deep link, so they   */
/* share one gradient-frame definition and differ only in their face.   */
/* ------------------------------------------------------------------ */

const WHATSAPP_FRAME =
  "w-full sm:w-auto shadow-[0_4px_20px_rgba(37,211,102,0.3)] hover:shadow-[0_4px_30px_rgba(37,211,102,0.5)]";

const WHATSAPP_FACE =
  "px-8 py-3.5 sm:py-4 bg-[#25D366] hover:bg-[#20bd5a] text-black font-bold text-sm flex items-center justify-center gap-2 transition-colors";

const DISCUSS_FRAME =
  "w-full sm:w-auto shadow-sm hover:shadow-[0_0_25px_rgba(0,229,255,0.35)]";

const DISCUSS_FACE =
  "px-8 py-3.5 sm:py-4 bg-white/95 dark:bg-[#070e1c] text-text-main font-semibold text-sm flex items-center justify-center gap-2 transition-colors hover:bg-white dark:hover:bg-[#0b1730]";

const HERO_MOTION = "transition-transform duration-300 hover:scale-105 active:scale-95";

/**
 * Primary call to action row. Pure CSS beams, real `href`s and a `next/link`
 * underneath, so this stays a Server Component.
 */
export default function HeroActions() {
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:gap-4">
      <BeamLink
        href={WHATSAPP_LINK}
        external
        tone="emerald"
        group="hero-wa"
        frameMotion={HERO_MOTION}
        frameClassName={WHATSAPP_FRAME}
        faceClassName={WHATSAPP_FACE}
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span>Chat on WhatsApp</span>
      </BeamLink>

      <BeamLink
        href={WHATSAPP_LINK}
        external
        tone="cyan"
        group="hero-proj"
        baseOpacity={0.8}
        frameMotion={HERO_MOTION}
        frameClassName={DISCUSS_FRAME}
        faceClassName={DISCUSS_FACE}
      >
        <Phone className="w-4 h-4 text-primary" />
        <span>Discuss a Project</span>
      </BeamLink>
    </div>
  );
}
