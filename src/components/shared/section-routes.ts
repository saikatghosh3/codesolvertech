export const HOME_SECTION_ROUTES = [
  { label: "Tech Stack", href: "/tech-stack", sectionId: "tech-stack" },
  { label: "Services", href: "/services", sectionId: "services" },
  { label: "Projects", href: "/projects", sectionId: "projects" },
  { label: "Pricing", href: "/pricing", sectionId: "pricing" },
  { label: "FAQ", href: "/faq", sectionId: "faq" },
  { label: "Contact", href: "/contact", sectionId: "contact" },
] as const;

export function getHomeSectionRoute(pathname: string) {
  return HOME_SECTION_ROUTES.find((route) => route.href === pathname);
}
