/* A quiet blueprint grid anchors the hero and fades into the sections below. */
export default function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <div className="absolute -bottom-[8%] -right-[12%] h-[55vw] w-[55vw] rounded-full bg-sky-500/10 blur-[110px] sm:blur-[150px]" />
      <div className="absolute left-[-18%] top-[18%] h-[40vw] w-[40vw] rounded-full bg-cyan-400/[0.07] blur-[110px] sm:blur-[150px]" />

      <div className="hero-grid absolute inset-0" />
      <div className="hero-grid-cell absolute left-[12.5%] top-[24%] hidden sm:block" />
      <div className="hero-grid-cell absolute right-[25%] top-[12%] hidden sm:block" />
      <div className="hero-grid-mark absolute left-[12.5%] top-[49%] hidden sm:block" />
      <div className="hero-grid-mark absolute left-1/2 top-[73%] hidden sm:block" />
      <div className="hero-grid-mark absolute right-[12.5%] top-[49%] hidden sm:block" />

      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background sm:h-56" />
    </div>
  );
}