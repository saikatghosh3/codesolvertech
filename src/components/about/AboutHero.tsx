import { Sparkles, CheckCircle2, TrendingUp, ShieldCheck } from "lucide-react";
import { ABOUT_STATS, AboutStat } from "@/src/components/about/about-data";

const STAT_ICONS: Record<AboutStat["iconName"], React.ReactNode> = {
  check: <CheckCircle2 size={16} className="text-primary" />,
  trending: <TrendingUp size={16} className="text-primary" />,
  shield: <ShieldCheck size={16} className="text-cyan-400" />,
};

export default function AboutHero() {
  return (
    <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
      {/* Background Gradients & Ambient Flares */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-160 sm:w-220 h-88 sm:h-112 bg-linear-to-b from-primary/15 via-cyan-500/10 to-transparent rounded-full blur-[140px] -z-10 pointer-events-none" />
      <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-blue-600/10 rounded-full blur-[120px] -z-10 pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#00e5ff_1px,transparent_1px)] bg-size-[24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">

        {/* Main Title */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-text-main tracking-tight leading-[1.12] mb-6">
          About{" "}
          <span className="bg-linear-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">
            CodeSolverTech
          </span>
        </h1>

        {/* Subtitle / Mission Statement */}
        <p className="text-sm sm:text-base md:text-lg text-text-muted max-w-3xl mx-auto leading-relaxed mb-12 sm:mb-16 font-normal">
          CodeSolverTech is a full-service digital agency specializing in building high-performance, scalable web applications. We combine cutting-edge technology with inspiring design to deliver products that drive real business results. Our team of engineers, designers, and strategists work collaboratively to turn complex ideas into elegant digital experiences.
        </p>

        {/* 3 Stats Highlights */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {ABOUT_STATS.map((stat, i) => (
            <div
              key={i}
              className="relative rounded-2xl p-5 sm:p-6 border border-slate-200 dark:border-white/10 overflow-hidden group hover:scale-[1.02] transition-all duration-300 shadow-md hover:shadow-xl dark:shadow-xl bg-white dark:bg-[#080d19]/80 backdrop-blur-xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/4 border border-slate-200 dark:border-white/10 flex items-center justify-center mb-3">
                  {STAT_ICONS[stat.iconName]}
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-text-main mb-1 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-text-main">
                  {stat.label}
                </div>
                <div className="text-[11px] font-mono text-text-muted mt-0.5">
                  {stat.subLabel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
