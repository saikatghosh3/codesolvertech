import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/src/lib/prisma";
import { getSessionFromRequest } from "@/src/lib/auth";
import { ensureUniqueSlug } from "@/src/lib/utils/slug";
import { deleteImageFromR2, deleteMultipleImagesFromR2 } from "@/src/lib/utils/r2";
import { safeErrorResponse, verifySameOrigin, clampString } from "@/src/lib/utils/api-security";
import { ProjectStatus, Prisma } from "@prisma/client";

export const dynamic = "force-dynamic";

interface GalleryImage {
  id?: string;
  url?: string;
  key?: string;
  name?: string;
  order?: number;
}

/**
 * GET /api/admin/projects/[id]
 * Fetches full project details by ID for the admin edit form.
 */
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const cleanId = clampString(id, 64);

    const project = await prisma.project.findUnique({
      where: { id: cleanId },
    });

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, project });
  } catch (error: unknown) {
    return safeErrorResponse(error, "Failed to fetch project details.");
  }
}

/**
 * PUT /api/admin/projects/[id]
 * Updates an existing project, safely handling slug updates and removing deleted R2 images.
 */
export async function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Origin verification
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { success: false, error: "Invalid request origin." },
        { status: 403 }
      );
    }

    // 2. Admin Authentication
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const cleanId = clampString(id, 64);

    const existing = await prisma.project.findUnique({
      where: { id: cleanId },
    });

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Project not found." },
        { status: 404 }
      );
    }

    const body = await req.json();
    const {
      title,
      slug: customSlug,
      shortDescription,
      description,
      category,
      projectType,
      status,
      featured,
      liveUrl,
      githubUrl,
      clientName,
      duration,
      completionDate,
      technologies,
      keyFeatures,
      metrics,
      progress,
      stage,
      mainImage,
      mainImageKey,
      additionalImages,
    } = body;

    // 3. Preserve existing slug unless a new valid one is provided
    let finalSlug = existing.slug;
    if (customSlug && customSlug !== existing.slug) {
      finalSlug = await ensureUniqueSlug(clampString(customSlug, 255), cleanId);
    }

    // 4. Format technologies array
    let techArray: string[] = [];
    if (Array.isArray(technologies)) {
      techArray = technologies
        .filter((t) => typeof t === "string" && t.trim().length > 0)
        .map((t) => clampString(t, 50));
    } else if (typeof technologies === "string") {
      techArray = technologies
        .split(",")
        .map((t) => clampString(t, 50))
        .filter(Boolean);
    } else if (existing.technologies) {
      techArray = existing.technologies as string[];
    }

    // 5. Format keyFeatures array
    let featuresArray: string[] = [];
    if (Array.isArray(keyFeatures)) {
      featuresArray = keyFeatures
        .filter((f) => typeof f === "string" && f.trim().length > 0)
        .map((f) => clampString(f, 200));
    } else if (typeof keyFeatures === "string") {
      featuresArray = keyFeatures
        .split("\n")
        .map((f) => clampString(f, 200))
        .filter(Boolean);
    } else if (existing.keyFeatures) {
      featuresArray = existing.keyFeatures as string[];
    }

    const validStatus = status && Object.values(ProjectStatus).includes(status as ProjectStatus)
      ? (status as ProjectStatus)
      : existing.status;

    // 6. Update database record with clamped fields
    const updated = await prisma.project.update({
      where: { id: cleanId },
      data: {
        title: title !== undefined ? clampString(title, 255) : existing.title,
        slug: finalSlug,
        shortDescription: shortDescription !== undefined ? (shortDescription ? String(shortDescription).trim().slice(0, 1000) : null) : existing.shortDescription,
        description: description !== undefined ? String(description).trim() : existing.description,
        category: category !== undefined ? clampString(category, 100) : existing.category,
        projectType: projectType !== undefined ? clampString(projectType, 100) : existing.projectType,
        status: validStatus,
        featured: featured !== undefined ? Boolean(featured) : existing.featured,
        liveUrl: liveUrl !== undefined ? (liveUrl ? clampString(liveUrl, 500) : null) : existing.liveUrl,
        githubUrl: githubUrl !== undefined ? (githubUrl ? clampString(githubUrl, 500) : null) : existing.githubUrl,
        clientName: clientName !== undefined ? (clientName ? clampString(clientName, 255) : null) : existing.clientName,
        duration: duration !== undefined ? (duration ? clampString(duration, 100) : null) : existing.duration,
        completionDate: completionDate !== undefined ? (completionDate ? new Date(completionDate) : null) : existing.completionDate,
        technologies: techArray,
        keyFeatures: featuresArray,
        metrics: metrics !== undefined ? (metrics ? clampString(metrics, 255) : null) : existing.metrics,
        progress: progress !== undefined && typeof progress === "number" ? Math.min(100, Math.max(0, progress)) : existing.progress,
        stage: stage !== undefined ? (stage ? clampString(stage, 255) : null) : existing.stage,
        mainImage:
          mainImage !== undefined && typeof mainImage === "string" && mainImage.trim()
            ? clampString(mainImage, 1000)
            : existing.mainImage,
        mainImageKey: mainImageKey !== undefined ? (mainImageKey ? clampString(mainImageKey, 500) : null) : existing.mainImageKey,
        additionalImages: Array.isArray(additionalImages)
          ? (additionalImages as unknown as Prisma.InputJsonValue)
          : (existing.additionalImages ?? Prisma.JsonNull),
      },
    });

    // 7. R2 Asset Cleanup (Fire-and-forget, logged internally)
    if (mainImageKey && existing.mainImageKey && mainImageKey !== existing.mainImageKey) {
      deleteImageFromR2(existing.mainImageKey).catch((err) =>
        console.error("[R2 Cleanup Warning] Replaced main image delete failed:", err)
      );
    }

    if (Array.isArray(additionalImages) && Array.isArray(existing.additionalImages)) {
      const newKeys = new Set(
        (additionalImages as GalleryImage[])
          .map((img) => img?.key)
          .filter(Boolean) as string[]
      );
      const removedKeys: string[] = (existing.additionalImages as unknown as GalleryImage[])
        .map((img) => img?.key)
        .filter((k): k is string => typeof k === "string" && Boolean(k) && !newKeys.has(k));

      if (removedKeys.length > 0) {
        deleteMultipleImagesFromR2(removedKeys).catch((err) =>
          console.error("[R2 Cleanup Warning] Removed gallery images delete failed:", err)
        );
      }
    }

    // On-Demand ISR Revalidation
    try {
      revalidatePath("/");
      revalidatePath("/projects");
      revalidatePath(`/projects/${updated.slug}`);
      if (existing.slug !== updated.slug) {
        revalidatePath(`/projects/${existing.slug}`);
      }
    } catch (e) {
      console.warn("[ISR Revalidation Warning] Failed to revalidate paths:", e);
    }

    return NextResponse.json({
      success: true,
      project: updated,
      message: "Project updated successfully.",
    });
  } catch (error: unknown) {
    return safeErrorResponse(error, "Failed to update project.");
  }
}

