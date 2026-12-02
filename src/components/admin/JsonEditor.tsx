"use client";

import { useId, useRef, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown, LoaderCircle, Plus, Trash2, Upload } from "lucide-react";
import { button, cx, hintClass, iconButton, inputClass, labelClass } from "./ui";
import { uploadMedia } from "./upload";

// Form controls generated from the shape of the content itself. Text becomes a
// text box, a list becomes rows you can add, remove and reorder, and a group of
// fields becomes a collapsible row. `template` is the default content for the
// same place and is used to create blank new items.

export type Json = string | number | boolean | Json[] | { [key: string]: Json };
export type Choices = Record<string, { value: string; label: string }[]>;

const LABELS: Record<string, string> = {
  q: "Question",
  a: "Answer",
  h1: "Page heading",
  seoTitle: "Title in Google",
  metaDescription: "Description in Google",
  keyword: "Search phrase this page is for",
  slug: "Web address ending",
  forWho: "Who it is for",
  goodFor: "Good for",
  url: "Website address",
  href: "Link",
  legalName: "Legal name",
  whatsapp: "WhatsApp number",
  faq: "FAQ page",
  caseStudies: "Case studies",
  deliverables: "What the client gets",
  sections: "Extra sections on the page",
  faqs: "Questions and answers",
  includes: "What is included",
  cardShape: "Card shape",
  showName: "Show the name beside the logo",
  featured: "Highlight this package",
  heroLines: "Headline",
  promises: "Promises under the headline",
  marquee: "Moving line of text",
  whyHeading: "Heading",
  whyLead: "Opening words",
  whyIntro: "Rest of the paragraph",
  stats: "Number cards",
  brandsLabel: "Caption above the brand strip",
  showcaseLines: "Giant title",
  showcaseText: "Sentence under the title",
  processHeading: "Process heading",
  processIntro: "Process introduction",
  workHeading: "Heading",
  workIntro: "Introduction",
  servicesHeading: "Heading",
  servicesIntro: "Introduction",
  statementLines: "Sentence, one line per row",
  statementHighlight: "Last line, shown in green",
  quoteHeading: "Heading",
  quoteIntro: "Introduction",
  quoteSteps: "Steps",
  packagesHeading: "Packages heading",
  blogHeading: "Blog heading",
  testimonialsIntro: "Text beside the reviews",
  reasons: "Our promises (shown until you add real reviews)",
  faqHeading: "Heading",
  faqIntro: "Introduction",
  footerTitle: "Footer heading",
  footerText: "Footer text",
  title: "Title",
  text: "Text",
  socials: "Social media links",
  tone: "Marker colour",
  blurb: "Short description",
  intro: "Introduction",
  lead: "Introduction under the heading",
  summary: "Short summary",
  detail: "Full description",
  approach: "What we did, one step per line",
  challenge: "The problem",
  outcome: "The result",
  client: "Client",
  category: "Service group",
  year: "Year in the footer",
  badge: "Small label",
  notice: "Notice above the projects",
  storyHeading: "Story heading",
  story: "Story, one paragraph per line",
  beliefsHeading: "Beliefs heading",
  beliefs: "Beliefs",
  bodyHeading: "Second heading",
  body: "Text",
  updated: "Last updated",
  note: "Note under the packages",
  bio: "Short bio",
  statementText: "Text beside the big sentence",
  points: "Short points under the big sentence",
  linkedin: "LinkedIn link",
  groupsHeading: "Heading above the service groups",
  groupsIntro: "Text under that heading",
};

const HINTS: Record<string, string> = {
  slug: "The end of the page's address. Leave empty on a new item and it is made from the name when you save. Changing it later breaks old links.",
  seoTitle: "The blue link people see in Google. Under 60 characters is best.",
  metaDescription: "The grey text under the link in Google. Aim for 120 to 160 characters.",
  keyword: "A note for you. It is not shown anywhere.",
  h1: "The large heading at the top of the page.",
  whatsapp: "Digits with country code, for example 923001234567. Leave empty to hide it.",
  phone: "Leave empty to hide it.",
  url: "Your live domain, starting with https:// and with no slash at the end.",
  price: "For example: From PKR 50,000. Leave empty to show “Priced per project”.",
  services: "Tick the services this relates to.",
  notice: "Shown above the projects. Leave empty to hide it.",
  marquee: "The very large line that moves across the screen under the top of the home page.",
  heroLines: "The giant headline. Three short lines of one or two words each work best.",
  heading: "The large heading at the top of the page. On the home page the Headline is shown instead.",
  role: "Their job title, for example Lead developer. For a testimonial add the company too: Founder, Company name.",
  bio: "One or two sentences about what this person does.",
  linkedin: "Optional. The full address of their LinkedIn profile, starting with https://.",
  showcaseLines: "One or two short words per line.",
  cardShape: "Wide suits a 16:9 video or picture. Tall suits 9:16.",
  statementLines: "Three lines of three or four words work best.",
  photo: "Optional. Leave empty to show the person's initials.",
  stats: "Use real figures only, for example +40 and Projects completed.",
  value: "The big number, for example +40.",
  logo: "Optional. Leave empty to show the name as text.",
  showName: "Untick when the logo picture already contains the name.",
  brandsLabel: "For example: Trusted by. Leave empty to hide it.",
  date: "Publish date.",
  tone: "Shown beside the group's name in the menu.",
  reasons: "These are shown in the reviews area on the home page while you have no testimonials.",
};

