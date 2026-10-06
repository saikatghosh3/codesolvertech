import { type ReactNode } from "react";

/**
 * Shared section header for the centred "title + highlighted accent + lede"
 * pattern used across the marketing sections.
 *
 * Deliberately server-safe: no "use client", no motion, no state, so the
 * heading costs zero client JS. Sections that need an animated header wrap
 * this in their own `motion.div` rather than pulling framer-motion in here.
 *
 * `className` is applied to the wrapper and owns the vertical rhythm beneath
 * the block — pass `mb-0` (or omit it) when the next element brings its own
 * top margin.
 */
export default function SectionHeading({
  title,
  accent,
  description,
  className = "",
}: {
  title: ReactNode;
  /** Trailing phrase, highlighted in the site's primary color. */
  accent?: ReactNode;
  description?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`text-center ${className}`}>
      <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-text-main tracking-tight mb-3">
        {title}
        {accent ? (
          <>
            {" "}
            <span className="text-primary">{accent}</span>
          </>
        ) : null}
      </h2>

      {description ? (
        <p className="text-xs sm:text-base text-text-muted leading-relaxed max-w-2xl mx-auto px-2">
          {description}
        </p>
      ) : null}
    </div>
  );
}
