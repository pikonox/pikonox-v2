"use server";

import { cleanHtml, isEmptyBody } from "@/lib/article";
import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  checkLogin,
  currentAdmin,
  endSession,
  hashPassword,
  isAdmin,
  requireAdmin,
  startSession,
  usesAccounts,
  verifyPassword,
} from "@/lib/auth";
import { cloudinary, destroy } from "@/lib/cloudinary";
import { CONTENT_TAG, readStored, resetSection, writeSection } from "@/lib/data";
import * as store from "@/lib/store";
import { defaults } from "@/lib/defaults";
import { getSection } from "@/lib/sections";
import type { Post, SectionKey } from "@/lib/types";

// ---------- Login ----------

const WINDOW = 15 * 60 * 1000;
const MAX_FAILURES = 8;
let failures: number[] = [];

export type LoginState = { error?: string };

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const now = Date.now();
  failures = failures.filter((t) => now - t < WINDOW);
  if (failures.length >= MAX_FAILURES) {
    return { error: "Too many attempts. Wait 15 minutes and try again." };
  }
  const email = String(form.get("email") ?? "");
  const password = String(form.get("password") ?? "");
  const result = await checkLogin(email, password);
  if (result.setup) {
    return { error: "No admin account exists yet. Run “npm run seed:admin” to create one." };
  }
  if (!result.email) {
    failures.push(now);
    await new Promise((r) => setTimeout(r, 700));
    return { error: "That email or password is not correct." };
  }
  await startSession(result.email);
  redirect("/admin");
}

export async function logout() {
  await endSession();
  redirect("/admin/login");
}

// ---------- Account ----------

export type PasswordState = { ok?: boolean; error?: string };

/** Lets the signed-in admin choose a new password. */
export async function changePassword(_prev: PasswordState, form: FormData): Promise<PasswordState> {
  await requireAdmin();
  const email = await currentAdmin();
  if (!email || !(await usesAccounts())) {
    return { error: "This sign-in uses the password in the .env.local file. Create an account with “npm run seed:admin” first." };
  }
  const current = String(form.get("current") ?? "");
  const next = String(form.get("next") ?? "");
  const again = String(form.get("again") ?? "");
  const account = await store.findAdmin(email);
  if (!account || !verifyPassword(current, account.passwordHash)) {
    await new Promise((r) => setTimeout(r, 700));
    return { error: "Your current password is not correct." };
  }
  if (next.length < 10) return { error: "Choose a new password of at least 10 characters." };
  if (next.length > 200) return { error: "That password is too long." };
  if (next !== again) return { error: "The two new passwords do not match. Type the new password again." };
  if (next === current) return { error: "The new password is the same as the current one." };
  await store.saveAdmin(email, hashPassword(next));
  return { ok: true };
}

// ---------- Content ----------

export type SaveResult = { ok: boolean; error?: string };

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function checkSlugs(items: unknown[], what: string): string | null {
  const seen = new Set<string>();
  for (const item of items) {
    const slug = isRecord(item) ? item.slug : undefined;
    if (!slug) return `One ${what} has no name yet. Give it a name, or remove it, and save again.`;
    if (typeof slug !== "string" || !SLUG.test(slug)) {
      return `The web address ending "${String(slug)}" can only use lowercase letters, numbers and hyphens, for example "web-design".`;
    }
    if (seen.has(slug)) return `Two ${what}s share the web address ending "${slug}". Each one must be different.`;
    seen.add(slug);
  }
  return null;
}

