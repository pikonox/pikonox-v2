// Small helpers that are safe to use in both server and client components.
import type { Tone } from "./types";

export function whatsappLink(whatsapp: string) {
  const digits = whatsapp.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
}

export function formatDate(iso: string) {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export const toneClass: Record<Tone, string> = {
  blue: "bg-blue",
  sky: "bg-sky",
  green: "bg-leaf",
};

export function toneOf(tone: string) {
  return toneClass[tone as Tone] ?? "bg-leaf";
}

/** The slimmed-down category list that client components need. */
export type NavCategory = {
  slug: string;
  name: string;
  tone: string;
  services: { slug: string; name: string }[];
};

type WorkStudy = { slug: string; cardShape?: string };

/**
 * Orders the work cards into rows that alternate wide-then-tall and
 * tall-then-wide, so every wide (16:9) cover gets a wide card and every tall
 * (9:16) cover gets a narrow one. Leftovers of one shape share a row equally.
 */
export function arrangeWork<T extends WorkStudy>(studies: T[]) {
  const items = studies.map((study, index) => ({
    study,
    index,
    wide: (study.cardShape ?? (index % 2 === 0 ? "wide" : "tall")) !== "tall",
  }));
  const wide = items.filter((i) => i.wide);
  const tall = items.filter((i) => !i.wide);
  const out: { study: T; index: number; span: string }[] = [];
  for (let row = 0; wide.length || tall.length; row++) {
    if (wide.length && tall.length) {
      const w = { ...wide.shift()!, span: "lg:col-span-6" };
      const t = { ...tall.shift()!, span: "lg:col-span-4" };
      out.push(...(row % 2 === 0 ? [w, t] : [t, w]));
    } else {
      const rest = wide.length ? wide : tall;
      const pair = rest.splice(0, 2);
      const span = pair.length === 2 ? "lg:col-span-5" : rest === wide ? "lg:col-span-10" : "lg:col-span-4";
      out.push(...pair.map((p) => ({ ...p, span })));
    }
  }
  return out;
}
