import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/CTA";
import { formatDate, getData, livePosts } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.blog.seoTitle,
    description: pages.blog.metaDescription,
    path: "/blog",
  });
}

export default async function BlogPage() {
  const { posts: allPosts, pages } = await getData();
  const posts = livePosts(allPosts);
  return (
    <>
      <PageHeader title={pages.blog.heading} lead={pages.blog.lead} path="/blog" />
      <section className="wrap py-14 sm:py-20">
        {posts.length === 0 ? (
          <p className="text-lg text-slate">No articles have been published yet.</p>
        ) : (
          <ul className="border-t-2 border-ink">
            {posts.map((p) => (
              <li key={p.slug} className="border-b border-line">
                <Link
                  href={`/blog/${p.slug}`}
                  className="group grid gap-3 py-8 md:grid-cols-[12rem_1fr] md:gap-10 md:py-10"
                >
                  <p className="text-slate">
                    <time dateTime={p.date}>{formatDate(p.date)}</time>
                    <span className="block font-medium text-green">{p.topic}</span>
                  </p>
                  <div>
                    <h2 className="max-w-[26ch] text-[clamp(1.6rem,3.4vw,2.4rem)] font-extrabold group-hover:text-green">
                      {p.title}
                    </h2>
                    <p className="mt-3 max-w-[60ch] text-lg text-slate">{p.excerpt}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
      <CTA />
    </>
  );
}
