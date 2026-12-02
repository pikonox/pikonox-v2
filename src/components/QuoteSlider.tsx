"use client";

import Image from "next/image";
import { useState } from "react";

export type QuoteItem = {
  quote: string;
  name: string;
  role: string;
  photo: string;
  /** Show the picture whole on a tinted circle (for a logo) instead of cropping it like a portrait. */
  logo?: boolean;
};

/** One large quote at a time, with the speaker underneath and previous / next arrows. */
export function QuoteSlider({ items }: { items: QuoteItem[] }) {
  const [index, setIndex] = useState(0);
  const item = items[Math.min(index, items.length - 1)];
  const many = items.length > 1;
  const initials = item.name
    .split(/\s+/)
    .map((w) => w[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-x-12 lg:gap-x-16">
      <span
        aria-hidden="true"
        className="select-none font-display text-[clamp(5rem,9vw,8.5rem)] font-extrabold leading-[0.72] text-ink"
      >
        ”
      </span>
      <figure aria-live="polite">
        <blockquote className="min-h-[7em] font-sans text-[clamp(1.45rem,2.75vw,2.6rem)] font-semibold leading-[1.24] tracking-[-0.035em] text-ink sm:min-h-[5.2em]">
          {item.quote}
        </blockquote>

        <figcaption className="mt-10 flex items-center justify-between gap-6 border-t border-[#e3e3e3] pt-9 sm:mt-14">
          <span className="flex items-center gap-5">
            {item.photo ? (
              <Image
                src={item.photo}
                alt=""
                width={72}
                height={72}
                className={`h-[4.5rem] w-[4.5rem] shrink-0 rounded-full ${
                  item.logo ? "bg-mist object-contain p-3.5" : "object-cover"
                }`}
              />
            ) : (
              <span
                aria-hidden="true"
                className="grid h-[4.5rem] w-[4.5rem] shrink-0 place-items-center rounded-full bg-mist font-display text-xl font-bold text-green"
              >
                {initials}
              </span>
            )}
            <span>
              <span className="block font-sans text-[clamp(1.15rem,1.5vw,1.45rem)] font-bold tracking-[-0.02em]">
                {item.name}
              </span>
              {item.role && <span className="block text-[1rem] text-[#8b8b8f]">{item.role}</span>}
            </span>
          </span>

          {many && (
            <span className="flex shrink-0 gap-6">
              <ArrowButton
                label="Previous"
                disabled={index === 0}
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                flip
              />
              <ArrowButton
                label="Next"
                disabled={index === items.length - 1}
                onClick={() => setIndex((i) => Math.min(items.length - 1, i + 1))}
              />
            </span>
          )}
        </figcaption>
      </figure>
    </div>
  );
}

function ArrowButton({
  label,
  disabled,
  onClick,
  flip = false,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  flip?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="grid h-11 w-11 place-items-center text-ink transition-colors hover:text-green disabled:text-[#c9c9c9]"
    >
      <svg width="34" height="20" viewBox="0 0 34 20" aria-hidden="true" className={flip ? "rotate-180" : ""}>
        <path
          d="M1 10h31m0 0-8-8m8 8-8 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
