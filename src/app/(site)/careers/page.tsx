import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.careers.seoTitle,
    description: pages.careers.metaDescription,
    path: "/careers",
  });
}

export default async function CareersPage() {
  const { site, pages } = await getData();
  const careers = pages.careers;
  return (
    <>
      <PageHeader title={careers.heading} lead={careers.lead} path="/careers" />
      <section className="wrap py-14 sm:py-20">
        <div className="max-w-[60ch] text-lg">
          <h2 className="text-3xl font-bold">{careers.bodyHeading}</h2>
          <p className="mt-4 text-slate">{careers.body}</p>
          <a
            href={`mailto:${site.email}?subject=${encodeURIComponent(`Working at ${site.name}`)}`}
            className="btn btn-primary mt-8"
          >
            Email {site.email}
          </a>
        </div>
      </section>
    </>
  );
}
