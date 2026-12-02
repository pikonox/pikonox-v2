import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Faq } from "@/components/Faq";
import { CTA } from "@/components/CTA";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.faq.seoTitle,
    description: pages.faq.metaDescription,
    path: "/faq",
  });
}

export default async function FaqPage() {
  const { faqs, pages } = await getData();
  return (
    <>
      <PageHeader title={pages.faq.heading} lead={pages.faq.lead} path="/faq" />
      <section className="wrap py-14 sm:py-20">
        <div className="max-w-3xl">
          <Faq items={faqs} />
        </div>
      </section>
      <CTA />
    </>
  );
}
