import HeroBackdrop from "./HeroBackdrop";
import HeroCopy from "./HeroCopy";
import HeroRadar from "./HeroRadar";

/**
 * Server Component shell for the hero.
 *
 * There is no state, no effect and no event handler anywhere in this
 * section — the CTAs are real links and the radar is pure CSS keyframes —
 * so the entire hero renders on the server and costs zero client JS.
 */
export default function HeroSection() {
  return (
    <section className="relative min-h-svh flex items-center justify-center overflow-hidden bg-background transition-colors duration-300 pt-24 pb-10 sm:pt-28 sm:pb-16">
      <HeroBackdrop />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-7 sm:gap-12 lg:gap-8 items-center">
        <HeroCopy />
        <HeroRadar />
      </div>
    </section>
  );
}
