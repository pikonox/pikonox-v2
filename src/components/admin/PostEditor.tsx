"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { deletePost, savePost } from "@/app/admin/actions";
import type { Post } from "@/lib/types";
import { RichEditor } from "./RichEditor";
import { Badge, button, cx, hintClass, inputClass, labelClass, panel } from "./ui";

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-")
    .slice(0, 80);
}

function Counter({ length, limit }: { length: number; limit: number }) {
  return (
    <span className={cx("text-[0.8125rem] tabular-nums", length > limit ? "font-semibold text-[#a31919]" : "text-slate")}>
      {length} / {limit}
    </span>
  );
}

/** Write, save, publish, unpublish and delete one blog article. */
export function PostEditor({
  initial,
  initialWords,
  isNew,
  services,
}: {
  /** The article, with its text already converted to editor HTML. */
  initial: Post;
  initialWords: number;
  isNew: boolean;
  services: { value: string; label: string; group: string }[];
}) {
  const router = useRouter();
  const [post, setPost] = useState<Post>(initial);
  const [saved, setSaved] = useState<Post>(initial);
  const [words, setWords] = useState(initialWords);
  const [originalSlug, setOriginalSlug] = useState<string | null>(isNew ? null : initial.slug);
  // Until the slug is typed by hand, it follows the title on a new article.
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [status, setStatus] = useState<{ kind: "idle" | "ok" | "error"; text?: string }>({ kind: "idle" });
  const [pending, startTransition] = useTransition();
  const dirty = JSON.stringify(post) !== JSON.stringify(saved);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const set = <K extends keyof Post>(key: K, value: Post[K]) => {
    setPost((p) => ({ ...p, [key]: value }));
    setStatus({ kind: "idle" });
  };

  const save = (published: boolean) =>
    startTransition(async () => {
      const next = { ...post, published };
      const result = await savePost({ ...next, originalSlug });
      if (!result.ok) {
        setStatus({ kind: "error", text: result.error ?? "Could not save." });
        return;
      }
      const stored = { ...next, slug: result.slug ?? next.slug };
      setPost(stored);
      setSaved(stored);
      const wasNew = originalSlug === null;
      const moved = originalSlug !== stored.slug;
      setOriginalSlug(stored.slug);
      setStatus({
        kind: "ok",
        text: published
          ? saved.published
            ? "Saved. The live article is updated."
            : "Published. The article is now live."
          : saved.published
            ? "Unpublished. It is a draft again and off the website."
            : "Draft saved. It is not on the website yet.",
      });
      if (wasNew || moved) router.replace(`/admin/blog/${stored.slug}`);
    });

  const remove = () => {
    if (!originalSlug) {
      router.push("/admin/blog");
      return;
    }
    if (!window.confirm(`Delete “${saved.title}”? This cannot be undone.`)) return;
    startTransition(async () => {
      const result = await deletePost(originalSlug);
      if (result.ok) router.push("/admin/blog");
      else setStatus({ kind: "error", text: result.error ?? "Could not delete." });
    });
  };

  const fresh = isNew && originalSlug === null;
  const groups = [...new Set(services.map((s) => s.group))];

  return (
    <>
      {/* Action bar */}
      <div className="sticky top-14 z-20 -mx-4 -mt-6 mb-6 flex min-h-16 flex-wrap items-center gap-x-3 gap-y-2 border-b border-[#dbe5df] bg-[#f3f6f4]/95 px-4 py-2.5 backdrop-blur sm:-mx-6 sm:px-6 lg:top-0 lg:-mx-10 lg:-mt-9 lg:px-10">
        <Link href="/admin/blog" className={cx(button.quiet, "-ml-3 px-3")}>
          <ArrowLeft size={17} aria-hidden="true" />
          Blog
        </Link>
        <Badge tone={fresh ? "grey" : saved.published ? "green" : "amber"}>
          {fresh ? "New" : saved.published ? "Published" : "Draft"}
        </Badge>
        <p
          role="status"
          className={cx(
            "min-w-0 flex-1 basis-40 text-[0.88rem]",
            status.kind === "error" ? "font-semibold text-[#a31919]" : "text-slate",
          )}
        >
          {status.text ?? (dirty ? "Unsaved changes" : "")}
        </p>
        {saved.published ? (
          <>
            <Link href={`/blog/${saved.slug}`} target="_blank" className={button.quiet}>
              <ExternalLink size={16} aria-hidden="true" />
              View
            </Link>
            <button type="button" onClick={() => save(false)} disabled={pending} className={button.secondary}>
              Unpublish
            </button>
            <button type="button" onClick={() => save(true)} disabled={pending || !dirty} className={button.primary}>
              {pending ? "Saving…" : "Save changes"}
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => save(false)}
              disabled={pending || (!dirty && originalSlug !== null)}
              className={button.secondary}
            >
              Save draft
            </button>
            <button type="button" onClick={() => save(true)} disabled={pending} className={button.primary}>
              {pending ? "Saving…" : "Publish"}
            </button>
          </>
        )}
      </div>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
        {/* Writing area */}
        <div className={cx(panel, "min-w-0")}>
          <div className="border-b border-[#e1e9e4] px-5 pb-4 pt-5 sm:px-8">
            <label htmlFor="title" className="sr-only">
              Title
            </label>
            <textarea
              id="title"
              rows={1}
              value={post.title}
              onChange={(e) => {
                const title = e.target.value.replace(/\n/g, " ");
                setPost((p) => ({ ...p, title, slug: slugTouched ? p.slug : slugify(title) }));
                setStatus({ kind: "idle" });
              }}
              placeholder="Article title"
              className="field-sizing-content block w-full resize-none bg-transparent text-[1.9rem] font-bold leading-tight tracking-[-0.02em] placeholder:text-[#7b869c] focus:outline-none"
            />
          </div>
          <RichEditor
            initialHtml={initial.body}
            onChange={(html, count) => {
              set("body", html);
              setWords(count);
            }}
            uploadName={() => `blog/${post.slug || "article"}-${Date.now().toString(36)}`}
          />
          <p className="border-t border-[#e1e9e4] px-5 py-2.5 text-[0.84rem] tabular-nums text-slate sm:px-8">
            {words} {words === 1 ? "word" : "words"}
          </p>
        </div>

        {/* Settings */}
        <div className="space-y-4">
          <section className={cx(panel, "space-y-4 p-5")}>
            <h2 className="text-[1.02rem] font-semibold">Details</h2>
            <div>
              <div className="flex items-baseline justify-between">
                <label htmlFor="excerpt" className={labelClass}>
                  Summary
                </label>
                <Counter length={post.excerpt.length} limit={160} />
              </div>
              <textarea
                id="excerpt"
                rows={3}
                value={post.excerpt}
                onChange={(e) => set("excerpt", e.target.value)}
                className={cx(inputClass, "mt-1.5")}
              />
              <p className={hintClass}>One or two sentences shown on the blog list and in Google. Needed to publish.</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="date" className={labelClass}>
                  Date
                </label>
                <input
                  id="date"
                  type="date"
                  value={post.date}
                  onChange={(e) => set("date", e.target.value)}
                  className={cx(inputClass, "mt-1.5")}
                />
              </div>
              <div>
                <label htmlFor="topic" className={labelClass}>
                  Topic
                </label>
                <input
                  id="topic"
                  value={post.topic}
                  onChange={(e) => set("topic", e.target.value)}
                  placeholder="Marketing"
                  className={cx(inputClass, "mt-1.5")}
                />
              </div>
            </div>
            <div>
              <label htmlFor="slug" className={labelClass}>
                Web address
              </label>
              <div className="mt-1.5 flex items-center rounded-lg border border-[#cbd9d0] bg-white focus-within:border-green focus-within:ring-3 focus-within:ring-green/15">
                <span className="pl-3 text-slate">/blog/</span>
                <input
                  id="slug"
                  value={post.slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    set("slug", e.target.value);
                  }}
                  className="min-w-0 flex-1 bg-transparent py-2 pr-3 focus:outline-none"
                />
              </div>
              <p className={hintClass}>
                Lowercase letters, numbers and hyphens.
                {!fresh && saved.published ? " Changing it breaks links people have already shared." : ""}
              </p>
            </div>
          </section>

          <details className={panel}>
            <summary className="flex items-center justify-between px-5 py-4 text-[1.02rem] font-semibold">
              Related services
              <span className="text-[0.84rem] font-normal text-slate">
                {post.services.length ? `${post.services.length} chosen` : "None"}
              </span>
            </summary>
            <div className="border-t border-[#e9efeb] px-5 pb-5 pt-3">
              <p className={cx(hintClass, "mt-0")}>
                Shown as links under the article, and the article is listed on those service pages.
              </p>
              {groups.map((group) => (
                <fieldset key={group} className="mt-3">
                  <legend className="text-[0.8125rem] font-semibold text-slate">{group}</legend>
                  <div className="mt-1.5 space-y-1.5">
                    {services
                      .filter((s) => s.group === group)
                      .map((s) => (
                        <label key={s.value} className="flex items-center gap-2.5">
                          <input
                            type="checkbox"
                            checked={post.services.includes(s.value)}
                            onChange={(e) =>
                              set(
                                "services",
                                e.target.checked ? [...post.services, s.value] : post.services.filter((x) => x !== s.value),
                              )
                            }
                            className="h-4 w-4"
                          />
                          {s.label}
                        </label>
                      ))}
                  </div>
                </fieldset>
              ))}
            </div>
          </details>

          <details className={panel}>
            <summary className="flex items-center justify-between px-5 py-4 text-[1.02rem] font-semibold">
              Google settings
              <span className="text-[0.84rem] font-normal text-slate">Optional</span>
            </summary>
            <div className="space-y-4 border-t border-[#e9efeb] px-5 pb-5 pt-4">
              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="seoTitle" className={labelClass}>
                    Title in Google
                  </label>
                  <Counter length={post.seoTitle.length} limit={60} />
                </div>
                <input
                  id="seoTitle"
                  value={post.seoTitle}
                  onChange={(e) => set("seoTitle", e.target.value)}
                  placeholder={post.title}
                  className={cx(inputClass, "mt-1.5")}
                />
                <p className={hintClass}>Leave empty to use the article title.</p>
              </div>
              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="metaDescription" className={labelClass}>
                    Description in Google
                  </label>
                  <Counter length={post.metaDescription.length} limit={160} />
                </div>
                <textarea
                  id="metaDescription"
                  rows={3}
                  value={post.metaDescription}
                  onChange={(e) => set("metaDescription", e.target.value)}
                  placeholder={post.excerpt}
                  className={cx(inputClass, "mt-1.5")}
                />
                <p className={hintClass}>Leave empty to use the summary.</p>
              </div>
            </div>
          </details>

          <button type="button" onClick={remove} disabled={pending} className={cx(button.danger, "w-full")}>
            {originalSlug ? "Delete this article" : "Discard this article"}
          </button>
        </div>
      </div>
    </>
  );
}
