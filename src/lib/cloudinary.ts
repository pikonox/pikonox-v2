// Uploaded images and videos are kept on Cloudinary.
//
// The browser sends each file straight to Cloudinary, using a short-lived
// signature made here, so large files never pass through this server. The
// server then checks Cloudinary's signed reply before recording the upload.
//
// Set CLOUDINARY_URL in .env.local (see env.example). Server only: the API
// secret must never reach the browser.
import { createHash } from "node:crypto";

export type ResourceType = "image" | "video";

type Config = { cloud: string; key: string; secret: string; folder: string };

/** The account details from CLOUDINARY_URL, or null when it is not set. */
export function cloudinary(): Config | null {
  const m = /^cloudinary:\/\/([^:]+):([^@]+)@([\w-]+)$/.exec((process.env.CLOUDINARY_URL ?? "").trim());
  if (!m) return null;
  return { key: m[1], secret: m[2], cloud: m[3], folder: (process.env.CLOUDINARY_FOLDER || "pikonox").replace(/^\/+|\/+$/g, "") };
}

/** Cloudinary's request signature: the fields in alphabetical order, then the secret, hashed. */
function sign(fields: Record<string, string | number>, secret: string) {
  const text = Object.keys(fields)
    .sort()
    .map((k) => `${k}=${fields[k]}`)
    .join("&");
  return createHash("sha1").update(text + secret).digest("hex");
}

/** The id a named upload such as "hero" or "blog/my-post-1" has on Cloudinary. */
export function publicIdFor(config: Config, name: string) {
  return `${config.folder}/${name}`;
}

/** Everything the browser needs to upload one file directly to Cloudinary. */
export function signUpload(config: Config, name: string, resourceType: ResourceType) {
  const fields = {
    public_id: publicIdFor(config, name),
    overwrite: "true",
    invalidate: "true",
    timestamp: Math.floor(Date.now() / 1000),
  };
  return {
    uploadUrl: `https://api.cloudinary.com/v1_1/${config.cloud}/${resourceType}/upload`,
    fields: { ...fields, api_key: config.key, signature: sign(fields, config.secret) },
  };
}

/** True when an upload reply really came from Cloudinary for this account. */
export function verifyUpload(config: Config, reply: { public_id: string; version: number; signature: string }) {
  const expected = sign({ public_id: reply.public_id, version: reply.version }, config.secret);
  return expected.length === reply.signature.length && expected === reply.signature;
}

/**
 * The address a file is shown from. Images are sent in the best format and
 * quality for each visitor's browser; videos are sent as MP4.
 */
export function deliveryUrl(
  config: Config,
  file: { resourceType: ResourceType; publicId: string; version: number; format: string },
) {
  const base = `https://res.cloudinary.com/${config.cloud}/${file.resourceType}/upload`;
  if (file.resourceType === "video") return `${base}/q_auto/v${file.version}/${file.publicId}.mp4`;
  // An SVG is already as small and sharp as it gets, so it is sent as it is.
  const tuning = file.format === "svg" ? "" : "f_auto,q_auto/";
  return `${base}/${tuning}v${file.version}/${file.publicId}`;
}

/** Deletes a file from Cloudinary. */
export async function destroy(config: Config, publicId: string, resourceType: ResourceType) {
  const fields = { public_id: publicId, invalidate: "true", timestamp: Math.floor(Date.now() / 1000) };
  const body = new URLSearchParams({
    ...Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, String(v)])),
    api_key: config.key,
    signature: sign(fields, config.secret),
  });
  const res = await fetch(`https://api.cloudinary.com/v1_1/${config.cloud}/${resourceType}/destroy`, { method: "POST", body });
  const json = (await res.json().catch(() => null)) as { result?: string } | null;
  // "not found" means it is already gone, which is the outcome we wanted.
  if (!res.ok || (json?.result !== "ok" && json?.result !== "not found")) {
    throw new Error(`Cloudinary did not delete ${publicId}: ${res.status} ${json?.result ?? ""}`);
  }
}
