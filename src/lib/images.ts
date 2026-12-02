import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Data } from "./types";

type Media = Data["media"];

const IMAGE_EXTENSIONS = ["webp", "avif", "jpg", "jpeg", "png"];
const VIDEO_EXTENSIONS = ["mp4", "webm"];

/** The address of an uploaded file. The version in the path changes when the file is replaced. */
export function mediaUrl(name: string, version: number) {
  return `/media/v${version}/${name}`;
}

function fromDisk(folder: "images" | "videos", name: string, extensions: string[]) {
  if (!/^[a-z0-9/-]+$/.test(name)) return null;
  for (const ext of extensions) {
    if (existsSync(join(process.cwd(), "public", folder, `${name}.${ext}`))) {
      return `/${folder}/${name}.${ext}`;
    }
  }
  return null;
}

/**
 * Finds the image for a named slot such as "hero" or "services/web".
 * A file uploaded in the admin wins; otherwise a file in /public/images is
 * used; otherwise null, and the page falls back to its built-in artwork.
 */
export function findImage(media: Media, name: string): string | null {
  const uploaded = media[name];
  if (uploaded?.type === "image") return mediaUrl(name, uploaded.v);
  return fromDisk("images", name, IMAGE_EXTENSIONS);
}

/** The same lookup for a video slot such as "phone" or "work/1". */
export function findVideo(media: Media, name: string): string | null {
  const uploaded = media[name];
  if (uploaded?.type === "video") return mediaUrl(name, uploaded.v);
  return fromDisk("videos", name, VIDEO_EXTENSIONS);
}
