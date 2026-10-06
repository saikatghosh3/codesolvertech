import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

/**
 * Shared "rotating border beam" primitive used by the hero CTAs, the contact
 * submit button and every pricing tier CTA.
 *
 * The effect is two oversized conic-gradient layers animated by the global
 * `animate-border-beam-fast` utility, so this file holds no hooks, no state
 * and no motion library: it renders identically on the server and in the
 * browser and costs zero client JS of its own. Because of that it is safe
 * to import from a Server Component (hero) or from a Client Component
 * (contact, pricing) without dragging the caller across the boundary.
 */

export type BeamTone = "emerald" | "cyan" | "blue" | "sky";

/** Conic gradient per accent tone, so no caller re-types the same string. */
export const BEAM_GRADIENTS: Record<BeamTone, string> = {
  emerald:
    "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 250deg, #10b981 290deg, #ffffff 330deg, #22c55e 360deg)",
  cyan: "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 260deg, #0284c7 300deg, #ffffff 330deg, #00e5ff 360deg)",
  blue: "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 250deg, #3b82f6 285deg, #ffffff 325deg, #00e5ff 360deg)",
  sky: "conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 270deg, #0284c7 315deg, #00e5ff 360deg)",
};

const BEAM_LAYER = "absolute -inset-[300%] animate-border-beam-fast pointer-events-none";

type BeamLayersProps = {
  tone: BeamTone;
  /** Named group the hover rules target, e.g. "btn" -> `group-hover/btn:*`. */
  group: string;
  /** Opacity before hover; the hover rules themselves are fixed per layer. */
  baseOpacity?: number;
};

/**
 * The two animated gradient layers (sharp edge + blurred bloom). Rendered at
 * z-0 behind the button face, which callers mark with `relative z-10`.
 */
export function BeamLayers({ tone, group, baseOpacity = 0.9 }: BeamLayersProps) {
  const background = BEAM_GRADIENTS[tone];

  return (
    <>
      <div
        className={`${BEAM_LAYER} group-hover/${group}:opacity-100`}
        style={{ background, opacity: baseOpacity }}
      />
      <div
        className={`${BEAM_LAYER} blur-md opacity-40 group-hover/${group}:opacity-80`}
        style={{ background }}
      />
    </>
  );
}

type BeamFaceProps = BeamLayersProps & {
  /** Optional static border drawn on top of the beam, e.g. the pricing ring. */
  innerBorderClassName?: string;
  /** Classes for the coloured button face inset into the gradient frame. */
  faceClassName: string;
  faceRadius?: string;
  children: ReactNode;
};

/**
 * Shared inner markup for the beam border: gradient layers, optional static
 * ring, and the coloured face. `BeamLink` and `BeamSubmit` both render
 * exactly this, differing only in the interactive element they use, so hover
 * and pressed styling stay identical across the site.
 */
function BeamFace({
  tone,
  group,
  baseOpacity,
  innerBorderClassName,
  faceClassName,
  faceRadius = "rounded-[10.5px]",
  children,
}: BeamFaceProps) {
  return (
    <>
      <BeamLayers tone={tone} group={group} baseOpacity={baseOpacity} />
      {innerBorderClassName ? (
        <div
          className={`absolute inset-0 rounded-xl pointer-events-none ${innerBorderClassName}`}
        />
      ) : null}
      <div className={`relative z-10 w-full ${faceRadius} ${faceClassName}`}>{children}</div>
    </>
  );
}

type BeamActionProps = BeamLayersProps & {
  /** Classes for the gradient "frame" the face is inset into. */
  frameClassName: string;
  /**
   * Replaces the default transform/transition utilities on the frame, so a
   * call site can pick its own hover scale without a Tailwind conflict.
   */
  frameMotion?: string;
  /** Optional static border drawn on top of the beam, e.g. the pricing ring. */
  innerBorderClassName?: string;
  /** Classes for the coloured button face. */
  faceClassName: string;
  faceRadius?: string;
  children: ReactNode;
};

const LINK_MOTION =
  "transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]";

/**
 * Beam-styled link. Renders a `next/link` for internal targets and a plain
 * anchor for external ones, so the WhatsApp CTAs still get a real `href`
 * for middle-click, new tab and crawlers.
 */
export function BeamLink({
  href,
  external = false,
  tone,
  group,
  baseOpacity,
  frameClassName,
  frameMotion = LINK_MOTION,
  innerBorderClassName,
  faceClassName,
  faceRadius,
  children,
  onClick,
  scroll,
}: BeamActionProps & {
  href: string;
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  scroll?: boolean;
}) {
  const frame = `group/${group} relative p-[1.5px] rounded-xl overflow-hidden block select-none ${frameMotion} ${frameClassName}`;

  const face = (
    <BeamFace
      tone={tone}
      group={group}
      baseOpacity={baseOpacity}
      innerBorderClassName={innerBorderClassName}
      faceClassName={faceClassName}
      faceRadius={faceRadius}
    >
      {children}
    </BeamFace>
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={frame}>
        {face}
      </a>
    );
  }

  return (
    <Link href={href} scroll={scroll} onClick={onClick} className={frame}>
      {face}
    </Link>
  );
}

const SUBMIT_MOTION = "transition-all duration-300 hover:scale-[1.01] active:scale-[0.99]";

/** Beam-styled submit button. */
export function BeamSubmit({
  tone,
  group,
  baseOpacity,
  frameClassName,
  frameMotion = SUBMIT_MOTION,
  innerBorderClassName,
  faceClassName,
  faceRadius,
  disabled = false,
  children,
}: BeamActionProps & { disabled?: boolean }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={`group/${group} relative p-[1.5px] rounded-xl overflow-hidden block w-full select-none disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer ${frameMotion} ${frameClassName}`}
    >
      <BeamFace
        tone={tone}
        group={group}
        baseOpacity={baseOpacity}
        innerBorderClassName={innerBorderClassName}
        faceClassName={faceClassName}
        faceRadius={faceRadius}
      >
        {children}
      </BeamFace>
    </button>
  );
}
