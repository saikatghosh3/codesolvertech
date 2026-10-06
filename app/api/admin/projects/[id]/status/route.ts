import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/src/lib/prisma";
import { getSessionFromRequest } from "@/src/lib/auth";
import { safeErrorResponse, verifySameOrigin, clampString } from "@/src/lib/utils/api-security";
import { ProjectStatus } from "@prisma/client";

export const dynamic = "force-dynamic";

/**
 * PATCH /api/admin/projects/[id]/status
 * Quickly updates the publication status (DRAFT, PUBLISHED, ARCHIVED) of a project.
 */
export async function PATCH(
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

    const body = await req.json();
    const { status } = body;

    if (!status || !Object.values(ProjectStatus).includes(status as ProjectStatus)) {
      return NextResponse.json(
        {
          success: false,
          error: `Invalid status. Must be one of: ${Object.values(ProjectStatus).join(", ")}`,
        },
        { status: 400 }
      );
    }

    const updated = await prisma.project.update({
      where: { id: cleanId },
      data: { status: status as ProjectStatus },
      select: { id: true, title: true, status: true, slug: true },
    });

    // On-Demand ISR Revalidation for public pages
    try {
      revalidatePath("/");
      revalidatePath("/projects");
      if (updated.slug) {
        revalidatePath(`/projects/${updated.slug}`);
      }
    } catch (e) {
      console.warn("[ISR Revalidation Warning] Failed to revalidate paths:", e);
    }

    return NextResponse.json({
      success: true,
      project: updated,
      message: `Project status updated to ${status}.`,
    });
  } catch (error: unknown) {
    return safeErrorResponse(error, "Failed to update project status.");
  }
}
