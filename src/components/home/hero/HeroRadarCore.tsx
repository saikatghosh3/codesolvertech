import BrandLogo from "@/src/components/shared/BrandLogo";

/**
 * Static centre of the radar: the frosted plate, the accent disc and the
 * brand core. Sits behind the spinning rings and never moves, so it is
 * rendered once on the server.
 */
export default function HeroRadarCore() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="absolute w-full h-full rounded-full bg-black/2 dark:bg-white/1 backdrop-blur-2xl" />

      <div className="absolute w-[25%] h-[25%] rounded-full border border-primary/40 bg-linear-to-tr from-primary/20 to-surface shadow-[0_0_30px_rgba(2,132,199,0.25)] dark:shadow-[0_0_30px_rgba(0,229,255,0.3)] flex items-center justify-center">
        <BrandLogo size={42} mobileSize={30} className="relative z-10" />
      </div>
    </div>
  );
}
