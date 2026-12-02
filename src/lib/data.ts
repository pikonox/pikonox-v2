import { cacheTag } from "next/cache";
import { defaults } from "./defaults";
import { deleteContent, listMedia, readContent, writeContent } from "./store";
import type { Category, Data, Post, SectionKey, Service } from "./types";
import type { NavCategory } from "./util";

export * from "./util";

export const CONTENT_TAG = "content";

function isObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

/** Fill in any fields missing from saved content with the defaults. */
function merge<T>(base: T, saved: unknown): T {
  if (Array.isArray(base)) return (Array.isArray(saved) ? saved : base) as T;
  if (isObject(base)) {
    if (!isObject(saved)) return base;
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(base)) {
      out[key] = key in saved ? merge(base[key], saved[key]) : base[key];
    }
    return out as T;
  }
  return (typeof saved === typeof base ? saved : base) as T;
}

/** Makes sure every article has all its fields, including ones saved by an older version. */
function normalizePost(raw: unknown): Post {
  const p = isObject(raw) ? raw : {};
  const text = (v: unknown) => (typeof v === "string" ? v : "");
  let body = text(p.body);
  if (!body && Array.isArray(p.sections)) {
    body = p.sections
      .map((s) => {
        const sec = isObject(s) ? s : {};
        const paragraphs = Array.isArray(sec.paragraphs) ? sec.paragraphs.map(text) : [];
        return [sec.heading ? `## ${text(sec.heading)}` : "", ...paragraphs].filter(Boolean).join("\n\n");
      })
      .join("\n\n");
  }
  return {
    slug: text(p.slug),
    title: text(p.title),
    excerpt: text(p.excerpt),
    date: text(p.date),
    topic: text(p.topic),
    services: Array.isArray(p.services) ? p.services.map(text).filter(Boolean) : [],
    body,
    published: typeof p.published === "boolean" ? p.published : true,
    seoTitle: text(p.seoTitle),
    metaDescription: text(p.metaDescription),
  };
}

function mediaType(contentType: string): "image" | "video" | "other" {
  if (contentType.startsWith("image/")) return "image";
  if (contentType.startsWith("video/")) return "video";
  return "other";
}

/** Read saved content straight from the database (no cache). Used by the admin. */
export async function readStored(): Promise<Data> {
  const [saved, files] = await Promise.all([readContent(), listMedia()]);
  const data = {} as Record<string, unknown>;
  for (const key of Object.keys(defaults) as SectionKey[]) {
    data[key] = key in saved ? merge(defaults[key], saved[key]) : defaults[key];
  }
  data.posts = (data.posts as unknown[]).map(normalizePost);
  data.media = Object.fromEntries(
    files.map((f) => [f.name, { type: mediaType(f.contentType), v: f.updatedAt }]),
  );
  return data as Data;
}

/** All site content, cached until something is saved in the admin. */
export async function getData(): Promise<Data> {
  "use cache";
  cacheTag(CONTENT_TAG);
  return readStored();
}

export async function writeSection(key: SectionKey, value: unknown) {
  await writeContent(key, value);
}

export async function resetSection(key: SectionKey) {
  await deleteContent(key);
}

// Helpers that work on loaded data.

export type ServiceWithCategory = Service & { category: Category };

export function allServices(categories: Category[]): ServiceWithCategory[] {
  return categories.flatMap((c) => c.services.map((s) => ({ ...s, category: c })));
}

export function serviceNames(categories: Category[]): Record<string, string> {
  return Object.fromEntries(allServices(categories).map((s) => [s.slug, s.name]));
}

export function navCategories(categories: Category[]): NavCategory[] {
  return categories.map((c) => ({
    slug: c.slug,
    name: c.name,
    tone: c.tone,
    services: c.services.map((s) => ({ slug: s.slug, name: s.name })),
  }));
}

/** Published articles, newest first. Drafts are left out. */
export function livePosts(posts: Post[]): Post[] {
  return posts
    .filter((p) => p.published && p.slug && p.title)
    .sort((a, b) => b.date.localeCompare(a.date));
}
