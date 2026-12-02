import Link from "next/link";
import { toneOf } from "@/lib/util";
import type { Category } from "@/lib/types";

export function ServiceRows({ categories }: { categories: Category[] }) {
  return (
    <div className="border-t-2 border-ink">
      {categories.map((c) => (
        <div
          key={c.slug}
          className="grid gap-6 border-b border-line py-9 lg:grid-cols-[1fr_1.6fr] lg:gap-12 lg:py-12"
        >
          <div>
            <Link href={`/services/${c.slug}`} className="group inline-flex items-center gap-3">
              <span
                aria-hidden="true"
                className={`h-4 w-7 -skew-x-[20deg] rounded-[4px] ${toneOf(c.tone)}`}
              />
              <h2 className="text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold group-hover:text-green">
                {c.name}
              </h2>
            </Link>
            <p className="mt-3 max-w-[34ch] text-slate">{c.blurb}</p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {c.services.map((s) => (
              <li
                key={s.slug}
                className="border-t border-line first:border-t-0 sm:[&:nth-child(2)]:border-t-0"
              >
                <Link href={`/services/${c.slug}/${s.slug}`} className="group block py-4">
                  <span className="font-display text-lg font-semibold group-hover:text-green">
                    {s.name}
                  </span>
                  <span className="mt-1 block text-[0.95rem] text-slate">{s.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
