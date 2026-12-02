import { revalidateTag } from "next/cache";
import { isAdmin } from "@/lib/auth";
import { CONTENT_TAG, readStored } from "@/lib/data";
import { mediaSlots } from "@/lib/media-slots";
import { saveMedia, storeKind } from "@/lib/store";

const MAX_BYTES = 60 * 1024 * 1024;
const ALLOWED = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
  "image/svg+xml",
  "video/mp4",
  "video/webm",
];

const fail = (status: number, error: string) => Response.json({ ok: false, error }, { status });

/** Receives one uploaded image or video from the admin Media page. */
export async function POST(request: Request) {
  if (!(await isAdmin())) return fail(401, "Sign in again to upload.");
  if (storeKind() !== "mongodb") return fail(400, "Uploads need MongoDB. Add MONGODB_URI and restart.");

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail(400, "The upload could not be read. Try again.");
  }
  const name = String(form.get("name") ?? "").trim().toLowerCase();
  const file = form.get("file");
  if (!/^[a-z0-9]+(?:[/-][a-z0-9]+)*$/.test(name) || name.length > 90) {
    return fail(400, "File names can use lowercase letters, numbers, hyphens and slashes, for example brands/acme.");
  }
  if (!(file instanceof File) || file.size === 0) return fail(400, "Choose a file to upload.");
  if (!ALLOWED.includes(file.type)) {
    return fail(400, "Upload a JPG, PNG, WebP, AVIF or SVG image, or an MP4 or WebM video.");
  }
  if (file.size > MAX_BYTES) return fail(400, "That file is over 60 MB. Compress it and try again.");

  // A named spot on the site only takes the kind of file it can show.
  const slot = mediaSlots(await readStored())
    .flatMap((g) => g.slots)
    .find((s) => s.name === name);
  if (slot && slot.accepts !== "either" && !file.type.startsWith(`${slot.accepts}/`)) {
    return fail(400, slot.accepts === "image" ? "This spot needs an image, not a video." : "This spot needs a video, not an image.");
  }

  try {
    await saveMedia(name, file.type, file.stream());
  } catch (err) {
    console.error("Upload failed", err);
    return fail(500, "The database did not accept the file. Nothing was saved.");
  }
  revalidateTag(CONTENT_TAG, { expire: 0 });
  return Response.json({ ok: true, name });
}
