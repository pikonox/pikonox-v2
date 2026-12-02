import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.privacy.seoTitle,
    description: pages.privacy.metaDescription,
    path: "/privacy",
  });
}

// The default text is a draft. Have it reviewed by a lawyer before the site goes live.
export default async function PrivacyPage() {
  const { pages } = await getData();
  const page = pages.privacy;
  return (
    <>
      <PageHeader
        title={page.heading}
        lead={page.lead || `Last updated ${page.updated}.`}
        path="/privacy"
      />
      <section className="wrap py-14 sm:py-20">
        <div className="max-w-[66ch] text-lg leading-[1.7]">
          {page.sections.map((s) => (
            <section key={s.heading} className="mt-10 first:mt-0">
              <h2 className="text-2xl font-bold">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-3 text-slate">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </section>
    </>
  );
}
