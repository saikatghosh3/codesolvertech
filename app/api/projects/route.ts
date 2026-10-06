import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { safeErrorResponse, clampString } from "@/src/lib/utils/api-security";
import { ProjectStatus, Prisma } from "@prisma/client";

/**
 * GET /api/projects
 * Public API to fetch published projects for the homepage showcase.
 * Highly cached with s-maxage=60 and stale-while-revalidate=300 for blazing speed
 * and MySQL database protection against spike traffic.
 */
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const rawCategory = searchParams.get("category");
    const category = rawCategory ? clampString(rawCategory, 50) : null;
    const featured = searchParams.get("featured");
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "50", 10)));

    const where: Prisma.ProjectWhereInput = {
      status: ProjectStatus.PUBLISHED, // Strictly published projects only
    };

    if (category && category !== "All") {
      where.category = category;
    }

    if (featured === "true") {
      where.featured = true;
    }

    // Only select fields strictly needed by the public showcase UI
    // Unused and confidential fields (clientName, additionalImages, keyFeatures, duration, etc.) are omitted
    const projects = await prisma.project.findMany({
      where,
      orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
      take: limit,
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

    return NextResponse.json(
      {
        success: true,
        projects,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
        },
      }
    );
  } catch (error: unknown) {
    return safeErrorResponse(error, "Projects are temporarily unavailable.", 503);
  }
}
