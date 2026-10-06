/**
 * Brand marks for the scrolling tech strip.
 *
 * The SVGs already existed in `public/images/tech-icons` but nothing
 * referenced them. `invertDark` covers the single-colour marks that are pure
 * black on a transparent background and would otherwise disappear against the
 * dark theme background.
 */
export interface MarqueeTech {
  label: string;
  icon: string;
  invertDark?: boolean;
}

export const TECHNOLOGIES: MarqueeTech[] = [
  { label: "Next.js 16", icon: "/images/tech-icons/nextjs.svg", invertDark: true },
  { label: "React 19", icon: "/images/tech-icons/react.svg" },
  { label: "TypeScript", icon: "/images/tech-icons/typescript.svg" },
  { label: "Node.js", icon: "/images/tech-icons/nodejs.svg" },
  { label: "Express", icon: "/images/tech-icons/express.svg", invertDark: true },
  { label: "PostgreSQL", icon: "/images/tech-icons/postgresql.svg" },
  { label: "MongoDB", icon: "/images/tech-icons/mongodb.svg" },
  { label: "Tailwind CSS 4", icon: "/images/tech-icons/tailwind.svg" },
  { label: "Docker", icon: "/images/tech-icons/docker.svg" },
  { label: "GraphQL", icon: "/images/tech-icons/graphql.svg" },
  { label: "Framer Motion", icon: "/images/tech-icons/framer-motion.svg" },
  { label: "Redis", icon: "/images/tech-icons/redis.svg" },
];
