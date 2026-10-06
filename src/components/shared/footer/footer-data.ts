import { MessageCircle, Phone, Mail, LucideIcon } from "lucide-react";
import FacebookIcon from "./FacebookIcon";
import InstagramIcon from "./InstagramIcon";
import type { FC } from "react";
import { HOME_SECTION_ROUTES } from "../section-routes";

export const CAPABILITIES = [
  { label: "Full-Stack Web Apps", href: "/services" },
  { label: "SaaS Platform Architecture", href: "/services" },
  { label: "Headless E-Commerce", href: "/services" },
  { label: "Bespoke UI/UX & Motion", href: "/services" },
  { label: "API & Cloud Integrations", href: "/services" },
];

export const FOOTER_NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  ...HOME_SECTION_ROUTES.map(({ label, href }) => ({ label, href })),
];

export interface SocialLink {
  icon: LucideIcon | FC<{ size?: number }>;
  href: string;
  title: string;
  target?: string;
  hoverClass?: string;
}

export const SOCIAL_CHANNELS: SocialLink[] = [
  {
    icon: MessageCircle,
    href: "https://wa.me/8801628855246",
    title: "WhatsApp",
    target: "_blank",
    hoverClass: "hover:text-[#25D366] dark:hover:text-[#25D366]",
  },
  {
    icon: Phone,
    href: "tel:+8801628855246",
    title: "Call Us",
    hoverClass: "hover:text-[#007AFF] dark:hover:text-[#0A84FF]",
  },
  {
    icon: Mail,
    href: "mailto:techcodesolver@gmail.com",
    title: "Email Us",
    hoverClass: "hover:text-[#EA4335] dark:hover:text-[#EA4335]",
  },
  {
    icon: FacebookIcon,
    href: "https://www.facebook.com/profile.php?id=61595195812392",
    title: "Facebook",
    target: "_blank",
    hoverClass: "hover:text-[#1877F2] dark:hover:text-[#1877F2]",
  },
  {
    icon: InstagramIcon,
    href: "https://www.instagram.com/codesolvertech",
    title: "Instagram",
    target: "_blank",
    hoverClass: "hover:text-[#E1306C] dark:hover:text-[#E1306C]",
  },
];

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
  { label: "Security & SLA", href: "/security" },
];
