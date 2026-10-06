import { Suspense } from "react";
import ProjectsData from "./ProjectsData";
import ProjectsGridSkeleton from "./ProjectsGridSkeleton";
import SectionHeading from "@/src/components/shared/SectionHeading";

/**
 * Server Component shell. The heading, description and background decor
 * are static, so they never reach the browser; only the browser island
 * below ships client JS.
 *
 * The database read lives behind a `<Suspense>` boundary rather than in
 * `app/page.tsx` so the hero and every other section can flush to the
 * browser while this one section's query is still in flight.
 */
export default function ProjectsShowcase() {
  return (
    <section id="projects" className="defer-render pt-10 sm:pt-14 pb-16 sm:pb-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#00e5ff_1px,transparent_1px)] bg-size-[32px_32px]" />
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 w-140 h-100 bg-primary/10 rounded-full blur-[140px] -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          title="Featured work,"
          accent="made for real needs"
          description="A selection of digital products and platforms we have designed and shipped with our clients."
          className="mb-12 sm:mb-16"
        />

        <Suspense fallback={<ProjectsGridSkeleton />}>
          <ProjectsData />
        </Suspense>
      </div>
    </section>
  );
}
