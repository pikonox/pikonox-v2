"use client";

import Image from "next/image";
import { useState } from "react";
import { AutoVideo } from "./AutoVideo";
import { Cover } from "./Cover";
import { arrangeWork, type NavCategory } from "@/lib/util";

export type GalleryItem = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  cardShape: string;
  /** Display names of the services used on the project. */
  services: string[];
  video: string | null;
  image: string | null;
};

const tints = ["bg-[#cfe3f5]", "bg-[#1f3a2a]", "bg-[#e8e4da]", "bg-[#0d1a33]", "bg-[#cfeeda]", "bg-[#10254d]"];

/**
 * The Work page gallery: filter buttons, then project cards in rows that
 * alternate wide and tall so each video keeps its shape. Cards are not links.
 */
export function WorkGallery({ items, categories }: { items: GalleryItem[]; categories: NavCategory[] }) {
  const [filter, setFilter] = useState("all");
  const used = new Set(items.map((i) => i.category));
  const filters = [
    { slug: "all", name: "All work" },
    ...categories.filter((c) => used.has(c.slug)).map((c) => ({ slug: c.slug, name: c.name })),
  ];
  const shown = arrangeWork(items.filter((i) => filter === "all" || i.category === filter));

  return (
    <>
      <div
        role="group"
        aria-label="Filter work by service"
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0 [&::-webkit-scrollbar]:hidden"
      >
        {filters.map((f) => {
          const count = f.slug === "all" ? items.length : items.filter((i) => i.category === f.slug).length;
          return (
            <button
              key={f.slug}
              type="button"
              aria-pressed={filter === f.slug}
              onClick={() => setFilter(f.slug)}
              className={`flex min-h-12 shrink-0 items-center gap-2 rounded-full px-6 text-[1.05rem] font-medium tracking-[-0.01em] transition-colors active:scale-[0.97] ${
                filter === f.slug ? "bg-ink text-white" : "bg-[#f1f0f1] text-ink hover:bg-[#e4e3e4]"
              }`}
            >
              {f.name}
              <span className={`text-[0.85rem] ${filter === f.slug ? "text-white/60" : "text-ink/45"}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-x-2.5 gap-y-10 sm:mt-14 lg:grid-cols-10">
        {shown.map(({ study, index, span }) => (
          <figure key={study.slug} className={span}>
            <div
              className={`relative h-[clamp(22rem,40vw,39rem)] overflow-hidden rounded-[clamp(1.5rem,2.4vw,2.4rem)] ${tints[index % tints.length]}`}
            >
              {study.video ? (
                <AutoVideo src={study.video} className="absolute inset-0 h-full w-full object-cover" />
              ) : study.image ? (
                <Image
                  src={study.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <Cover
                  category={study.category}
                  variant={index}
                  className="!absolute !inset-0 !aspect-auto !rounded-none"
                />
              )}
            </div>
            <figcaption className="px-1 pt-5 sm:px-2">
              <h2 className="font-sans text-[clamp(1.25rem,1.7vw,1.6rem)] font-bold leading-tight tracking-[-0.025em]">
                {study.title}
              </h2>
              <p className="mt-2 max-w-[52ch] text-[1.02rem] leading-snug text-[#8b8b8f]">{study.summary}</p>
              {study.services.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {study.services.map((name) => (
                    <li
                      key={name}
                      className="rounded-full bg-[#f1f0f1] px-3.5 py-1 text-[0.9rem] font-medium text-ink/80"
                    >
                      {name}
                    </li>
                  ))}
                </ul>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
