"use client";

import Link from "next/link";
import { useState } from "react";
import { toneOf, type NavCategory } from "@/lib/util";

export function Picker({ categories }: { categories: NavCategory[] }) {
  const [picked, setPicked] = useState<string[]>([]);

  const toggle = (slug: string) =>
    setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug]));

  const count = picked.length;
  const href = count ? `/contact?services=${picked.join(",")}` : "/contact";

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="brand-gradient slant absolute -bottom-8 -right-3 -top-5 left-8 rounded-[32px] sm:-right-6 sm:left-14"
      />
      <div className="relative rounded-[28px] border border-ink/10 bg-white p-5 shadow-[0_30px_60px_-30px_rgba(6,43,28,0.55)] sm:p-7">
        <h3 className="text-2xl font-bold">What do you need?</h3>
        <p className="mt-1 text-[0.98rem] text-slate">
          Pick as many as you like. We&apos;ll quote for exactly that.
        </p>

        {categories.map((c) => (
          <fieldset key={c.slug} className="mt-5">
            <legend className="flex items-center gap-2 font-display font-semibold">
              <span
                aria-hidden="true"
                className={`h-2.5 w-4 -skew-x-[20deg] rounded-[2px] ${toneOf(c.tone)}`}
              />
              {c.name}
            </legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {c.services.map((s) => {
                const on = picked.includes(s.slug);
                return (
                  <button
                    key={s.slug}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(s.slug)}
                    className={`min-h-10 rounded-full px-3.5 py-1.5 text-[0.93rem] font-medium transition-colors active:scale-[0.97] ${
                      on ? "bg-green text-white" : "bg-mist text-ink hover:bg-line"
                    }`}
                  >
                    {s.name.replace(/\s*\(.*\)$/, "")}
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}

        <Link href={href} className="btn btn-primary mt-7 w-full">
          {count === 0
            ? "Get a quote"
            : `Get a quote for ${count} ${count === 1 ? "service" : "services"}`}
        </Link>
        <p aria-live="polite" className="sr-only">
          {count} {count === 1 ? "service" : "services"} selected
        </p>
      </div>
    </div>
  );
}
