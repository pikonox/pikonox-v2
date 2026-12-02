import { isAdmin } from "@/lib/auth";
import { cloudinary, type ResourceType } from "@/lib/cloudinary";
import { readStored } from "@/lib/data";
import { mediaSlots } from "@/lib/media-slots";
import { storeKind } from "@/lib/store";

export const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

/** Cloudinary's limits on the free plan. */
export const MAX_BYTES: Record<ResourceType, number> = { image: 10 * 1024 * 1024, video: 100 * 1024 * 1024 };

/**
 * The checks every upload request goes through: signed in, storage set up,
 * a sensible name, and the right kind of file for the spot it is going into.
 * Returns the Cloudinary account on success, or the error reply to send.
 */
export async function checkUpload(name: string, resourceType: ResourceType) {
  if (!(await isAdmin())) return { error: fail(401, "Sign in again to upload.") };
  const config = cloudinary();
  if (!config) return { error: fail(400, "Uploads need Cloudinary. Add CLOUDINARY_URL to the site's settings and restart.") };
  if (storeKind() !== "mongodb") return { error: fail(400, "Uploads need MongoDB. Add MONGODB_URI and restart.") };
  if (!/^[a-z0-9]+(?:[/-][a-z0-9]+)*$/.test(name) || name.length > 90) {
    return { error: fail(400, "File names can use lowercase letters, numbers, hyphens and slashes, for example brands/acme.") };
  }
  // A named spot on the site only takes the kind of file it can show.
  const slot = mediaSlots(await readStored())
    .flatMap((g) => g.slots)
    .find((s) => s.name === name);
  if (slot && slot.accepts !== "either" && slot.accepts !== resourceType) {
    return { error: fail(400, slot.accepts === "image" ? "This spot needs an image, not a video." : "This spot needs a video, not an image.") };
  }
  return { config };
}