const LIMITS: Record<string, number> = { seoTitle: 60, metaDescription: 160 };

const LONG = new Set([
  "a", "quote", "body", "detail", "summary", "intro", "lead", "text", "excerpt", "challenge", "outcome",
  "metaDescription", "description", "statement", "blurb", "goodFor", "forWho", "note", "notice",
  "bio", "groupsIntro", "statementText", "whyIntro", "showcaseText", "workIntro", "testimonialsIntro", "servicesIntro", "processIntro", "quoteIntro", "faqIntro", "tagline",
]);

/** Fields that hold the address of a picture and get an upload button. */
const PICTURES: Record<string, string> = { logo: "brands", photo: "people" };

/** Search engine fields, shown together at the end of a form. */
export const SEO_KEYS = ["slug", "seoTitle", "metaDescription", "keyword"];

// What a new item looks like for lists that start empty.
export const EMPTY_ITEMS: Record<string, Json> = {
  socials: { label: "", href: "" },
  sections: { heading: "", body: "" },
  faqs: { q: "", a: "" },
  testimonials: { quote: "", name: "", role: "", photo: "" },
  team: { name: "", role: "", photo: "", bio: "", linkedin: "" },
  stats: { value: "", label: "" },
  points: { title: "", text: "" },
  brands: { name: "", logo: "", showName: true },
};

const STRING_LISTS = new Set([
  "deliverables", "includes", "approach", "paragraphs", "promises", "quoteSteps", "story", "body", "heroLines", "showcaseLines", "statementLines",
]);

export function labelFor(key: string) {
  if (LABELS[key]) return LABELS[key];
  const words = key.replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

export function isObject(v: Json | undefined): v is { [key: string]: Json } {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function blank(v: Json): Json {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  if (Array.isArray(v)) return [];
  return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, blank(x)]));
}

export function titleOf(item: Json, fallback = "Untitled") {
  if (isObject(item)) {
    for (const key of ["name", "title", "q", "heading", "label", "quote", "value"]) {
      const v = item[key];
      if (typeof v === "string" && v.trim()) return v;
    }
  }
  return fallback;
}

/** Up, down and remove buttons for one row of a list. */
function RowControls({
  index,
  count,
  what,
  onMove,
  onRemove,
}: {
  index: number;
  count: number;
  what: string;
  onMove: (to: number) => void;
  onRemove: () => void;
}) {
  return (
    <span className="flex shrink-0 items-center">
      <button type="button" className={iconButton} disabled={index === 0} onClick={() => onMove(index - 1)} aria-label={`Move ${what} up`} title="Move up">
        <ArrowUp size={16} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={iconButton}
        disabled={index === count - 1}
        onClick={() => onMove(index + 1)}
        aria-label={`Move ${what} down`}
        title="Move down"
      >
        <ArrowDown size={16} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={cx(iconButton, "hover:bg-[#fdecec] hover:text-[#a31919]")}
        onClick={onRemove}
        aria-label={`Remove ${what}`}
        title="Remove"
      >
        <Trash2 size={16} aria-hidden="true" />
      </button>
    </span>
  );
}

