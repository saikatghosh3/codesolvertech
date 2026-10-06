import HeroActions from "./HeroActions";

/* Left column: headline, lede and CTAs. No state, no handlers — the whole
   column is server-rendered and reaches crawlers in the first HTML byte. */
export default function HeroCopy() {
  return (
    <div className="flex flex-col items-center text-center sm:items-start sm:text-left pt-0 lg:pt-0">
      <h1 className="max-w-2xl text-[clamp(2rem,8vw,3rem)] sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-text-main leading-[1.08] mb-5 sm:mb-6">
        Supercharge Your{" "}<br className="hidden sm:block" />
        Digital Growth{" "}<br className="hidden sm:block" />
        <span className="text-primary" >With CodeSolverTech.</span>
      </h1>

      <p className="text-sm sm:text-lg text-text-muted max-w-md sm:max-w-xl mb-7 sm:mb-10 leading-relaxed font-normal">
      We turn business ideas into reliable digital solutions that improve operations, engage customers, and drive growth.
      </p>

      <HeroActions />
    </div>
  );
}
