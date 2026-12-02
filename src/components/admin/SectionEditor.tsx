"use client";

import Link from "next/link";
import { useEffect, useState, useTransition } from "react";
import { ArrowDown, ArrowUp, ChevronDown, ExternalLink, Plus, Trash2 } from "lucide-react";
import { restoreDefaults, saveSection } from "@/app/admin/actions";
import { EMPTY_ITEMS, Field, blank, isObject, titleOf, type Choices, type Json } from "./JsonEditor";
import { button, cx, panel } from "./ui";

type Path = (string | number)[];

/** One thing that can be picked in the list on the left. */
type NodeRow = {
  kind: "node";
  id: string;
  title: string;
  depth: 0 | 1;
  path: Path;
  /** Show only these fields of the group at `path`. */
  only?: string[];
  omit?: string[];
  /** Set when this is an item of a list, so it can be moved and removed. */
  list?: { path: Path; index: number; count: number };
  /** Shown above the title on the right, for example the service's group. */
  parent?: string;
};
type HeadRow = { kind: "head"; id: string; title: string };
type AddRow = { kind: "add"; id: string; label: string; depth: 0 | 1; listPath: Path };
type Row = NodeRow | HeadRow | AddRow;

const PAGE_LABELS: Record<string, string> = {
  about: "About",
  services: "Services",
  work: "Work",
  process: "Process",
  pricing: "Pricing",
  blog: "Blog",
  contact: "Contact",
  careers: "Careers",
  team: "Team",
  faq: "FAQ",
  privacy: "Privacy Policy",
  terms: "Terms",
  cta: "Call to action and footer",
};

// The home page has many fields, so it is split into the parts you see on the page.
const HOME_GROUPS: { title: string; keys: string[] }[] = [
  { title: "Top of the page", keys: ["heroLines", "badge", "heading", "intro", "promises", "marquee"] },
  { title: "Services", keys: ["servicesHeading", "servicesIntro"] },
  { title: "About and numbers", keys: ["whyHeading", "whyLead", "whyIntro", "stats", "brandsLabel"] },
  { title: "Dark band and process", keys: ["showcaseLines", "showcaseText", "processHeading", "processIntro"] },
  { title: "Work", keys: ["workHeading", "workIntro"] },
  { title: "Big sentence", keys: ["statementLines", "statementHighlight"] },
  { title: "Quote builder", keys: ["quoteHeading", "quoteIntro", "quoteSteps"] },
  { title: "Packages, blog and reviews", keys: ["packagesHeading", "blogHeading", "testimonialsIntro", "reasons"] },
  { title: "Questions", keys: ["faqHeading", "faqIntro"] },
  { title: "Google", keys: ["seoTitle", "metaDescription"] },
];

const SITE_GROUPS: { title: string; keys: string[] }[] = [
  { title: "Name and description", keys: ["name", "legalName", "tagline", "description"] },
  { title: "Contact details", keys: ["email", "phone", "whatsapp", "location"] },
  { title: "Social media links", keys: ["socials"] },
  { title: "Website address", keys: ["url", "year"] },
];

const ADD_LABELS: Record<string, string> = {
  categories: "Add a group",
  caseStudies: "Add a project",
  packages: "Add a package",
  faqs: "Add a question",
  brands: "Add a brand",
  testimonials: "Add a testimonial",
  process: "Add a step",
  team: "Add a team member",
};

const nodeId = (path: Path, tag = "") => `${JSON.stringify(path)}${tag}`;

function getIn(root: Json | undefined, path: Path): Json | undefined {
  let at: Json | undefined = root;
  for (const key of path) {
    if (Array.isArray(at) && typeof key === "number") at = at[key];
    else if (isObject(at) && typeof key === "string") at = at[key];
    else return undefined;
  }
  return at;
}

function setIn(root: Json, path: Path, next: Json): Json {
  if (path.length === 0) return next;
  const [key, ...rest] = path;
  if (Array.isArray(root) && typeof key === "number") return root.map((x, i) => (i === key ? setIn(x, rest, next) : x));
  if (isObject(root) && typeof key === "string") return { ...root, [key]: setIn(root[key], rest, next) };
  return root;
}

/** Groups of fields that are not covered by a named part still get shown, under "Other". */
function withLeftovers(groups: { title: string; keys: string[] }[], value: Json | undefined) {
  if (!isObject(value)) return groups;
  const used = new Set(groups.flatMap((g) => g.keys));
  const rest = Object.keys(value).filter((k) => !used.has(k));
  return rest.length ? [...groups, { title: "Other", keys: rest }] : groups;
}

const slugify = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-")
    .slice(0, 80);

