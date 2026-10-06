import type { OrbitRing } from "./hero-data";

/* Concentric ring geometry for the hero radar. Pure data, precomputed once
   at module load: the whole radar is CSS-animated, so nothing here ever
   re-renders. */
export const ORBIT_RINGS: OrbitRing[] = [
  {
    sizePercent: 100,
    duration: 60,
    reverse: false,
    icons: [
      { name: "React", url: "/images/tech-icons/react.svg", size: 48, isMonochrome: false },
      { name: "Firebase", url: "/images/tech-icons/firebase.svg", size: 44, isMonochrome: false },
      { name: "Figma", url: "/images/tech-icons/figma.svg", size: 36, isMonochrome: false },
      { name: "Python", url: "/images/tech-icons/python.svg", size: 40, isMonochrome: false },
      { name: "Vercel", url: "/images/tech-icons/vercel.svg", size: 44, isMonochrome: true },
      { name: "PostgreSQL", url: "/images/tech-icons/postgresql.svg", size: 40, isMonochrome: false },
      { name: "Redis", url: "/images/tech-icons/redis.svg", size: 36, isMonochrome: false },
    ],
  },
  {
    sizePercent: 75,
    duration: 45,
    reverse: true,
    icons: [
      { name: "Next.js", url: "/images/tech-icons/nextjs.svg", size: 48, isMonochrome: true },
      { name: "Tailwind", url: "/images/tech-icons/tailwind.svg", size: 44, isMonochrome: false },
      { name: "Docker", url: "/images/tech-icons/docker.svg", size: 40, isMonochrome: false },
      { name: "GraphQL", url: "/images/tech-icons/graphql.svg", size: 40, isMonochrome: false },
      { name: "GitHub", url: "/images/tech-icons/github.svg", size: 40, isMonochrome: true },
      { name: "Supabase", url: "/images/tech-icons/supabase.svg", size: 36, isMonochrome: false },
    ],
  },
  {
    sizePercent: 50,
    duration: 30,
    reverse: false,
    icons: [
      { name: "Node.js", url: "/images/tech-icons/nodejs.svg", size: 40, isMonochrome: false },
      { name: "TypeScript", url: "/images/tech-icons/typescript.svg", size: 40, isMonochrome: false },
      { name: "MongoDB", url: "/images/tech-icons/mongodb.svg", size: 36, isMonochrome: false },
      { name: "Prisma", url: "/images/tech-icons/prisma.svg", size: 36, isMonochrome: true },
      { name: "NestJS", url: "/images/tech-icons/nestjs.svg", size: 36, isMonochrome: false },
    ],
  },
];
