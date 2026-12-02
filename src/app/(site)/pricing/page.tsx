import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Faq } from "@/components/Faq";
import { CTA } from "@/components/CTA";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.pricing.seoTitle,
    description: pages.pricing.metaDescription,
    path: "/pricing",
  });
}

export default async function PricingPage() {
  const { packages, faqs, pages } = await getData();
  return (
    <>
      <PageHeader title={pages.pricing.heading} lead={pages.pricing.lead} path="/pricing" />

      <section className="wrap py-14 sm:py-20">
        <ul className="grid gap-6 lg:grid-cols-3">
          {packages.map((p) => (
            <li
              key={p.name}
              className={`flex flex-col rounded-[26px] p-7 sm:p-9 ${
                p.featured ? "brand-gradient text-white" : "border border-line"
              }`}
            >
              <h2 className="text-4xl font-extrabold">{p.name}</h2>
              <p className={`mt-3 ${p.featured ? "text-white/90" : "text-slate"}`}>{p.forWho}</p>
              <p className="mt-6 font-display text-2xl font-bold">
                {p.price || "Priced per project"}
              </p>
              <ul
                className={`mt-6 flex-1 space-y-3 border-t pt-6 ${
                  p.featured ? "border-white/25" : "border-line"
                }`}
              >
                {p.includes.map((item) => (
                  <li key={item} className="flex gap-3">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      aria-hidden="true"
                      className={`mt-1 shrink-0 ${p.featured ? "text-white" : "text-green"}`}
                    >
                      <path
                        d="M3.5 9.5 7 13l7.5-8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={`/contact?services=${p.services.join(",")}`}
                className={`btn mt-8 ${p.featured ? "btn-white" : "btn-primary"}`}
              >
                Get a quote for {p.name}
              </Link>
            </li>
          ))}
        </ul>
        {pages.pricing.note && (
          <p className="mt-8 max-w-[65ch] text-slate">
            {pages.pricing.note}{" "}
            <Link href="/contact" className="link-underline font-medium text-ink">
              Contact us
            </Link>
          </p>
        )}
      </section>

      <section className="wrap grid gap-10 pb-4 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold">Common questions</h2>
        <Faq items={faqs.slice(0, 6)} />
      </section>

      <CTA />
    </>
  );
}
