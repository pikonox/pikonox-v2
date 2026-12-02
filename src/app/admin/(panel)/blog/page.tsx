import Link from "next/link";
import { ChevronRight, PenLine } from "lucide-react";
import { Badge, EmptyState, PageHeader, button, cx, panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { formatDate, readStored } from "@/lib/data";

// Admin pages wait for the signed-in check, so they are allowed to block while loading.
export const instant = false;

export default async function BlogAdminPage() {
  await requireAdmin();
  const posts = [...(await readStored()).posts].sort((a, b) => b.date.localeCompare(a.date));
  const drafts = posts.filter((p) => !p.published).length;

  const write = (
    <Link href="/admin/blog/new" className={button.primary}>
      <PenLine size={16} aria-hidden="true" />
      Write an article
    </Link>
  );

  return (
    <>
      <PageHeader
        title="Blog"
        description={
          posts.length === 0
            ? "Articles you write appear on the website's blog once you publish them."
            : `${posts.length - drafts} published, ${drafts} ${drafts === 1 ? "draft" : "drafts"}. Drafts are only visible here.`
        }
      >
        {write}
      </PageHeader>

      {posts.length === 0 ? (
        <EmptyState title="No articles yet" action={write}>
          Write your first article. It stays a draft, hidden from the website, until you press Publish.
        </EmptyState>
      ) : (
        <div className={cx(panel, "overflow-hidden")}>
          <div className="hidden grid-cols-[minmax(0,1fr)_9rem_9rem_6rem_1.5rem] gap-4 border-b border-[#e4ebe7] bg-[#f8faf9] px-5 py-2.5 text-[0.82rem] font-semibold text-slate md:grid">
            <span>Title</span>
            <span>Topic</span>
            <span>Date</span>
            <span>Status</span>
            <span />
          </div>
          <ul>
            {posts.map((p) => (
              <li key={p.slug} className="border-b border-[#edf2ef] last:border-0">
                <Link
                  href={`/admin/blog/${p.slug}`}
                  className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 px-5 py-3.5 hover:bg-[#f7faf8] md:grid-cols-[minmax(0,1fr)_9rem_9rem_6rem_1.5rem]"
                >
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{p.title || "Untitled"}</span>
                    <span className="block truncate text-[0.84rem] text-slate">/blog/{p.slug}</span>
                  </span>
                  <span className="hidden truncate text-slate md:block">{p.topic || "—"}</span>
                  <span className="hidden tabular-nums text-slate md:block">{formatDate(p.date)}</span>
                  <span>
                    <Badge tone={p.published ? "green" : "amber"}>{p.published ? "Published" : "Draft"}</Badge>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" className="hidden text-[#9aa8a0] md:block" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
