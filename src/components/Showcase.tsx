import Image from "next/image";
import Link from "next/link";

/**
 * Dark full-width showcase band: a giant thin two-line title, two tilted
 * phones in the middle, a faint line of moving text behind them, and a tagline
 * with two buttons along the bottom.
 *
 * The phones are drawn in code. To use a rendered image instead, save one on a
 * pure black background as public/images/showcase.jpg (or .png / .webp).
 */
export function Showcase({
  lines,
  text,
  backdropText,
  image,
  siteName,
}: {
  lines: string[];
  text: string;
  backdropText: string;
  image: string | null;
  siteName: string;
}) {
  return (
    <div className="relative flex min-h-[46rem] flex-col overflow-hidden lg:h-[max(100svh,46rem)] lg:min-h-0">
      {/* Thin arcs */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <circle cx="1750" cy="1500" r="1500" fill="none" stroke="#fff" strokeOpacity=".12" vectorEffect="non-scaling-stroke" />
        <circle cx="1120" cy="1330" r="640" fill="none" stroke="#fff" strokeOpacity=".1" vectorEffect="non-scaling-stroke" />
        <circle cx="330" cy="1560" r="900" fill="none" stroke="#fff" strokeOpacity=".1" vectorEffect="non-scaling-stroke" />
      </svg>

      {/* Faint moving text */}
      {backdropText && (
        <div aria-hidden="true" className="absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
          <div className="marquee-slow flex w-max">
            {[0, 1, 2, 3].map((i) => (
              <span
                key={i}
                className="shrink-0 pr-[0.4em] font-sans text-[clamp(7rem,21vw,21rem)] font-semibold lowercase leading-none tracking-[-0.03em] text-white/[0.045]"
              >
                {backdropText.replace(/\./g, "")}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Title and asterisks */}
      <div className="wrap relative flex items-start justify-between gap-6 pt-10 sm:pt-12">
        <h2 className="font-sans text-[clamp(3rem,10.2vw,10rem)] font-light uppercase leading-[1.13] tracking-[-0.02em] text-white">
          {lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <span
          aria-hidden="true"
          className="hidden select-none pt-6 font-sans text-[clamp(5rem,11vw,10.5rem)] font-bold leading-[0.7] tracking-[0.04em] text-[#86878a] sm:block"
        >
          **
        </span>
      </div>

      {/* Phones */}
      <div className="relative -mt-4 flex flex-1 items-center justify-center sm:-mt-10 lg:absolute lg:left-1/2 lg:top-[31%] lg:mt-0 lg:block lg:-translate-x-[38%]">
        {image ? (
          <Image
            src={image}
            alt=""
            width={1100}
            height={1100}
            sizes="(min-width: 1024px) 46vw, 90vw"
            className="h-auto w-[min(92vw,46rem)] mix-blend-lighten"
          />
        ) : (
          <div aria-hidden="true" className="relative h-[clamp(25rem,46vw,44rem)] w-[clamp(19rem,40vw,38rem)]">
            <Phone className="left-[4%] top-0 z-10 [transform:perspective(1600px)_rotateX(10deg)_rotateY(16deg)_rotateZ(-15deg)]">
              <QuoteScreen siteName={siteName} />
            </Phone>
            <Phone className="left-[44%] top-[13%] z-20 [transform:perspective(1600px)_rotateX(8deg)_rotateY(-12deg)_rotateZ(13deg)]">
              <ProjectsScreen />
            </Phone>
          </div>
        )}
      </div>

      {/* Tagline and buttons */}
      <div className="wrap relative z-30 flex flex-col gap-6 pb-7 pt-6 sm:flex-row sm:items-end sm:justify-between lg:absolute lg:inset-x-0 lg:bottom-0">
        <p className="max-w-[30ch] font-sans text-[clamp(1.1rem,1.72vw,1.65rem)] leading-[1.22] tracking-[-0.01em] text-white">
          {text}
        </p>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/work"
            className="rounded-full bg-white px-5 py-1.5 text-[clamp(1rem,1.25vw,1.2rem)] tracking-[-0.01em] text-ink transition-colors hover:bg-leaf"
          >
            Check our work
          </Link>
          <Link
            href="/contact"
            className="rounded-full bg-[#3a3b3f] px-5 py-1.5 text-[clamp(1rem,1.25vw,1.2rem)] tracking-[-0.01em] text-white transition-colors hover:bg-white hover:text-ink"
          >
            Get in touch
          </Link>
        </div>
      </div>
    </div>
  );
}

function Phone({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div
      className={`absolute aspect-[9/19] w-[50%] rounded-[15%/7.2%] bg-[#17181b] p-[2.6%] shadow-[0_0_0_1.5px_#6c6d72,0_0_0_5px_#2b2c30,0_0_0_6px_#55565b,0_60px_90px_-30px_rgba(0,0,0,0.9)] ${className}`}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[13%/6.2%] [container-type:inline-size]">
        {children}
        <span className="absolute left-1/2 top-[2.2%] h-[3.6%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

/** Left phone: a dark quote-request screen fading into the brand green. */
function QuoteScreen({ siteName }: { siteName: string }) {
  return (
    <div className="flex h-full flex-col bg-[linear-gradient(180deg,#0b0c0e_0%,#0b0c0e_30%,#0b5c2c_62%,#27a559_82%,#e9f8ee_100%)] px-[9cqw] pb-[8cqw] pt-[17cqw] text-white">
      <div className="flex items-start justify-between">
        <p className="text-[5.2cqw] font-medium uppercase leading-[1.25] tracking-[0.02em]">
          {siteName}
          <br />
          Quote
        </p>
        <span className="grid h-[11cqw] w-[11cqw] place-items-center rounded-full bg-white">
          <span className="block h-[0.7cqw] w-[4cqw] rounded-full bg-black shadow-[0_1.6cqw_0_#000]" />
        </span>
      </div>
      <p className="mt-[9cqw] text-[9.4cqw] font-medium leading-[1.1] tracking-[-0.02em]">
        Tell us what you&apos;re building
      </p>
      <p className="mt-[3cqw] text-[3.7cqw] leading-[1.35] text-white/75">
        A written plan, a timeline and a price. The quote is free.
      </p>
      <p className="mt-[10cqw] border-b border-white/50 pb-[2cqw] text-[4.3cqw] text-white/85">
        Enter your name
      </p>
      <p className="mt-[7cqw] border-b border-white/50 pb-[2cqw] text-[4.3cqw] text-white/85">
        Enter your email
      </p>
      <p className="mt-[9cqw] rounded-full border border-white py-[4cqw] text-center text-[3.8cqw] uppercase tracking-[0.06em]">
        Get a quote
      </p>
      <p className="mt-auto text-right text-[4cqw] text-ink">No sales call needed</p>
    </div>
  );
}

/** Right phone: a light project dashboard. */
export function ProjectsScreen() {
  return (
    <div className="flex h-full flex-col bg-[#faf7f2] px-[7cqw] pb-[6cqw] pt-[6cqw] text-ink">
      <div className="flex items-center justify-between text-[4.6cqw] font-semibold">
        <span>9:41</span>
        <span className="flex items-end gap-[0.8cqw]">
          {[2, 3, 4, 5].map((h) => (
            <span key={h} className="block w-[1cqw] rounded-sm bg-ink" style={{ height: `${h * 0.8}cqw` }} />
          ))}
          <span className="ml-[1.5cqw] block h-[3.4cqw] w-[7cqw] rounded-[1cqw] bg-ink" />
        </span>
      </div>
      <div className="mt-[9cqw] flex items-center justify-between">
        <span className="text-[3.6cqw] text-ink/45">Hello, founder</span>
        <span className="block h-[10cqw] w-[10cqw] rounded-full bg-gradient-to-br from-[#5fd08f] to-[#0b63c9]" />
      </div>
      <p className="mt-[1cqw] text-[13cqw] font-light leading-[1.02] tracking-[-0.03em]">
        Your
        <br />
        Projects (3)
      </p>

      <div className="mt-[5cqw] grid grid-cols-[1.25fr_1fr] gap-[3cqw]">
        <div className="rounded-[6cqw] bg-[#fbe7c9] p-[5cqw]">
          <span className="block h-[7cqw] w-[7cqw] rounded-full bg-ink" />
          <p className="mt-[8cqw] text-[7.4cqw] leading-[1.05] tracking-[-0.02em]">
            Website
            <br />
            Design
          </p>
          <div className="mt-[5cqw] flex items-center gap-[2cqw]">
            <span className="block h-[5.5cqw] w-[5.5cqw] rounded-full bg-[#0e7a37]" />
            <span className="-ml-[3.5cqw] block h-[5.5cqw] w-[5.5cqw] rounded-full bg-[#0b4dff] ring-2 ring-[#fbe7c9]" />
            <span className="text-[3.2cqw] text-ink/45">Week 2</span>
            <span className="ml-auto block h-[1cqw] w-[9cqw] rounded-full bg-ink/20">
              <span className="block h-full w-1/2 rounded-full bg-ink" />
            </span>
          </div>
        </div>
        <div className="rounded-[6cqw] bg-[#dcebe9] p-[5cqw]">
          <span className="block h-[7cqw] w-[7cqw] rounded-full bg-ink" />
          <p className="mt-[8cqw] text-[7.4cqw] leading-[1.05] tracking-[-0.02em]">
            SEO
            <br />
            Plan
          </p>
          <div className="mt-[5cqw] flex items-center gap-[2cqw]">
            <span className="block h-[5.5cqw] w-[5.5cqw] rounded-full bg-[#0e7a37]" />
            <span className="text-[3.2cqw] text-ink/45">Month 1</span>
          </div>
        </div>
      </div>

      <div className="mt-[5cqw] flex justify-between text-[3.2cqw] text-ink/40">
        {["14", "15", "16", "17", "18", "19", "20"].map((d, i) => (
          <span key={d} className={i === 4 ? "font-semibold text-ink" : ""}>
            {d}
          </span>
        ))}
      </div>
      <span className="mx-auto mt-[2cqw] rounded-full border border-ink/40 px-[3.5cqw] py-[1cqw] text-[3cqw]">
        Today
      </span>

      <div className="mt-[3cqw] flex-1 rounded-[6cqw] bg-[#dcebd6] p-[5cqw]">
        <span className="block h-[6cqw] w-[6cqw] rounded-full bg-white/70" />
        <p className="mt-[4cqw] text-[5.6cqw] leading-[1.1] tracking-[-0.01em]">
          Review Call
          <br />
          With You
        </p>
        <span className="mt-[4cqw] inline-block rounded-full bg-[#c9ecd4] px-[3.5cqw] py-[1.2cqw] text-[3cqw]">
          Send feedback
        </span>
      </div>
    </div>
  );
}
