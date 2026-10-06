import HeroSection from "./hero/HeroSection";
import ProjectCounters from "./project-counters/ProjectCounters";
import TechMarquee from "./tech-marquee/TechMarquee";
import HomeSections from "./HomeSections";

export default function HomePageContent() {
  return (
    <>
      <HeroSection />
      <ProjectCounters />
      <TechMarquee />
      <HomeSections />
    </>
  );
}
