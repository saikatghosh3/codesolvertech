import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * The CodeSolverTech mark.
 *
 * Source asset: `public/images/logo/logo-2.webp`. Two things about that file
 * are worth knowing, because both are load-bearing here:
 *
 * 1. It is a square, alpha-channel mark with a perfect 1:1 intrinsic ratio, so
 *    a single `size` prop is enough to lay it out and there is no ambiguity
 *    about which dimension drives the rendered box.
 *
 * 2. Despite the `.webp` extension the bytes are a **1254x1254 PNG** (they start
 *    with the `89 50 4e 47` PNG signature, not `RIFF....WEBP`). That mismatch is
 *    exactly why the optimizer is left ON below. Served raw off `/public`, the
 *    extension would make Next hand out `Content-Type: image/webp` for PNG
 *    bytes. Going through `/_next/image` means the optimizer sniffs the real
 *    format, re-encodes to whatever the browser negotiates (WebP or AVIF) and
 *    labels the response correctly. So do not add `unoptimized` here — and note
 *    the fix for the underlying asset is to rename the file to `.png`.
 */
const LOGO_SRC = "/images/logo/logo-2.webp";

/** Intrinsic size of the source asset. Only used for the aspect ratio. */
const LOGO_INTRINSIC_SIZE = 1254;

/**
 * Single source of truth for the brand mark, used by the navbar and the footer
 * so the image config can never drift between them.
 *
 * The mark sits immediately before the "Code Solver Tech" wordmark, which
 * already names the brand, so the image is decorative and carries an empty
 * `alt`. That is deliberate: labelling the image "CodeSolverTech" as well would
 * make a screen reader announce the company name twice in a row.
 */
export default function BrandLogo({
  size = 100,
  mobileSize,
  priority = false,
  className = "",
  sizes,
}: {
  /** Rendered edge length in px. Keep it an integer so `sizes` stays exact. */
  size?: number;
  /** Optional rendered edge length below the sm breakpoint. */
  mobileSize?: number;
  /** Preload. Correct for the above-the-fold navbar mark, wrong for the footer. */
  priority?: boolean;
  className?: string;
  /** Responsive rendered widths used to select a sharp image source. */
  sizes?: string;
}) {
  return (
    <Image
      src={LOGO_SRC}
      /* Decorative: the adjacent wordmark names the brand. */
      alt=""
      width={LOGO_INTRINSIC_SIZE}
      height={LOGO_INTRINSIC_SIZE}
      /* Pins the browser to a candidate a few device pixels wider than the
         rendered box. Without it Next assumes 100vw and would happily offer a
         3840w variant of a mark that never exceeds 100px on screen. */
      sizes={sizes ?? (mobileSize ? `(max-width: 639px) ${mobileSize}px, ${size}px` : `${size}px`)}
      priority={priority}
      draggable={false}
      style={{
        "--brand-logo-size": `${size}px`,
        "--brand-logo-mobile-size": `${mobileSize ?? size}px`,
      } as CSSProperties}
      /* `dark:invert` guards the dark theme on the assumption the mark ships as
         a dark-on-transparent asset, which would otherwise be invisible on the
         near-black header. If the artwork is already light or brand-coloured,
         delete this one class. */
      className={`brand-logo-responsive brand-logo-loop object-contain dark:invert ${className}`}
    />
  );
}
