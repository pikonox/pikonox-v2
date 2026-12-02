import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { Faq } from "@/components/Faq";
import { WorkCard } from "@/components/WorkCard";
import { CTA } from "@/components/CTA";
import { allServices, getData, livePosts, serviceNames } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

// Pages added in the admin after the last build are rendered on first visit,
// so the visitor waits for the full page rather than getting a loading shell.
export const instant = false;

type Props = { params: Promise<{ category: string; service: string }> };

export async function generateStaticParams() {
  const { categories } = await getData();
  return allServices(categories).map((s) => ({ category: s.category.slug, service: s.slug }));
}

async function load(params: Props["params"]) {
  const { category, service } = await params;
  const data = await getData();
  const c = data.categories.find((x) => x.slug === category);
  const s = c?.services.find((x) => x.slug === service);
  return { data, c, s };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { data, c, s } = await load(params);
  if (!c || !s) return {};
  return pageMeta(data.site, {
    title: s.seoTitle || s.name,
    description: s.metaDescription || s.summary,
    path: `/services/${c.slug}/${s.slug}`,
  });
}

export default async function ServicePage({ params }: Props) {
  const { data, c, s } = await load(params);
  if (!c || !s) notFound();

  const { site, caseStudies, process, posts } = data;
  const path = `/services/${c.slug}/${s.slug}`;
  const names = serviceNames(data.categories);
  const others = c.services.filter((o) => o.slug !== s.slug);
  const relatedWork = caseStudies
    .map((study, index) => ({ study, index }))
    .filter(({ study }) => study.services.includes(s.slug));
  const relatedPosts = livePosts(posts).filter((p) => p.services.includes(s.slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${site.url}${path}#service`,
    name: s.h1 || s.name,
    serviceType: s.name,
    description: s.metaDescription || s.summary,
    url: `${site.url}${path}`,
    areaServed: { "@type": "Country", name: "Pakistan" },
    provider: { "@id": `${site.url}/#organization` },
  };

  return (
    <>
      <PageHeader
        title={s.h1 || s.name}
        lead={s.summary}
        crumbs={[
          { href: "/services", label: "Services" },
          { href: `/services/${c.slug}`, label: c.name },
        ]}
        path={path}
      >
        <Link href={`/contact?services=${s.slug}`} className="btn btn-primary mt-8">
          Get a quote for this
        </Link>
      </PageHeader>

      <section className="wrap grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
        <div>
          <p className="max-w-[60ch] text-xl leading-relaxed">{s.detail}</p>

          {s.sections.map((sec) => (
            <div key={sec.heading} className="mt-12">
              <h2 className="text-3xl font-bold">{sec.heading}</h2>
              <p className="mt-4 max-w-[62ch] text-lg text-slate">{sec.body}</p>
            </div>
          ))}

          {s.deliverables.length > 0 && (
            <>
              <h2 className="mt-12 text-3xl font-bold">What you get</h2>
              <ul className="mt-5 border-t-2 border-ink">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex gap-3 border-b border-line py-4 text-lg">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 18 18"
                      aria-hidden="true"
                      className="mt-1.5 shrink-0 text-green"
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
            </>
          )}

          <h2 className="mt-12 text-3xl font-bold">How it runs</h2>
          <ol className="mt-5 grid gap-6 sm:grid-cols-2">
            {process.map((step, i) => (
              <li key={step.name} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-green font-display text-lg font-extrabold text-white">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold">{step.name}</h3>
                  <p className="mt-1 text-slate">{step.summary}</p>
                </div>
              </li>
            ))}
          </ol>

          {s.faqs.length > 0 && (
            <>
              <h2 className="mb-5 mt-12 text-3xl font-bold">Common questions</h2>
              <Faq items={s.faqs} open />
            </>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[22px] bg-forest p-6 text-white sm:p-7">
            <h2 className="text-xl font-bold">Good for</h2>
            <p className="mt-2 text-white/80">{s.goodFor}</p>
            <Link href={`/contact?services=${s.slug}`} className="btn btn-white mt-5 w-full">
              Get a free quote
            </Link>
          </div>
          {others.length > 0 && (
            <div className="rounded-[22px] border border-line p-6 sm:p-7">
              <h2 className="text-xl font-bold">More {c.name.toLowerCase()} services</h2>
              <ul className="mt-2">
                {others.map((o) => (
                  <li key={o.slug} className="border-b border-line last:border-b-0">
                    <Link
                      href={`/services/${c.slug}/${o.slug}`}
                      className="block py-3 font-medium hover:text-green"
                    >
                      {o.h1 || o.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {relatedPosts.length > 0 && (
            <div className="rounded-[22px] bg-mist p-6 sm:p-7">
              <h2 className="text-xl font-bold">Related reading</h2>
              <ul className="mt-2">
                {relatedPosts.map((p) => (
                  <li key={p.slug} className="border-b border-line last:border-b-0">
                    <Link href={`/blog/${p.slug}`} className="block py-3 font-medium hover:text-green">
                      {p.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </section>

      {relatedWork.length > 0 && (
        <section className="bg-mist">
          <div className="wrap py-14 sm:py-20">
            <h2 className="mb-10 text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold">
              Related projects
            </h2>
            <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
              {relatedWork.map(({ study, index }) => (
                <WorkCard key={study.slug} study={study} index={index} names={names} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CTA href={`/contact?services=${s.slug}`} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
