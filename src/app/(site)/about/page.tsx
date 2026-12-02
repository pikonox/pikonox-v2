import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { CTA } from "@/components/CTA";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.about.seoTitle,
    description: pages.about.metaDescription,
    path: "/about",
  });
}

export default async function AboutPage() {
  const { site, pages } = await getData();
  const about = pages.about;
  return (
    <>
      <PageHeader title={about.heading} lead={about.lead} path="/about" />

      <section className="wrap grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div className="max-w-[60ch] space-y-5 text-lg">
          <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold">{about.storyHeading}</h2>
          {about.story.map((p, i) => (
            <p key={p} className={i === 0 ? "" : "text-slate"}>
              {p}
            </p>
          ))}
        </div>
        <div className="mx-auto w-full max-w-sm rounded-[28px] bg-mist p-12">
          <Image
            src="/logo-mark.png"
            alt={`The ${site.name} logo: a blue letter P with a green leaf and a crescent and star`}
            width={236}
            height={306}
            className="mx-auto h-auto w-3/4"
          />
        </div>
      </section>

      <section className="bg-forest text-white">
        <div className="wrap py-14 sm:py-20">
          <h2 className="mb-8 text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold">
            {about.beliefsHeading}
          </h2>
          <ul className="grid gap-5 sm:grid-cols-2">
            {about.beliefs.map((b) => (
              <li key={b.title} className="rounded-[24px] bg-white/[0.07] p-6 ring-1 ring-white/10 sm:p-7">
                <h3 className="text-2xl font-bold text-leaf">{b.title}</h3>
                <p className="mt-2 max-w-[46ch] text-white/80">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTA />
    </>
  );
}
