import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/CTA";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.process.seoTitle,
    description: pages.process.metaDescription,
    path: "/process",
  });
}

export default async function ProcessPage() {
  const { process, pages } = await getData();
  return (
    <>
      <PageHeader title={pages.process.heading} lead={pages.process.lead} path="/process" />
      <section className="wrap py-14 sm:py-20">
        <ol className="border-t-2 border-ink">
          {process.map((step, i) => (
            <li
              key={step.name}
              className="grid gap-4 border-b border-line py-10 md:grid-cols-[7rem_1fr_1.4fr] md:gap-10 md:py-14"
            >
              <span className="font-display text-7xl font-extrabold leading-none text-green">
                {i + 1}
              </span>
              <div>
                <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold">{step.name}</h2>
                <p className="mt-2 text-lg">{step.summary}</p>
              </div>
              <p className="max-w-[52ch] text-lg text-slate">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>
      <CTA />
    </>
  );
}
