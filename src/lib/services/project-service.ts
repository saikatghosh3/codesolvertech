import { prisma } from "@/src/lib/prisma";
import { ProjectStatus } from "@prisma/client";
import { mapProjectRow } from "@/src/components/home/projects-showcase/project-mapper";
import { Project } from "@/src/components/home/projects-showcase/projects-data";

/**
 * Server-side helper to fetch published projects directly from Prisma during ISR.
 * Eliminates client-side network waterfalls and provides instant zero-delay rendering.
 *
 * Row mapping is delegated to the shared `mapProjectRow` so this path and the
 * client fallback fetch can never produce different `Project` shapes.
 */
export async function getPublishedProjects(): Promise<Project[]> {
  try {
    const rawProjects = await prisma.project.findMany({
      where: {
        status: ProjectStatus.PUBLISHED,
      },
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: 50,
      select: {
        id: true,
        title: true,
        slug: true,
        shortDescription: true,
        description: true,
        category: true,
        liveUrl: true,
        technologies: true,
        metrics: true,
        progress: true,
        stage: true,
        mainImage: true,
      },
    });

    return rawProjects.map((row) => mapProjectRow(row));
  } catch (error) {
    console.error("Failed to fetch published projects on server:", error);
    return [];
  }
}
