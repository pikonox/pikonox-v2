import type { Metadata } from "next";
import Link from "next/link";
import { WorkGallery } from "@/components/WorkGallery";
import { CTA } from "@/components/CTA";
import { getData, navCategories, serviceNames } from "@/lib/data";
import { findImage, findVideo } from "@/lib/images";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.work.seoTitle,
    description: pages.work.metaDescription,
    path: "/work",
  });
}

export default async function WorkPage() {
  const { site, categories, caseStudies, pages, media } = await getData();
  const names = serviceNames(categories);

  const items = caseStudies.map((study, i) => ({
    slug: study.slug,
    title: study.title,
    summary: study.summary,
    category: study.category,
    cardShape: study.cardShape ?? (i % 2 === 0 ? "wide" : "tall"),
    services: study.services.filter((s) => names[s]).map((s) => names[s]),
    video: findVideo(media, `work/${study.slug}`) ?? findVideo(media, `work/${i + 1}`),
    image: findImage(media, `work/${study.slug}`) ?? findImage(media, `work/${i + 1}`),
  }));

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: pages.work.heading },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <section className="wrap pb-12 pt-32 sm:pb-16 sm:pt-44">
        <nav aria-label="Breadcrumb" className="text-lg font-medium text-[#8b93a7]">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-green">
                Home
              </Link>
            </li>
            <li aria-hidden="true">—</li>
            <li aria-current="page">{pages.work.heading}</li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.38fr_1fr] lg:items-end lg:gap-6">
          <h1 className="font-sans text-[clamp(3rem,8.4vw,8rem)] font-normal leading-[0.98] tracking-[-0.05em]">
            {pages.work.heading}
          </h1>
          <p className="max-w-[30ch] font-sans text-[clamp(1.2rem,1.6vw,1.5rem)] leading-[1.3] tracking-[-0.01em] text-[#8b8b8f] lg:pb-3">
            {pages.work.lead}
          </p>
        </div>
        <div aria-hidden="true" className="mt-10 h-3.5 border-x border-t border-[#c9c9c9] sm:mt-14" />
      </section>

      <section className="wrap pb-20 sm:pb-28">
        {items.length === 0 ? (
          <p className="text-lg text-[#8b8b8f]">Projects will be added here soon.</p>
        ) : (
          <WorkGallery items={items} categories={navCategories(categories)} />
        )}
        {pages.work.notice && (
          <p className="mt-14 border-t border-[#e3e3e3] pt-6 text-[0.98rem] text-[#8b8b8f]">
            {pages.work.notice}
          </p>
        )}
      </section>

      <CTA />
    </>
  );
}
