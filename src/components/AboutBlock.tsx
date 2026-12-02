"use client";

import Image from "next/image";
import { useState } from "react";
import { StatObject } from "./StatObject";
import { toneOf } from "@/lib/util";

export type AboutItem = {
  slug: string;
  name: string;
  tone: string;
  /** Dark opening words of the paragraph shown while this item is active. */
  lead: string;
  /** Grey remainder of that paragraph. */
  text: string;
  /** Short labels placed around this item's circle. */
  points: string[];
};

type Stat = { value: string; label: string; image: string | null };

// Geometry of the diagram, as percentages of its square box.
// Index 0 is the innermost circle, index 2 the largest of the three.
const rings = [
  { left: 49.5, top: 8.3, size: 42.2, fill: "#f5f5f5" },
  { left: 27.2, top: 4.7, size: 68, fill: "#e2e2e2" },
  { left: 12.6, top: 1.8, size: 85.8, fill: "#ececec" },
];
const markers = [
  { left: 85.3, top: 14.7 },
  { left: 37.3, top: 62.7 },
  { left: 25, top: 75 },
];
const pointSpots = [
  [
    [49.6, 29.5],
    [86.4, 42.9],
    [61.5, 48.4],
    [51.5, 20.5],
  ],
  [
    [29.2, 27.2],
    [27.4, 41.7],
    [83, 64.7],
    [64.2, 72.6],
  ],
  [
    [18.3, 23.6],
    [12.7, 48.5],
    [88.4, 72.3],
    [30.9, 9.6],
    [51.8, 87.4],
  ],
];

/**
 * Home page "About" body: a paragraph and number cards on the left, and a
 * nested-circles diagram on the right. Pointing at (or focusing, or tapping) a
 * marker outlines its circle, reveals its labels and swaps the paragraph.
 * The change is instant, with no fade.
 */
export function AboutBlock({
  lead,
  intro,
  stats,
  items,
}: {
  lead: string;
  intro: string;
  stats: Stat[];
  items: AboutItem[];
}) {
  const [active, setActive] = useState<number | null>(null);
  const shown = active === null ? { lead, text: intro } : items[active];

  return (
    <div className="mt-14 grid items-start gap-14 sm:mt-20 lg:grid-cols-[0.92fr_1fr] lg:gap-10">
      <div>
        <div className="min-h-[7.5em] text-[clamp(1.2rem,1.6vw,1.5rem)] sm:min-h-[5.6em]">
          <p
            key={active ?? "default"}
            aria-live="polite"
            className="max-w-[37ch] font-sans leading-[1.32] tracking-[-0.02em] text-[#8b8b8f]"
          >
            <span className="text-ink">{shown.lead}</span> {shown.text}
          </p>
        </div>

        <p className="mt-10 text-[1.05rem] font-bold text-[#9a9a9e] sm:mt-14">Some numbers about us</p>
        <dl className="mt-6 grid max-w-[36rem] grid-cols-2 gap-2.5 sm:gap-3">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="group relative aspect-[3/2] overflow-hidden rounded-[22px] bg-[#f1f0f1] p-5 sm:rounded-[28px] sm:p-7"
            >
              <dd className="font-display text-[clamp(2.4rem,4.3vw,3.75rem)] font-bold leading-none tracking-[-0.02em]">
                {stat.value}
              </dd>
              <dt className="relative z-10 mt-2 max-w-[13ch] text-[0.88rem] leading-snug text-[#8b8b8f] sm:mt-3 sm:text-[1.02rem]">
                {stat.label}
              </dt>
              <span className="block transition-transform duration-500 group-hover:-translate-y-1 group-hover:scale-105">
                {stat.image ? (
                  <Image
                    src={stat.image}
                    alt=""
                    width={300}
                    height={300}
                    className="drift absolute -bottom-[6%] -right-[4%] h-auto w-[46%] mix-blend-multiply"
                    style={{ "--i": i } as React.CSSProperties}
                  />
                ) : (
                  <StatObject index={i} />
                )}
              </span>
            </div>
          ))}
        </dl>
      </div>

      <div
        className="relative ml-auto aspect-square w-full max-w-[41rem]"
        onMouseLeave={() => setActive(null)}
      >
        <div className="absolute inset-0 rounded-full bg-[#f4f4f4]" />
        {[2, 1, 0].map((i) => {
          const ring = rings[i];
          const isActive = active === i;
          // Circles inside the active one fade back so the active one reads as a whole.
          const faded = active !== null && i < active;
          return (
            <div
              key={i}
              className="absolute rounded-full border"
              style={{
                left: `${ring.left}%`,
                top: `${ring.top}%`,
                width: `${ring.size}%`,
                height: `${ring.size}%`,
                background: ring.fill,
                borderColor: isActive ? "#a9a9a9" : "transparent",
                opacity: faded ? 0.3 : 1,
              }}
            />
          );
        })}

        {/* Labels around the active circle */}
        {items.slice(0, 3).map((item, i) =>
          item.points.slice(0, pointSpots[i].length).map((point, n) => {
            const [left, top] = pointSpots[i][n];
            const on = active === i;
            // Near the right edge the label sits to the left of its bullet so it stays in view.
            const flip = left > 70;
            return (
              <span
                key={`${item.slug}-${point}`}
                aria-hidden={!on}
                className={`pointer-events-none absolute flex -translate-y-1/2 items-center gap-2.5 whitespace-nowrap ${
                  flip ? "flex-row-reverse" : ""
                } font-sans text-[clamp(0.8rem,1.2vw,1.12rem)] font-bold tracking-[-0.01em] text-ink ${
                  on ? "visible" : "invisible"
                }`}
                style={{
                  ...(flip ? { right: `${100 - left}%` } : { left: `${left}%` }),
                  top: `${top}%`,
                }}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full bg-ink ${flip ? "translate-x-1/2" : "-translate-x-1/2"}`}
                />
                {point}
              </span>
            );
          }),
        )}

        {/* Markers */}
        {items.slice(0, 3).map((item, i) => {
          const dimmed = active !== null && i < active;
          return (
            <button
              key={item.slug}
              type="button"
              aria-pressed={active === i}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              onClick={() => setActive(i)}
              className="group/marker absolute h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ left: `${markers[i].left}%`, top: `${markers[i].top}%` }}
            >
              <span
                className={`absolute inset-0 grid place-items-center rounded-full ${
                  active === i ? "bg-transparent" : "bg-black/[0.045] group-hover/marker:bg-black/10"
                }`}
              >
                <span
                  className={`h-3.5 w-3.5 rounded-full ${toneOf(item.tone)} ${
                    dimmed ? "opacity-35" : ""
                  } ${active === i ? "scale-110" : ""}`}
                />
              </span>
              <span
                className={`absolute whitespace-nowrap ${
                  // The first marker sits near the right edge, so its name runs leftwards to stay in view.
                  i === 2 ? "left-[55%] top-[105%]" : i === 0 ? "bottom-[150%] right-[-1.5rem]" : "bottom-[115%] left-[70%]"
                } font-sans text-[clamp(0.95rem,1.3vw,1.2rem)] font-bold tracking-[-0.01em] ${
                  dimmed ? "text-[#b4b4b8]" : "text-ink"
                }`}
              >
                {item.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
