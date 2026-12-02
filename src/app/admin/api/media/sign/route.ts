import { signUpload } from "@/lib/cloudinary";
import { MAX_BYTES, checkUpload, fail } from "../check";

const IMAGES = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/svg+xml"];
const VIDEOS = ["video/mp4", "video/webm"];

/**
 * Step one of an upload: the admin's browser asks for permission to send one
 * file straight to Cloudinary. The reply is a signature that is only valid for
 * that file name, and only for a short time.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { name?: unknown; contentType?: unknown; size?: unknown } | null;
  const name = String(body?.name ?? "").trim().toLowerCase();
  const contentType = String(body?.contentType ?? "");
  const size = Number(body?.size ?? 0);

  const resourceType = IMAGES.includes(contentType) ? "image" : VIDEOS.includes(contentType) ? "video" : null;
  if (!resourceType) return fail(400, "Upload a JPG, PNG, WebP, AVIF or SVG image, or an MP4 or WebM video.");
  if (!(size > 0)) return fail(400, "Choose a file to upload.");
  if (size > MAX_BYTES[resourceType]) {
    return fail(400, resourceType === "image" ? "That image is over 10 MB. Make it smaller and try again." : "That video is over 100 MB. Compress it and try again.");
  }

  const checked = await checkUpload(name, resourceType);
  if (checked.error) return checked.error;
  return Response.json({ ok: true, ...signUpload(checked.config, name, resourceType) });
}
