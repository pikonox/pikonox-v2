import { revalidateTag } from "next/cache";
import { deliveryUrl, publicIdFor, verifyUpload } from "@/lib/cloudinary";
import { CONTENT_TAG } from "@/lib/data";
import { saveMedia } from "@/lib/store";
import { checkUpload, fail } from "./check";

/**
 * Step two of an upload: after Cloudinary has taken the file, the browser
 * passes on Cloudinary's reply. The reply is signed, so it is checked here
 * before the upload is recorded and shown on the site.
 */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as {
    name?: unknown;
    reply?: { public_id?: unknown; version?: unknown; signature?: unknown; resource_type?: unknown; format?: unknown; bytes?: unknown };
  } | null;
  const name = String(body?.name ?? "").trim().toLowerCase();
  const reply = body?.reply ?? {};
  const resourceType = reply.resource_type === "video" ? "video" : reply.resource_type === "image" ? "image" : null;
  if (!resourceType) return fail(400, "The upload could not be read. Try again.");

  const checked = await checkUpload(name, resourceType);
  if (checked.error) return checked.error;
  const { config } = checked;

  const publicId = String(reply.public_id ?? "");
  const version = Number(reply.version ?? 0);
  if (
    publicId !== publicIdFor(config, name) ||
    !(version > 0) ||
    !verifyUpload(config, { public_id: publicId, version, signature: String(reply.signature ?? "") })
  ) {
    return fail(400, "The upload could not be confirmed. Try again.");
  }

  const url = deliveryUrl(config, { resourceType, publicId, version, format: String(reply.format ?? "") });
  try {
    await saveMedia({ name, type: resourceType, url, publicId, size: Number(reply.bytes ?? 0) });
  } catch (err) {
    console.error("Could not record upload", err);
    return fail(500, "The file uploaded, but the database did not record it. Try again.");
  }
  revalidateTag(CONTENT_TAG, { expire: 0 });
  return Response.json({ ok: true, name, url });
}