/** A text box for a picture's address, with a preview and an upload button. */
function PictureField({ id, folder, value, onChange }: { id: string; folder: string; value: string; onChange: (v: string) => void }) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const upload = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setError("");
    const stem = file.name.toLowerCase().replace(/\.[a-z0-9]+$/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40);
    const result = await uploadMedia(`${folder}/${stem || "picture"}-${Date.now().toString(36)}`, file);
    setBusy(false);
    if (result.ok) onChange(result.url);
    else setError(result.error);
  };

  return (
    <div className="mt-1.5">
      <div className="flex items-center gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-[#dbe5df] bg-[#f6f9f7] text-[0.7rem] text-slate">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element -- small admin preview of a picture address
            <img src={value} alt="" className="h-full w-full object-contain" />
          ) : (
            "None"
          )}
        </span>
        <input
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Upload a picture, or paste its address"
          className={cx(inputClass, "min-w-0 flex-1")}
        />
        <button type="button" disabled={busy} onClick={() => fileRef.current?.click()} className={button.secondary}>
          {busy ? <LoaderCircle size={16} aria-hidden="true" className="animate-spin" /> : <Upload size={16} aria-hidden="true" />}
          {busy ? "Uploading…" : "Upload"}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            void upload(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>
      {error && (
        <p role="alert" className="mt-1.5 text-[0.84rem] font-medium text-[#a31919]">
          {error}
        </p>
      )}
    </div>
  );
}

