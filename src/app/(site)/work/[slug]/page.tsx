import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Cover } from "@/components/Cover";
import { CTA } from "@/components/CTA";
import { allServices, getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

// Pages added in the admin after the last build are rendered on first visit,
// so the visitor waits for the full page rather than getting a loading shell.
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { caseStudies } = await getData();
  // The build needs at least one entry even when there are no case studies yet.
  return caseStudies.length ? caseStudies.map((c) => ({ slug: c.slug })) : [{ slug: "_" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { site, caseStudies } = await getData();
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) return {};
  return {
    ...pageMeta(site, {
      title: study.title,
      description: `${study.summary} See the challenge, what we did and the result.`,
      path: `/work/${study.slug}`,
    }),
    // Not linked from the site and kept out of search until real case studies are written.
    robots: { index: false, follow: true },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const { categories, caseStudies } = await getData();
  const study = caseStudies.find((c) => c.slug === slug);
  if (!study) notFound();

  const index = caseStudies.indexOf(study);
  const services = allServices(categories).filter((s) => study.services.includes(s.slug));

  return (
    <>
      <PageHeader
        title={study.title}
        lead={study.summary}
        crumbs={[{ href: "/work", label: "Work" }]}
        path={`/work/${study.slug}`}
      />

      <section className="wrap -mt-10 sm:-mt-16">
        <Cover
          category={study.category}
          variant={index}
          className="!aspect-[16/10] sm:!aspect-[16/8]"
        />
      </section>

      <section className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-[1fr_2fr] lg:gap-20">
        <dl className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div>
            <dt className="font-display font-semibold">Client</dt>
            <dd className="text-slate">{study.client}</dd>
          </div>
          {services.length > 0 && (
            <div>
              <dt className="font-display font-semibold">Services</dt>
              <dd>
                <ul className="mt-1">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/services/${s.category.slug}/${s.slug}`}
                        className="link-underline text-slate hover:text-green"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          )}
        </dl>

        <div className="max-w-[62ch]">
          <h2 className="text-3xl font-bold">The challenge</h2>
          <p className="mt-3 text-lg text-slate">{study.challenge}</p>

          <h2 className="mt-12 text-3xl font-bold">What we did</h2>
          <ol className="mt-5 border-t-2 border-ink">
            {study.approach.map((a, i) => (
              <li key={a} className="flex gap-5 border-b border-line py-4 text-lg">
                <span className="font-display font-extrabold text-green">{i + 1}</span>
                {a}
              </li>
            ))}
          </ol>

          <h2 className="mt-12 text-3xl font-bold">The result</h2>
          <p className="mt-3 text-lg text-slate">{study.outcome}</p>
        </div>
      </section>

      <CTA />
    </>
  );
}
