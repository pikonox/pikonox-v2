// Sends one file from the admin to Cloudinary and records it on the site.
// Used by the media screen, the article editor and the logo and photo fields.

export type UploadResult = { ok: true; url: string } | { ok: false; error: string };

type Json = Record<string, unknown> | null;
const readJson = (res: Response) => res.json().catch(() => null) as Promise<Json>;

export async function uploadMedia(name: string, file: File): Promise<UploadResult> {
  try {
    // 1. Ask this site for permission to upload this file.
    const signRes = await fetch("/admin/api/media/sign", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, contentType: file.type, size: file.size }),
    });
    const signed = (await readJson(signRes)) as { ok?: boolean; error?: string; uploadUrl?: string; fields?: Record<string, string | number> } | null;
    if (!signRes.ok || !signed?.ok || !signed.uploadUrl || !signed.fields) {
      return { ok: false, error: signed?.error ?? "The upload could not start. Try again." };
    }

    // 2. Send the file straight to Cloudinary.
    const form = new FormData();
    for (const [key, value] of Object.entries(signed.fields)) form.set(key, String(value));
    form.set("file", file);
    const cloudRes = await fetch(signed.uploadUrl, { method: "POST", body: form });
    const reply = (await readJson(cloudRes)) as (Record<string, unknown> & { error?: { message?: string } }) | null;
    if (!cloudRes.ok || !reply || reply.error) {
      return { ok: false, error: reply?.error?.message ? `The file was not accepted: ${reply.error.message}` : "The file did not upload. Try again." };
    }

    // 3. Tell this site it arrived, so it starts using it.
    const doneRes = await fetch("/admin/api/media", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, reply }),
    });
    const done = (await readJson(doneRes)) as { ok?: boolean; error?: string; url?: string } | null;
    if (!doneRes.ok || !done?.ok || !done.url) return { ok: false, error: done?.error ?? "The upload could not be saved. Try again." };
    return { ok: true, url: done.url };
  } catch {
    return { ok: false, error: "The file did not upload. Check your connection and try again." };
  }
}
