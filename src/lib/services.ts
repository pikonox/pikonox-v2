export type Tone = "blue" | "sky" | "green";

export type Service = {
  slug: string;
  name: string;
  summary: string;
  detail: string;
  deliverables: string[];
  goodFor: string;
};

export type Category = {
  slug: string;
  name: string;
  tone: Tone;
  blurb: string;
  intro: string;
  services: Service[];
};

export const categories: Category[] = [
  {
    slug: "web",
    name: "Web & software",
    tone: "blue",
    blurb: "Websites, stores, apps and business software that load fast and are easy to run.",
    intro:
      "Your website and your software are where customers and staff meet your business every day. We plan, design and build websites, apps and business systems that are quick to learn and keep working long after launch.",
    services: [
      {
        slug: "website-design-development",
        name: "Website design & development",
        summary:
          "A clear, fast website that explains what you do and turns visitors into enquiries.",
        detail:
          "We start with what your customers need to know, then design and build every page around it. You get a site you can update yourself, that works on every phone and loads quickly on slow connections.",
        deliverables: [
          "Page structure and wireframes before any design",
          "Custom design in your brand, not a template",
          "Responsive build with a simple content editor",
          "On-page SEO basics and analytics set up at launch",
        ],
        goodFor:
          "New businesses that need a first website, and established ones whose current site no longer reflects them.",
      },
      {
        slug: "ecommerce",
        name: "E-commerce",
        summary:
          "An online store that is simple to shop on and simple for your team to manage.",
        detail:
          "We set up the store, the product pages and the checkout so that buying takes as few steps as possible. Payments, cash on delivery and courier handover are planned from the start, not bolted on later.",
        deliverables: [
          "Store design and product page templates",
          "Payment, cash on delivery and shipping setup",
          "Product and inventory import",
          "Training so your team can run orders day to day",
        ],
        goodFor:
          "Brands selling on social media that are ready for their own store, and shops moving online.",
      },
      {
        slug: "web-apps",
        name: "Web apps",
        summary:
          "Custom portals, dashboards and tools built around how your business works.",
        detail:
          "When an off-the-shelf product doesn't fit, we design and build the software you need. We ship a small first version early, then improve it with real feedback from the people using it.",
        deliverables: [
          "Product scoping and a build plan in plain language",
          "Interface design and clickable prototype",
          "Development in small, reviewable releases",
          "Handover documentation and source code ownership",
        ],
        goodFor:
          "Founders validating a product idea, and teams replacing spreadsheets with a proper system.",
      },
      {
        slug: "maintenance-hosting",
        name: "Maintenance & hosting",
        summary:
          "Updates, backups and fixes handled for you, so your site stays online and secure.",
        detail:
          "Websites need looking after. We host your site, keep it updated and backed up, and make the small changes you ask for, so nothing breaks quietly while you're busy running the business.",
        deliverables: [
          "Managed hosting with regular backups",
          "Software and security updates",
          "Uptime and speed checks",
          "A set amount of content and design changes each month",
        ],
        goodFor:
          "Any business that depends on its website and doesn't have an in-house developer.",
      },
    ],
  },
  {
    slug: "design",
    name: "Design",
    tone: "sky",
    blurb: "Brands, interfaces and visuals people recognise and remember.",
    intro:
      "Good design makes a young company look as serious as it is. We build identities and interfaces that are consistent everywhere your customers meet you, from a business card to an app screen.",
    services: [
      {
        slug: "branding-logo",
        name: "Branding & logo",
        summary:
          "A name, logo and visual identity that make your business easy to recognise.",
        detail:
          "We work out what your brand should say before deciding how it looks. The result is a logo, colours, type and a short set of rules that anyone on your team can follow.",
        deliverables: [
          "Brand positioning and tone of voice",
          "Logo in every format you'll need",
          "Colour palette and typography",
          "Brand guidelines document",
        ],
        goodFor:
          "Startups launching for the first time, and businesses that have outgrown their original logo.",
      },
      {
        slug: "ui-ux-design",
        name: "UI/UX design",
        summary:
          "App and website interfaces that people can use without having to think.",
        detail:
          "We map what your users are trying to do, remove the steps that get in their way, and design screens that are clear on a small phone. Developers get files they can build from directly.",
        deliverables: [
          "User flows and wireframes",
          "High-fidelity screen designs",
          "Clickable prototype for testing",
          "Design system and developer handoff",
        ],
        goodFor:
          "Product teams building a new app, and existing products where users drop off or get confused.",
      },
      {
        slug: "graphic-design",
        name: "Graphic design",
        summary:
          "Social posts, brochures, packaging and print that look like they come from one brand.",
        detail:
          "Everyday design work, done consistently. We produce the material your marketing and sales teams need, in your brand, sized and exported for where it will be used.",
        deliverables: [
          "Social media post and ad designs",
          "Brochures, flyers and company profiles",
          "Packaging and label design",
          "Print-ready and web-ready files",
        ],
        goodFor:
          "Businesses that post and print regularly and want everything to look consistent.",
      },
      {
        slug: "video-motion",
        name: "Video & motion",
        summary:
          "Short videos, reels and animations that explain your product quickly.",
        detail:
          "We script, edit and animate videos made for the platform they'll run on. Short, captioned and clear with the sound off.",
        deliverables: [
          "Script and storyboard",
          "Editing, captions and sound",
          "Logo animation and motion graphics",
          "Cuts sized for each platform",
        ],
        goodFor:
          "Product launches, social media campaigns and explaining something that is hard to show in a photo.",
      },
    ],
  },
  {
    slug: "digital-marketing",
    name: "Digital marketing",
    tone: "green",
    blurb: "Search, ads, social, WhatsApp and email that bring in customers, not just clicks.",
    intro:
      "Marketing should be measured by enquiries and sales. We pick the channels that suit your business, run them properly and report on what they actually brought in.",
    services: [
      {
        slug: "seo",
        name: "SEO",
        summary:
          "Get found on Google by the people already searching for what you sell.",
        detail:
          "We fix the technical problems holding your site back, improve the pages that matter and build content around what your customers search for. Progress is reported in plain numbers every month.",
        deliverables: [
          "Technical and content audit",
          "Keyword research for your market",
          "On-page fixes and new content",
          "Monthly ranking and traffic report",
        ],
        goodFor:
          "Businesses with a working website that want steady enquiries without paying for every click.",
      },
      {
        slug: "paid-ads",
        name: "Paid ads (Google, Meta)",
        summary:
          "Google and Meta campaigns set up, tracked and improved every week.",
        detail:
          "We build campaigns around a clear goal, track every lead back to the ad that produced it and move budget to what works. You always see what was spent and what it returned.",
        deliverables: [
          "Account and conversion tracking setup",
          "Campaign structure, ad copy and creatives",
          "Weekly optimisation",
          "Spend and results report",
        ],
        goodFor:
          "Businesses that need leads or sales soon and have a budget to test with.",
      },
      {
        slug: "social-media-management",
        name: "Social media management",
        summary:
          "A planned, consistent presence on the platforms your customers use.",
        detail:
          "We plan the month, design and write the posts, publish them and reply to your audience. You approve the calendar once and get your evenings back.",
        deliverables: [
          "Monthly content calendar",
          "Post design and captions",
          "Scheduling and publishing",
          "Community replies and monthly insights",
        ],
        goodFor:
          "Founders who know they should be posting regularly and don't have the time.",
      },
      {
        slug: "content-marketing",
        name: "Content marketing",
        summary:
          "Articles and guides that answer your customers' questions and earn their trust.",
        detail:
          "We find the questions your customers ask before they buy and write the best answer to each. Good content keeps bringing in visitors long after it's published.",
        deliverables: [
          "Content strategy and topic plan",
          "Researched, edited articles",
          "Landing pages and website copy",
          "Performance review each quarter",
        ],
        goodFor:
          "Businesses with a considered purchase, where customers research before they contact anyone.",
      },
      {
        slug: "email-marketing",
        name: "Email marketing",
        summary:
          "Newsletters and automated emails that bring past customers back.",
        detail:
          "We set up your list, design templates in your brand and write the emails. Welcome series, abandoned cart reminders and regular campaigns run without you having to remember them.",
        deliverables: [
          "Email platform and list setup",
          "Branded email templates",
          "Automated sequences",
          "Campaign writing and reporting",
        ],
        goodFor:
          "Stores and service businesses with existing customers they rarely hear from again.",
      },
    ],
  },
];

export const allServices = categories.flatMap((c) =>
  c.services.map((s) => ({ ...s, category: c })),
);

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getService(categorySlug: string, serviceSlug: string) {
  return getCategory(categorySlug)?.services.find((s) => s.slug === serviceSlug);
}

export function serviceName(slug: string) {
  return allServices.find((s) => s.slug === slug)?.name;
}

export const toneClass: Record<Tone, { bg: string; text: string }> = {
  blue: { bg: "bg-blue", text: "text-blue" },
  sky: { bg: "bg-sky", text: "text-sky-600" },
  green: { bg: "bg-leaf", text: "text-green" },
};
