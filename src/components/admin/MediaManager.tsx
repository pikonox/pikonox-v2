"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { removeMedia } from "@/app/admin/actions";
import { LoaderCircle, Trash2, Upload } from "lucide-react";
import type { SlotGroup } from "@/lib/media-slots";
import { button, cx, hintClass, inputClass, labelClass, panel } from "./ui";

export type StoredFile = { name: string; type: "image" | "video" | "other"; url: string; size: number };

function formatSize(bytes: number) {
  return bytes > 1024 * 1024 ? `${(bytes / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

/** Upload, replace and remove the images and videos used around the site. */
export function MediaManager({
  groups,
  files,
  builtIn = {},
}: {
  groups: SlotGroup[];
  files: StoredFile[];
  /** The file each spot shows until something is uploaded. */
  builtIn?: Record<string, { type: "image" | "video"; url: string }>;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<{ name: string; kind: "ok" | "error"; text: string } | null>(null);
  const [customName, setCustomName] = useState("");
  const [, startTransition] = useTransition();
  const byName = new Map(files.map((f) => [f.name, f]));
  const slotNames = new Set(groups.flatMap((g) => g.slots.map((s) => s.name)));
  const others = files.filter((f) => !slotNames.has(f.name));

  const upload = async (name: string, file: File | undefined) => {
    if (!file) return;
    setBusy(name);
    setMessage(null);
    try {
      const body = new FormData();
      body.set("name", name);
      body.set("file", file);
      const res = await fetch("/admin/api/media", { method: "POST", body });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
      if (!res.ok || !json?.ok) {
        setMessage({ name, kind: "error", text: json?.error ?? "The upload failed. Try again." });
      } else {
        setMessage({ name, kind: "ok", text: "Uploaded. The site is updated." });
        startTransition(() => router.refresh());
      }
    } catch {
      setMessage({ name, kind: "error", text: "The upload failed. Check your connection and try again." });
    } finally {
      setBusy(null);
    }
  };

  const remove = (name: string) => {
    if (!window.confirm(`Remove the uploaded file “${name}”? The site goes back to its built-in picture for this spot.`)) return;
    setBusy(name);
    startTransition(async () => {
      const result = await removeMedia(name);
      setBusy(null);
      setMessage(
        result.ok
          ? { name, kind: "ok", text: "Removed." }
          : { name, kind: "error", text: result.error ?? "Could not remove the file." },
      );
      router.refresh();
    });
  };

  const tile = (name: string, label: string, hint: string, accept: string) => {
    const file = byName.get(name);
    const shown = file && file.type !== "other" ? file : builtIn[name];
    const working = busy === name;
    return (
      <li key={name} className={cx(panel, "flex flex-col overflow-hidden")}>
        <div className="relative grid aspect-[16/10] place-items-center overflow-hidden border-b border-[#e4ebe7] bg-[#eef3f0] px-4 text-center text-[0.86rem] text-slate">
          {shown?.type === "image" ? (
            // eslint-disable-next-line @next/next/no-img-element -- small admin preview
            <img src={shown.url} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          ) : shown?.type === "video" ? (
            <video src={shown.url} muted playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            "Drawn by the site. Upload a picture to replace it."
          )}
          {shown && (
            <span
              className={cx(
                "absolute left-2.5 top-2.5 rounded-md px-2 py-0.5 text-[0.75rem] font-semibold",
                file ? "bg-green text-white" : "bg-white/90 text-ink",
              )}
            >
              {file ? "Your upload" : "Built-in"}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-4">
          <p className="font-semibold">{label}</p>
          <p className={hintClass}>{hint}</p>
          {file && <p className="mt-1.5 text-[0.8125rem] tabular-nums text-slate">{formatSize(file.size)}</p>}
          {message?.name === name && (
            <p
              role="status"
              className={cx("mt-1.5 text-[0.86rem] font-medium", message.kind === "error" ? "text-[#a31919]" : "text-[#0b5f2b]")}
            >
              {message.text}
            </p>
          )}
          <div className="mt-auto flex gap-2 pt-4">
            <label className={cx(button.secondary, "cursor-pointer", working && "pointer-events-none opacity-60")}>
              {working ? <LoaderCircle size={16} aria-hidden="true" className="animate-spin" /> : <Upload size={16} aria-hidden="true" />}
              {working ? "Working…" : file ? "Replace" : "Upload"}
              <input
                type="file"
                accept={accept}
                className="sr-only"
                onChange={(e) => {
                  void upload(name, e.target.files?.[0]);
                  e.target.value = "";
                }}
              />
            </label>
            {file && (
              <button type="button" className={button.danger} disabled={working} onClick={() => remove(name)}>
                <Trash2 size={16} aria-hidden="true" />
                Remove
              </button>
            )}
          </div>
        </div>
      </li>
    );
  };

  const acceptFor = (accepts: string) =>
    accepts === "image"
      ? "image/jpeg,image/png,image/webp,image/avif"
      : accepts === "video"
        ? "video/mp4,video/webm"
        : "image/jpeg,image/png,image/webp,image/avif,video/mp4,video/webm";

  const cleanName = customName
    .toLowerCase()
    .replace(/[^a-z0-9/-]+/g, "-")
    .replace(/^[-/]+|[-/]+$/g, "");

  const grid = "grid gap-4 sm:grid-cols-2 xl:grid-cols-3";

  return (
    <div className="space-y-9">
      {groups.map((g) => (
        <section key={g.title}>
          <h2 className="mb-3 text-[1.12rem] font-semibold">{g.title}</h2>
          <ul className={grid}>{g.slots.map((s) => tile(s.name, s.label, s.hint, acceptFor(s.accepts)))}</ul>
        </section>
      ))}

      <section>
        <h2 className="text-[1.12rem] font-semibold">Other pictures</h2>
        <p className="mb-3 mt-1 max-w-[68ch] text-slate">
          Pictures added while writing articles, and logos or photos uploaded from the Brand strip and Testimonials
          screens, are kept here. You can also add one yourself.
        </p>
        <div className={cx(panel, "flex flex-wrap items-end gap-3 p-4")}>
          <div className="min-w-[14rem] flex-1">
            <label htmlFor="custom-name" className={labelClass}>
              Name for the new picture
            </label>
            <input
              id="custom-name"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="brands/acme"
              className={cx(inputClass, "mt-1.5")}
            />
          </div>
          <label className={cx(button.primary, "cursor-pointer", (!cleanName || !!busy) && "pointer-events-none opacity-45")}>
            <Upload size={16} aria-hidden="true" />
            Choose a picture
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif,image/svg+xml"
              className="sr-only"
              onChange={(e) => {
                void upload(cleanName, e.target.files?.[0]).then(() => setCustomName(""));
                e.target.value = "";
              }}
            />
          </label>
        </div>
        {others.length > 0 && (
          <ul className={cx(grid, "mt-4")}>{others.map((f) => tile(f.name, f.name, f.url, acceptFor("either")))}</ul>
        )}
      </section>
    </div>
  );
}
