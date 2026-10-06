import FaqSlaBadges from "./FaqSlaBadges";

/**
 * Left column: headline, lede and SLA badges.
 *
 * Server Component. The column's scroll-reveal is applied by the client
 * wrapper that receives this as a rendered element, so none of this prose
 * crosses the boundary as code.
 */
export default function FaqIntro() {
  return (
    <>
      <div className="absolute -top-24 -right-24 w-52 h-52 rounded-full bg-primary/15 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-cyan-400 to-blue-600" />

      <h2 className="relative text-3xl sm:text-4xl md:text-[2.8rem] font-extrabold text-text-main tracking-tight leading-[1.08] mb-5">
        Have Questions?<br />
        We&apos;ve Got Answers
      </h2>

      <p className="relative text-text-muted text-sm sm:text-base leading-relaxed mb-7 max-w-lg">
        Everything you need to know about our services, pricing, and process. Can&apos;t find what
        you&apos;re looking for? Just ask.
      </p>

      <FaqSlaBadges />
    </>
  );
}
