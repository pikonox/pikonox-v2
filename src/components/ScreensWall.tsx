import Image from "next/image";
import { ProjectsScreen } from "./Showcase";

/**
 * A wall of tall rounded screen cards that scrolls past a phone pinned in the
 * centre column. The phone plays public/videos/phone.mp4 (or .webm) when that
 * file exists; until then it shows a code-drawn screen.
 *
 * `images` are optional pictures for the four photo cards. The other cards are
 * small interface mock-ups drawn in code.
 */
export function ScreensWall({
  video,
  images,
}: {
  video: string | null;
  images: (string | null)[];
}) {
  const photo = (i: number, tint: string, position: string) => (
    <PhotoCard key={`p${i}`} src={images[i] ?? null} tint={tint} position={position} />
  );

  // The outer columns are cut off by the page edge, so they only hold pictures
  // and abstract art. Cards with text sit in the two fully visible inner columns.
  const columns = [
    [
      photo(0, "from-[#bfe9cf] to-[#b7c9f5]", "70% 50%"),
      <ArtCard key="art-a" variant={0} />,
      photo(3, "from-[#cfeeda] to-[#b9c6f3]", "74% 45%"),
    ],
    [<OverviewCard key="overview" />, <LeadsCard key="leads" />, <InboxCard key="inbox" />],
    [<GoalsCard key="goals" />, <StartCard key="start" />, <KeywordsCard key="keywords" />],
    [
      photo(2, "from-[#12331f] to-[#10254d]", "58% 50%"),
      <ArtCard key="art-b" variant={1} />,
      photo(1, "from-[#dfe7f2] to-[#c9d6ee]", "62% 45%"),
    ],
  ];

  return (
    <div
      aria-hidden="true"
      className="overflow-x-clip py-10 [--col:50vw] sm:py-16 md:[--col:21.68vw]"
    >
      <div className="-mx-[28vw] grid grid-cols-3 gap-[3vw] md:-mx-[9vw] md:grid-cols-5 md:gap-[2.4vw]">
        <Column className="hidden md:flex">{columns[0]}</Column>
        <Column>{columns[1]}</Column>

        {/* Pinned phone */}
        <div className="relative z-10">
          <div
            className="sticky -mx-[4%] w-[108%]"
            style={{ top: "max(0.75rem, calc(50svh - var(--col) * 1.14))" }}
          >
            <div className="aspect-[9/19] rounded-[15%/7.2%] bg-[#101112] p-[2.6%] shadow-[0_0_0_1.5px_#3c8f5d,0_0_0_5px_#123a23,0_0_0_6.5px_#3c8f5d,0_60px_90px_-20px_rgba(0,0,0,0.9)]">
              <div className="relative h-full w-full overflow-hidden rounded-[13%/6.2%] bg-[#faf7f2] [container-type:inline-size]">
                {video ? (
                  <video
                    src={video}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div className="screen-pan absolute inset-x-0 top-0 h-[118%]">
                    <ProjectsScreen />
                  </div>
                )}
                <span className="absolute left-1/2 top-[2.2%] h-[3.6%] w-[30%] -translate-x-1/2 rounded-full bg-black" />
                {!video && (
                  <span className="absolute bottom-[1.6%] left-1/2 h-[0.6%] w-[34%] -translate-x-1/2 rounded-full bg-black/80" />
                )}
              </div>
            </div>
          </div>
        </div>

        <Column>{columns[2]}</Column>
        <Column className="hidden md:flex">{columns[3]}</Column>
      </div>
    </div>
  );
}

function Column({ className = "flex", children }: { className?: string; children: React.ReactNode }) {
  return <div className={`${className} flex-col gap-[3vw] md:gap-[2.4vw]`}>{children}</div>;
}

const card =
  "relative aspect-[9/19] overflow-hidden rounded-[clamp(1.4rem,2.4vw,2.6rem)] [container-type:inline-size]";

/** A screen card. Sizes inside are relative to the card's width, so the padding lives on an inner box. */
function Card({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div className={card}>
      <div className={`h-full ${className}`}>{children}</div>
    </div>
  );
}

function PhotoCard({ src, tint, position }: { src: string | null; tint: string; position: string }) {
  return (
    <div className={`${card} bg-gradient-to-br ${tint}`}>
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          sizes="(min-width: 768px) 22vw, 50vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      ) : (
        <>
          <span className="absolute left-[18%] top-[22%] h-[26%] w-[56%] rounded-full bg-white/50 blur-[2px]" />
          <span className="absolute bottom-[18%] right-[14%] h-[20%] w-[42%] rounded-[30%] bg-white/30" />
        </>
      )}
    </div>
  );
}

