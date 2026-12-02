import { notFound } from "next/navigation";
import { PostEditor } from "@/components/admin/PostEditor";
import { bodyText, bodyToHtml } from "@/lib/article";
import { requireAdmin } from "@/lib/auth";
import { readStored } from "@/lib/data";
import type { Post } from "@/lib/types";

// Admin pages wait for the signed-in check, so they are allowed to block while loading.
export const instant = false;

export default async function EditPostPage({ params }: { params: Promise<{ slug: string }> }) {
  await requireAdmin();
  const { slug } = await params;
  const data = await readStored();
  const isNew = slug === "new";
  const existing = data.posts.find((p) => p.slug === slug);
  if (!isNew && !existing) notFound();

  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Karachi" }).format(new Date());
  const blank: Post = {
    slug: "",
    title: "",
    excerpt: "",
    date: today,
    topic: "",
    services: [],
    body: "",
    published: false,
    seoTitle: "",
    metaDescription: "",
  };
  // The editor works in HTML. Older articles are converted here and saved as HTML from then on.
  const initial = existing ? { ...existing, body: bodyToHtml(existing.body) } : blank;
  const text = bodyText(initial.body);

  return (
    <>
      <h1 className="sr-only">{isNew ? "New article" : `Edit article: ${initial.title}`}</h1>
      {/* No key here: after a new article is first saved the address changes, and the editor keeps its state. */}
      <PostEditor
        initial={initial}
        initialWords={text ? text.split(/\s+/).length : 0}
        isNew={isNew}
        services={data.categories.flatMap((c) => c.services.map((s) => ({ value: s.slug, label: s.name, group: c.name })))}
      />
    </>
  );
}
