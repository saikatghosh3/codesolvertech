import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/src/lib/prisma";
import { getSessionFromRequest } from "@/src/lib/auth";
import { ensureUniqueSlug } from "@/src/lib/utils/slug";
import { safeErrorResponse, verifySameOrigin, clampString } from "@/src/lib/utils/api-security";
import { ProjectStatus, Prisma } from "@prisma/client";

export const dynamic = "force-dynamic";

/**
 * GET /api/admin/projects
 * Fetches filtered and paginated project list for admin dashboard table.
 */
export async function GET(req: Request) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search")?.trim().slice(0, 100);
    const category = searchParams.get("category")?.trim().slice(0, 50);
    const status = searchParams.get("status")?.trim();
    const featured = searchParams.get("featured");
    const page = Math.max(1, parseInt(searchParams.get("page") || "1", 10));
    const limit = Math.max(1, Math.min(100, parseInt(searchParams.get("limit") || "50", 10)));
    const skip = (page - 1) * limit;

    // Build filter conditions
    const where: Prisma.ProjectWhereInput = {};

    if (search) {
      where.OR = [
        { title: { contains: search } },
        { clientName: { contains: search } },
        { shortDescription: { contains: search } },
      ];
    }

    if (category && category !== "All") {
      where.category = category;
    }

    if (status && status !== "ALL") {
      if (Object.values(ProjectStatus).includes(status as ProjectStatus)) {
        where.status = status as ProjectStatus;
      }
    }

    if (featured !== null && featured !== undefined && featured !== "") {
      where.featured = featured === "true";
    }

    const [total, projects] = await Promise.all([
      prisma.project.count({ where }),
      prisma.project.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
        select: {
          id: true,
          title: true,
          slug: true,
          category: true,
          status: true,
          stage: true,
          progress: true,
          featured: true,
          shortDescription: true,
          mainImage: true,
          liveUrl: true,
          metrics: true,
          createdAt: true,
          clientName: true,
        },
      }),
    ]);

    return NextResponse.json({
      success: true,
      projects,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit) || 1,
      },
    });
  } catch (error: unknown) {
    return safeErrorResponse(error, "Failed to fetch projects.");
  }
}

/**
 * POST /api/admin/projects
 * Creates a new project in the database with validated fields and unique slug.
 */
export async function POST(req: Request) {
  try {
    // 1. Origin verification to guard against cross-site request forgery
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { success: false, error: "Invalid request origin." },
        { status: 403 }
      );
    }

    // 2. Admin Authentication Check
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      title,
      slug: customSlug,
      shortDescription,
      description,
      category,
      projectType = "Client Project",
      status = "PUBLISHED",
      featured = false,
      liveUrl,
      githubUrl,
      clientName,
      duration,
      completionDate,
      technologies,
      keyFeatures,
      metrics,
      progress = 100,
      stage,
      mainImage,
      mainImageKey,
      additionalImages,
    } = body;

    // 3. Required fields validation
    const cleanTitle = clampString(title, 255);
    if (!cleanTitle) {
      return NextResponse.json(
        { success: false, error: "Project title is required." },
        { status: 400 }
      );
    }

    const cleanCategory = clampString(category, 100);
    if (!cleanCategory) {
      return NextResponse.json(
        { success: false, error: "Project category is required." },
        { status: 400 }
      );
    }

    if (!mainImage || typeof mainImage !== "string" || !mainImage.trim()) {
      return NextResponse.json(
        { success: false, error: "Main project image is required." },
        { status: 400 }
      );
    }
    const finalMainImage = clampString(mainImage, 1000);

    // 4. Generate unique SEO slug with bound length
    const rawSlugCandidate = clampString(customSlug || cleanTitle, 255);
    const finalSlug = await ensureUniqueSlug(rawSlugCandidate);

    // 5. Format technologies array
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
    }

    // 6. Format keyFeatures array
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
    }

    const validStatus = Object.values(ProjectStatus).includes(status as ProjectStatus)
      ? (status as ProjectStatus)
      : ProjectStatus.PUBLISHED;

    const rawStage = clampString(stage, 255);
    const finalStage = rawStage === "Active Build" ? "Active Build" : (rawStage || "Completed");
    const finalProgress = finalStage === "Active Build"
      ? (typeof progress === "number" && progress < 100 && progress >= 0 ? progress : 85)
      : 100;

    // 7. Insert into Database safely
    const project = await prisma.project.create({
      data: {
        title: cleanTitle,
        slug: finalSlug,
        shortDescription: shortDescription ? String(shortDescription).trim().slice(0, 1000) : null,
        description: description ? String(description).trim() : "",
        category: cleanCategory,
        projectType: clampString(projectType || finalStage, 100),
        status: validStatus,
        featured: Boolean(featured),
        liveUrl: liveUrl ? clampString(liveUrl, 500) : null,
        githubUrl: githubUrl ? clampString(githubUrl, 500) : null,
        clientName: clientName ? clampString(clientName, 255) : null,
        duration: duration ? clampString(duration, 100) : null,
        completionDate: completionDate ? new Date(completionDate) : null,
        technologies: techArray,
        keyFeatures: featuresArray,
        metrics: metrics ? clampString(metrics, 255) : null,
        progress: finalProgress,
        stage: finalStage,
        mainImage: finalMainImage,
        mainImageKey: mainImageKey ? clampString(mainImageKey, 500) : null,
        additionalImages: Array.isArray(additionalImages) ? additionalImages : [],
      },
    });

    // On-Demand ISR Revalidation for public pages
    try {
      revalidatePath("/");
      revalidatePath("/projects");
      revalidatePath(`/projects/${finalSlug}`);
    } catch (e) {
      console.warn("[ISR Revalidation Warning] Failed to revalidate paths:", e);
    }

    return NextResponse.json({
      success: true,
      project,
      message: "Project created successfully.",
    });
  } catch (error: unknown) {
    return safeErrorResponse(error, "Failed to create project in database.");
  }
}
