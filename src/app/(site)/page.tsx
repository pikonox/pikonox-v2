import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AboutBlock } from "@/components/AboutBlock";
import { AutoVideo } from "@/components/AutoVideo";
import { ScreensWall } from "@/components/ScreensWall";
import { Showcase } from "@/components/Showcase";
import { Picker } from "@/components/Picker";
import { QuoteSlider } from "@/components/QuoteSlider";
import { Cover } from "@/components/Cover";
import { Faq } from "@/components/Faq";
import {
  formatDate,
  getData,
  livePosts,
  navCategories,
} from "@/lib/data";
import { findImage, findVideo } from "@/lib/images";
import { pageMeta } from "@/lib/meta";
import { arrangeWork } from "@/lib/util";

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return pageMeta(site, {
    title: pages.home.seoTitle,
    description: pages.home.metaDescription,
    path: "/",
    absoluteTitle: true,
  });
}

const pageLinks = [
  { href: "#main", label: "Home" },
  { href: "#services", label: "Our Services" },
  { href: "#about", label: "About Us" },
  { href: "#work", label: "Portfolio" },
  { href: "#reviews", label: "Reviews" },
  { href: "#footer", label: "Contact Us" },
];

// How many service names each home page card lists before "+N more".
const CARD_SERVICES = 5;

const h2 =
  "font-sans font-semibold leading-[1.04] tracking-[-0.035em] text-[clamp(2.1rem,4.8vw,3.75rem)]";

