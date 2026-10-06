import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { getSessionFromRequest } from "@/src/lib/auth";
import { safeErrorResponse } from "@/src/lib/utils/api-security";
import { ProjectStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

/**
 * GET /api/admin/overview
 * Fetches high-level metrics, counts, and recent projects for the admin dashboard.
 * Strictly protected by Admin Session and masked against internal errors.
 */
export async function GET(req: Request) {
  try {
    // 1. Admin Authentication Check (Defense-in-depth)
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    // 2. Fetch Aggregated Metrics & Recent Projects in Parallel
    const [total, published, draft, featured, recent] = await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { status: ProjectStatus.PUBLISHED } }),
      prisma.project.count({ where: { status: ProjectStatus.DRAFT } }),
      prisma.project.count({ where: { featured: true } }),
      prisma.project.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          slug: true,
          category: true,
          status: true,
          featured: true,
          metrics: true,
          createdAt: true,
        },
      }),
    ]);

    // 3. Return Clean Formatted Response with no-store cache control
    return NextResponse.json(
      {
        success: true,
        data: {
          counts: {
            total,
            published,
            draft,
            featured,
          },
          recentProjects: recent,
        },
        timestamp: new Date().toISOString(),
      },
      {
        headers: {
          "Cache-Control": "no-store, max-age=0",
        },
      }
    );
  } catch (error: unknown) {
    return safeErrorResponse(error, "Failed to fetch dashboard overview metrics.");
  }
}