/** Abstract art card with no text: soft glass shapes on a brand gradient. */
function ArtCard({ variant }: { variant: number }) {
  const dark = variant % 2 === 1;
  return (
    <div
      className={`${card} ${
        dark
          ? "bg-[linear-gradient(160deg,#0b5c2c_0%,#0b3f7a_100%)]"
          : "bg-[linear-gradient(160deg,#d9f3e2_0%,#cfdcf8_100%)]"
      }`}
    >
      <span className="absolute left-1/2 top-[30%] block aspect-square w-[78%] -translate-x-1/2 rounded-full bg-gradient-to-br from-[#5fd08f] via-[#3fa5c9] to-[#4f7dff] shadow-[inset_-6cqw_-6cqw_14cqw_rgba(255,255,255,0.4),0_14cqw_24cqw_-10cqw_rgba(10,40,90,0.6)]" />
      <span className="absolute left-[8%] top-[16%] block aspect-square w-[46%] rotate-[18deg] rounded-[20%] border border-white/60 bg-white/40 backdrop-blur-md" />
      <span className="absolute bottom-[14%] right-[6%] block aspect-square w-[52%] -rotate-[20deg] rounded-[20%] border border-white/50 bg-white/25 backdrop-blur-md" />
      <span className="absolute bottom-[32%] left-[14%] block h-[4%] w-[30%] -rotate-[30deg] rounded-full bg-white/70" />
    </div>
  );
}

/** White analytics overview. */
function OverviewCard() {
  return (
    <Card className="flex flex-col bg-white p-[7cqw] text-ink">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-[3cqw] text-[4.4cqw] font-semibold">
          <span className="block h-[12cqw] w-[12cqw] rounded-full bg-gradient-to-br from-[#5fd08f] to-[#0b63c9]" />
          Your business
        </span>
        <span className="grid h-[12cqw] w-[12cqw] place-items-center rounded-full border border-ink/15">
          <span className="block h-[0.7cqw] w-[4cqw] rounded-full bg-ink shadow-[0_1.6cqw_0_#0a1433]" />
        </span>
      </div>
      <p className="mt-[8cqw] text-[10cqw] font-medium leading-none tracking-[-0.03em]">Site Overview</p>
      <p className="mt-[3cqw] text-[4.4cqw] text-ink/45">This week on your website</p>
      <div className="mt-[7cqw] grid grid-cols-2 gap-[4cqw]">
        <div className="rounded-[6cqw] border border-ink/10 p-[5cqw]">
          <span className="block h-[15cqw] w-[15cqw] rounded-full bg-[conic-gradient(#0e7a37_0_28%,#cdeed8_28%_100%)]" />
          <p className="mt-[5cqw] text-[9cqw] font-semibold leading-none">
            8k <span className="text-[3.6cqw] font-normal text-green">Visits</span>
          </p>
          <p className="mt-[1.5cqw] text-[3.6cqw] text-green">Up from last week</p>
        </div>
        <div className="grid grid-cols-2 place-items-center gap-[3cqw] rounded-[6cqw] border border-ink/10 p-[4cqw]">
          {[0, 1, 2, 3].map((n) => (
            <span key={n} className="block h-[11cqw] w-[11cqw] rounded-full bg-[#cdeed8]" />
          ))}
        </div>
        <div className="rounded-[6cqw] border border-ink/10 p-[5cqw]">
          <p className="text-[4.6cqw] font-medium">Enquiries</p>
          <p className="mt-[2cqw] text-[9cqw] font-semibold leading-none">
            21 <span className="text-[3.6cqw] font-normal text-green">New</span>
          </p>
        </div>
        <div className="rounded-[6cqw] border border-ink/10 p-[5cqw]">
          <p className="text-[4.6cqw] font-medium">Speed</p>
          <p className="mt-[2cqw] text-[9cqw] font-semibold leading-none">
            1.2 <span className="text-[3.6cqw] font-normal text-green">sec</span>
          </p>
        </div>
      </div>
      <div className="mt-[4cqw] rounded-[7cqw] bg-[#cdeed8] p-[6cqw]">
        <p className="text-[4.4cqw]">Search clicks</p>
        <p className="mt-[1cqw] text-[9cqw] font-semibold leading-none">
          780 <span className="text-[3.6cqw] font-normal text-ink/60">this month</span>
        </p>
      </div>
      <div className="mt-auto flex items-center justify-around rounded-[7cqw] bg-ink py-[5cqw]">
        {[0, 1, 2, 3].map((n) => (
          <span key={n} className={`block h-[4.5cqw] w-[4.5cqw] rounded-[1.2cqw] ${n === 0 ? "bg-white" : "bg-white/35"}`} />
        ))}
      </div>
    </Card>
  );
}

