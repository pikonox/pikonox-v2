import type { Data } from "./types";

export type MediaSlot = {
  /** The name the file is stored under, for example "hero" or "work/1". */
  name: string;
  label: string;
  /** What the slot accepts. */
  accepts: "image" | "video" | "either";
  hint: string;
};

export type SlotGroup = { title: string; slots: MediaSlot[] };

/** Every place on the site that shows an uploadable image or video. */
export function mediaSlots(data: Data): SlotGroup[] {
  return [
    {
      title: "Home page",
      slots: [
        { name: "hero", label: "Hero background", accepts: "image", hint: "Wide 16:9 image. Keep the left half plain so the headline is readable." },
        { name: "showcase", label: "Dark band phones", accepts: "image", hint: "Square image on a pure black background. Replaces the drawn phones." },
        { name: "phone", label: "Pinned phone video", accepts: "video", hint: "Tall 9:16 video of an app screen, with no phone frame in it." },
        ...[1, 2, 3, 4].map((n) => ({
          name: `screens/${n}`,
          label: `Screens wall picture ${n}`,
          accepts: "image" as const,
          hint: "Tall image. The middle of the picture is what stays visible.",
        })),
        ...data.pages.home.stats.map((stat, i) => ({
          name: `about/${i + 1}`,
          label: `Number card object ${i + 1} (${stat.value})`,
          accepts: "image" as const,
          hint: "Square image of one object on a pure white background.",
        })),
      ],
    },
    {
      title: "Service cards",
      slots: data.categories.map((c) => ({
        name: `services/${c.slug}`,
        label: c.name,
        accepts: "image" as const,
        hint: "Square image. Keep the top left and the bottom third calm for the text.",
      })),
    },
    {
      title: "Work",
      slots: data.caseStudies.map((study, i) => ({
        name: `work/${i + 1}`,
        label: study.title,
        accepts: "either" as const,
        hint:
          study.cardShape === "tall"
            ? "Tall 9:16 video or image (this card is set to Tall)."
            : "Wide 16:9 video or image (this card is set to Wide).",
      })),
    },
  ];
}
