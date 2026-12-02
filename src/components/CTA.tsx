import Link from "next/link";
import { getData, whatsappLink } from "@/lib/data";

/**
 * The closing call to action used at the bottom of most pages: a dark rounded
 * panel with a very large heading, a rotating "get a quote" badge, a soft
 * colour glow and two buttons.
 */
export async function CTA({ href = "/contact" }: { href?: string }) {
  const { site, pages } = await getData();
  const wa = whatsappLink(site.whatsapp);

  return (
    <section className="px-2 pb-2 pt-16 sm:px-3 sm:pt-24">
      <div className="relative overflow-hidden rounded-[32px] bg-[#0e0f11] text-white sm:rounded-[48px]">
        {/* Colour glow and thin arcs */}
        <div
          aria-hidden="true"
          className="absolute -bottom-[45%] -right-[10%] h-[120%] w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(61,181,74,0.55),rgba(11,99,201,0.35)_55%,transparent)] blur-2xl"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1600 800"
          preserveAspectRatio="none"
          className="absolute inset-0 h-full w-full"
        >
          <circle cx="1500" cy="1250" r="1150" fill="none" stroke="#fff" strokeOpacity=".12" vectorEffect="non-scaling-stroke" />
          <circle cx="420" cy="1420" r="900" fill="none" stroke="#fff" strokeOpacity=".08" vectorEffect="non-scaling-stroke" />
        </svg>

        <div className="wrap relative flex min-h-[30rem] flex-col justify-between gap-14 py-12 sm:min-h-[38rem] sm:py-16">
          <div className="flex items-start justify-between gap-8">
            <div>
              <p className="text-lg font-medium text-white/55">Start a project</p>
              <h2 className="mt-6 max-w-[13ch] font-sans text-[clamp(2.7rem,7.6vw,7.25rem)] font-light leading-[1.02] tracking-[-0.045em]">
                {pages.cta.title}
              </h2>
            </div>

            <Link
              href={href}
              aria-label="Get a free quote"
              className="group relative hidden h-36 w-36 shrink-0 place-items-center sm:grid lg:h-44 lg:w-44"
            >
              <svg viewBox="0 0 120 120" aria-hidden="true" className="spin-slow absolute inset-0 h-full w-full">
                <defs>
                  <path id="cta-ring" d="M60 60m-48 0a48 48 0 1 1 96 0a48 48 0 1 1-96 0" />
                </defs>
                <text fill="#fff" fontSize="9.6" fontWeight="600" letterSpacing="2.6">
                  <textPath href="#cta-ring">GET A FREE QUOTE · GET A FREE QUOTE · </textPath>
                </text>
              </svg>
              <span className="grid h-[58%] w-[58%] place-items-center rounded-full bg-leaf text-forest transition-transform duration-300 group-hover:scale-110">
                <svg width="26" height="26" viewBox="0 0 14 14" aria-hidden="true">
                  <path
                    d="M3 11 11 3M4.5 3H11v6.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>
          </div>

          <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
            <p className="max-w-[34ch] font-sans text-[clamp(1.1rem,1.65vw,1.55rem)] leading-[1.25] tracking-[-0.01em] text-white/85">
              {pages.cta.text}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href={href}
                className="rounded-full bg-white px-6 py-2 text-[clamp(1rem,1.25vw,1.2rem)] font-medium tracking-[-0.01em] text-ink transition-colors hover:bg-leaf"
              >
                Get a quote
              </Link>
              {wa ? (
                <a
                  href={wa}
                  className="rounded-full bg-[#3a3b3f] px-6 py-2 text-[clamp(1rem,1.25vw,1.2rem)] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-white hover:text-ink"
                >
                  WhatsApp us
                </a>
              ) : (
                <a
                  href={`mailto:${site.email}`}
                  className="rounded-full bg-[#3a3b3f] px-6 py-2 text-[clamp(1rem,1.25vw,1.2rem)] font-medium tracking-[-0.01em] text-white transition-colors hover:bg-white hover:text-ink"
                >
                  Email us
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
