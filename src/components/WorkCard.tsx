import Image from "next/image";
import { AutoVideo } from "./AutoVideo";
import { Cover } from "./Cover";
import { getData } from "@/lib/data";
import { findImage, findVideo } from "@/lib/images";
import type { CaseStudy } from "@/lib/types";

/**
 * A project card with its video or image and a short caption. Used on service
 * pages. It is not a link.
 */
export async function WorkCard({
  study,
  index,
  names,
}: {
  study: CaseStudy;
  /** Position of the project in the full list; also used to find numbered media files. */
  index: number;
  /** Service slug to display name. */
  names: Record<string, string>;
}) {
  const { media } = await getData();
  const video = findVideo(media, `work/${study.slug}`) ?? findVideo(media, `work/${index + 1}`);
  const image = findImage(media, `work/${study.slug}`) ?? findImage(media, `work/${index + 1}`);
  return (
    <figure>
      <div className="relative aspect-[4/3] overflow-hidden rounded-[clamp(1.4rem,2.2vw,2.2rem)] bg-mist">
        {video ? (
          <AutoVideo src={video} className="absolute inset-0 h-full w-full object-cover" />
        ) : image ? (
          <Image src={image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
        ) : (
          <Cover category={study.category} variant={index} className="!absolute !inset-0 !aspect-auto !rounded-none" />
        )}
      </div>
      <figcaption className="px-1 pt-4">
        <h3 className="font-sans text-2xl font-bold tracking-[-0.02em]">{study.title}</h3>
        <p className="mt-1.5 text-slate">{study.summary}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {study.services
            .filter((s) => names[s])
            .map((s) => (
              <li key={s} className="rounded-full bg-mist px-3 py-1 text-sm font-medium text-slate">
                {names[s]}
              </li>
            ))}
        </ul>
      </figcaption>
    </figure>
  );
}