/** Light grey leads card with a line chart. */
function LeadsCard() {
  return (
    <Card className="flex flex-col bg-[#f0f0f0] p-[7cqw] text-ink">
      <div className="flex items-center justify-between text-[4cqw]">
        <span className="flex items-center gap-[2cqw]">
          <span className="block h-[9cqw] w-[9cqw] rotate-45 rounded-[2cqw] bg-ink" />
          This month
        </span>
        <span className="rounded-full border border-ink/20 px-[4cqw] py-[1.5cqw] font-medium">Leads</span>
      </div>
      <p className="mt-[8cqw] text-[4.2cqw] text-ink/45">Hello and welcome back</p>
      <p className="mt-[1cqw] text-[14cqw] font-light leading-none tracking-[-0.04em]">Leads</p>
      <p className="mt-[3cqw] text-[13cqw] font-light leading-none tracking-[-0.04em] text-ink/80">
        128<span className="text-ink/35">.new</span>
      </p>
      <div className="mt-[7cqw] grid grid-cols-2 gap-[3cqw]">
        <div className="rounded-[6cqw] bg-[#d8f5a2] p-[5cqw]">
          <p className="text-[4.2cqw] font-medium">Google Ads</p>
          <p className="mt-[7cqw] text-[3.4cqw] text-ink/50">Calls and forms</p>
          <p className="text-[6.4cqw] font-semibold">+ 45</p>
        </div>
        <div className="rounded-[6cqw] bg-[#bfe9cf] p-[5cqw]">
          <p className="text-[4.2cqw] font-medium">Search</p>
          <p className="mt-[7cqw] text-[3.4cqw] text-ink/50">Organic</p>
          <p className="text-[6.4cqw] font-semibold">+ 75</p>
        </div>
      </div>
      <div className="mt-[4cqw] flex-1 rounded-[6cqw] bg-[#e7e7e7] p-[5cqw]">
        <p className="flex justify-between text-[4.2cqw] font-medium">
          Daily curve <span className="text-ink/50">12 today</span>
        </p>
        <svg viewBox="0 0 200 90" className="mt-[4cqw] w-full">
          <path d="M0 30h200M0 60h200" stroke="#0a1433" strokeOpacity=".1" />
          <path
            d="M10 34c20 40 34 34 54 14s24-22 40-6 28 2 44 6 20 10 34 16"
            fill="none"
            stroke="#0a1433"
            strokeWidth="1.6"
          />
          <circle cx="182" cy="64" r="3.5" fill="#fff" stroke="#0a1433" strokeWidth="1.4" />
        </svg>
      </div>
    </Card>
  );
}

/** Dark goals card. */
function GoalsCard() {
  return (
    <Card className="flex flex-col bg-[#1b1c1e] p-[7cqw] text-white">
      <div className="flex items-center justify-between text-[5cqw]">
        <span className="block h-[0.8cqw] w-[7cqw] rounded-full bg-white shadow-[0_2.2cqw_0_#fff]" />
        Goals
        <span className="block h-[11cqw] w-[11cqw] rounded-[3cqw] bg-[#bfe9cf]" />
      </div>
      <p className="mt-[12cqw] text-[10.5cqw] font-medium leading-[1.1] tracking-[-0.02em]">
        You can grow faster with <span className="underline decoration-leaf decoration-[0.6cqw] underline-offset-[1.5cqw]">clear goals</span>
      </p>
      <div className="mt-[10cqw] flex items-center justify-between rounded-[6cqw] bg-white/[0.07] p-[5cqw] text-[4.4cqw]">
        Rank for 7 keywords
        <span className="block h-[1cqw] w-[14cqw] rounded-full bg-white/20">
          <span className="block h-full w-3/4 rounded-full bg-leaf" />
        </span>
      </div>
      <div className="mt-[4cqw] flex-1 rounded-[6cqw] bg-white/[0.07] p-[5cqw]">
        <p className="text-[5.4cqw]">Launch new store</p>
        <p className="mt-[1.5cqw] text-[3.6cqw] text-white/45">Week 3 of 6</p>
        <div className="mt-[5cqw] flex">
          {["#5fd08f", "#0b63c9", "#f1c27d"].map((c) => (
            <span key={c} className="-mr-[2.5cqw] block h-[9cqw] w-[9cqw] rounded-full ring-2 ring-[#2a2b2d]" style={{ background: c }} />
          ))}
        </div>
      </div>
      <div className="mt-[4cqw] flex items-center gap-[4cqw] rounded-[6cqw] bg-white/[0.07] p-[4cqw] text-[4.6cqw]">
        <span className="block h-[11cqw] w-[11cqw] rounded-[3.5cqw] bg-leaf" />
        Start tracking
      </div>
    </Card>
  );
}

