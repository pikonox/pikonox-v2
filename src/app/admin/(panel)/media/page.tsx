import { MediaManager, type StoredFile } from "@/components/admin/MediaManager";
import { Notice, PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { readStored } from "@/lib/data";
import { cloudinary } from "@/lib/cloudinary";
import { findImage, findVideo } from "@/lib/images";
import { mediaSlots } from "@/lib/media-slots";
import { listMedia, storeKind } from "@/lib/store";

// Admin pages wait for the signed-in check, so they are allowed to block while loading.
export const instant = false;

export default async function MediaPage() {
  await requireAdmin();
  const hasDatabase = storeKind() === "mongodb";
  const connected = hasDatabase && cloudinary() !== null;
  const [data, stored] = await Promise.all([readStored(), listMedia()]);
  const files: StoredFile[] = stored.map((f) => ({ name: f.name, type: f.type, url: f.url, size: f.size }));

  // What each spot shows before anything is uploaded: the file that ships with the site, if there is one.
  const groups = mediaSlots(data);
  const builtIn: Record<string, { type: "image" | "video"; url: string }> = {};
  for (const slot of groups.flatMap((g) => g.slots)) {
    const video = slot.accepts === "image" ? null : (findVideo({}, slot.name === "phone" ? "phone-trimmed" : slot.name) ?? findVideo({}, slot.name));
    const image = slot.accepts === "video" ? null : findImage({}, slot.name);
    if (video) builtIn[slot.name] = { type: "video", url: video };
    else if (image) builtIn[slot.name] = { type: "image", url: image };
  }

  return (
    <>
      <PageHeader
        title="Images and videos"
        description="Upload or replace the pictures and videos used around the website. A spot marked “Built-in” is showing the file that came with the site."
      />
      {connected ? (
        <MediaManager groups={groups} files={files} builtIn={builtIn} />
      ) : (
        <Notice>
          {hasDatabase
            ? "Uploads are kept on Cloudinary, and no Cloudinary account is set up yet. Add CLOUDINARY_URL to the .env.local file (and to your hosting settings) and restart the site."
            : "Uploads need MongoDB and Cloudinary. Add MONGODB_URI and CLOUDINARY_URL to the .env.local file and restart the site."}{" "}
          Until then the website uses its built-in pictures.
        </Notice>
      )}
    </>
  );
}
