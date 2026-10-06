import TechStackExplorer from "./TechStackExplorer";
import StaticOrbitLayer from "./StaticOrbitLayer";
import SectionHeading from "@/src/components/shared/SectionHeading";

export default function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="defer-render pt-10 sm:pt-14 lg:pt-16 pb-14 sm:pb-20 relative overflow-hidden bg-background"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35rem] sm:w-220 h-100 sm:h-140 bg-cyan-500/5 rounded-full blur-[140px] sm:blur-[200px] pointer-events-none -z-10" />
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.025] pointer-events-none bg-[radial-gradient(#0284c7_1px,transparent_1px)] dark:bg-[radial-gradient(#00e5ff_1px,transparent_1px)] bg-size-[24px_24px] sm:bg-size-[32px_32px]" />

      <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <SectionHeading
          title="Tools & Technologies"
          description="A modern stack chosen for performance, scalability, and developer happiness."
        />
        <TechStackExplorer staticLayer={<StaticOrbitLayer />} />
      </div>
    </section>
  );
}