/**
 * Gives every new service, group or project a web address made from its name,
 * so adding one never fails for want of an address. Existing addresses are kept.
 */
function fillAddresses(value: Json): Json {
  if (!Array.isArray(value)) return value;
  const taken = new Set<string>();
  const collect = (list: Json[]) =>
    list.forEach((item) => {
      if (!isObject(item)) return;
      if (typeof item.slug === "string" && item.slug) taken.add(item.slug);
      if (Array.isArray(item.services)) collect(item.services);
    });
  collect(value);
  const fill = (list: Json[]): Json[] =>
    list.map((item) => {
      if (!isObject(item) || typeof item.slug !== "string") return item;
      let next = item;
      if (!item.slug) {
        const base = slugify(titleOf(item, ""));
        if (base) {
          let slug = base;
          for (let n = 2; taken.has(slug); n++) slug = `${base}-${n}`;
          taken.add(slug);
          next = { ...next, slug };
        }
      }
      if (Array.isArray(next.services)) next = { ...next, services: fill(next.services) };
      return next;
    });
  return fill(value);
}

function buildRows(sectionKey: string, value: Json): Row[] {
  const rows: Row[] = [];

  if (sectionKey === "site") {
    for (const g of withLeftovers(SITE_GROUPS, value)) {
      rows.push({ kind: "node", id: nodeId([], g.title), title: g.title, depth: 0, path: [], only: g.keys });
    }
    return rows;
  }

  if (sectionKey === "pages" && isObject(value)) {
    for (const key of Object.keys(value)) {
      if (key === "home") {
        rows.push({ kind: "head", id: "head:home", title: "Home page" });
        for (const g of withLeftovers(HOME_GROUPS, value.home)) {
          rows.push({ kind: "node", id: nodeId(["home"], g.title), title: g.title, depth: 1, path: ["home"], only: g.keys, parent: "Home page" });
        }
        rows.push({ kind: "head", id: "head:rest", title: "Other pages" });
      } else {
        rows.push({ kind: "node", id: nodeId([key]), title: PAGE_LABELS[key] ?? key, depth: 1, path: [key] });
      }
    }
    return rows;
  }

  if (Array.isArray(value)) {
    value.forEach((item, i) => {
      const list = { path: [], index: i, count: value.length };
      if (sectionKey === "categories" && isObject(item)) {
        const services = Array.isArray(item.services) ? item.services : [];
        rows.push({ kind: "node", id: nodeId([i]), title: titleOf(item), depth: 0, path: [i], omit: ["services"], list });
        services.forEach((service, j) =>
          rows.push({
            kind: "node",
            id: nodeId([i, "services", j]),
            title: titleOf(service),
            depth: 1,
            path: [i, "services", j],
            list: { path: [i, "services"], index: j, count: services.length },
            parent: titleOf(item),
          }),
        );
        rows.push({ kind: "add", id: `add:${i}`, label: "Add a service", depth: 1, listPath: [i, "services"] });
      } else {
        rows.push({ kind: "node", id: nodeId([i]), title: titleOf(item), depth: 0, path: [i], list });
      }
    });
    rows.push({ kind: "add", id: "add", label: ADD_LABELS[sectionKey] ?? "Add another", depth: 0, listPath: [] });
  }
  return rows;
}

