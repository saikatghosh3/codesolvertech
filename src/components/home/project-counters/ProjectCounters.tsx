import CountersExplorer from "./CountersExplorer";

function CountersBackdrop() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-40 w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/[0.06] blur-[100px]" />
  );
}

/** Compact trust strip placed directly below the hero. */
export default function ProjectCounters() {
  return (
    <section className="relative z-10 -mt-3 pb-6 sm:-mt-5 sm:pb-8 overflow-hidden">
      <CountersBackdrop />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <CountersExplorer />
      </div>
    </section>
  );
}