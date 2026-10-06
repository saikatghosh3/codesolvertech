import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/src/lib/prisma";
import { getSessionFromRequest } from "@/src/lib/auth";
import { safeErrorResponse, verifySameOrigin, clampString } from "@/src/lib/utils/api-security";

export const dynamic = "force-dynamic";

/**
 * PATCH /api/admin/projects/[id]/featured
 * Toggles the featured state (starred) of a project for homepage highlights.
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
    const { featured } = body;

    if (typeof featured !== "boolean") {
      return NextResponse.json(
        { success: false, error: "Featured must be a boolean." },
        { status: 400 }
      );
    }

    const updated = await prisma.project.update({
      where: { id: cleanId },
      data: { featured },
      select: { id: true, title: true, featured: true },
    });

    // On-Demand ISR Revalidation for public pages
    try {
      revalidatePath("/");
      revalidatePath("/projects");
    } catch (e) {
      console.warn("[ISR Revalidation Warning] Failed to revalidate paths:", e);
    }

    return NextResponse.json({
      success: true,
      project: updated,
      message: `Project ${featured ? "marked as featured" : "unmarked as featured"}.`,
    });
  } catch (error: unknown) {
    return safeErrorResponse(error, "Failed to update project featured state.");
  }
}
