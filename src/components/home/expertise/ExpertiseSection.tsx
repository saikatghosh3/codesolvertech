import SectionHeading from "@/src/components/shared/SectionHeading";
import ExpertiseBackdrop from "./ExpertiseBackdrop";
import ExpertiseCardGrid from "./ExpertiseCardGrid";

/**
 * Server Component. Every interaction in this section is a CSS hover rule or
 * a snap scroll, so the whole methodology block renders on the server and
 * ships no client JavaScript.
 */
export default function ExpertiseSection() {
  return (
    <section
      id="services"
      className="defer-render pt-10 sm:pt-14 pb-14 sm:pb-20 relative overflow-hidden bg-background"
    >
      <ExpertiseBackdrop />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Turning Ideas Into"
          accent="Digital Solutions"
          description="Every successful product starts with understanding the people and goals behind it. We work with you to shape the right plan, design and build a solution that fits your needs, then test, launch, and support it-so you always know what comes next."
          className="mb-8 sm:mb-12"
        />

        <ExpertiseCardGrid />
      </div>
    </section>
  );
}
