import ContactSection from "./contact/ContactSection";
import ExpertiseSection from "./expertise/ExpertiseSection";
import FAQSection from "./faq/FAQSection";
import PricingSection from "./pricing/PricingSection";
import ProjectsShowcase from "./projects-showcase/ProjectsShowcase";
import TechStackSection from "./tech-stack/TechStackSection";

/**
 * Composition root for the lower homepage sections.
 *
 * These are plain Server Component imports on purpose. `next/dynamic` only
 * lazy-loads the Client Components a dynamic Server Component happens to
 * pull in, so wrapping server sections in it added indirection without
 * saving any client JavaScript. Each section owns its own boundary: the
 * static shell renders on the server and only the interactive island inside
 * it ships to the browser.
 *
 * No data is threaded through this component. The showcase query resolves
 * inside its own Suspense boundary so nothing here waits on it.
 */
export default function HomeSections() {
  return (
    <>
      <TechStackSection />
      <ExpertiseSection />
      <ProjectsShowcase />
      <PricingSection />
      <FAQSection />
      <ContactSection />
    </>
  );
}

