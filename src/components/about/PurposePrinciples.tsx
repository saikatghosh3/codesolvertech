import { Sparkles, Flame, Compass, HeartHandshake } from "lucide-react";
import { PURPOSE_CARDS } from "@/src/components/about/about-data";

const CARD_ICONS: Record<string, React.ReactNode> = {
  purpose: <Flame size={22} className="text-primary" />,
  vision: <Compass size={22} className="text-cyan-400" />,
  values: <HeartHandshake size={22} className="text-cyan-400" />,
};

export default function PurposePrinciples() {
  return (
    <section className="py-20 sm:py-24 relative overflow-hidden bg-slate-50/50 dark:bg-[#060913]/60 border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[50rem] h-[30rem] bg-cyan-500/5 rounded-full blur-[180px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass border border-primary/25 text-primary text-xs font-semibold uppercase tracking-widest mb-3.5 shadow-sm">
            <Sparkles size={13} className="text-primary animate-pulse" />
            <span>PURPOSE & PRINCIPLES</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-main tracking-tight">
            Our{" "}
            <span className="bg-gradient-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Purpose & Principles
            </span>
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {PURPOSE_CARDS.map((card) => {
            const isWide = card.isWide;
            return (
              <div
                key={card.id}
                className={`${isWide ? "lg:col-span-12" : "lg:col-span-6"
                  } relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden border border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20 bg-white dark:bg-[#080d1a]/90 backdrop-blur-2xl shadow-lg dark:shadow-xl transition-all duration-300 group hover:-translate-y-1 cursor-pointer`}
              >
                {/* Top Accent Line */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, ${card.accentColor} 50%, transparent 100%)`,
                  }}
                />

                <div
                  className={`flex ${isWide
                      ? "flex-col md:flex-row md:items-center justify-between gap-6"
                      : "flex-col gap-4"
                    }`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border shadow-sm"
                      style={{
                        backgroundColor: `${card.accentColor}18`,
                        borderColor: `${card.accentColor}40`,
                      }}
                    >
                      {CARD_ICONS[card.id]}
                    </div>
                    <div>
                      <span
                        className="text-[10px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-full border mb-1.5 inline-block"
                        style={{
                          color: card.accentColor,
                          borderColor: `${card.accentColor}30`,
                          backgroundColor: `${card.accentColor}10`,
                        }}
                      >
                        {card.tag}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-bold text-text-main tracking-tight">
                        {card.title}
                      </h3>
                    </div>
                  </div>

                  <p
                    className={`text-xs sm:text-sm text-text-muted leading-relaxed ${isWide ? "max-w-xl" : ""
                      }`}
                  >
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
