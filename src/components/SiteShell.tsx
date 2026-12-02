import Link from "next/link";
import { CursorDot } from "./CursorDot";
import { Header } from "./Header";
import { Logo } from "./Logo";
import { SmoothScroll } from "./SmoothScroll";
import { allServices, getData, navCategories, whatsappLink } from "@/lib/data";

const company = [
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/careers", label: "Careers" },
  { href: "/faq", label: "FAQ" },
];

/** Header, footer and site-wide structured data around every public page. */
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const { site, categories, pages } = await getData();
  const wa = whatsappLink(site.whatsapp);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: site.legalName,
        alternateName: site.name,
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}/logo-full.png` },
        image: `${site.url}/og.png`,
        description: site.description,
        slogan: site.tagline,
        email: site.email,
        ...(site.phone ? { telephone: site.phone } : {}),
        areaServed: { "@type": "Country", name: "Pakistan" },
        knowsAbout: allServices(categories).map((s) => s.name),
        ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  };

  return (
    <>
      <a
        href="#main"
        className="btn btn-ink sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-24 focus:z-100"
      >
        Skip to content
      </a>
      <SmoothScroll />
      <CursorDot />
      <Header name={site.name} categories={navCategories(categories)} />
      <main id="main" className="flex-1">
        {children}
      </main>

      <footer id="footer" className="mx-2 mt-2 rounded-t-[32px] bg-[#d9e9df] text-ink sm:mx-3 sm:mt-3">
        <div className="wrap grid gap-14 pb-12 pt-14 lg:grid-cols-[1.25fr_2fr] lg:pt-20">
          <div>
            <Logo name={site.name} />
            <h2 className="mt-8 max-w-[14ch] font-sans text-[clamp(2rem,4.4vw,3.25rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
              {pages.cta.footerTitle}
            </h2>
            <p className="mt-4 max-w-[40ch] text-slate">{pages.cta.footerText}</p>
            <Link
              href="/contact"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 font-display font-semibold hover:bg-ink hover:text-white"
            >
              Get a quote
              <Arrow />
            </Link>
            <p className="mt-8 text-[0.95rem] text-slate">Prefer email? Write to us at</p>
            <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-4">
              {site.email}
            </a>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-6 gap-y-10">
            <div>
              <p className="font-display font-bold">Contact us</p>
              <ul className="mt-3 space-y-2 text-[0.95rem] text-slate">
                <li>
                  <a href={`mailto:${site.email}`} className="hover:text-ink">
                    {site.email}
                  </a>
                </li>
                {site.phone && (
                  <li>
                    <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:text-ink">
                      {site.phone}
                    </a>
                  </li>
                )}
                {wa && (
                  <li>
                    <a href={wa} className="hover:text-ink">
                      WhatsApp
                    </a>
                  </li>
                )}
                <li>{site.location}</li>
              </ul>
              {site.socials.length > 0 && (
                <>
                  <p className="mt-8 font-display font-bold">Follow us</p>
                  <ul className="mt-3 space-y-2 text-[0.95rem] text-slate">
                    {site.socials.map((s) => (
                      <li key={s.href}>
                        <a
                          href={s.href}
                          rel="noopener"
                          className="inline-flex items-center gap-2 hover:text-ink"
                        >
                          {s.label}
                          <Arrow small />
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div>
              <p className="font-display font-bold">Company</p>
              <ul className="mt-3 space-y-2 text-[0.95rem] text-slate">
                {company.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        {/* Every service, one column per category, across the full width. */}
        <nav aria-label="Services" className="wrap pb-12">
          <div className="border-t border-ink/10 pt-10">
            <p className="font-display font-bold">Services</p>
            <div className="mt-5 grid gap-x-10 gap-y-8 md:grid-cols-3">
              {categories.map((c) => (
                <div key={c.slug}>
                  <Link href={`/services/${c.slug}`} className="font-semibold hover:text-green">
                    {c.name}
                  </Link>
                  <ul className="mt-2.5 grid grid-cols-2 gap-x-6 gap-y-1.5 text-[0.95rem] text-slate md:grid-cols-1 xl:grid-cols-2">
                    {c.services.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${c.slug}/${s.slug}`} className="hover:text-ink">
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </nav>

        <div className="wrap flex flex-col gap-3 border-t border-ink/10 py-6 text-sm text-slate sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.year} {site.legalName}. All rights reserved.{" "}
            <Link href="/privacy" className="underline underline-offset-4 hover:text-ink">
              Privacy Policy
            </Link>{" "}
            <Link href="/terms" className="underline underline-offset-4 hover:text-ink">
              Terms
            </Link>
          </p>
          <a href="#main" className="inline-flex items-center gap-2 font-semibold text-ink">
            Back to the top
            <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
              <path d="M6 10V2M2.5 5.5 6 2l3.5 3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}

function Arrow({ small = false }: { small?: boolean }) {
  const size = small ? 10 : 14;
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
      <path
        d="M3 11 11 3M4.5 3H11v6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