export function Field({
  name,
  value,
  template,
  choices,
  onChange,
  top = false,
  only,
  omit,
}: {
  name: string;
  value: Json;
  template: Json | undefined;
  choices: Choices;
  onChange: (v: Json) => void;
  /** The outermost group: its fields are laid out directly, with no box around them. */
  top?: boolean;
  /** For a group: show only these fields, in this order. */
  only?: string[];
  /** For a group: leave these fields out. */
  omit?: string[];
}) {
  const id = useId();
  const label = labelFor(name);
  const hint = HINTS[name];

  if (typeof value === "boolean") {
    return (
      <label className="flex items-start gap-3">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="mt-0.5 h-4.5 w-4.5" />
        <span>
          <span className="font-semibold">{label}</span>
          {hint && <span className={cx(hintClass, "mt-0 block")}>{hint}</span>}
        </span>
      </label>
    );
  }

  if (typeof value === "number") {
    return (
      <div>
        <label htmlFor={id} className={labelClass}>
          {label}
        </label>
        <input
          id={id}
          type="number"
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={cx(inputClass, "mt-1.5 max-w-40")}
        />
        {hint && <p className={hintClass}>{hint}</p>}
      </div>
    );
  }

  if (typeof value === "string") {
    const options = choices[name];
    const limit = LIMITS[name];
    const folder = PICTURES[name];
    return (
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <label htmlFor={id} className={labelClass}>
            {label}
          </label>
          {limit && (
            <span className={cx("text-[0.8125rem] tabular-nums", value.length > limit ? "font-semibold text-[#a31919]" : "text-slate")}>
              {value.length} / {limit}
            </span>
          )}
        </div>
        {folder ? (
          <PictureField id={id} folder={folder} value={value} onChange={onChange} />
        ) : options ? (
          <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={cx(inputClass, "mt-1.5 max-w-xs")}>
            {!options.some((o) => o.value === value) && <option value={value}>{value || "Choose"}</option>}
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        ) : LONG.has(name) || value.length > 90 ? (
          <textarea
            id={id}
            value={value}
            rows={Math.min(8, Math.max(2, Math.ceil(value.length / 78)))}
            onChange={(e) => onChange(e.target.value)}
            className={cx(inputClass, "mt-1.5")}
          />
        ) : (
          <input
            id={id}
            type={name === "date" ? "date" : "text"}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className={cx(inputClass, "mt-1.5", name === "date" && "max-w-48")}
          />
        )}
        {hint && <p className={hintClass}>{hint}</p>}
      </div>
    );
  }

  if (Array.isArray(value)) {
    const templateItem: Json | undefined =
      (Array.isArray(template) ? template[0] : undefined) ?? value[0] ?? EMPTY_ITEMS[name];
    const ofStrings = typeof templateItem === "string" || (templateItem === undefined && STRING_LISTS.has(name));
    const options = choices[name];

    // A list of ticks, for example which services a case study used.
    if (options && (ofStrings || templateItem === undefined || typeof templateItem === "string")) {
      const picked = value.filter((v): v is string => typeof v === "string");
      return (
        <fieldset>
          <legend className={labelClass}>{label}</legend>
          {hint && <p className={hintClass}>{hint}</p>}
          <div className="mt-2.5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {options.map((o) => (
              <label key={o.value} className="flex items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={picked.includes(o.value)}
                  onChange={(e) => onChange(e.target.checked ? [...picked, o.value] : picked.filter((p) => p !== o.value))}
                  className="h-4 w-4"
                />
                {o.label}
              </label>
            ))}
          </div>
        </fieldset>
      );
    }

    const move = (from: number, to: number) => {
      const next = [...value];
      const [item] = next.splice(from, 1);
      next.splice(to, 0, item);
      onChange(next);
    };
    const remove = (i: number) => onChange(value.filter((_, j) => j !== i));
    const replace = (i: number, v: Json) => onChange(value.map((x, j) => (j === i ? v : x)));
    const add = () => onChange([...value, ofStrings ? "" : blank(templateItem ?? {})]);

    return (
      <fieldset>
        <legend className={labelClass}>{label}</legend>
        {hint && <p className={hintClass}>{hint}</p>}
        <div className="mt-2 space-y-2">
          {value.length === 0 && <p className="rounded-lg border border-dashed border-[#cbd9d0] px-3 py-3 text-slate">Nothing added yet.</p>}
          {value.map((item, i) =>
            typeof item === "string" ? (
              <div key={i} className="flex items-start gap-1">
                <textarea
                  value={item}
                  rows={Math.min(6, Math.max(1, Math.ceil(item.length / 70)))}
                  onChange={(e) => replace(i, e.target.value)}
                  aria-label={`${label}, line ${i + 1}`}
                  className={cx(inputClass, "field-sizing-content min-h-10 resize-none")}
                />
                <RowControls index={i} count={value.length} what={`line ${i + 1}`} onMove={(to) => move(i, to)} onRemove={() => remove(i)} />
              </div>
            ) : (
              <details key={i} className="group/row rounded-lg border border-[#dbe5df] bg-white open:border-[#b9cdc0]">
                <summary className="flex items-center gap-2 py-1 pl-3 pr-1">
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 -rotate-90 text-slate transition-transform duration-150 group-open/row:rotate-0"
                  />
                  <span className="min-w-0 flex-1 truncate py-1.5 font-medium">{titleOf(item, "Empty, click to fill in")}</span>
                  <RowControls
                    index={i}
                    count={value.length}
                    what={titleOf(item, `item ${i + 1}`)}
                    onMove={(to) => move(i, to)}
                    onRemove={() => {
                      if (window.confirm(`Remove “${titleOf(item, `item ${i + 1}`)}”? It is only removed for good when you save.`)) remove(i);
                    }}
                  />
                </summary>
                <div className="border-t border-[#e4ebe7] p-4">
                  <Field name={name} value={item} template={templateItem} choices={choices} onChange={(v) => replace(i, v)} top />
                </div>
              </details>
            ),
          )}
        </div>
        <button type="button" onClick={add} className={cx(button.secondary, "mt-2.5 h-9 px-3 text-[0.86rem]")}>
          <Plus size={15} aria-hidden="true" />
          {ofStrings ? "Add a line" : "Add another"}
        </button>
      </fieldset>
    );
  }

  // A group of fields.
  const all = Object.keys(value);
  const keys = only ? only.filter((k) => k in value) : all.filter((k) => !omit?.includes(k));
  const render = (key: string) => (
    <Field
      key={key}
      name={key}
      value={value[key]}
      template={isObject(template) ? template[key] : undefined}
      choices={choices}
      onChange={(v) => onChange({ ...value, [key]: v })}
    />
  );

  if (top) {
    // Search engine fields go together at the end, unless the caller chose the fields itself.
    const seo = only ? [] : keys.filter((k) => SEO_KEYS.includes(k));
    const main = keys.filter((k) => !seo.includes(k));
    return (
      <div className="space-y-5">
        {main.map(render)}
        {seo.length > 0 && (
          <div className="space-y-5 border-t border-[#e4ebe7] pt-5">
            <div>
              <h3 className="text-[1rem] font-semibold">Google and web address</h3>
              <p className={hintClass}>How this page appears in search results.</p>
            </div>
            {SEO_KEYS.filter((k) => seo.includes(k)).map(render)}
          </div>
        )}
      </div>
    );
  }

  return (
    <details className="group/row rounded-lg border border-[#dbe5df] bg-white open:border-[#b9cdc0]">
      <summary className="flex items-center gap-2 px-3 py-2.5 font-medium">
        <ChevronDown
          size={16}
          aria-hidden="true"
          className="-rotate-90 text-slate transition-transform duration-150 group-open/row:rotate-0"
        />
        {label}
      </summary>
      <div className="space-y-5 border-t border-[#e4ebe7] p-4">{keys.map(render)}</div>
    </details>
  );
}
