import type { MetadataRoute } from "next";
import { allServices, getData, livePosts } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { site, categories, posts } = await getData();
  const paths = [
    "",
    "/about",
    "/services",
    ...categories.map((c) => `/services/${c.slug}`),
    ...allServices(categories).map((s) => `/services/${s.category.slug}/${s.slug}`),
    "/work",
    "/team",
    "/process",
    "/pricing",
    "/blog",
    "/contact",
    "/careers",
    "/faq",
    "/privacy",
    "/terms",
  ];
  return [
    ...paths.map((p) => ({ url: `${site.url}${p}` })),
    ...livePosts(posts).map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.date })),
  ];
}
