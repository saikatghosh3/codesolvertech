import { Code2, Database, ShieldCheck, Terminal } from "lucide-react";
import Image from "next/image";
import { DISCIPLINES } from "@/src/components/about/about-data";

const DISCIPLINE_ICONS: Record<string, React.ReactNode> = {
  frontend: <Code2 size={24} className="text-cyan-400" />,
  backend: <Database size={24} className="text-primary" />,
  qa: <ShieldCheck size={24} className="text-cyan-400" />,
  devops: <Terminal size={24} className="text-cyan-400" />,
};

export default function TeamDisciplines() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden bg-slate-50/50 dark:bg-[#060913]/70 border-t border-slate-200 dark:border-white/5 transition-colors duration-300">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[60rem] h-[30rem] bg-cyan-500/5 rounded-full blur-[200px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-20 sm:space-y-28">
          {DISCIPLINES.map((team) => {
            const isReversed = team.isReversed;

            return (
              <div
                key={team.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Discipline Information Column */}
                <div
                  className={`lg:col-span-5 ${isReversed ? "lg:order-2 lg:text-right" : "lg:order-1 lg:text-left"
                    }`}
                >
                  <div
                    className={`flex items-center gap-3 mb-3 ${isReversed ? "lg:justify-end" : "lg:justify-start"
                      }`}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center border shadow-sm"
                      style={{
                        backgroundColor: `${team.accentColor}15`,
                        borderColor: `${team.accentColor}35`,
                      }}
                    >
                      {DISCIPLINE_ICONS[team.id]}
                    </div>

                    <div>
                      <span className="text-[10px] font-mono tracking-widest uppercase text-text-muted block">
                        TEAM DISCIPLINE
                      </span>
                      <span
                        className="text-xs font-mono font-bold"
                        style={{ color: team.accentColor }}
                      >
                        PHASE {team.number}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-text-main tracking-tight mb-3">
                    {team.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-text-muted leading-relaxed mb-6">
                    {team.description}
                  </p>

                  <div>
                    <span
                      className={`text-[11px] font-mono font-semibold uppercase tracking-wider block mb-2 text-text-muted ${isReversed ? "lg:text-right" : ""
                        }`}
                    >
                      Core Stack:
                    </span>
                    <div
                      className={`flex flex-wrap gap-1.5 ${isReversed ? "lg:justify-end" : "lg:justify-start"
                        }`}
                    >
                      {team.coreStack.map((tech, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-700 dark:text-white/90 shadow-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Team Members Column */}
                <div
                  className={`lg:col-span-7 ${isReversed ? "lg:order-1" : "lg:order-2"
                    }`}
                >
                  <div
                    className={`grid ${team.members.length === 3
                        ? "grid-cols-1 sm:grid-cols-3"
                        : "grid-cols-1 sm:grid-cols-2"
                      } gap-4 sm:gap-5`}
                  >
                    {team.members.map((member, mIdx) => (
                      <div
                        key={mIdx}
                        className="relative rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-white/20 bg-white dark:bg-[#080d19]/90 backdrop-blur-xl shadow-md hover:shadow-xl dark:shadow-lg transition-all duration-300 group overflow-hidden flex flex-col items-center text-center hover:-translate-y-1 cursor-pointer"
                      >
                        {/* Member Avatar */}
                        <div className="relative mb-3.5">
                          <div
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden relative border-2 transition-transform duration-300 group-hover:scale-105 shadow-md"
                            style={{
                              borderColor: `${team.accentColor}40`,
                            }}
                          >
                            <Image
                              src={member.image}
                              alt={member.name}
                              fill
                              sizes="(max-width: 640px) 80px, 96px"
                              className="object-cover object-top"
                            />
                          </div>

                          <span
                            className="absolute bottom-1 right-1 w-3 h-3 rounded-full border-2 border-white dark:border-[#080d19] animate-pulse"
                            style={{ backgroundColor: team.accentColor }}
                          />
                        </div>

                        <h4 className="text-sm sm:text-base font-bold text-text-main mb-1 tracking-tight">
                          {member.name}
                        </h4>

                        <p className="text-[11px] font-mono text-text-muted leading-tight">
                          {member.role}
                        </p>
                      </div>
                    ))}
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
