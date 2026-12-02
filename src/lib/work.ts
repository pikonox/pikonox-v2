// SAMPLE CONTENT. These projects are placeholders that show the layout.
// Replace each one with a real case study before the site goes live.
export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  category: "web" | "design" | "digital-marketing";
  services: string[]; // service slugs from services.ts
  summary: string;
  challenge: string;
  approach: string[];
  outcome: string;
};

export const sampleNotice =
  "These are sample projects that show how we present our work. Real case studies are on the way.";

export const caseStudies: CaseStudy[] = [
  {
    slug: "clothing-label-online-store",
    title: "An online store for a clothing label",
    client: "Sample project",
    category: "web",
    services: ["ecommerce", "branding-logo"],
    summary:
      "Moving a brand that sold through social media messages onto its own store.",
    challenge:
      "Orders arrived as direct messages and were tracked by hand. Customers couldn't see sizes or stock, and the team spent most of the day answering the same questions.",
    approach: [
      "Planned the catalogue so every product has clear sizes, fabric and delivery information.",
      "Designed a checkout with cash on delivery and as few steps as possible.",
      "Trained the team to add products and process orders themselves.",
    ],
    outcome:
      "Orders now go through one system, and the team's time goes into the product instead of the inbox.",
  },
  {
    slug: "clinic-booking-website",
    title: "A booking website for a dental clinic",
    client: "Sample project",
    category: "web",
    services: ["website-design-development", "seo"],
    summary:
      "A calm, clear site that lets patients find a treatment and book a visit.",
    challenge:
      "The clinic relied on phone calls during opening hours. Patients searching in the evening had no way to book and often went elsewhere.",
    approach: [
      "Wrote treatment pages in plain language, answering what patients ask first.",
      "Added appointment requests that reach the front desk straight away.",
      "Set up the clinic's local search listing and page structure.",
    ],
    outcome:
      "Patients can request an appointment at any hour, and the front desk starts each day with a list.",
  },
  {
    slug: "fintech-brand-identity",
    title: "A brand identity for a fintech startup",
    client: "Sample project",
    category: "design",
    services: ["branding-logo", "graphic-design"],
    summary:
      "A name, logo and visual system built to earn trust from the first screen.",
    challenge:
      "The founders had a working product and a placeholder logo. Before raising money, they needed to look like a company people would hand their savings to.",
    approach: [
      "Ran a positioning workshop to agree what the brand stands for.",
      "Designed a logo, colour system and type that work at app-icon size.",
      "Produced a pitch deck template and guidelines for the team.",
    ],
    outcome:
      "The company now presents itself the same way in its app, its deck and its documents.",
  },
  {
    slug: "food-delivery-app-design",
    title: "App design for a food delivery startup",
    client: "Sample project",
    category: "design",
    services: ["ui-ux-design", "video-motion"],
    summary:
      "Redesigning the ordering flow so a meal takes fewer taps to order.",
    challenge:
      "New users installed the app, browsed and left. The menu was hard to scan and the checkout asked for too much.",
    approach: [
      "Mapped the ordering flow and removed the steps nobody needed.",
      "Redesigned menus around photos, price and delivery time.",
      "Tested a clickable prototype with real customers before development.",
    ],
    outcome:
      "A shorter path from opening the app to placing an order, backed by a design system the developers build from.",
  },
  {
    slug: "real-estate-search-growth",
    title: "Search growth for a real estate portal",
    client: "Sample project",
    category: "digital-marketing",
    services: ["seo", "content-marketing"],
    summary:
      "Making thousands of property pages easier for Google and buyers to find.",
    challenge:
      "The portal had plenty of listings and very little search traffic. Pages were slow, duplicated and missing the details buyers search for.",
    approach: [
      "Fixed crawling, speed and duplicate page problems.",
      "Rebuilt area pages around how buyers actually search.",
      "Published guides for each city and neighbourhood.",
    ],
    outcome:
      "Listing and area pages are now indexed properly and bring in buyers who are searching for a specific place.",
  },
  {
    slug: "home-services-paid-ads",
    title: "Paid ads for a home services company",
    client: "Sample project",
    category: "digital-marketing",
    services: ["paid-ads", "social-media-management"],
    summary:
      "Turning an ad budget with unclear results into tracked, bookable leads.",
    challenge:
      "The company was boosting posts every month without knowing which ones led to a booking.",
    approach: [
      "Set up tracking so each call and form is tied to an ad.",
      "Built separate campaigns for each service and area.",
      "Moved budget each week to the ads producing bookings.",
    ],
    outcome:
      "The owner can see what was spent, which ads produced jobs and where next month's budget should go.",
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
