import { prisma } from "@/src/lib/prisma";
import { slugify } from "./slugify";

/**
 * Transforms a title into a clean, URL-safe kebab-case slug.
 */


/**
 * Ensures a slug is unique in the database.
 * If slug already exists for another project, appends numeric counter (-1, -2, etc.).
 */
export async function ensureUniqueSlug(
  titleOrSlug: string,
  excludeProjectId?: string
): Promise<string> {
  const baseSlug = slugify(titleOrSlug) || "project";
  let candidateSlug = baseSlug;
  let counter = 1;

  while (true) {
    try {
      const existing = await prisma.project.findUnique({
        where: { slug: candidateSlug },
        select: { id: true },
      });

      // If no project has this slug, or it belongs to the current project, it's valid
      if (!existing || (excludeProjectId && existing.id === excludeProjectId)) {
        return candidateSlug;
      }

      candidateSlug = `${baseSlug}-${counter}`;
      counter++;
    } catch {
      // If DB is offline or not reachable, return candidateSlug with unique suffix
      return `${baseSlug}-${Date.now().toString(36)}`;
    }
  }
}
