import { Mail, MessageCircle, Clock, ShieldCheck, type LucideIcon } from "lucide-react";

/* ------------------------------------------------------------------ */
/* Direct contact channels and the trust points under them. Pure data  */
/* with no "use client", so this list is rendered by the server half of  */
/* the section and never ships as client code.                        */
/* ------------------------------------------------------------------ */

export interface ChannelItem {
  icon: LucideIcon;
  label: string;
  sublabel: string;
  href: string;
  hoverBorder: string;
  iconBg: string;
  hoverText: string;
  /** Renders the pulsing availability dot and opens in a new tab. */
  isLive?: boolean;
}

export const CONTACT_CHANNELS: ChannelItem[] = [
  {
    icon: Mail,
    label: "techcodesolver@gmail.com",
    sublabel: "For RFPs, architecture consultations & estimates",
    href: "mailto:techcodesolver@gmail.com",
    hoverBorder: "hover:border-primary/40",
    iconBg: "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-background",
    hoverText: "group-hover:text-primary",
  },
  {
    icon: MessageCircle,
    label: "+880 162 885 5246",
    sublabel: "Direct WhatsApp messaging & instant response",
    href: "https://wa.me/8801628855246",
    hoverBorder: "hover:border-emerald-500/40",
    iconBg: "bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-background",
    hoverText: "group-hover:text-emerald-400",
    isLive: true,
  },
];

export interface TrustPoint {
  icon: LucideIcon;
  text: string;
}

export const TRUST_POINTS: TrustPoint[] = [
  { icon: Clock, text: "Rapid response guaranteed — we reply within 2 business hours." },
  { icon: ShieldCheck, text: "Mutual Non-Disclosure Agreements (NDA) available upon request." },
];