/** Soft gradient onboarding card. */
function StartCard() {
  return (
    <Card className="flex flex-col items-center bg-[linear-gradient(180deg,#fff_0%,#fff_55%,#cdeed8_100%)] p-[8cqw] text-center text-ink">
      <p className="mt-[10cqw] text-[8.4cqw] font-bold leading-[1.1] tracking-[-0.02em]">
        Share your brief
        <span className="block font-normal">in a minute</span>
      </p>
      <span className="relative mt-[14cqw] block h-[30cqw] w-[30cqw] rotate-45 rounded-[50%_50%_50%_0] bg-gradient-to-br from-[#5fd08f] to-[#0b4dff] shadow-[0_10cqw_14cqw_-6cqw_rgba(11,77,255,0.5)]">
        <span className="absolute left-1/2 top-1/2 block h-[11cqw] w-[11cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      </span>
      <p className="mt-[16cqw] text-[4.6cqw] leading-[1.4] text-ink/55">
        Pick the services you need and we reply with a plan and a price.
      </p>
      <span className="mt-[6cqw] flex gap-[1.5cqw]">
        <span className="block h-[1.6cqw] w-[1.6cqw] rounded-full bg-ink" />
        <span className="block h-[1.6cqw] w-[1.6cqw] rounded-full bg-ink/20" />
        <span className="block h-[1.6cqw] w-[1.6cqw] rounded-full bg-ink/20" />
      </span>
      <span className="mt-auto self-end rounded-[7cqw] bg-ink px-[9cqw] py-[9cqw] text-[5cqw] font-medium text-white">
        Start
      </span>
    </Card>
  );
}

/** White inbox card. */
function InboxCard() {
  return (
    <Card className="flex flex-col bg-white p-[7cqw] text-ink">
      <div className="flex items-center justify-between text-[4.6cqw] font-medium">
        Enquiries
        <span className="relative block h-[7cqw] w-[7cqw] rounded-full border border-ink/40">
          <span className="absolute -right-[1cqw] -top-[1cqw] block h-[3cqw] w-[3cqw] rounded-full bg-[#e5484d]" />
        </span>
      </div>
      <p className="mt-[10cqw] text-[15cqw] font-semibold leading-none tracking-[-0.03em]">
        24<span className="align-top text-[6cqw] font-medium"> new</span>
      </p>
      <span className="mt-[7cqw] self-start rounded-full border border-ink/15 px-[5cqw] py-[2.6cqw] text-[3.8cqw] font-semibold uppercase tracking-[0.03em]">
        Reply to all
      </span>
      <div className="mt-[9cqw] flex gap-[5cqw]">
        {["#5fd08f", "#9db8f2", "#f1c27d"].map((c, i) => (
          <span key={c} className="text-center text-[3.6cqw]">
            <span className="mb-[2cqw] block h-[16cqw] w-[16cqw] rounded-full" style={{ background: c }} />
            {["Web", "SEO", "Ads"][i]}
          </span>
        ))}
      </div>
      <div className="mt-[7cqw] flex-1 space-y-[5cqw] rounded-[6cqw] bg-[#f3f3f3] p-[6cqw] text-[4.6cqw]">
        {["Online store", "Logo design", "SEO audit"].map((t) => (
          <p key={t} className="flex justify-between">
            <span className="text-ink/50">{t}</span>
            <span className="font-medium">Quote</span>
          </p>
        ))}
      </div>
    </Card>
  );
}

/** List card. */
function KeywordsCard() {
  return (
    <Card className="flex flex-col bg-[#f7f6f4] p-[7cqw] text-ink">
      <span className="text-[6cqw] leading-none">‹</span>
      <p className="mt-[9cqw] text-[9.5cqw] font-semibold leading-[1.1] tracking-[-0.02em] text-ink/85">
        Search
        <br />
        Rankings
      </p>
      <span className="mt-[4cqw] self-start rounded-[1.5cqw] bg-[#fde9d2] px-[2.5cqw] py-[1cqw] text-[3.6cqw] font-semibold text-[#c8601a]">
        Updated monthly
      </span>
      <p className="mt-[8cqw] flex justify-between rounded-[4cqw] bg-[#efeeeb] px-[5cqw] py-[5cqw] text-[4.2cqw] font-semibold">
        Keywords <span className="font-normal text-ink/40">4 tracked</span>
      </p>
      <div className="mt-[6cqw] space-y-[5cqw]">
        {[
          ["#0e7a37", "Position 3", "web design company"],
          ["#0b4dff", "Position 5", "online store setup"],
          ["#f1a23c", "Position 8", "logo design service"],
          ["#7c5cff", "Position 12", "seo services"],
        ].map(([c, pos, kw]) => (
          <p key={kw} className="flex items-center gap-[4cqw]">
            <span className="block h-[17cqw] w-[17cqw] shrink-0 rounded-[3.5cqw]" style={{ background: c }} />
            <span className="text-[3.8cqw] leading-[1.35] text-ink/55">
              <span className="block font-semibold" style={{ color: c }}>
                {pos}
              </span>
              {kw}
            </span>
          </p>
        ))}
      </div>
    </Card>
  );
}
