import { notFound } from "next/navigation";
import HomePageContent from "@/src/components/home/HomePageContent";
import SectionRouteScroll from "@/src/components/shared/SectionRouteScroll";
import { HOME_SECTION_ROUTES } from "@/src/components/shared/section-routes";

export const revalidate = 60;

export default async function HomeSectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const route = HOME_SECTION_ROUTES.find(({ href }) => href.slice(1) === section);

  if (!route) notFound();

  return (
    <>
      <SectionRouteScroll sectionId={route.sectionId} />
      <HomePageContent />
    </>
  );
}
