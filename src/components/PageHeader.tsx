import Link from "next/link";
import { getData } from "@/lib/data";

export async function PageHeader({
  title,
  lead,
  crumbs = [],
  path,
  children,
}: {
  title: string;
  lead?: string;
  crumbs?: { href: string; label: string }[];
  /** URL path of this page. When set, a breadcrumb trail and its structured data are added. */
  path?: string;
  children?: React.ReactNode;
}) {
  const { site } = await getData();
  const trail = [{ href: "/", label: "Home" }, ...crumbs];
  const breadcrumbJsonLd = path && {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ...trail.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        item: `${site.url}${c.href === "/" ? "" : c.href}`,
      })),
      { "@type": "ListItem", position: trail.length + 1, name: title },
    ],
  };

  return (
    <section className="slant bg-mist">
      {breadcrumbJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
      )}
      <div className="wrap pb-20 pt-28 sm:pb-28 sm:pt-36">
        {path && (
          <nav aria-label="Breadcrumb" className="mb-5 text-[0.95rem] text-slate">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              {trail.map((c) => (
                <li key={c.href} className="flex items-center gap-2">
                  <Link href={c.href} className="hover:text-green">
                    {c.label}
                  </Link>
                  <span aria-hidden="true">/</span>
                </li>
              ))}
            </ol>
          </nav>
        )}
        <h1 className="max-w-[18ch] text-[clamp(2.4rem,6vw,4.25rem)] font-extrabold">{title}</h1>
        {lead && <p className="mt-5 max-w-[58ch] text-lg text-slate sm:text-xl">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
