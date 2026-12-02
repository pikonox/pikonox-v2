import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/CTA";
import { RichText } from "@/components/RichText";
import { allServices, formatDate, getData, livePosts } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

// Pages added in the admin after the last build are rendered on first visit,
// so the visitor waits for the full page rather than getting a loading shell.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const posts = livePosts((await getData()).posts);
  // The build needs at least one entry even when there are no articles yet.
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { site, posts } = await getData();
  // Drafts are not public.
  const post = livePosts(posts).find((p) => p.slug === slug);
  if (!post) return {};
  return pageMeta(site, {
    title: post.seoTitle || post.title,
    description: post.metaDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    article: { publishedTime: post.date },
    absoluteTitle: true,
  });
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const { site, posts: allPosts, categories } = await getData();
  const posts = livePosts(allPosts);
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2);
  const related = allServices(categories).filter((s) => post.services.includes(s.slug));
  const url = `${site.url}/blog/${post.slug}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en",
    image: `${site.url}/og.png`,
    mainEntityOfPage: url,
    author: { "@id": `${site.url}/#organization` },
    publisher: { "@id": `${site.url}/#organization` },
  };

  return (
    <>
      <PageHeader
        title={post.title}
        lead={post.excerpt}
        crumbs={[{ href: "/blog", label: "Blog" }]}
        path={`/blog/${post.slug}`}
      >
        <p className="mt-6 text-slate">
          <time dateTime={post.date}>{formatDate(post.date)}</time>, by the {site.name} team
        </p>
      </PageHeader>

      <article className="wrap py-14 sm:py-20">
        <div className="mx-auto max-w-[66ch] text-lg leading-[1.7]">
          <RichText body={post.body} />

          {related.length > 0 && (
            <aside className="mt-12 rounded-[22px] bg-mist p-6 sm:p-8">
              <h2 className="text-2xl font-bold">Services related to this article</h2>
              <ul className="mt-3">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/services/${s.category.slug}/${s.slug}`}
                      className="link-underline font-medium hover:text-green"
                    >
                      {s.h1 || s.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </div>
      </article>

      {more.length > 0 && (
        <section className="bg-mist">
          <div className="wrap py-14 sm:py-20">
            <h2 className="mb-6 text-3xl font-bold">Keep reading</h2>
            <ul className="grid gap-6 md:grid-cols-2">
              {more.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group block h-full rounded-[22px] bg-white p-6 sm:p-8"
                  >
                    <h3 className="text-2xl font-bold group-hover:text-green">{p.title}</h3>
                    <p className="mt-2 text-slate">{p.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTA />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