export default async function Home() {
  const { media, site, categories, caseStudies, posts: allPosts, packages, faqs, process, testimonials, brands, pages } =
    await getData();
  const home = pages.home;
  const nav = navCategories(categories);
  const work = caseStudies.slice(0, 6);
  const posts = livePosts(allPosts);
  const quotes = testimonials.filter((t) => t.quote.trim());

  // Repeat the list so the strip is always wide enough to loop without a gap.
  const namedBrands = brands.filter((b) => b.name.trim() || b.logo.trim());
  const brandCells = namedBrands.length
    ? Array.from({ length: Math.ceil(12 / namedBrands.length) }, () => namedBrands).flat()
    : [];
  const statementLines = home.statementLines.filter((l) => l.trim());
  const quoteItems =
    quotes.length > 0
      ? quotes.map((t) => ({ quote: t.quote, name: t.name, role: t.role, photo: t.photo ?? "" }))
      : home.reasons.map((r) => ({
          quote: `${r.title}. ${r.text}`,
          name: `The ${site.name} team`,
          role: "Our promise to every client",
          photo: "/logo-mark.png",
          logo: true,
        }));
  const heroImage = findImage(media, "hero");
  const lines = home.heroLines.filter((l) => l.trim());
  if (lines.length === 0) lines.push(home.heading);

  let section = 0;
  const label = (text: string, light = false) => (
    <p className={`text-lg font-medium ${light ? "text-white/55" : "text-[#8b93a7]"}`}>
      {String(++section).padStart(2, "0")} — {text}
    </p>
  );

  return (
    <>
      {/* Hero: a framed, full-height pastel panel. Giant three-line headline at the
          bottom left, page links down the right edge, quote card bottom right. */}
      <section data-hero className="p-2 sm:p-3">
        <div className="relative flex min-h-[calc(100svh-1rem)] flex-col justify-end overflow-hidden rounded-[28px] text-white sm:min-h-[calc(100svh-1.5rem)] sm:rounded-[40px] lg:min-h-[max(calc(100svh-1.5rem),45rem)]">
          {heroImage ? (
            <>
              <Image src={heroImage} alt="" fill priority sizes="100vw" className="object-cover" />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(70%_80%_at_8%_85%,rgba(14,90,60,0.45)_0%,transparent_70%)]"
              />
            </>
          ) : (
            <HeroBackdrop />
          )}

          <nav
            aria-label="On this page"
            className="absolute right-8 top-[8.25rem] z-10 hidden text-right lg:block xl:right-12"
          >
            <ul className="space-y-[1.05rem] font-sans text-[clamp(1.15rem,1.45vw,1.4rem)] font-medium leading-none tracking-[-0.02em] text-[#1f2230]">
              {pageLinks.map((l, i) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className={`transition-colors hover:text-green ${i === 0 ? "text-[#1f2230]/40" : ""}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative grid gap-8 px-5 pb-6 pt-32 sm:px-10 sm:pb-9 lg:px-12">
            <div>
              <div className="relative font-cond text-[clamp(3.6rem,10.5vw,12rem)] uppercase leading-[0.86] [text-shadow:0_2px_40px_rgba(14,90,60,0.28)]">
                <h1 className="whitespace-nowrap font-cond text-[1em] leading-[inherit] tracking-normal">
                  <span className="block font-light">{lines[0]}</span>
                  {lines[1] && (
                    <span className="block pl-[0.82em] font-bold italic tracking-[-0.02em]">
                      {lines[1]}
                    </span>
                  )}
                  {lines.slice(2).map((line, i, rest) => (
                    <span key={line} className="block font-bold tracking-[-0.02em]">
                      {line}
                      {i === rest.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="caret ml-[0.04em] inline-block h-[0.74em] w-[0.05em] translate-y-[0.04em] bg-white"
                        />
                      )}
                    </span>
                  ))}
                </h1>
                {lines[1] && (
                  <a
                    href="#services"
                    aria-label="Scroll to our services"
                    className="absolute left-[0.04em] top-[0.98em] grid h-[0.62em] w-[0.62em] place-items-center rounded-full bg-white text-ink shadow-[0_0_0_0.07em_rgba(255,255,255,0.35)] transition-transform hover:translate-y-1 [text-shadow:none]"
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[42%] w-[42%]">
                      <path
                        d="M12 4v15m0 0-5-5m5 5 5-5"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                )}
              </div>

              <div className="mt-7 max-w-[46rem] border-t border-white/60 pt-6">
                <ul className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[1.05rem] font-semibold">
                  {home.promises.map((t, i) =>
                    i === 0 ? (
                      <li
                        key={t}
                        className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[0.98rem] text-ink"
                      >
                        <Tick />
                        {t}
                      </li>
                    ) : (
                      <li key={t} className={i === 1 ? "text-white/70" : ""}>
                        {t}
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </div>

            <div className="relative w-full max-w-[30rem] rounded-[28px] bg-[#0b0f0d] p-7 xl:absolute xl:bottom-9 xl:right-12 xl:w-[26rem] xl:pt-10">
              <Link
                href="/contact"
                aria-label="Get a free quote"
                className="absolute -left-16 -top-16 hidden h-28 w-28 place-items-center xl:grid"
              >
                <svg viewBox="0 0 120 120" aria-hidden="true" className="spin-slow absolute inset-0 h-full w-full">
                  <defs>
                    <path id="ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" />
                  </defs>
                  <text fill="#fff" fontSize="10.5" fontWeight="600" letterSpacing="2.4">
                    <textPath href="#ring">GET A FREE QUOTE · GET A FREE QUOTE ·</textPath>
                  </text>
                </svg>
                <span className="grid h-[4.4rem] w-[4.4rem] place-items-center rounded-full bg-white text-ink">
                  <Arrow />
                </span>
              </Link>
              <p className="font-sans text-[1.35rem] font-bold leading-snug tracking-[-0.01em]">
                {home.heading}
              </p>
              <p className="mt-3 text-white/70">{home.intro}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="btn !min-h-11 bg-leaf text-forest hover:bg-white">
                  Get a free quote
                </Link>
                <Link
                  href="/work"
                  className="btn !min-h-11 border-[1.5px] border-white/40 text-white hover:border-white"
                >
                  See our work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Giant moving line */}
      {home.marquee && (
        <section aria-label={home.marquee} className="overflow-hidden pb-10 pt-8 sm:pb-16 sm:pt-12">
          <div className="marquee-slow flex w-max" aria-hidden="true">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="shrink-0 pr-[0.35em] font-sans text-[clamp(4.5rem,15.5vw,15rem)] font-medium lowercase leading-[1.1] tracking-[-0.045em] text-[#3d9bff]"
              >
                {home.marquee.replace(/\.\s*$/, "").replace(/\./g, "")}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Services */}
      <section id="services" className="wrap scroll-mt-24 pb-24 pt-6 sm:pb-32">
        {label("Our services")}
        <p className="mt-6 max-w-[50ch] font-sans text-[clamp(1.7rem,3.35vw,3.15rem)] font-normal leading-[1.17] tracking-[-0.025em] text-[#8b93a7]">
          {home.servicesIntro}
        </p>

        <div className="mt-14 grid gap-1.5 sm:mt-20 lg:grid-cols-3">
          {categories.map((c, i) => {
            const photo = findImage(media, `services/${c.slug}`);
            return (
              <article
                key={c.slug}
                className="group relative grid min-h-[34rem] grid-cols-1 overflow-hidden rounded-[8px] text-white lg:min-h-0"
              >
                {/* Keeps the card at least square on wide screens; taller text makes the whole row grow. */}
                <div aria-hidden="true" className="col-start-1 row-start-1 hidden aspect-square w-full self-start lg:block" />
                {photo ? (
                  <>
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 33vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/45"
                    />
                  </>
                ) : (
                  <>
                    <Cover
                      category={c.slug}
                      variant={i}
                      className="!absolute !inset-0 !aspect-auto !rounded-none transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-b from-forest/75 via-forest/45 to-forest/90"
                    />
                  </>
                )}

                <div className="relative col-start-1 row-start-1 flex min-w-0 flex-col justify-between gap-8 p-7 sm:p-10">
                  <h3 className="max-w-[11ch] font-sans text-[clamp(2.1rem,3.4vw,3.25rem)] font-normal uppercase leading-[1.06] tracking-[-0.035em]">
                    <Link href={`/services/${c.slug}`} className="hover:underline">
                      {(c.h1 || c.name).replace(/\s+services$/i, "")}
                    </Link>
                  </h3>

                  <div className="relative">
                    <p className="max-w-[36ch] text-[1.08rem] leading-snug text-white/90">{c.blurb}</p>
                    <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/60 pt-6">
                      {c.services.slice(0, CARD_SERVICES).map((s) => (
                        <li key={s.slug}>
                          <Link
                            href={`/services/${c.slug}/${s.slug}`}
                            className="block rounded-full bg-white/25 px-4 py-1 text-[0.98rem] font-medium backdrop-blur hover:bg-white hover:text-ink"
                          >
                            {s.name.replace(/\s*\(.*\)$/, "")}
                          </Link>
                        </li>
                      ))}
                      {c.services.length > CARD_SERVICES && (
                        <li>
                          <Link
                            href={`/services/${c.slug}`}
                            className="block rounded-full bg-white px-4 py-1 text-[0.98rem] font-medium text-ink hover:bg-ink hover:text-white"
                          >
                            +{c.services.length - CARD_SERVICES} more
                          </Link>
                        </li>
                      )}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* About */}
      <section id="about" className="wrap scroll-mt-24 overflow-x-clip pb-16 sm:pb-24">
        {label("About us")}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-5">
          <h2 className="font-sans text-[clamp(2.4rem,4.7vw,4.1rem)] font-medium leading-[1.05] tracking-[-0.035em]">
            {home.whyHeading}
          </h2>
          <Link
            href="/contact"
            className="inline-flex min-h-[3.6rem] items-center gap-3 rounded-full bg-[#f1f0f1] px-8 text-[1.1rem] font-medium tracking-[-0.01em] transition-colors hover:bg-ink hover:text-white"
          >
            Get a quote
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M2 9h13m0 0-4.5-4.5M15 9l-4.5 4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
        {/* Rule with a short tick at each end */}
        <div aria-hidden="true" className="mt-7 h-3.5 border-x border-t border-[#c9c9c9]" />

        <AboutBlock
          lead={home.whyLead}
          intro={home.whyIntro}
          stats={home.stats.map((stat, i) => ({ ...stat, image: findImage(media, `about/${i + 1}`) }))}
          items={categories.slice(0, 3).map((c) => ({
            slug: c.slug,
            name: c.name,
            tone: c.tone,
            lead: `${(c.h1 || c.name).replace(/\s+services$/i, "")}.`,
            text: c.blurb,
            points: c.services.map((sv) => sv.name.replace(/\s*\(.*\)$/, "")),
          }))}
        />
      </section>

      {/* Moving brand strip */}
      {brandCells.length > 0 && (
        <section aria-label={home.brandsLabel || "Brands"} className="">
          {home.brandsLabel && (
            <p className="wrap mb-5 text-[1.05rem] font-bold text-[#9a9a9e]">{home.brandsLabel}</p>
          )}
          <div className="overflow-hidden border-y border-[#ececec]">
            <div className="marquee flex w-max">
              {[0, 1].map((copy) => (
                <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0">
                  {brandCells.map((brand, i) => (
                    <li
                      key={`${brand.name}-${i}`}
                      className="flex h-[7.5rem] w-[11.5rem] shrink-0 items-center justify-center gap-3 border-l border-[#ececec] px-5 sm:h-[11.25rem] sm:w-[16.25rem] sm:px-6"
                    >
                      {brand.logo && (
                        <Image
                          src={brand.logo}
                          alt={brand.showName ? "" : brand.name}
                          width={brand.showName ? 34 : 150}
                          height={brand.showName ? 34 : 44}
                          unoptimized
                          className={
                            brand.showName
                              ? "h-7 w-7 shrink-0 object-contain sm:h-[2.1rem] sm:w-[2.1rem]"
                              : "h-7 w-auto max-w-[9rem] object-contain sm:h-9 sm:max-w-[11rem]"
                          }
                        />
                      )}
                      {(brand.showName || !brand.logo) && (
                        <span className="font-display text-[1.15rem] font-bold leading-tight tracking-[-0.03em] text-ink sm:text-[1.45rem]">
                          {brand.name}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dark band: showcase, then the process */}
      <section className="bg-[#0e0f11] text-white">
        <Showcase
          lines={home.showcaseLines.filter((l) => l.trim())}
          text={home.showcaseText}
          backdropText={home.marquee}
          image={findImage(media, "showcase")}
          siteName={site.name}
        />

        <ScreensWall
          video={
            // A video uploaded in the admin wins over the files shipped with the site.
            media.phone?.type === "video"
              ? findVideo(media, "phone")
              : (findVideo(media, "phone-trimmed") ?? findVideo(media, "phone"))
          }
          images={[
            findImage(media, "screens/1") ?? findImage(media, "services/design"),
            findImage(media, "screens/2") ?? findImage(media, "services/web"),
            findImage(media, "screens/3") ?? findImage(media, "services/digital-marketing"),
            findImage(media, "screens/4") ?? findImage(media, "hero"),
          ]}
        />

        <div id="process" className="wrap scroll-mt-24 border-t border-white/10 py-16 sm:py-24">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <div>{label("How we work", true)}</div>
            <div>
              <h2 className={`${h2} max-w-[14ch]`}>{home.processHeading}</h2>
              <p className="mt-5 max-w-[44ch] text-lg text-white/65">{home.processIntro}</p>
            </div>
          </div>
          <ol className="mt-14 grid gap-x-6 gap-y-10 border-t border-white/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step, i) => (
              <li key={step.name}>
                <span className="font-cond text-6xl font-semibold leading-none text-leaf">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-sans text-2xl font-bold tracking-[-0.01em]">{step.name}</h3>
                <p className="mt-2 font-medium text-white/90">{step.summary}</p>
                <p className="mt-2 text-white/60">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Work */}
      {work.length > 0 && (
        <section id="work" className="wrap scroll-mt-24 py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.38fr_1fr] lg:gap-6">
            <div>
              {label("Our work")}
              <p className="mt-8 max-w-[19ch] font-sans text-[clamp(1.35rem,1.75vw,1.7rem)] leading-[1.22] tracking-[-0.01em] text-[#9a9a9e] sm:mt-24">
                {home.workIntro}
              </p>
            </div>
            <div>
              <h2 className="max-w-[13ch] font-sans text-[clamp(2.6rem,5.7vw,5.5rem)] font-normal leading-[1.08] tracking-[-0.045em]">
                {home.workHeading}
              </h2>
              <Link
                href="/work"
                className="mt-10 inline-block text-[1.02rem] font-medium tracking-[-0.01em] text-ink/80 hover:text-green sm:mt-14"
              >
                See all work
              </Link>
            </div>
          </div>

          <div className="mt-14 grid gap-2.5 sm:mt-20 lg:grid-cols-10">
            {arrangeWork(work).map(({ study, index: i, span }) => {
              const video = findVideo(media, `work/${study.slug}`) ?? findVideo(media, `work/${i + 1}`);
              const image = findImage(media, `work/${study.slug}`) ?? findImage(media, `work/${i + 1}`);
              return (
                <div
                  key={study.slug}
                  className={`group relative block h-[clamp(24rem,42vw,41rem)] overflow-hidden rounded-[clamp(1.5rem,2.4vw,2.4rem)] ${
                    ["bg-[#cfe3f5]", "bg-[#1f3a2a]", "bg-[#e8e4da]", "bg-[#0d1a33]", "bg-[#cfeeda]", "bg-[#10254d]"][i % 6]
                  } ${span}`}
                >
                  {video ? (
                    <AutoVideo src={video} className="absolute inset-0 h-full w-full object-cover" />
                  ) : image ? (
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 60vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <Cover
                      category={study.category}
                      variant={i}
                      className="!absolute !inset-0 !aspect-auto !rounded-none transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                  <h3 className="sr-only">{study.title}</h3>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Large statement panel: a few short lines, with a colour pill at the end of
          the second line and the start of the third. */}
      <section className="mx-2 rounded-[32px] bg-[#f3f1ea] sm:mx-3 sm:rounded-[48px]">
        <div className="wrap py-20 text-center sm:py-32">
          <p className="font-sans text-[clamp(2rem,5.9vw,5.4rem)] font-normal leading-[1.16] tracking-[-0.03em] text-[#2b2d40]">
            {statementLines.map((line, i) => (
              <span key={line} className="block">
                {i === 2 && (
                  <span
                    aria-hidden="true"
                    className="mr-[0.25em] inline-block h-[0.66em] w-[1.75em] translate-y-[0.04em] rounded-full bg-[repeating-linear-gradient(115deg,#3db54a_0_0.14em,#0e7a37_0.14em_0.28em)]"
                  />
                )}
                {line}
                {i === 1 && (
                  <span
                    aria-hidden="true"
                    className="brand-gradient ml-[0.25em] inline-block h-[0.66em] w-[1.75em] translate-y-[0.04em] rounded-full"
                  />
                )}
              </span>
            ))}
            {home.statementHighlight && (
              <span className="block text-green">{home.statementHighlight}</span>
            )}
          </p>
        </div>
      </section>

      {/* Quote builder */}
      <section className="overflow-x-clip">
        <div className="wrap grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            {label("Get a quote")}
            <h2 className={`${h2} mt-4 max-w-[13ch]`}>{home.quoteHeading}</h2>
            <p className="mt-5 max-w-[44ch] text-lg text-slate">{home.quoteIntro}</p>
            <ol className="mt-8 space-y-4">
              {home.quoteSteps.map((t, i) => (
                <li key={t} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-mist font-display font-bold text-green">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-lg">{t}</span>
                </li>
              ))}
            </ol>
          </div>
          <Picker categories={nav} />
        </div>
      </section>

      {/* Packages */}
      {packages.length > 0 && (
        <section className="wrap pb-20 sm:pb-28">
          {label("Packages")}
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
            <h2 className={h2}>{home.packagesHeading}</h2>
            <Link
              href="/pricing"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-mist px-5 font-display font-semibold hover:bg-ink hover:text-white"
            >
              Compare packages
              <Arrow />
            </Link>
          </div>
          <ul className="mt-10 grid gap-3 lg:grid-cols-3">
            {packages.map((p) => (
              <li
                key={p.name}
                className={`flex flex-col rounded-[24px] p-7 sm:p-9 ${
                  p.featured ? "brand-gradient text-white" : "bg-mist"
                }`}
              >
                <h3 className="font-cond text-6xl font-semibold uppercase leading-none">{p.name}</h3>
                <p className={`mt-4 ${p.featured ? "text-white/90" : "text-slate"}`}>{p.forWho}</p>
                {p.price && <p className="mt-5 font-sans text-2xl font-bold">{p.price}</p>}
                <ul
                  className={`mt-6 flex-1 space-y-3 border-t pt-6 ${
                    p.featured ? "border-white/25" : "border-line"
                  }`}
                >
                  {p.includes.map((item) => (
                    <li key={item} className="flex gap-3">
                      <Tick light={p.featured} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={`/contact?services=${p.services.join(",")}`}
                  className={`btn mt-8 ${p.featured ? "btn-white" : "btn-ink"}`}
                >
                  Get a quote for {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Latest articles: dark band */}
      {posts.length > 0 && (
        <section className="relative mx-2 overflow-hidden rounded-[32px] bg-[#0b0f0d] text-white sm:mx-3">
          <span
            aria-hidden="true"
            className="absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-white/[0.04]"
          />
          <div className="wrap relative py-16 sm:py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                {label("Our blog", true)}
                <h2 className={`${h2} mt-4 max-w-[10ch]`}>{home.blogHeading}</h2>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-3 border-b border-white/40 pb-2 text-white/80 hover:text-white"
              >
                All articles
                <Arrow />
              </Link>
            </div>
            <ul className="mt-12 grid gap-6 lg:grid-cols-3">
              {posts.slice(0, 3).map((p, i) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group block">
                    <div
                      className={`relative flex aspect-[16/10] items-end overflow-hidden rounded-[18px] p-5 ${
                        ["brand-gradient", "bg-[#12331f]", "bg-[#10254d]"][i % 3]
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-white/10 transition-transform duration-500 group-hover:scale-125"
                      />
                      <span className="relative font-cond text-5xl font-semibold uppercase leading-none">
                        {p.topic}
                      </span>
                    </div>
                    <h3 className="mt-4 font-sans text-xl font-bold tracking-[-0.01em] group-hover:text-leaf">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-[0.97rem] text-white/60">{p.excerpt}</p>
                    <time dateTime={p.date} className="mt-3 block text-sm text-white/45">
                      {formatDate(p.date)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Quotes: real client testimonials once they are added in the admin. Until
          then the same layout shows the company's own promises, labelled as such. */}
      {quoteItems.length > 0 && (
        <section id="reviews" className="wrap scroll-mt-24 py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.32fr_1fr] lg:gap-10">
            <div>
              {label(quotes.length > 0 ? "What our clients say" : "Our promise")}
              {home.testimonialsIntro && (
                <p className="mt-6 max-w-[21ch] text-[clamp(1.05rem,1.25vw,1.2rem)] leading-[1.38] text-[#9a9a9e] lg:mt-28">
                  {home.testimonialsIntro}
                </p>
              )}
            </div>
            <QuoteSlider items={quoteItems} />
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="wrap grid gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <div>
          {label("Questions")}
          <h2 className={`${h2} mt-4`}>{home.faqHeading}</h2>
          <p className="mt-4 max-w-[32ch] text-lg text-slate">{home.faqIntro}</p>
          <Link href="/faq" className="link-underline mt-5 inline-block font-display font-semibold">
            All questions
          </Link>
        </div>
        <Faq items={faqs.slice(0, 5)} />
      </section>
    </>
  );
}

/** Abstract backdrop for the hero: soft glass shapes and a looping line, drawn in code. */
function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_62%_45%,rgba(255,255,255,0.85)_0%,transparent_70%),radial-gradient(70%_80%_at_8%_85%,rgba(20,140,90,0.55)_0%,transparent_70%),linear-gradient(120deg,#8fd6ae_0%,#a9d9cf_40%,#b3cdf3_75%,#a9b9f5_100%)]" />

      <div className="absolute left-[38%] top-[8%] hidden aspect-square w-[min(58vw,54rem)] sm:block">
        {/* Looping line */}
        <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full overflow-visible">
          <defs>
            <linearGradient id="loop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#34c476" />
              <stop offset="1" stopColor="#4f8dff" />
            </linearGradient>
          </defs>
          {[14, 3].map((w) => (
            <path
              key={w}
              d="M250 120c-60-70 150-110 250-40s110 250 20 330-250 60-250-40 190-150 260-60 10 250-110 250-200-90-240-160S60 320 160 290"
              fill="none"
              stroke="url(#loop)"
              strokeOpacity={w === 14 ? 0.18 : 0.9}
              strokeWidth={w}
              strokeLinecap="round"
            />
          ))}
        </svg>

        {/* Disc */}
        <div className="absolute left-[30%] top-[38%] h-[34%] w-[34%] rounded-full bg-gradient-to-br from-[#5fd08f] via-[#3fa5c9] to-[#4f7dff] shadow-[inset_-18px_-18px_50px_rgba(255,255,255,0.45),inset_14px_14px_40px_rgba(10,60,120,0.25),0_40px_80px_-30px_rgba(20,80,140,0.6)]" />

        {/* Glass tiles */}
        <div
          className="drift absolute left-[8%] top-[40%] h-[30%] w-[30%] rotate-[18deg] rounded-[18%] border border-white/70 bg-gradient-to-br from-white/85 to-white/35 shadow-[0_40px_70px_-30px_rgba(20,80,90,0.55),inset_0_0_40px_rgba(255,255,255,0.7)] backdrop-blur-md"
          style={{ "--i": 1 } as React.CSSProperties}
        />
        <div
          className="drift absolute left-[52%] top-[10%] h-[26%] w-[26%] -rotate-[24deg] rounded-[18%] border border-white/70 bg-gradient-to-br from-white/75 to-[#bfe6ff]/40 shadow-[0_40px_70px_-30px_rgba(20,60,140,0.55),inset_0_0_40px_rgba(255,255,255,0.7)] backdrop-blur-md"
          style={{ "--i": 2 } as React.CSSProperties}
        />

        {/* Small pieces */}
        <span className="absolute left-[72%] top-[52%] h-0 w-0 rotate-[18deg] border-x-[1.6rem] border-b-[2.8rem] border-x-transparent border-b-white/70 drop-shadow-[0_10px_20px_rgba(20,80,140,0.35)]" />
        <span className="absolute left-[84%] top-[34%] h-[9%] w-[3.2%] rotate-[-18deg] rounded-full border border-white/80 bg-white/40" />
        <span className="absolute left-[80%] top-[62%] h-[4.5%] w-[10%] -rotate-[40deg] rounded-md bg-gradient-to-r from-[#5fd08f] to-[#4f8dff] shadow-[0_10px_20px_-6px_rgba(20,80,140,0.6)]" />
        <svg viewBox="0 0 24 24" className="absolute left-[41%] top-[49%] h-[12%] w-[12%] opacity-90">
          <path fill="#fff" d="M12 2a10 10 0 1 0 8.7 14.9A8 8 0 1 1 14.6 2.3 10 10 0 0 0 12 2Z" />
          <path fill="#fff" d="m17.5 6 .9 2.1 2.3.2-1.7 1.5.5 2.2-2-1.2-2 1.2.5-2.2-1.7-1.5 2.3-.2z" />
        </svg>
      </div>
    </div>
  );
}

function Tick({ light = false }: { light?: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      aria-hidden="true"
      className={`mt-0.5 shrink-0 ${light ? "text-white" : "text-green"}`}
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
  );
}

function Arrow() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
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
