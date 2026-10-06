import React from "react";

export interface TechItem {
  id: string;
  name: string;
  shortLabel: string;
  version: string;
  category: "all" | "frontend" | "backend" | "cloud";
  role: string;
  desc: string;
  whyWeUse: string;
  metric: string;
  color: string;
  glowColor: string;
  x: number;
  y: number;
  icon: React.ReactNode;
}

export const TECHNOLOGIES: TechItem[] = [
  // Frontend
  {
    id: "typescript",
    name: "TypeScript",
    shortLabel: "TS",
    version: "v5.6",
    category: "frontend",
    role: "Type-Safe Foundation",
    desc: "Strict type contracts eliminate runtime bugs before deployment.",
    whyWeUse: "Guarantees 100% type soundness.",
    metric: "0 Regressions",
    color: "#3178c6",
    glowColor: "rgba(49, 120, 198, 0.5)",
    x: 180,
    y: 75,
    icon: <span className="font-bold text-xs text-[#3178c6] font-mono">TS</span>,
  },
  {
    id: "nextjs",
    name: "Next.js",
    shortLabel: "Next.js",
    version: "v16.3",
    category: "frontend",
    role: "Production React Framework",
    desc: "Hybrid SSR, Server Components, and optimized Core Web Vitals.",
    whyWeUse: "Blazing fast initial load and SEO.",
    metric: "Sub-Sec TTFB",
    color: "#0f172a",
    glowColor: "rgba(15, 23, 42, 0.4)",
    x: 100,
    y: 165,
    icon: (
      <svg width="20" height="20" viewBox="0 0 180 180" fill="none">
        <circle cx="90" cy="90" r="90" className="fill-slate-900 dark:fill-white" />
        <path d="M149.5 157.5L69.1 54H54v72h12.3V69.6l73.3 94.1c3.5-1.9 6.8-4 9.9-6.2z" className="fill-white dark:fill-slate-950" />
        <rect x="115" y="54" width="12" height="72" className="fill-white dark:fill-slate-950" />
      </svg>
    ),
  },
  {
    id: "react",
    name: "React 19",
    shortLabel: "React",
    version: "v19",
    category: "frontend",
    role: "Reactive Core",
    desc: "Concurrent rendering and server actions for responsive web UI.",
    whyWeUse: "World standard for component UI.",
    metric: "Concurrent",
    color: "#61dafb",
    glowColor: "rgba(97, 218, 251, 0.5)",
    x: 70,
    y: 260,
    icon: (
      <svg width="22" height="22" viewBox="0 0 115 100" fill="#61dafb">
        <circle cx="57.5" cy="50" r="13" />
        <ellipse cx="57.5" cy="50" rx="55" ry="20" fill="none" stroke="#61dafb" strokeWidth="6" transform="rotate(30 57.5 50)" />
        <ellipse cx="57.5" cy="50" rx="55" ry="20" fill="none" stroke="#61dafb" strokeWidth="6" transform="rotate(90 57.5 50)" />
        <ellipse cx="57.5" cy="50" rx="55" ry="20" fill="none" stroke="#61dafb" strokeWidth="6" transform="rotate(150 57.5 50)" />
      </svg>
    ),
  },
  {
    id: "framer",
    name: "Framer Motion",
    shortLabel: "Framer",
    version: "v13",
    category: "frontend",
    role: "Kinetic UI Engine",
    desc: "Hardware-accelerated micro-interactions and layout transitions.",
    whyWeUse: "Cinematic 60fps fluidity.",
    metric: "60 FPS",
    color: "#ec4899",
    glowColor: "rgba(236, 72, 153, 0.5)",
    x: 100,
    y: 355,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24">
        <path d="M4 0h16v8h-8z" fill="#ec4899" />
        <path d="M4 8h8l8 8H4z" fill="#f43f5e" />
        <path d="M12 16l-8 8v-8z" fill="#a855f7" />
      </svg>
    ),
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    shortLabel: "Tailwind",
    version: "v4",
    category: "frontend",
    role: "Design Token Architecture",
    desc: "Utility-first design tokens with zero runtime overhead.",
    whyWeUse: "Design consistency & speed.",
    metric: "Zero Runtime",
    color: "#00e5ff",
    glowColor: "rgba(0, 229, 255, 0.5)",
    x: 180,
    y: 445,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#00e5ff">
        <path d="M12 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.1 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.5-2.6-5.5-2.6zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.1 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.1-1.2-2.5-2.6-5.5-2.6z" />
      </svg>
    ),
  },

  // Backend & Cloud
  {
    id: "nodejs",
    name: "Node.js & Express",
    shortLabel: "Node.js",
    version: "v20 LTS",
    category: "backend",
    role: "High-Throughput Runtime",
    desc: "Asynchronous microservices capable of millions of concurrent requests.",
    whyWeUse: "Handles concurrent I/O efficiently.",
    metric: "10k+ Req/s",
    color: "#22c55e",
    glowColor: "rgba(34, 197, 94, 0.5)",
    x: 880,
    y: 75,
    icon: <span className="font-bold text-[10px] text-[#22c55e] font-mono">NODE</span>,
  },
  {
    id: "postgres",
    name: "PostgreSQL & Prisma",
    shortLabel: "Postgres",
    version: "v16",
    category: "backend",
    role: "Relational Data Store",
    desc: "ACID-compliant storage with type-safe Prisma ORM queries.",
    whyWeUse: "Rock-solid data integrity.",
    metric: "ACID Safe",
    color: "#3b82f6",
    glowColor: "rgba(59, 130, 246, 0.5)",
    x: 960,
    y: 165,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14a9 3 0 0018 0V5M3 12a9 3 0 0018 0" />
      </svg>
    ),
  },
  {
    id: "mongodb",
    name: "MongoDB",
    shortLabel: "MongoDB",
    version: "v7.0",
    category: "backend",
    role: "Document & Schema Agility",
    desc: "Flexible JSON document store tailored for rapid prototyping and dynamic payloads.",
    whyWeUse: "High-speed document retrieval.",
    metric: "NoSQL",
    color: "#10b981",
    glowColor: "rgba(16, 185, 129, 0.5)",
    x: 990,
    y: 260,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="#10b981">
        <path d="M12 0C12 0 4.5 7.5 4.5 14C4.5 18.5 7.8 22 12 24C16.2 22 19.5 18.5 19.5 14C19.5 7.5 12 0 12 0zm0 22C8.7 20.3 6.5 17.5 6.5 14c0-5.1 4.7-10.9 5.5-11.9.8 1 5.5 6.8 5.5 11.9 0 3.5-2.2 6.3-5.5 8z" />
      </svg>
    ),
  },
  {
    id: "graphql",
    name: "GraphQL & REST",
    shortLabel: "APIs",
    version: "v16",
    category: "backend",
    role: "Unified Gateway Layer",
    desc: "Declarative data querying that prevents over-fetching on mobile & web.",
    whyWeUse: "Client-driven minimal payload.",
    metric: "0 Overfetch",
    color: "#e11d48",
    glowColor: "rgba(225, 29, 72, 0.5)",
    x: 960,
    y: 355,
    icon: <span className="font-bold text-[10px] text-[#e11d48] font-mono">GQL</span>,
  },
  {
    id: "docker",
    name: "Docker & Cloud CI/CD",
    shortLabel: "Docker",
    version: "v27",
    category: "cloud",
    role: "Containerized DevOps",
    desc: "Automated pipelines, reproducible containers, and zero-downtime edge deployments.",
    whyWeUse: "Parity between dev and cloud.",
    metric: "99.9% Uptime",
    color: "#0284c7",
    glowColor: "rgba(2, 132, 199, 0.5)",
    x: 880,
    y: 445,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="#0284c7">
        <path d="M2.5 12.5H0V15h2.5zm3.5 0H3.5V15H6zm0-3.5H3.5V11.5H6zm3.5 3.5H7V15h2.5zm0-3.5H7V11.5h2.5zm0-3.5H7V8h2.5zm3.5 7H10.5V15H13zm0-3.5H10.5V11.5H13zm0-3.5H10.5V8H13zm3.5 7H14V15h2.5zm7.4 1c-.3-2.3-2.3-4-3.6-4.1-.2 0-.4 0-.6.1-.9-1.4-2.5-2.3-4.4-2.3V15h7.6c.8-.4 1-1.1 1-1.5z" />
      </svg>
    ),
  },
];
