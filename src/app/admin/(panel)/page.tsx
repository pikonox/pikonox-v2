import Link from "next/link";
import { ChevronRight, ExternalLink, PenLine } from "lucide-react";
import { Badge, Notice, PageHeader, button, cx, panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { formatDate, readStored, serviceNames } from "@/lib/data";
import { sections } from "@/lib/sections";
import { countEnquiries, listEnquiries, storeKind } from "@/lib/store";

// Admin pages wait for the signed-in check, so they are allowed to block while loading.
export const instant = false;

export default async function Overview() {
  await requireAdmin();
  const [data, { total, unread }, latest] = await Promise.all([readStored(), countEnquiries(), listEnquiries(5)]);
  const connected = storeKind() === "mongodb";
  const names = serviceNames(data.categories);
  const posts = [...data.posts].sort((a, b) => b.date.localeCompare(a.date));
  const drafts = posts.filter((p) => !p.published);

  const size: Record<string, string> = {
    categories: `${data.categories.reduce((n, c) => n + c.services.length, 0)} services`,
    caseStudies: `${data.caseStudies.length} projects`,
    packages: `${data.packages.length} packages`,
    faqs: `${data.faqs.length} questions`,
    process: `${data.process.length} steps`,
    testimonials: data.testimonials.length ? `${data.testimonials.length} quotes` : "None yet",
    brands: `${data.brands.length} entries`,
    team: data.team.length ? `${data.team.length} people` : "None yet",
    pages: `${Object.keys(data.pages).length} pages`,
  };

  const when = (iso: string) =>
    new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" }).format(
      new Date(iso),
    );

  const head = "flex items-center justify-between gap-3 border-b border-[#e4ebe7] px-5 py-3.5";

  return (
    <>
      <PageHeader title="Overview" description="Anything you save here appears on the website straight away.">
        <Link href="/" target="_blank" className={button.secondary}>
          <ExternalLink size={16} aria-hidden="true" />
          View website
        </Link>
        <Link href="/admin/blog/new" className={button.primary}>
          <PenLine size={16} aria-hidden="true" />
          Write an article
        </Link>
      </PageHeader>

      {!connected && (
        <div className="mb-6">
          <Notice>
            MongoDB is not connected, so content is kept in a local file and uploads are switched off. Add MONGODB_URI to
            the .env.local file and restart the site.
          </Notice>
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section className={cx(panel, "min-w-0")}>
          <div className={head}>
            <h2 className="flex items-center gap-2.5 text-[1.02rem] font-semibold">
              Enquiries
              {unread > 0 && <Badge tone="green">{unread} new</Badge>}
            </h2>
            {total > 0 && (
              <Link href="/admin/enquiries" className="text-[0.88rem] font-semibold text-green hover:underline">
                See all {total}
              </Link>
            )}
          </div>
          {latest.length === 0 ? (
            <p className="px-5 py-10 text-center text-slate">
              No quote requests yet. When someone sends the contact form on the website, it appears here.
            </p>
          ) : (
            <ul>
              {latest.map((e) => {
                const wants = e.services
                  .split(",")
                  .filter(Boolean)
                  .map((s) => names[s] ?? s);
                return (
                  <li key={e.id} className="border-b border-[#edf2ef] last:border-0">
                    <Link href="/admin/enquiries" className="flex items-center gap-4 px-5 py-3.5 hover:bg-[#f7faf8]">
                      <span
                        aria-hidden="true"
                        className={cx("h-2 w-2 shrink-0 rounded-full", e.read ? "bg-transparent" : "bg-green")}
                      />
                      <span className="min-w-0 flex-1">
                        <span className={cx("block truncate", e.read ? "font-medium" : "font-bold")}>
                          {e.name}
                          {!e.read && <span className="sr-only"> (unread)</span>}
                        </span>
                        <span className="block truncate text-[0.875rem] text-slate">
                          {wants.length ? wants.join(", ") : e.message}
                        </span>
                      </span>
                      <time className="shrink-0 text-[0.84rem] tabular-nums text-slate">{when(e.createdAt)}</time>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className={cx(panel, "min-w-0")}>
          <div className={head}>
            <h2 className="text-[1.02rem] font-semibold">Blog</h2>
            <Link href="/admin/blog" className="text-[0.88rem] font-semibold text-green hover:underline">
              All articles
            </Link>
          </div>
          <p className="px-5 pt-4 text-slate">
            {posts.length - drafts.length} published
            {drafts.length > 0 ? `, ${drafts.length} ${drafts.length === 1 ? "draft" : "drafts"} waiting` : ""}.
          </p>
          <ul className="px-2 py-2">
            {(drafts.length ? drafts : posts).slice(0, 4).map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/admin/blog/${p.slug}`}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-[#f3f7f4]"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">{p.title || "Untitled"}</span>
                    <span className="block text-[0.84rem] text-slate">{formatDate(p.date)}</span>
                  </span>
                  <Badge tone={p.published ? "green" : "amber"}>{p.published ? "Live" : "Draft"}</Badge>
                </Link>
              </li>
            ))}
            {posts.length === 0 && (
              <li className="px-3 py-6 text-center text-slate">Nothing written yet. Your first article starts as a draft.</li>
            )}
          </ul>
        </section>
      </div>

      <section className={cx(panel, "mt-6")}>
        <div className={head}>
          <h2 className="text-[1.02rem] font-semibold">Website content</h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2">
          {sections.map((s) => (
            <li key={s.key} className="border-b border-[#edf2ef] sm:odd:border-r">
              <Link href={`/admin/edit/${s.key}`} className="flex h-full items-center gap-4 px-5 py-4 hover:bg-[#f7faf8]">
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{s.label}</span>
                  <span className="mt-0.5 block text-[0.875rem] leading-snug text-slate">{s.description}</span>
                </span>
                {size[s.key] && <span className="shrink-0 text-[0.84rem] text-slate">{size[s.key]}</span>}
                <ChevronRight size={18} aria-hidden="true" className="shrink-0 text-[#9aa8a0]" />
              </Link>
            </li>
          ))}
          <li className="border-b border-[#edf2ef] sm:odd:border-r">
            <Link href="/admin/media" className="flex h-full items-center gap-4 px-5 py-4 hover:bg-[#f7faf8]">
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">Images and videos</span>
                <span className="mt-0.5 block text-[0.875rem] leading-snug text-slate">
                  The hero picture, service pictures, work videos, logos and photos.
                </span>
              </span>
              <span className="shrink-0 text-[0.84rem] text-slate">
                {`${Object.keys(data.media).length} uploaded`}
              </span>
              <ChevronRight size={18} aria-hidden="true" className="shrink-0 text-[#9aa8a0]" />
            </Link>
          </li>
        </ul>
      </section>
    </>
  );
}
