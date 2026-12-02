import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { TeamGroups } from "@/components/TeamGroups";
import { getData } from "@/lib/data";
import { findImage } from "@/lib/images";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.team.seoTitle,
    description: pages.team.metaDescription,
    path: "/team",
  });
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 14 14" aria-hidden="true" className={className}>
      <path d="M3 11 11 3M4.5 3H11v6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function TeamPage() {
  const { site, categories, team, pages, media } = await getData();
  const page = pages.team;
  // Only people who have been given a name in the admin are shown.
  const members = team.filter((m) => m.name.trim());
  const lines = page.statementLines.filter((l) => l.trim());
  const points = page.points.filter((p) => p.title.trim() || p.text.trim());

  const groups = categories.map((c) => ({
    slug: c.slug,
    name: c.name,
    blurb: c.blurb,
    image: findImage(media, `services/${c.slug}`),
    services: c.services.map((s) => ({ slug: s.slug, name: s.name })),
  }));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: page.heading },
      ],
    },
    ...(members.length
      ? [
          {
            "@context": "https://schema.org",
            "@type": "Organization",
            "@id": `${site.url}/#organization`,
            employee: members.map((m) => ({
              "@type": "Person",
              name: m.name,
              ...(m.role ? { jobTitle: m.role } : {}),
              ...(m.photo ? { image: m.photo.startsWith("/") ? `${site.url}${m.photo}` : m.photo } : {}),
              ...(m.linkedin ? { sameAs: m.linkedin } : {}),
              worksFor: { "@id": `${site.url}/#organization` },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Page heading */}
      <section className="wrap pb-12 pt-32 sm:pb-16 sm:pt-44">
        <nav aria-label="Breadcrumb" className="text-lg font-medium text-[#8b93a7]">
          <ol className="flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-green">
                Home
              </Link>
            </li>
            <li aria-hidden="true">—</li>
            <li aria-current="page">{page.heading}</li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.38fr_1fr] lg:items-end lg:gap-6">
          <h1 className="rise font-sans text-[clamp(3rem,8.4vw,8rem)] font-normal leading-[0.98] tracking-[-0.05em]">
            {page.heading}
          </h1>
          <p
            className="rise max-w-[32ch] font-sans text-[clamp(1.2rem,1.6vw,1.5rem)] leading-[1.3] tracking-[-0.01em] text-[#6b6f7c] lg:pb-3"
            style={{ "--i": 2 } as React.CSSProperties}
          >
            {page.lead}
          </p>
        </div>
        <div aria-hidden="true" className="mt-10 h-3.5 border-x border-t border-[#c9c9c9] sm:mt-14" />
      </section>

      {/* The people */}
      {members.length > 0 && (
        <section aria-label="Team members" className="wrap pb-20 sm:pb-28">
          <ul className="grid gap-x-2 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {members.map((m) => (
              <li key={`${m.name}-${m.role}`} className="group">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-[#eef0ee]">
                  {m.photo ? (
                    <Image
                      src={m.photo}
                      alt={`${m.name}${m.role ? `, ${m.role}` : ""}`}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 grid place-items-center bg-mist font-cond text-[clamp(4.5rem,9vw,7.5rem)] font-light leading-none text-green/55"
                    >
                      {initials(m.name)}
                    </span>
                  )}
                  {m.linkedin && (
                    <a
                      href={m.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute bottom-3 right-3 inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-[0.95rem] font-semibold text-ink shadow-[0_6px_18px_-8px_rgba(6,43,28,0.45)] transition-colors duration-200 hover:bg-ink hover:text-white"
                    >
                      LinkedIn
                      <span className="sr-only"> profile of {m.name}</span>
                      <Arrow className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <h2 className="mt-5 pr-4 font-sans text-[1.55rem] font-medium leading-[1.15] tracking-[-0.025em]">{m.name}</h2>
                {m.role && <p className="mt-1 pr-4 text-[1.05rem] font-medium text-green">{m.role}</p>}
                {m.bio && <p className="mt-3 max-w-[36ch] pr-4 text-[1.02rem] leading-[1.55] text-[#5d6170]">{m.bio}</p>}
              </li>
            ))}

            {/* An open seat, linking to Careers */}
            <li>
              <Link
                href="/careers"
                className="group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-[10px] bg-forest p-7 text-white transition-colors duration-300 hover:bg-[#0a3a26]"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-leaf text-forest transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <Arrow className="h-5 w-5" />
                </span>
                <span>
                  <span className="block font-sans text-[clamp(1.8rem,2.6vw,2.4rem)] font-normal leading-[1.05] tracking-[-0.035em]">
                    Join the team
                  </span>
                  <span className="mt-3 block max-w-[26ch] text-[1.02rem] leading-[1.5] text-white/75">
                    We are always glad to hear from good developers, designers and marketers.
                  </span>
                </span>
              </Link>
            </li>
          </ul>
        </section>
      )}

      {/* How the team works with you */}
      {lines.length > 0 && (
        <section className="px-2 sm:px-3">
          <div className="overflow-hidden rounded-[32px] bg-forest text-white sm:rounded-[48px]">
            <div className="wrap py-16 sm:py-24 lg:py-28">
              <div className="grid gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-end lg:gap-16">
                <h2 className="font-cond text-[clamp(2.9rem,9.6vw,10rem)] uppercase leading-[0.86] tracking-normal sm:whitespace-nowrap">
                  <span className="block font-light">{lines[0]}</span>
                  {lines[1] && <span className="block pl-[0.5em] font-bold italic tracking-[-0.02em]">{lines[1]}</span>}
                  {lines.slice(2).map((line) => (
                    <span key={line} className="block font-bold tracking-[-0.02em]">
                      {line}
                    </span>
                  ))}
                </h2>
                {page.statementText && (
                  <p className="max-w-[34ch] text-[clamp(1.15rem,1.5vw,1.4rem)] leading-[1.4] text-white/85 lg:justify-self-end lg:pb-4">
                    {page.statementText}
                  </p>
                )}
              </div>

              {points.length > 0 && (
                <ul className="mt-14 grid gap-x-10 gap-y-9 border-t border-white/20 pt-10 sm:mt-20 sm:grid-cols-3 sm:pt-12">
                  {points.map((p) => (
                    <li key={p.title}>
                      <h3 className="font-sans text-[1.45rem] font-medium leading-[1.2] tracking-[-0.02em]">{p.title}</h3>
                      <p className="mt-3 max-w-[36ch] text-[1.05rem] leading-[1.55] text-white/75">{p.text}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Who does what */}
      <section className="wrap pb-10 pt-24 sm:pt-32">
        <div className="grid gap-6 lg:grid-cols-[1.38fr_1fr] lg:items-end">
          <h2 className="max-w-[16ch] font-sans text-[clamp(2.1rem,4.8vw,3.75rem)] font-semibold leading-[1.04] tracking-[-0.035em]">
            {page.groupsHeading}
          </h2>
          <p className="max-w-[40ch] text-[1.15rem] leading-[1.45] text-[#5d6170] lg:pb-2">{page.groupsIntro}</p>
        </div>
        <div className="mt-10 sm:mt-14">
          <TeamGroups groups={groups} />
        </div>

        {members.length === 0 && (
          <Link
            href="/careers"
            className="group mt-2 flex items-center justify-between gap-6 rounded-[10px] bg-[#f1f0f1] px-7 py-7 transition-colors duration-300 hover:bg-ink hover:text-white sm:px-10 sm:py-9"
          >
            <span>
              <span className="block font-sans text-[clamp(1.6rem,3vw,2.6rem)] font-medium leading-[1.08] tracking-[-0.035em]">
                Join the team
              </span>
              <span className="mt-2 block max-w-[52ch] text-[1.05rem] leading-[1.5] text-[#5d6170] transition-colors duration-300 group-hover:text-white/75">
                We are always glad to hear from good developers, designers and marketers.
              </span>
            </span>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-ink text-white transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-leaf group-hover:text-forest sm:h-16 sm:w-16">
              <Arrow className="h-5 w-5" />
            </span>
          </Link>
        )}
      </section>

      <CTA />
    </>
  );
}
