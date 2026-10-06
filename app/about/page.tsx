import type { Metadata } from "next";
import AboutHero from "@/src/components/about/AboutHero";
import PurposePrinciples from "@/src/components/about/PurposePrinciples";
import LeadershipSection from "@/src/components/about/LeadershipSection";
import TeamDisciplines from "@/src/components/about/TeamDisciplines";
import AboutCTA from "@/src/components/about/AboutCTA";

export const metadata: Metadata = {
  title: "About Us | CodeSolverTech - Modern Full-Stack Digital Agency",
  description:
    "Learn about CodeSolverTech, our mission, core principles, executive leadership, and specialized engineering disciplines across Frontend, Backend, QA, and DevOps.",
};

// Enable ISR (Incremental Static Regeneration) - cached and regenerated every hour
export const revalidate = 3600;

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <AboutHero />
      <PurposePrinciples />
      <LeadershipSection />
      <TeamDisciplines />
      <AboutCTA />
    </div>
  );
}
