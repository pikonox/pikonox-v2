import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { getData, navCategories, whatsappLink } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.contact.seoTitle,
    description: pages.contact.metaDescription,
    path: "/contact",
  });
}

export default async function ContactPage() {
  const { site, categories, process, pages } = await getData();
  const wa = whatsappLink(site.whatsapp);
  return (
    <>
      <PageHeader title={pages.contact.heading} lead={pages.contact.lead} path="/contact" />

      <section className="wrap grid gap-14 py-14 sm:py-20 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <Suspense fallback={<div className="min-h-[36rem]" />}>
          <ContactForm categories={navCategories(categories)} email={site.email} />
        </Suspense>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[22px] bg-mist p-6 sm:p-7">
            <h2 className="text-xl font-bold">Prefer to talk directly?</h2>
            <ul className="mt-3 space-y-2">
              <li>
                <a href={`mailto:${site.email}`} className="link-underline font-medium">
                  {site.email}
                </a>
              </li>
              {site.phone && (
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="link-underline font-medium">
                    {site.phone}
                  </a>
                </li>
              )}
              {wa && (
                <li>
                  <a href={wa} className="link-underline font-medium">
                    Message us on WhatsApp
                  </a>
                </li>
              )}
            </ul>
            <p className="mt-4 text-slate">Based in {site.location}, working with clients everywhere.</p>
          </div>

          <div className="rounded-[22px] border border-line p-6 sm:p-7">
            <h2 className="text-xl font-bold">What happens next</h2>
            <ol className="mt-3 space-y-3">
              {process.map((s, i) => (
                <li key={s.name} className="flex gap-3">
                  <span className="font-display font-extrabold text-green">{i + 1}</span>
                  <span>
                    <span className="font-semibold">{s.name}.</span>{" "}
                    <span className="text-slate">{s.summary}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </section>
    </>
  );
}
