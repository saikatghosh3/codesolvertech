export interface AboutStat {
  value: string;
  label: string;
  subLabel: string;
  iconName: "check" | "trending" | "shield";
}

export interface PrincipleCard {
  id: string;
  tag: string;
  title: string;
  description: string;
  accentColor: string;
  isWide?: boolean;
}

export interface Leader {
  id: string;
  name: string;
  role: string;
  badge: string;
  bio: string;
  image: string;
  accentColor: string;
  isReversed?: boolean;
  email: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export interface Discipline {
  id: string;
  number: string;
  name: string;
  description: string;
  coreStack: string[];
  accentColor: string;
  isReversed?: boolean;
  members: TeamMember[];
}

export const ABOUT_STATS: AboutStat[] = [
  {
    value: "100%",
    label: "Client-Centric",
    subLabel: "Approach",
    iconName: "check",
  },
  {
    value: "Double-Digit",
    label: "Growth Year Over Year",
    subLabel: "Sustainable Velocity",
    iconName: "trending",
  },
  {
    value: "Scalable",
    label: "Clean Architecture",
    subLabel: "Enterprise-Grade",
    iconName: "shield",
  },
];

export const PURPOSE_CARDS: PrincipleCard[] = [
  {
    id: "purpose",
    tag: "PURPOSE",
    title: "Why We Exist",
    description:
      "To bridge the gap between complex technology and intuitive digital experiences. We empower businesses to reach their highest potential by creating robust, high-performance web products that users love.",
    accentColor: "#0284c7",
  },
  {
    id: "vision",
    tag: "VISION",
    title: "Where We're Going",
    description:
      "To become a globally recognized leader in custom software development, delivering extraordinary value through cutting-edge design, resilient architectures, and unmatched client collaboration.",
    accentColor: "#00e5ff",
  },
  {
    id: "values",
    tag: "VALUES",
    title: "What Guides Us",
    description:
      "Craftsmanship over speed, transparency over jargon, and continuous improvement over complacency. We treat every project like our own and measure our success strictly through the value we create for clients.",
    accentColor: "#38bdf8",
    isWide: true,
  },
];

export const LEADERS: Leader[] = [
  {
    id: "suvro",
    name: "Suvro Biswas",
    role: "Chief Executive Officer",
    badge: "CEO & FOUNDER",
    bio: "Steers strategic vision, client partnerships, and executive direction. Obsessed with high-performance digital craft, driving the company to build transformative software for ambitious global clients.",
    image: "/images/team/suvro-biswas.jpeg",
    accentColor: "#00e5ff",
    isReversed: false,
    email: "shuvo.249963@gmail.com",
  },
  {
    id: "saikat",
    name: "Saikat Ghosh",
    role: "CTO & Co-Founder",
    badge: "CTO & CO-FOUNDER",
    bio: "Full-stack architect obsessed with performance, scalability, and clean code. Leads the technical vision and ensures every product meets the highest engineering standards.",
    image: "/images/team/saikat-ghosh.jpeg",
    accentColor: "#a855f7",
    isReversed: true,
    email: "saikat10ghosh@gmail.com",
  },
  {
    id: "sakhawat",
    name: "Md Sakhawat Hossain",
    role: "Chief Operating Officer",
    badge: "COO",
    bio: "Operations expert who keeps the engine running. Streamlines workflows, manages client relationships, and ensures every project is delivered on time and beyond expectations.",
    image: "/images/team/sakhawat-hossain.png",
    accentColor: "#10b981",
    isReversed: false,
    email: "hmdsakhawat236@gmail.com",
  },
];

export const DISCIPLINES: Discipline[] = [
  {
    id: "frontend",
    number: "01",
    name: "Frontend Team",
    description:
      "Specialized in crafting pixel-perfect, accessible, and high-performance user interfaces. We transform design systems into fluid, responsive web apps with sub-second page loads.",
    coreStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Redux"],
    accentColor: "#00e5ff",
    isReversed: false,
    members: [
      {
        name: "Soumik Ahmed",
        role: "Senior Frontend Engineer",
        image: "https://images.unsplash.com/photo-1532284166236-8a7bb97578e9?auto=format&fit=crop&q=80&w=500",
      },
      {
        name: "Farhana Zannat",
        role: "UI/UX Designer & Dev",
        image: "/images/team/farhana-zannat.png",
      },
      {
        name: "Hasibul Hasan",
        role: "Frontend Developer",
        image: "/images/team/hasibul-hasan.png",
      },
    ],
  },
  {
    id: "backend",
    number: "02",
    name: "Backend Team",
    description:
      "Our backend engineers architect resilient, scalable microservices, secure APIs, and reliable database layers. We prioritize data integrity, rock-solid security, and high concurrent throughput.",
    coreStack: ["Node.js", "Express.js", "Python", "MongoDB", "PostgreSQL", "Redis"],
    accentColor: "#0284c7",
    isReversed: true,
    members: [
      {
        name: "Ashikur Rahman",
        role: "Senior Backend Engineer",
        image: "/images/team/ashikur-rahman.png",
      },
      {
        name: "Nusrat Jahan",
        role: "Backend Engineer",
        image: "/images/team/nusrat-jahan.png",
      },
    ],
  },
  {
    id: "qa",
    number: "03",
    name: "QA Team",
    description:
      "Quality is non-negotiable. Our QA team ensures every release is battle-tested by designing comprehensive automated and manual test pipelines, preventing regressions and edge cases.",
    coreStack: ["Jest", "Cypress", "Playwright", "Selenium", "Postman", "TestRail"],
    accentColor: "#38bdf8",
    isReversed: false,
    members: [
      {
        name: "Mahmudul Hasan",
        role: "Lead QA Engineer",
        image: "/images/team/mahmudul-hasan.png",
      },
      {
        name: "Tanzeela Rahman",
        role: "QA Automation Specialist",
        image: "/images/team/tanzeela-rahman.png",
      },
    ],
  },
  {
    id: "devops",
    number: "04",
    name: "DevOps Team",
    description:
      "Our DevOps engineers build robust automated CI/CD pipelines, optimize cloud infrastructure, and ensure 99.99% system availability with automated failovers, zero-downtime releases, and real-time observability telemetry.",
    coreStack: ["Docker", "AWS", "Vercel", "GitHub Actions", "Terraform", "Nginx"],
    accentColor: "#00e5ff",
    isReversed: true,
    members: [
      {
        name: "Fahim Shahriar",
        role: "DevOps & Cloud Engineer",
        image: "/images/team/fahim-shahriar.png",
      },
      {
        name: "Tahsin Rashed",
        role: "Infrastructure Architect",
        image: "/images/team/tahsin-rashed.png",
      },
    ],
  },
];