function isHttpUrl(v: unknown) {
  if (typeof v !== "string") return false;
  try {
    const u = new URL(v);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

/** A picture that ships with the site (/images/…) or one uploaded to Cloudinary. */
function isPicture(v: string) {
  return (
    /^\/images\/[A-Za-z0-9/_.-]+\.(svg|png|webp|avif|jpe?g)$/.test(v) ||
    /^https:\/\/res\.cloudinary\.com\/[\w-]+\/image\/upload\/[A-Za-z0-9/_.,-]+$/.test(v)
  );
}

/** Returns a message describing the first problem, or null when the content is fine. */
function validate(key: SectionKey, value: unknown): string | null {
  const base = defaults[key];
  if (Array.isArray(base) !== Array.isArray(value) || typeof base !== typeof value) {
    return "The content is not in the expected format.";
  }

  if (key === "site" && isRecord(value)) {
    if (!isHttpUrl(value.url)) return "The website address must be complete, for example https://pikonox.com.";
    if (String(value.url).endsWith("/")) return "Website address must not end with a slash.";
    if (typeof value.name !== "string" || !value.name.trim()) return "Business name cannot be empty.";
    if (typeof value.email !== "string" || !/^\S+@\S+\.\S+$/.test(value.email)) {
      return "Enter a valid email address.";
    }
    const socials = Array.isArray(value.socials) ? value.socials : [];
    for (const s of socials) {
      if (!isRecord(s) || !isHttpUrl(s.href)) {
        return "Every social media link needs a complete address starting with https://.";
      }
    }
  }

  if (key === "categories" && Array.isArray(value)) {
    if (value.length === 0) return "Keep at least one service group.";
    const groupProblem = checkSlugs(value, "service group");
    if (groupProblem) return groupProblem;
    const all = value.flatMap((c) => (isRecord(c) && Array.isArray(c.services) ? c.services : []));
    const serviceProblem = checkSlugs(all, "service");
    if (serviceProblem) return serviceProblem;
  }
  if (key === "brands" && Array.isArray(value)) {
    for (const b of value) {
      const logo = isRecord(b) ? b.logo : "";
      if (typeof logo === "string" && logo && !isPicture(logo)) {
        return `Use the Upload button for the logo, or an address like /images/brands/name.svg. Check "${logo}".`;
      }
    }
  }
  if (key === "testimonials" && Array.isArray(value)) {
    for (const t of value) {
      const photo = isRecord(t) ? t.photo : "";
      if (typeof photo === "string" && photo && !isPicture(photo)) {
        return `Use the Upload button for the photo, or an address like /images/people/name.jpg. Check "${photo}".`;
      }
    }
  }
  if (key === "team" && Array.isArray(value)) {
    for (const m of value) {
      if (!isRecord(m)) continue;
      const who = typeof m.name === "string" && m.name.trim() ? m.name.trim() : "a team member";
      if (typeof m.name !== "string" || !m.name.trim()) return "Every team member needs a name. Fill it in, or remove the empty one.";
      if (typeof m.photo === "string" && m.photo && !isPicture(m.photo)) return `Use the Upload button for the photo of ${who}.`;
      if (typeof m.linkedin === "string" && m.linkedin && !isHttpUrl(m.linkedin)) {
        return `The LinkedIn link for ${who} must be a complete address starting with https://.`;
      }
    }
  }
  if (key === "caseStudies" && Array.isArray(value)) return checkSlugs(value, "case study");
  return null;
}

export async function saveSection(key: string, json: string): Promise<SaveResult> {
  await requireAdmin();
  const section = getSection(key);
  if (!section) return { ok: false, error: "Unknown section." };
  if (json.length > 800_000) return { ok: false, error: "This section is too large to save." };

  let value: unknown;
  try {
    value = JSON.parse(json);
  } catch {
    return { ok: false, error: "The content could not be read. Reload the page and try again." };
  }
  const problem = validate(section.key, value);
  if (problem) return { ok: false, error: problem };

  try {
    await writeSection(section.key, value);
  } catch (err) {
    console.error("Could not save section", key, err);
    return { ok: false, error: "The database did not accept the change. Nothing was saved." };
  }
  updateTag(CONTENT_TAG);
  return { ok: true };
}

export async function restoreDefaults(key: string): Promise<SaveResult> {
  await requireAdmin();
  const section = getSection(key);
  if (!section) return { ok: false, error: "Unknown section." };
  await resetSection(section.key);
  updateTag(CONTENT_TAG);
  return { ok: true };
}

// ---------- Enquiries ----------

export async function setEnquiryRead(id: string, read: boolean) {
  if (!(await isAdmin())) redirect("/admin/login");
  await store.setEnquiryRead(id, read);
  refresh();
}

export async function deleteEnquiry(id: string) {
  if (!(await isAdmin())) redirect("/admin/login");
  await store.deleteEnquiry(id);
  refresh();
}

// ---------- Blog ----------

export type PostInput = Post & {
  /** The slug the article had when the editor was opened, or null for a new article. */
  originalSlug: string | null;
};

export type PostResult = SaveResult & { slug?: string };

export async function savePost(input: PostInput): Promise<PostResult> {
  await requireAdmin();
  const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
  const post: Post = {
    slug: clean(input.slug, 120),
    title: clean(input.title, 200),
    excerpt: clean(input.excerpt, 400),
    date: clean(input.date, 10),
    topic: clean(input.topic, 60),
    services: Array.isArray(input.services) ? input.services.map((x) => clean(x, 120)).filter(Boolean) : [],
    // The editor sends HTML; only the tags an article may use are kept.
    body: typeof input.body === "string" ? cleanHtml(input.body.slice(0, 400_000)) : "",
    published: input.published === true,
    seoTitle: clean(input.seoTitle, 200),
    metaDescription: clean(input.metaDescription, 400),
  };

  if (!post.title) return { ok: false, error: "Give the article a title." };
  if (!SLUG.test(post.slug)) {
    return {
      ok: false,
      error: 'The web address can only use lowercase letters, numbers and hyphens, for example "website-cost-guide".',
    };
  }
  if (post.slug === "new") return { ok: false, error: 'Choose a web address other than "new".' };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date)) return { ok: false, error: "Choose a publish date." };
  if (post.published && isEmptyBody(post.body)) {
    return { ok: false, error: "Write the article text before publishing. You can save it as a draft instead." };
  }
  if (post.published && !post.excerpt) {
    return { ok: false, error: "Add a short summary before publishing. It is shown on the blog list and in Google." };
  }

  const posts = (await readStored()).posts;
  const original = input.originalSlug ?? null;
  if (posts.some((p) => p.slug === post.slug && p.slug !== original)) {
    return { ok: false, error: `Another article already uses the web address "${post.slug}".` };
  }
  const index = original ? posts.findIndex((p) => p.slug === original) : -1;
  const next = index >= 0 ? posts.map((p, i) => (i === index ? post : p)) : [post, ...posts];

  try {
    await writeSection("posts", next);
  } catch (err) {
    console.error("Could not save article", err);
    return { ok: false, error: "The database did not accept the change. Nothing was saved." };
  }
  updateTag(CONTENT_TAG);
  return { ok: true, slug: post.slug };
}

export async function deletePost(slug: string): Promise<SaveResult> {
  await requireAdmin();
  const posts = (await readStored()).posts;
  if (!posts.some((p) => p.slug === slug)) return { ok: false, error: "That article no longer exists." };
  await writeSection(
    "posts",
    posts.filter((p) => p.slug !== slug),
  );
  updateTag(CONTENT_TAG);
  return { ok: true };
}

// ---------- Media ----------

export async function removeMedia(name: string): Promise<SaveResult> {
  await requireAdmin();
  const file = await store.findMedia(name);
  if (!file) return { ok: true };
  const config = cloudinary();
  if (!config) return { ok: false, error: "Cloudinary is not set up, so the file cannot be removed." };
  try {
    await destroy(config, file.publicId, file.type);
  } catch (err) {
    console.error("Could not delete from Cloudinary", err);
    return { ok: false, error: "Cloudinary did not delete the file. Try again in a moment." };
  }
  await store.deleteMedia(name);
  updateTag(CONTENT_TAG);
  return { ok: true };
}
