import { notFound } from "next/navigation";
import { SectionEditor } from "@/components/admin/SectionEditor";
import type { Choices, Json } from "@/components/admin/JsonEditor";
import { requireAdmin } from "@/lib/auth";
import { allServices, readStored } from "@/lib/data";
import { defaults } from "@/lib/defaults";
import { getSection } from "@/lib/sections";

// Admin pages wait for the signed-in check, so they are allowed to block while loading.
export const instant = false;

export default async function EditSection({ params }: { params: Promise<{ section: string }> }) {
  await requireAdmin();
  const { section: key } = await params;
  const section = getSection(key);
  if (!section) notFound();

  const data = await readStored();
  const choices: Choices = {
    tone: [
      { value: "green", label: "Green" },
      { value: "blue", label: "Blue" },
      { value: "sky", label: "Light blue" },
    ],
    cardShape: [
      { value: "wide", label: "Wide (16:9)" },
      { value: "tall", label: "Tall (9:16)" },
    ],
    category: data.categories.map((c) => ({ value: c.slug, label: c.name })),
    services: allServices(data.categories).map((s) => ({ value: s.slug, label: s.name })),
  };

  return (
    <SectionEditor
      key={section.key}
      sectionKey={section.key}
      label={section.label}
      description={section.description}
      viewHref={section.view}
      initial={data[section.key] as unknown as Json}
      template={defaults[section.key] as unknown as Json}
      choices={choices}
    />
  );
}
