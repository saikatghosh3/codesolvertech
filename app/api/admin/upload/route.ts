import { NextResponse } from "next/server";
import { uploadImageToR2, isR2Configured, ALLOWED_IMAGE_TYPES } from "@/src/lib/utils/r2";
import { getSessionFromRequest } from "@/src/lib/auth";
import { safeErrorResponse, verifySameOrigin, clampString } from "@/src/lib/utils/api-security";

export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB

/**
 * POST /api/admin/upload
 * Handles secure image uploads to Cloudflare R2 with strict MIME checking, size
 * limits, and origin verification.
 */
export async function POST(req: Request) {
  try {
    // 1. Origin verification
    if (!verifySameOrigin(req)) {
      return NextResponse.json(
        { success: false, error: "Invalid request origin." },
        { status: 403 }
      );
    }

    // 2. Defense-in-depth auth check
    const session = await getSessionFromRequest(req);
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized. Admin session required." },
        { status: 401 }
      );
    }

    // 3. Ensure R2 is configured (opaque error message to client)
    if (!isR2Configured()) {
      console.error("[Upload API Error] Cloudflare R2 credentials missing in environment variables.");
      return NextResponse.json(
        {
          success: false,
          error: "Media storage service is currently unavailable.",
        },
        { status: 503 }
      );
    }

    // 4. Parse FormData
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const rawProjectId = formData.get("projectId") as string | null;
    const rawFolder = formData.get("folder") as string | null;

    const projectId = clampString(rawProjectId || "general", 50);
    const folder = clampString(rawFolder || "projects", 50);

    if (!file) {
      return NextResponse.json(
        { success: false, error: "No file provided in form data." },
        { status: 400 }
      );
    }

    // 5. Enforce Max File Size Check BEFORE reading buffer into memory (Prevents Memory DoS)
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        {
          success: false,
          error: `File size exceeds the 10 MB limit. Provided size: ${(file.size / (1024 * 1024)).toFixed(1)} MB.`,
        },
        { status: 413 }
      );
    }

    // 6. Validate MIME type
    if (!ALLOWED_IMAGE_TYPES[file.type]) {
      return NextResponse.json(
        {
          success: false,
          error: `Unsupported file type: ${file.type}. Allowed formats: JPG, JPEG, PNG, WEBP.`,
        },
        { status: 400 }
      );
    }

    // 7. Convert to buffer and upload safely
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await uploadImageToR2({
      buffer,
      fileName: clampString(file.name, 100),
      mimeType: file.type,
      projectId,
      folder,
    });

    return NextResponse.json({
      success: true,
      file: result,
    });
  } catch (error: unknown) {
    return safeErrorResponse(error, "Failed to upload image to media storage.");
  }
}