/**
 * DELETE /api/admin/projects/[id]
 * Deletes a project record from database and cleans up all associated R2 images.
 */
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // 1. Origin verification
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { success: false, error: "Invalid request origin." },
        { status: 403 }
      );
    }

    // 2. Admin Authentication
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    const { id } = await params;
    const cleanId = clampString(id, 64);

    const project = await prisma.project.findUnique({
      where: { id: cleanId },
    });

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found." },
        { status: 404 }
      );
    }

    // 3. Collect R2 image keys for asset cleanup
    const keysToDelete: string[] = [];
    if (project.mainImageKey) {
      keysToDelete.push(project.mainImageKey);
    }

    if (Array.isArray(project.additionalImages)) {
      (project.additionalImages as unknown as GalleryImage[]).forEach((img) => {
        if (img?.key) keysToDelete.push(img.key);
      });
    }

    // 4. Delete Database Record
    await prisma.project.delete({
      where: { id: cleanId },
    });

    // 5. Delete R2 assets in background (legacy Cloudinary keys are skipped)
    if (keysToDelete.length > 0) {
      deleteMultipleImagesFromR2(keysToDelete).catch((err) =>
        console.error("[R2 Cleanup Warning] Assets delete failed after project deletion:", err)
      );
    }

    // On-Demand ISR Revalidation
    try {
      revalidatePath("/");
      revalidatePath("/projects");
      revalidatePath(`/projects/${project.slug}`);
    } catch (e) {
      console.warn("[ISR Revalidation Warning] Failed to revalidate paths:", e);
    }

    return NextResponse.json({
      success: true,
      message: "Project and associated images deleted successfully.",
    });
  } catch (error: unknown) {
    return safeErrorResponse(error, "Failed to delete project.");
  }
}