export function SectionEditor({
  sectionKey,
  label,
  description,
  viewHref,
  initial,
  template,
  choices,
}: {
  sectionKey: string;
  label: string;
  description: string;
  viewHref: string;
  initial: Json;
  template: Json;
  choices: Choices;
}) {
  const [value, setValue] = useState<Json>(initial);
  const [saved, setSaved] = useState<Json>(initial);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [status, setStatus] = useState<{ kind: "idle" | "ok" | "error"; text?: string }>({ kind: "idle" });
  const [pending, startTransition] = useTransition();
  const dirty = JSON.stringify(value) !== JSON.stringify(saved);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const rows = buildRows(sectionKey, value);
  const nodes = rows.filter((r): r is NodeRow => r.kind === "node");
  const selected = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  const change = (next: Json) => {
    setValue(next);
    setStatus({ kind: "idle" });
  };

  const save = () =>
    startTransition(async () => {
      const ready = fillAddresses(value);
      if (ready !== value) setValue(ready);
      const result = await saveSection(sectionKey, JSON.stringify(ready));
      if (result.ok) {
        setSaved(ready);
        setStatus({ kind: "ok", text: "Saved. The website is updated." });
      } else {
        setStatus({ kind: "error", text: result.error ?? "Could not save." });
      }
    });

  const restore = () => {
    if (!window.confirm(`Replace everything in “${label}” with the original content? Your edits here will be lost.`)) return;
    startTransition(async () => {
      const result = await restoreDefaults(sectionKey);
      if (result.ok) {
        setValue(template);
        setSaved(template);
        setSelectedId(null);
        setStatus({ kind: "ok", text: "Original content restored." });
      } else {
        setStatus({ kind: "error", text: result.error ?? "Could not restore." });
      }
    });
  };

  const add = (row: AddRow) => {
    const list = getIn(value, row.listPath);
    if (!Array.isArray(list)) return;
    // A new item has the same fields as an existing one, all empty.
    const shape = getIn(template, row.listPath.map((k) => (typeof k === "number" ? 0 : k)));
    const sample = (Array.isArray(shape) ? shape[0] : undefined) ?? list[0] ?? EMPTY_ITEMS[sectionKey] ?? {};
    const item = blank(sample);
    if (isObject(item)) {
      if ("tone" in item) item.tone = "green";
      if ("cardShape" in item) item.cardShape = "wide";
      if ("showName" in item) item.showName = true;
    }
    change(setIn(value, row.listPath, [...list, item]));
    setSelectedId(nodeId([...row.listPath, list.length]));
    setPickerOpen(false);
  };

  const move = (node: NodeRow, to: number) => {
    if (!node.list) return;
    const list = getIn(value, node.list.path);
    if (!Array.isArray(list)) return;
    const next = [...list];
    const [item] = next.splice(node.list.index, 1);
    next.splice(to, 0, item);
    change(setIn(value, node.list.path, next));
    setSelectedId(nodeId([...node.list.path, to]));
  };

  const remove = (node: NodeRow) => {
    if (!node.list) return;
    const list = getIn(value, node.list.path);
    if (!Array.isArray(list)) return;
    if (!window.confirm(`Remove “${node.title}”? It is only removed for good when you save.`)) return;
    change(setIn(value, node.list.path, list.filter((_, i) => i !== node.list!.index)));
    const neighbour = Math.min(node.list.index, list.length - 2);
    setSelectedId(neighbour >= 0 ? nodeId([...node.list.path, neighbour]) : node.list.path.length ? nodeId(node.list.path.slice(0, -1)) : null);
  };

  const outline = (
    <ul className="space-y-0.5">
      {rows.map((row) => {
        if (row.kind === "head") {
          return (
            <li key={row.id} className="px-3 pb-1 pt-3 text-[0.8rem] font-semibold text-slate first:pt-1">
              {row.title}
            </li>
          );
        }
        if (row.kind === "add") {
          return (
            <li key={row.id}>
              <button
                type="button"
                onClick={() => add(row)}
                className={cx(
                  "flex h-9 w-full items-center gap-2 rounded-lg text-left text-[0.9rem] font-semibold text-green transition-colors duration-150 hover:bg-[#e9f4ed] active:bg-[#dcefe3]",
                  row.depth ? "pl-7 pr-3" : "px-3",
                )}
              >
                <Plus size={16} aria-hidden="true" />
                {row.label}
              </button>
            </li>
          );
        }
        const active = selected?.id === row.id;
        const grouped = sectionKey === "categories" && row.depth === 0;
        return (
          <li key={row.id}>
            <button
              type="button"
              aria-current={active ? "true" : undefined}
              onClick={() => {
                setSelectedId(row.id);
                setPickerOpen(false);
              }}
              className={cx(
                "flex min-h-9 w-full items-center rounded-lg py-1.5 text-left text-[0.92rem] transition-colors duration-150",
                row.depth && sectionKey === "categories" ? "pl-7 pr-3" : "px-3",
                active ? "bg-[#dff1e5] font-semibold text-[#0a4a22]" : "hover:bg-[#eef3f0] active:bg-[#e4ebe7]",
                grouped && !active && "font-semibold",
              )}
            >
              <span className="line-clamp-2">{row.title}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );

  const selectedValue = selected ? getIn(value, selected.path) : undefined;
  const selectedTemplate = selected ? getIn(template, selected.path.map((k) => (typeof k === "number" ? 0 : k))) : undefined;
  const addRow = rows.find((r): r is AddRow => r.kind === "add" && r.depth === 0);

  return (
    <>
      {/* Action bar */}
      <div className="sticky top-14 z-20 -mx-4 -mt-6 mb-6 flex min-h-16 flex-wrap items-center gap-x-3 gap-y-2 border-b border-[#dbe5df] bg-[#f3f6f4]/95 px-4 py-2.5 backdrop-blur sm:-mx-6 sm:px-6 lg:top-0 lg:-mx-10 lg:-mt-9 lg:px-10">
        <h1 className="text-[1.3rem] font-bold">{label}</h1>
        <p
          role="status"
          className={cx("min-w-0 flex-1 basis-40 text-[0.88rem]", status.kind === "error" ? "font-semibold text-[#a31919]" : "text-slate")}
        >
          {status.text ?? (dirty ? "Unsaved changes" : "")}
        </p>
        <Link href={viewHref} target="_blank" className={button.quiet}>
          <ExternalLink size={16} aria-hidden="true" />
          View on website
        </Link>
        <button type="button" onClick={save} disabled={pending || !dirty} className={button.primary}>
          {pending ? "Saving…" : "Save changes"}
        </button>
      </div>

      <p className="mb-5 max-w-[72ch] text-slate">{description}</p>

      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[16.5rem_minmax(0,1fr)]">
        {/* Phone: the list folds away under a button */}
        <details
          open={pickerOpen}
          onToggle={(e) => setPickerOpen(e.currentTarget.open)}
          className={cx(panel, "group/picker lg:hidden")}
        >
          <summary className="flex items-center justify-between gap-3 px-4 py-3">
            <span className="min-w-0">
              <span className="block text-[0.8rem] text-slate">Editing</span>
              <span className="block truncate font-semibold">{selected?.title ?? "Nothing yet"}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 text-[0.88rem] font-semibold text-green">
              Change
              <ChevronDown size={16} aria-hidden="true" className="transition-transform duration-150 group-open/picker:rotate-180" />
            </span>
          </summary>
          <div className="border-t border-[#e4ebe7] p-2">{outline}</div>
        </details>

        {/* Desktop: the list stays beside the form */}
        <nav
          aria-label={`${label}: choose what to edit`}
          className={cx(panel, "hidden max-h-[calc(100dvh-6.5rem)] overflow-y-auto p-2 lg:sticky lg:top-[5.25rem] lg:block")}
        >
          {outline}
          <div className="mt-2 border-t border-[#e4ebe7] pt-2">
            <button
              type="button"
              onClick={restore}
              disabled={pending}
              className="h-9 w-full rounded-lg px-3 text-left text-[0.86rem] text-slate hover:bg-[#eef3f0] hover:text-ink"
            >
              Restore original content
            </button>
          </div>
        </nav>

        {selected && selectedValue !== undefined ? (
          <section className={cx(panel, "min-w-0")} aria-label={selected.title}>
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4ebe7] px-5 py-3.5 sm:px-6">
              <div className="min-w-0">
                {selected.parent && <p className="text-[0.82rem] text-slate">{selected.parent}</p>}
                <h2 className="truncate text-[1.12rem] font-semibold">{selected.title}</h2>
              </div>
              {selected.list && (
                <div className="-mx-2 flex flex-wrap items-center gap-x-1 sm:mx-0">
                  <button
                    type="button"
                    className={cx(button.quiet, "px-3")}
                    disabled={selected.list.index === 0}
                    onClick={() => move(selected, selected.list!.index - 1)}
                  >
                    <ArrowUp size={16} aria-hidden="true" />
                    Move up
                  </button>
                  <button
                    type="button"
                    className={cx(button.quiet, "px-3")}
                    disabled={selected.list.index === selected.list.count - 1}
                    onClick={() => move(selected, selected.list!.index + 1)}
                  >
                    <ArrowDown size={16} aria-hidden="true" />
                    Move down
                  </button>
                  <button
                    type="button"
                    className={cx(button.quiet, "px-3 text-[#a31919] hover:bg-[#fdecec] hover:text-[#a31919]")}
                    onClick={() => remove(selected)}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                    Remove
                  </button>
                </div>
              )}
            </div>
            <div className="max-w-[46rem] px-5 py-5 sm:px-6 sm:py-6">
              <Field
                key={selected.id}
                name={sectionKey}
                value={selectedValue}
                template={selectedTemplate}
                choices={choices}
                onChange={(v) => change(setIn(value, selected.path, v))}
                top
                only={selected.only}
                omit={selected.omit}
              />
            </div>
          </section>
        ) : (
          <section className={cx(panel, "px-6 py-12 text-center")}>
            <p className="text-[1.05rem] font-semibold">Nothing here yet</p>
            <p className="mx-auto mt-1.5 max-w-[52ch] text-slate">{description}</p>
            {addRow && (
              <button type="button" onClick={() => add(addRow)} className={cx(button.primary, "mt-5")}>
                <Plus size={16} aria-hidden="true" />
                {addRow.label}
              </button>
            )}
          </section>
        )}
      </div>

      <button type="button" onClick={restore} disabled={pending} className={cx(button.quiet, "mt-5 lg:hidden")}>
        Restore original content
      </button>
    </>
  );
}
