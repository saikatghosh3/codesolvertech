import { HOME_SECTION_ROUTES } from "../section-routes";

export interface NavLink {
  name: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { name: "Home", href: "/" },
  ...HOME_SECTION_ROUTES.map(({ label, href }) => ({ name: label, href })),
  { name: "About", href: "/about" },
];

export const NAV_SECTIONS = [
  "contact",
  "faq",
  "pricing",
  "projects",
  "services",
  "tech-stack",
];
