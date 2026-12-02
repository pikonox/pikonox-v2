import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { WorkCard } from "@/components/WorkCard";
import { CTA } from "@/components/CTA";
import { getData, serviceNames } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

// Pages added in the admin after the last build are rendered on first visit,
// so the visitor waits for the full page rather than getting a loading shell.
export const instant = false;

type Props = { params: Promise<{ category: string }> };

export async function generateStaticParams() {
  const { categories } = await getData();
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params;
  const { site, categories } = await getData();
  const c = categories.find((x) => x.slug === category);
  if (!c) return {};
  return pageMeta(site, {
    title: c.seoTitle || `${c.name} services`,
    description: c.metaDescription || c.intro,
    path: `/services/${c.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const { categories, caseStudies } = await getData();
  const c = categories.find((x) => x.slug === category);
  if (!c) notFound();

  const names = serviceNames(categories);
  const related = caseStudies
    .map((study, index) => ({ study, index }))
    .filter(({ study }) => study.category === c.slug);

  return (
    <>
      <PageHeader
        title={c.h1 || c.name}
        lead={c.intro}
        crumbs={[{ href: "/services", label: "Services" }]}
        path={`/services/${c.slug}`}
      />

      <section className="wrap py-14 sm:py-20">
        {c.sections.map((sec) => (
          <div key={sec.heading} className="mb-12 grid gap-4 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
            <h2 className="text-[clamp(1.7rem,3.4vw,2.4rem)] font-extrabold">{sec.heading}</h2>
            <p className="max-w-[62ch] text-lg text-slate">{sec.body}</p>
          </div>
        ))}

        <ul className="grid gap-6 md:grid-cols-2">
          {c.services.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${c.slug}/${s.slug}`}
                className="group flex h-full flex-col rounded-[22px] border border-line p-6 transition-colors hover:border-green sm:p-8"
              >
                <h2 className="text-2xl font-bold group-hover:text-green sm:text-[1.75rem]">
                  {s.h1 || s.name}
                </h2>
                <p className="mt-2 text-slate">{s.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-line pt-5 text-[0.97rem]">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex gap-2.5">
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        aria-hidden="true"
                        className="mt-1 shrink-0 text-green"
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
                      {d}
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {related.length > 0 && (
        <section className="bg-mist">
          <div className="wrap py-14 sm:py-20">
            <h2 className="mb-10 text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold">
              {c.name} projects
            </h2>
            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
              {related.map(({ study, index }) => (
                <WorkCard key={study.slug} study={study} index={index} names={names} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA />
    </>
  );
}
