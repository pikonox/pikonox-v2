import type { MetadataRoute } from "next";
import { getData } from "@/lib/data";

// Everything public is open to search engines; the admin is not. The AI search
// crawlers are named so the intent is explicit. Training-only crawlers (GPTBot,
// ClaudeBot, CCBot) fall under the general rule; block them here if you prefer.
export default async function robots(): Promise<MetadataRoute.Robots> {
  const { site } = await getData();
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/admin" },
      {
        userAgent: ["OAI-SearchBot", "Claude-SearchBot", "PerplexityBot"],
        allow: "/",
        disallow: "/admin",
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
