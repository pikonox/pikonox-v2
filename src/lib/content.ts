export const processSteps = [
  {
    name: "Discover",
    summary: "We learn your business, your customers and what success means.",
    detail:
      "A call or a meeting where we ask a lot of questions. You get a written plan with scope, timeline and price before any work starts.",
  },
  {
    name: "Design",
    summary: "We show you how it will look and work before we build it.",
    detail:
      "Structure first, then visuals. You review real screens and give feedback while changes are still quick to make.",
  },
  {
    name: "Build",
    summary: "We build in stages, and you see progress as it happens.",
    detail:
      "You get a private link to follow along. Everything is tested on real phones and slow connections before launch.",
  },
  {
    name: "Grow",
    summary: "After launch we measure, report and keep improving.",
    detail:
      "We track what matters, share plain reports and suggest what to do next. Many clients stay with us for marketing and support.",
  },
];

export type Package = {
  name: string;
  forWho: string;
  price?: string; // e.g. "From PKR 00,000". Leave out to show "Priced per project".
  includes: string[];
  services: string[]; // preselected on the contact form
  featured?: boolean;
};

export const packages: Package[] = [
  {
    name: "Launch",
    forWho: "For a new business that needs to look professional from day one.",
    includes: [
      "Logo and basic brand kit",
      "Website of up to five page types",
      "Mobile-friendly, fast and editable",
      "Search and analytics basics set up",
    ],
    services: ["branding-logo", "website-design-development"],
  },
  {
    name: "Grow",
    forWho: "For a business with customers that wants a steady flow of new ones.",
    includes: [
      "Website or online store, designed and built",
      "SEO, with a monthly report",
      "Social media management",
      "Hosting and maintenance",
    ],
    services: [
      "website-design-development",
      "seo",
      "social-media-management",
      "maintenance-hosting",
    ],
    featured: true,
  },
  {
    name: "Scale",
    forWho: "For a team that wants one partner across product, brand and marketing.",
    includes: [
      "Custom web app or advanced store",
      "Full brand and UI/UX design",
      "Paid ads, SEO, content and email",
      "A dedicated project lead",
    ],
    services: ["web-apps", "ui-ux-design", "paid-ads", "seo", "content-marketing"],
  },
];

export const faqs = [
  {
    q: "How much will my project cost?",
    a: "It depends on what you need, so every project gets its own quote. Tell us what you're building and we'll send a written scope and price. There is no charge for the quote.",
  },
  {
    q: "How long does a website take?",
    a: "A simple business website usually takes a few weeks. Stores and web apps take longer. Your quote includes a timeline, and we tell you early if anything changes.",
  },
  {
    q: "Do you work with businesses outside Pakistan?",
    a: "Yes. We're based in Pakistan and work with clients remotely over calls, email and WhatsApp.",
  },
  {
    q: "Can I update the website myself?",
    a: "Yes. We build with a content editor and show your team how to use it. You won't need a developer to change text, photos or products.",
  },
  {
    q: "Who owns the website and the designs?",
    a: "You do. Once the project is paid for, the design files, code, domain and accounts are yours.",
  },
  {
    q: "Can I hire you for one service only?",
    a: "Yes. Many clients start with a single service, such as a logo or an SEO audit, and add more later.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Our maintenance and hosting plans cover updates, backups and small changes, and our marketing services run month to month.",
  },
];
