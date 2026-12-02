import { getData, livePosts } from "@/lib/data";

// A plain-text map of the site for AI assistants. Optional: Google Search
// ignores this file, but some other AI tools read it.
export async function GET() {
  const { site, categories, posts } = await getData();
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    ...categories.flatMap((c) => [
      `## ${c.name} services`,
      ...c.services.map(
        (s) => `- [${s.h1}](${site.url}/services/${c.slug}/${s.slug}): ${s.summary}`,
      ),
      "",
    ]),
    "## Company",
    `- [About](${site.url}/about): Who ${site.name} is and what it believes`,
    `- [Team](${site.url}/team): The people who do the work`,
    `- [Process](${site.url}/process): How every project runs`,
    `- [Pricing and packages](${site.url}/pricing): Packages for each stage of business`,
    `- [FAQ](${site.url}/faq): Cost, timelines, ownership and support`,
    `- [Contact](${site.url}/contact): Request a free quote`,
    "",
    "## Articles",
    ...livePosts(posts).map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.excerpt}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
