import {
  DeleteObjectsCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { randomUUID } from "node:crypto";

/**
 * Image storage on Cloudflare R2, via the S3-compatible API.
 *
 * Replaces the previous Cloudinary integration. The exported surface is
 * unchanged in shape (validate / upload / delete / bulk-delete / UploadResult),
 * so call sites only had to be renamed.
 *
 * Objects are written under OBJECT_PREFIX and served from a public bucket:
 *   key  codesolver/projects/<projectId>/<uuid>.<ext>   (stored in mainImageKey)
 *   url  <R2_PUBLIC_BASE_URL>/<key>                    (stored in mainImage)
 *
 * Rows written before the migration still hold Cloudinary public_ids. Those are
 * recognised by `isManagedKey` and skipped on delete, so a legacy record can be
 * edited or removed without an R2 call on a foreign key.
 */

export const ALLOWED_IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export const MAX_IMAGE_SIZE = 10 * 1024 * 1024; // 10MB limit

export const OBJECT_PREFIX = "codesolver";

/** R2 rejects more than 1000 keys in a single DeleteObjects call. */
const DELETE_BATCH_SIZE = 1000;

interface R2Config {
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucket: string;
  publicBaseUrl: string;
}

let cachedClient: S3Client | null = null;

function readConfig(): R2Config | null {
  const accountId = process.env.R2_ACCOUNT_ID?.trim();
  const accessKeyId = process.env.R2_ACCESS_KEY_ID?.trim();
  const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY?.trim();
  const bucket = process.env.R2_BUCKET_NAME?.trim();
  const publicBaseUrl = process.env.R2_PUBLIC_BASE_URL?.trim();

  if (!accountId || !accessKeyId || !secretAccessKey || !bucket || !publicBaseUrl) {
    return null;
  }

  return {
    accountId,
    accessKeyId,
    secretAccessKey,
    bucket,
    publicBaseUrl: publicBaseUrl.replace(/\/+$/, ""),
  };
}

export function isR2Configured(): boolean {
  return readConfig() !== null;
}

function requireConfig(): R2Config {
  const config = readConfig();

  if (!config) {
    throw new Error(
      "Cloudflare R2 is not configured. Set R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME and R2_PUBLIC_BASE_URL."
    );
  }

  return config;
}

function getClient(config: R2Config): S3Client {
  if (cachedClient) return cachedClient;

  cachedClient = new S3Client({
    region: "auto",
    endpoint: `https://${config.accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: config.accessKeyId,
      secretAccessKey: config.secretAccessKey,
    },
    // R2 requires path-style addressing; virtual-host style is not supported.
    forcePathStyle: true,
  });

  return cachedClient;
}

export function validateImage(buffer: Buffer, mimeType: string, size: number) {
  if (!ALLOWED_IMAGE_TYPES[mimeType]) {
    throw new Error(
      `Unsupported image type: ${mimeType}. Allowed formats: JPG, JPEG, PNG, WEBP.`
    );
  }

  if (size > MAX_IMAGE_SIZE) {
    throw new Error(
      `File size (${(size / (1024 * 1024)).toFixed(2)} MB) exceeds the maximum allowed limit of 10 MB.`
    );
  }

  if (buffer.length === 0) {
    throw new Error("Cannot upload an empty file.");
  }
}

export interface UploadResult {
  url: string;
  /** R2 object key, used for deletion. */
  key: string;
  size: number;
  mimeType: string;
  fileName: string;
}

function sanitizeSegment(value: string): string {
  return value.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, 64) || "general";
}

function buildObjectKey(folder: string, projectId: string, extension: string): string {
  return `${OBJECT_PREFIX}/${sanitizeSegment(folder)}/${sanitizeSegment(projectId)}/${randomUUID()}.${extension}`;
}

/** Public URL for an object key. */
export function getR2PublicUrl(key: string): string {
  const config = readConfig();

  if (!config) {
    throw new Error("R2_PUBLIC_BASE_URL is not set.");
  }

  return `${config.publicBaseUrl}/${key}`;
}

/**
 * True when a key belongs to this R2 bucket. Legacy Cloudinary public_ids and
 * bare URLs are rejected so they are never sent to R2.
 */
export function isManagedKey(key: string | null | undefined): boolean {
  return typeof key === "string" && key.startsWith(`${OBJECT_PREFIX}/`);
}

export async function uploadImageToR2(params: {
  buffer: Buffer;
  fileName: string;
  mimeType: string;
  projectId?: string;
  folder?: string;
}): Promise<UploadResult> {
  const { buffer, fileName, mimeType, projectId = "general", folder = "projects" } = params;

  validateImage(buffer, mimeType, buffer.length);

  const config = requireConfig();
  const extension = ALLOWED_IMAGE_TYPES[mimeType];
  const key = buildObjectKey(folder, projectId, extension);

  await getClient(config).send(
    new PutObjectCommand({
      Bucket: config.bucket,
      Key: key,
      Body: buffer,
      ContentType: mimeType,
      // Assets are content-addressed by name, never mutated in place.
      CacheControl: "public, max-age=31536000, immutable",
    })
  );

  return {
    url: `${config.publicBaseUrl}/${key}`,
    key,
    size: buffer.length,
    mimeType,
    fileName,
  };
}

export async function deleteImageFromR2(key: string): Promise<boolean> {
  if (!isManagedKey(key)) {
    return false;
  }

  const config = readConfig();

  if (!config) {
    return false;
  }

  try {
    await getClient(config).send(
      new DeleteObjectsCommand({
        Bucket: config.bucket,
        Delete: { Objects: [{ Key: key }], Quiet: true },
      })
    );

    return true;
  } catch (error) {
    console.error(`[R2 Error] Failed to delete object: ${key}`, error);
    return false;
  }
}

export async function deleteMultipleImagesFromR2(keys: string[]): Promise<number> {
  const managedKeys = keys.filter(isManagedKey);
  const config = readConfig();

  if (managedKeys.length === 0 || !config) {
    return 0;
  }

  const client = getClient(config);
  let deleted = 0;

  try {
    for (let i = 0; i < managedKeys.length; i += DELETE_BATCH_SIZE) {
      const batch = managedKeys.slice(i, i + DELETE_BATCH_SIZE);

      const result = await client.send(
        new DeleteObjectsCommand({
          Bucket: config.bucket,
          Delete: { Objects: batch.map((key) => ({ Key: key })), Quiet: true },
        })
      );

      deleted += result.Deleted?.length ?? 0;

      if (result.Errors?.length) {
        console.error(
          `[R2 Error] ${result.Errors.length} object(s) failed to delete in batch:`,
          result.Errors
        );
      }
    }

    return deleted;
  } catch (error) {
    console.error("[R2 Error] Bulk delete failed:", error);
    return deleted;
  }
}
