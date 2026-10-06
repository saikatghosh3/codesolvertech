import { Sparkles, Mail, Award } from "lucide-react";
import Image from "next/image";
import { LEADERS } from "@/src/components/about/about-data";

export default function LeadershipSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="absolute top-1/3 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[160px] -z-10 pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-blue-600/5 rounded-full blur-[160px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 sm:mb-20">

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-main tracking-tight mb-3">
            Meet Our{" "}
            <span className="bg-linear-to-r from-primary via-cyan-500 to-blue-600 bg-clip-text text-transparent">
              Leaders
            </span>
          </h2>

          <p className="text-xs sm:text-base text-text-muted max-w-xl mx-auto">
            The visionaries driving innovation, architectural excellence, and engineering craft at CodeSolverTech.
          </p>
        </div>

        {/* Leaders List */}
        <div className="space-y-8 sm:space-y-12">
          {LEADERS.map((leader, index) => {
            const isReversed = leader.isReversed;

            return (
              <div
                key={leader.id}
                className="relative rounded-3xl p-[1.5px] overflow-hidden group shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Rotating Border Beam */}
                <div
                  className="absolute inset-[-200%] animate-border-beam pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 270deg, ${leader.accentColor} 340deg, ${leader.accentColor} 360deg)`,
                  }}
                />

                {/* Inner Card Container */}
                <div className="relative rounded-[22px] sm:rounded-[29px] p-6 sm:p-10 bg-white dark:bg-[#070c18]/95 backdrop-blur-3xl w-full h-full overflow-hidden border border-slate-200 dark:border-transparent">
                  <div
                    className={`flex flex-col ${isReversed ? "md:flex-row-reverse" : "md:flex-row"
                      } items-center gap-6 sm:gap-10`}
                  >
                    {/* Leader Avatar */}
                    <div className="relative shrink-0 flex items-center justify-center">
                      <div className="w-36 h-36 sm:w-44 sm:h-44 md:w-48 md:h-48 rounded-full overflow-hidden relative bg-slate-100 dark:bg-[#0a0f1d] border-2 border-slate-200 dark:border-white/10 shadow-lg group-hover:scale-105 transition-transform duration-500">
                        <Image
                          src={leader.image}
                          alt={leader.name}
                          fill
                          sizes="(max-width: 640px) 150px, 200px"
                          className={`object-cover ${leader.id === "suvro" ? "object-[center_40%]" : "object-top"}`}
                          priority={index === 0}
                        />
                      </div>

                      {/* Active Status Badge */}
                      <div className="absolute -bottom-2 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white dark:bg-[#070c18] border border-slate-200 dark:border-white/15 text-[10px] font-mono text-text-main shadow-md">
                        <span
                          className="w-2 h-2 rounded-full animate-pulse"
                          style={{ backgroundColor: leader.accentColor }}
                        />
                        <span className="font-semibold uppercase tracking-wider">Leader</span>
                      </div>
                    </div>

                    {/* Leader Info */}
                    <div className={`flex-1 text-center ${isReversed ? "md:text-right" : "md:text-left"}`}>
                      <div className={`flex items-center gap-2 mb-2.5 justify-center ${isReversed ? "md:justify-end" : "md:justify-start"}`}>
                        <span
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono font-bold tracking-wider uppercase border shadow-sm"
                          style={{
                            color: leader.accentColor,
                            borderColor: `${leader.accentColor}40`,
                            backgroundColor: `${leader.accentColor}15`,
                          }}
                        >
                          <Award size={12} />
                          <span>{leader.badge}</span>
                        </span>
                      </div>

                      <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-text-main mb-2 tracking-tight">
                        {leader.name}
                      </h3>

                      <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-4 max-w-2xl">
                        {leader.bio}
                      </p>

                      <div
                        className={`h-1 w-16 rounded-full mb-5 ${isReversed ? "mx-auto md:ml-auto md:mr-0" : "mx-auto md:mx-0"
                          }`}
                        style={{
                          background: `linear-gradient(90deg, ${leader.accentColor}, transparent)`,
                        }}
                      />

                      <div className={`flex items-center gap-3 justify-center ${isReversed ? "md:justify-end" : "md:justify-start"}`}>
                        <a
                          href={`mailto:${leader.email}`}
                          className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/4 border border-slate-200 dark:border-white/10 text-slate-600 hover:text-primary dark:text-text-muted dark:hover:text-white dark:hover:bg-white/8 transition-all hover:scale-105 shadow-sm"
                          title={`Email ${leader.name}`}
                        >
                          <Mail size={15} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
