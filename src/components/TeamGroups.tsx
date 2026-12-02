"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type TeamGroup = {
  slug: string;
  name: string;
  blurb: string;
  /** The group's picture, shared with its card on the home page. */
  image: string | null;
  services: { slug: string; name: string }[];
};

const chip =
  "block rounded-full bg-white/20 px-4 py-1.5 text-[0.98rem] font-medium backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-ink";

function Picture({ group, sizes }: { group: TeamGroup; sizes: string }) {
  return (
    <>
      {group.image ? (
        <Image src={group.image} alt="" fill sizes={sizes} className="object-cover" />
      ) : (
        <div className="absolute inset-0 bg-[linear-gradient(135deg,#0e8a45,#0b63e0)]" />
      )}
      {/* Keeps white text readable over any picture. */}
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_top,rgba(4,18,12,0.88),rgba(4,18,12,0.34)_50%,rgba(4,18,12,0.56))]" />
    </>
  );
}

function Services({ group }: { group: TeamGroup }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-2">
      {group.services.map((s) => (
        <li key={s.slug}>
          <Link href={`/services/${group.slug}/${s.slug}`} className={chip}>
            {s.name.replace(/\s*\(.*\)$/, "")}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * The service groups on the Team page. On a wide screen they sit side by side
 * and the one being pointed at (or focused, or tapped) opens out to show what
 * that part of the team does. On a phone they are simply stacked.
 */
export function TeamGroups({ groups }: { groups: TeamGroup[] }) {
  const [active, setActive] = useState(0);

  return (
    <>
      {/* Wide screens */}
      <div className="hidden h-[min(38rem,72svh)] min-h-[30rem] gap-1.5 lg:flex">
        {groups.map((g, i) => {
          const open = active === i;
          return (
            <article
              key={g.slug}
              onMouseEnter={() => setActive(i)}
              className={`relative min-w-0 basis-0 overflow-hidden rounded-[10px] text-white transition-[flex-grow] duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                open ? "grow-[3.4]" : "grow"
              }`}
            >
              <Picture group={g} sizes="(min-width: 1024px) 60vw, 100vw" />

              {/* Closed: the name runs up the side */}
              <div
                className={`absolute inset-0 flex flex-col justify-between p-7 transition-opacity duration-300 ${
                  open ? "invisible opacity-0" : "opacity-100 delay-150"
                }`}
              >
                <p className="text-[1.02rem] font-medium text-white/85">{g.services.length} services</p>
                <p
                  aria-hidden="true"
                  className="origin-bottom-left translate-x-[1.15em] -rotate-90 whitespace-nowrap font-sans text-[clamp(1.6rem,2.2vw,2.15rem)] font-medium leading-none tracking-[-0.03em]"
                >
                  {g.name}
                </p>
                <button
                  type="button"
                  aria-expanded={false}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className="absolute inset-0 rounded-[10px]"
                >
                  <span className="sr-only">Show {g.name}</span>
                </button>
              </div>

              {/* Open: what this part of the team does */}
              <div
                className={`absolute inset-y-0 left-0 flex w-[min(48rem,58vw)] flex-col justify-between p-9 transition-opacity duration-500 xl:p-11 ${
                  open ? "opacity-100 delay-200" : "invisible opacity-0"
                }`}
              >
                <h3 className="max-w-[12ch] font-sans text-[clamp(2.4rem,4.2vw,4.1rem)] font-normal leading-[1.02] tracking-[-0.04em]">
                  <Link href={`/services/${g.slug}`} className="hover:underline hover:decoration-2 hover:underline-offset-8">
                    {g.name}
                  </Link>
                </h3>
                <div>
                  <p className="max-w-[44ch] text-[1.15rem] leading-[1.45] text-white/90">{g.blurb}</p>
                  <Services group={g} />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Phones and tablets */}
      <div className="grid gap-2 lg:hidden">
        {groups.map((g) => (
          <article key={g.slug} className="relative overflow-hidden rounded-[10px] text-white">
            <Picture group={g} sizes="100vw" />
            <div className="relative flex min-h-[26rem] flex-col justify-between gap-10 p-6 sm:p-9">
              <h3 className="max-w-[12ch] font-sans text-[clamp(2.1rem,8vw,3rem)] font-normal leading-[1.04] tracking-[-0.035em]">
                <Link href={`/services/${g.slug}`}>{g.name}</Link>
              </h3>
              <div>
                <p className="max-w-[44ch] text-[1.08rem] leading-[1.45] text-white/90">{g.blurb}</p>
                <Services group={g} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
