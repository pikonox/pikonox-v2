import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { ServiceRows } from "@/components/ServiceRows";
import { CTA } from "@/components/CTA";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.services.seoTitle,
    description: pages.services.metaDescription,
    path: "/services",
  });
}

export default async function ServicesPage() {
  const { categories, pages } = await getData();
  return (
    <>
      <PageHeader title={pages.services.heading} lead={pages.services.lead} path="/services" />
      <section className="wrap py-14 sm:py-20">
        <ServiceRows categories={categories} />
      </section>
      <CTA />
    </>
  );
}
