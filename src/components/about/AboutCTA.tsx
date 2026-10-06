import { ArrowRight, Sparkles, MessageCircle, ShieldCheck, Zap } from "lucide-react";
import Link from "next/link";

export default function AboutCTA() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden bg-background">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[45rem] h-[25rem] bg-cyan-500/10 rounded-full blur-[160px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl p-[1.5px] overflow-hidden group shadow-2xl">
          {/* Rotating Border Beam */}
          <div
            className="absolute -inset-[200%] animate-border-beam pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity"
            style={{
              background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 270deg, #00e5ff 330deg, #a855f7 360deg)`,
            }}
          />

          <div className="relative rounded-[22px] sm:rounded-[29px] p-8 sm:p-14 text-center overflow-hidden bg-white dark:bg-gradient-to-b dark:from-[#090e1f]/95 dark:via-[#070b18]/90 dark:to-[#05070f]/95 backdrop-blur-3xl border border-slate-200 dark:border-transparent shadow-xl">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-text-main tracking-tight mb-4 leading-tight">
              Ready to Work With Us?
            </h2>

            <p className="text-xs sm:text-base text-text-muted max-w-xl mx-auto mb-8 leading-relaxed">
              Let&apos;s build something extraordinary together. Take the first step and let&apos;s discuss how we can turn your digital vision into high-impact software.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 mb-10">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-primary hover:bg-primary-dark text-white font-bold text-sm sm:text-base transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-primary/30"
              >
                <span>Start a Project</span>
                <ArrowRight size={16} />
              </Link>

              <a
                href="https://wa.me/8801628855246"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-slate-100 hover:bg-slate-200 dark:bg-[#070e1c] dark:hover:bg-[#0b1730] text-slate-800 dark:text-white font-medium text-sm sm:text-base border border-slate-200 dark:border-white/10 transition-all duration-300 hover:scale-105 active:scale-95 shadow-md"
              >
                <MessageCircle size={17} className="text-emerald-500 dark:text-emerald-400" />
                <span>Direct WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
