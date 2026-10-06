import HomePageContent from "@/src/components/home/HomePageContent";

// ISR: Incremental Static Regeneration (revalidates page in background every 60s)
export const revalidate = 60;

/**
 * No `await` in the page itself on purpose. The one database read on this
 * page lives in `ProjectsShowcase`'s Suspense boundary so it streams in on
 * its own instead of blocking the rest of the homepage behind
 * a single query.
 */
export default function Home() {
  return <HomePageContent />;
}
