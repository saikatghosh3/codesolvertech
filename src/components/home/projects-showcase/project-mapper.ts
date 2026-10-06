import type { Project, ProjectCategory } from "./projects-data";

/**
 * Structural shape of a project row as it comes back from Prisma or the
 * public API. Deliberately loose so both callers can pass their result
 * without casting: `technologies` is a JSON column in Prisma but a plain
 * string[] over the wire, so it is typed `unknown` and narrowed here.
 */
export interface ProjectRow {
  id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription?: string | null;
  description?: string | null;
  mainImage: string;
  liveUrl?: string | null;
  technologies?: unknown;
  metrics?: string | null;
  progress?: number | null;
  stage?: string | null;
}

/**
 * A project counts as "in progress" when its stage mentions an active
 * build or its progress bar is short of 100%.
 */
export function isActiveBuild(stage?: string | null, progress?: number | null): boolean {
  return (
    stage?.toLowerCase().includes("build") === true ||
    (progress !== null && progress !== undefined && progress < 100)
  );
}

/**
 * Single source of truth for turning a raw row into a `Project`. Shared by
 * the server service and the client-side fallback fetch so the two can
 * never drift.
 */
export function mapProjectRow(row: ProjectRow): Project {
  const isActive = isActiveBuild(row.stage, row.progress);

  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category as ProjectCategory,
    description: row.shortDescription || row.description || "",
    image: row.mainImage,
    liveUrl: row.liveUrl || `/projects/${row.slug}`,
    tags: Array.isArray(row.technologies) ? (row.technologies as string[]) : [],
    metrics: row.metrics || undefined,
    status: isActive ? "in-progress" : "completed",
    progress: isActive ? (row.progress ?? 85) : 100,
    stage: isActive ? "Active Build" : "Completed",
  };
}
