export interface PricingTier {
  id: string;
  name: string;
  price: string;
  billingText?: string;
  badge?: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  buttonText?: string;
  accentColor?: string;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "t1",
    name: "Starter",
    price: "$149 - 199",
    billingText: "STARTING AT",
    badge: "Essential Launch",
    description: "Perfect for small businesses",
    buttonText: "Start Project",
    accentColor: "#00e5ff",
    features: [
      "Custom Landing Page",
      "Responsive Design",
      "Contact Form & Leads",
      "SEO Optimization",
      "Fast Performance",
    ],
  },
  {
    id: "t2",
    name: "Professional",
    price: "$299 - 600",
    billingText: "MOST POPULAR",
    badge: "MOST POPULAR",
    isPopular: true,
    description: "Ideal for growing companies",
    buttonText: "Get Quote",
    accentColor: "#0284c7",
    features: [
      "Company Website",
      "School Website",
      "Hospital Website",
      "News website",
      "Restaurant Website",
      "E-commerce",
      "Portfolio",
      "Real Estate Website",
    ],
  },
  {
    id: "t3",
    name: "Premium",
    price: "Let's Talk",
    billingText: "ON DISCUSSION",
    badge: "Enterprise Custom",
    description: "Large scale & corporate",
    buttonText: "Contact Sales",
    accentColor: "#38bdf8",
    features: [
      "Custom Web Application",
      "Advance Admin Panel",
      "Role & Permission Management",
      "Analytics Dashboard",
      "Advance API Integration",
      "Payment Gateway",
    ],
  },
];
