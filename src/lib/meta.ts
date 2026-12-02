import type { Metadata } from "next";
import type { Site } from "./types";

/** Title, description, canonical URL and social preview tags for one page. */
export function pageMeta(
  site: Site,
  {
    title,
    description,
    path,
    article,
    absoluteTitle = false,
  }: {
    title: string;
    description: string;
    path: string;
    article?: { publishedTime: string };
    /** Use the title as written, without appending the site name. */
    absoluteTitle?: boolean;
  },
): Metadata {
  const images = [
    { url: "/og.png", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` },
  ];
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: article ? "article" : "website",
      siteName: site.name,
      locale: "en_PK",
      title,
      description,
      url: path,
      images,
      ...(article ?? {}),
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
  };
}
