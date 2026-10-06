import { useEffect, useState } from "react";
import { mapProjectRow, type ProjectRow } from "./project-mapper";
import type { ApiProjectItem, Project } from "./projects-data";

/**
 * Loads published projects on the client.
 *
 * This is the error-recovery path, not the primary one: the home page
 * fetches via Prisma during ISR and passes the result down as
 * `initialProjects`. `getPublishedProjects` swallows database errors and
 * resolves to `[]`, so without this the section would render empty
 * whenever the database is briefly unreachable during regeneration.
 *
 * The row mapping is shared with the server service via `mapProjectRow`
 * rather than duplicated here.
 */
export function useProjects(initialProjects?: Project[]) {
  const [projects, setProjects] = useState<Project[]>(() => initialProjects ?? []);
  const [isLoading, setIsLoading] = useState(
    !initialProjects || initialProjects.length === 0
  );

  useEffect(() => {
    if (initialProjects && initialProjects.length > 0) return;

    const controller = new AbortController();

    async function loadPublished() {
      try {
        const res = await fetch("/api/projects", { signal: controller.signal });
        const data = await res.json();

        if (res.ok && data.success && Array.isArray(data.projects)) {
          setProjects(data.projects.map((row: ApiProjectItem) => mapProjectRow(row as ProjectRow)));
        }
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error("Failed to load projects", err);
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadPublished();
    return () => controller.abort();
  }, [initialProjects]);

  return { projects, isLoading };
}
