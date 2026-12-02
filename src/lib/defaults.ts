// Starting content for the site. The live site reads from the database; these
// values are used for any section that has not been edited in the admin yet.
import { categories as seedCategories } from "./services";
import { categorySeo, serviceSeo } from "./seo";
import { extraServices, serviceOrder } from "./services-extra";
import { caseStudies as seedWork, sampleNotice } from "./work";
import { posts as seedPosts } from "./posts";
import { faqs, packages as seedPackages, processSteps } from "./content";
import { site } from "./site";
import type { Data, Section, Service } from "./types";

type Defaults = Omit<Data, "media">;

// Extra page-specific content for each service page.
const serviceSections: Record<string, Section[]> = {
  "website-design-development": [
    {
      heading: "Why your website matters more than your social pages",
      body: "Social media pages are rented space: the platform decides who sees your posts and can change the rules at any time. A website is the one place online that you own. It shows up when people search for what you sell, it answers questions at any hour, and it gives customers a reason to trust a business they have not dealt with before.",
    },
    {
      heading: "What makes a business website work",
      body: "A website works when a visitor can tell within a few seconds what you do, who it is for and what to do next. That takes clear writing, a fast page, a layout that reads well on a phone and one obvious way to get in touch. Design choices follow from those four things, not the other way round.",
    },
  ],
  ecommerce: [
    {
      heading: "Selling online in Pakistan",
      body: "Online shoppers in Pakistan expect cash on delivery, clear delivery charges and a way to reach the seller on WhatsApp. A store that hides any of these loses orders at checkout. We build those expectations into the store from the first day, along with the order and courier steps your team will follow.",
    },
    {
      heading: "From social media orders to a real store",
      body: "Taking orders through direct messages works until volume grows. Then messages get missed, stock goes out of sync and customers wait for replies. A store gives every product a page, takes the order without a conversation and keeps a record you can use for repeat sales.",
    },
  ],
  "web-apps": [
    {
      heading: "When a web app is the right choice",
      body: "A custom web app makes sense when your process is specific to your business and no existing product fits it, or when you are building the product itself. If an off-the-shelf tool does the job, we will tell you, because it will be cheaper than building one.",
    },
    {
      heading: "How we keep custom software on budget",
      body: "Software projects go over budget when everything is built before anyone uses it. We agree the smallest useful version, build it in short releases you can try, and decide the next step based on what real users do. You see working software early and control the spend at every stage.",
    },
  ],
  "maintenance-hosting": [
    {
      heading: "What happens to a website nobody maintains",
      body: "Websites run on software that needs regular updates. Left alone, a site slows down, forms stop sending, and security holes go unpatched until the site is hacked or goes offline. Most owners find out from a customer. Regular maintenance prevents this for a small monthly cost.",
    },
    {
      heading: "Hosting that suits your visitors",
      body: "Where and how a site is hosted affects how fast it loads for your customers. We choose hosting to suit your traffic and audience, set up backups and monitoring, and move your existing site across without downtime.",
    },
  ],
  "branding-logo": [
    {
      heading: "Why branding matters for a new business",
      body: "Customers judge a new business by how it looks before they know anything else about it. A consistent brand makes a small company look established, makes its marketing recognisable and lets it charge what its work is worth.",
    },
    {
      heading: "How we design a brand",
      body: "We start with questions about your customers, competitors and what you want to be known for. From that we develop a small number of directions, refine one with you, and build it into a full identity with rules that keep it consistent as your team grows.",
    },
  ],
  "ui-ux-design": [
    {
      heading: "Why good interface design pays for itself",
      body: "Every confusing screen costs you users. People who cannot work out how to sign up, find a product or finish a payment leave and rarely come back. Fixing the design is usually far cheaper than paying for more traffic to a product that loses people.",
    },
    {
      heading: "Design that developers can build",
      body: "A design is only useful if it can be built as drawn. We design with real content, cover the awkward states such as errors and empty screens, and hand over a design system with components and spacing rules so development is faster and the result matches the design.",
    },
  ],
  "graphic-design": [
    {
      heading: "Consistent design builds recognition",
      body: "When every post, flyer and brochure follows the same colours, type and style, customers start to recognise your business before they read a word. Inconsistent design does the opposite and makes even a good company look disorganised.",
    },
    {
      heading: "Design for where it will be seen",
      body: "A design that works on a billboard fails as an Instagram story. We size and compose each piece for the place it will appear, and supply the right file formats for print and for each platform.",
    },
  ],
  "video-motion": [
    {
      heading: "Why short video works",
      body: "Video is how most people now discover products on social media, and the first three seconds decide whether they keep watching. A short, clear video can explain a product faster than any amount of text.",
    },
    {
      heading: "Made for silent viewing",
      body: "Most social video is watched with the sound off. We write and edit so the message works without audio, with captions, on-screen text and motion graphics carrying the story.",
    },
  ],
  seo: [
    {
      heading: "What SEO is and why it matters",
      body: "SEO, or search engine optimisation, is the work of making a website appear higher in Google when people search for what you offer. It matters because people searching already want the product or service. Ranking for those searches brings enquiries without paying for each click.",
    },
    {
      heading: "How we approach SEO",
      body: "We begin with an audit to find what is holding the site back, then fix technical problems, improve the pages that can rank soonest and plan content around what your customers search for. Each month you get a report showing rankings, traffic and enquiries, and what we will do next.",
    },
    {
      heading: "Local SEO for businesses in Pakistan",
      body: "If you serve customers in a particular city, appearing in Google Maps and local results matters as much as your website. We set up and improve your Google Business Profile, keep your name, address and phone number consistent across the web and help you collect genuine reviews.",
    },
  ],
  "paid-ads": [
    {
      heading: "How paid advertising works",
      body: "With paid ads you pay each time someone clicks or sees your advert. Google Ads shows your business to people searching for a product or service. Meta ads show it to people on Facebook and Instagram chosen by location, age and interest. Both can be switched on quickly and measured precisely.",
    },
    {
      heading: "Why tracking comes first",
      body: "Without tracking, you cannot tell which ads lead to sales. Before spending anything we set up conversion tracking so every call, form and purchase is tied to the campaign that produced it. Budget decisions are then based on results rather than guesses.",
    },
  ],
  "social-media-management": [
    {
      heading: "Why consistency beats going viral",
      body: "Businesses grow on social media by showing up regularly with useful, recognisable content, not by one lucky post. A planned calendar keeps you visible, builds familiarity and gives customers a reason to follow.",
    },
    {
      heading: "What we handle for you",
      body: "We plan the month, design and write each post, publish at the right times and reply to comments and messages. You approve the plan once a month, and you get a short report on what worked.",
    },
  ],
  "content-marketing": [
    {
      heading: "Content that answers real questions",
      body: "Before they buy, customers search for answers: what something costs, how it works, which option suits them. A business that answers those questions well earns their trust and their visit. We find the questions your customers ask and write the clearest answer to each.",
    },
    {
      heading: "Content keeps working",
      body: "An advert stops the day you stop paying. A good article can bring visitors for years. Content marketing is slower to start than advertising, and it builds an asset your business owns.",
    },
  ],
  "email-marketing": [
    {
      heading: "Your list is an audience you own",
      body: "Social platforms decide how many followers see each post. An email reaches the inbox of everyone who asked to hear from you. For repeat sales, a customer email list is one of the most valuable things a business can build.",
    },
    {
      heading: "Automation does the remembering",
      body: "Once set up, automated emails welcome new subscribers, remind shoppers about a cart they left and check in with customers who have gone quiet. They run in the background and bring in sales without extra work.",
    },
  ],
};

const categorySections: Record<string, Section[]> = {
  web: [
    {
      heading: "Web and software development for businesses in Pakistan",
      body: "Whether you need a first website, an online store, a mobile app or the software that runs your shop, the goal is the same: something fast, clear and easy for your team to run. We plan each build around the people who will use it and hand over a system you fully own.",
    },
  ],
  design: [
    {
      heading: "Design that makes a young business look established",
      body: "Brand, interface, graphics and video are designed by the same team to the same rules, so a customer sees one consistent company on your website, your packaging and your social pages.",
    },
  ],
  "digital-marketing": [
    {
      heading: "Marketing measured in customers",
      body: "Likes and impressions do not pay salaries. We choose the channels that suit your business, track every enquiry back to its source and report in the numbers that matter: leads, sales and what each one cost.",
    },
  ],
};

/** Adds the newer services to a category and puts the list in its intended order. */
function withExtras(category: string, services: Service[]): Service[] {
  const all = [...services, ...(extraServices[category] ?? [])];
  const order = serviceOrder[category];
  if (!order) return all;
  const rank = (slug: string) => {
    const i = order.indexOf(slug);
    return i === -1 ? order.length : i;
  };
  return all
    .map((service, index) => ({ service, index }))
    .sort((a, b) => rank(a.service.slug) - rank(b.service.slug) || a.index - b.index)
    .map((entry) => entry.service);
}

export const defaults: Defaults = {
  site: { ...site, socials: [...site.socials] },

  categories: seedCategories.map((c) => ({
    slug: c.slug,
    name: c.name,
    tone: c.tone,
    h1: categorySeo[c.slug].h1,
    blurb: c.blurb,
    intro: c.intro,
    sections: categorySections[c.slug] ?? [],
    keyword: categorySeo[c.slug].keyword,
    seoTitle: categorySeo[c.slug].title,
    metaDescription: categorySeo[c.slug].description,
    services: withExtras(
      c.slug,
      c.services.map((s) => ({
        slug: s.slug,
        name: s.name,
        h1: serviceSeo[s.slug].h1,
        summary: s.summary,
        detail: s.detail,
        deliverables: s.deliverables,
        goodFor: s.goodFor,
        sections: serviceSections[s.slug] ?? [],
        faqs: serviceSeo[s.slug].faqs,
        keyword: serviceSeo[s.slug].keyword,
        seoTitle: serviceSeo[s.slug].title,
        metaDescription: serviceSeo[s.slug].description,
      })),
    ),
  })),

  // Card shapes match the videos in public/videos/work (1 wide, 2 to 4 tall, 5 and 6 wide).
  caseStudies: seedWork.map((w, i) => ({
    ...w,
    cardShape: ["wide", "tall", "tall", "tall", "wide", "wide"][i] ?? (i % 2 === 0 ? "wide" : "tall"),
  })),

  posts: seedPosts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    date: p.date,
    topic: p.topic,
    services: p.services,
    body: p.sections
      .map((s) => [s.heading ? `## ${s.heading}` : "", ...s.paragraphs].filter(Boolean).join("\n\n"))
      .join("\n\n"),
    published: true,
    seoTitle: "",
    metaDescription: "",
  })),

  packages: seedPackages.map((p) => ({
    name: p.name,
    forWho: p.forWho,
    price: p.price ?? "",
    includes: p.includes,
    services: p.services,
    featured: p.featured ?? false,
  })),

  faqs,
  process: processSteps,
  // Real client quotes only. The section stays hidden until one is added in the admin.
  testimonials: [],
  // The moving strip under the About section. These are platforms and tools,
  // shown as plain names. Replace them with real client logos once you have
  // clients who agree to be shown, and change the label to match.
  brands: [
    { name: "WordPress", logo: "/images/brands/wordpress.svg", showName: true },
    { name: "Shopify", logo: "/images/brands/shopify.svg", showName: true },
    { name: "WooCommerce", logo: "/images/brands/woocommerce.svg", showName: false },
    { name: "Next.js", logo: "/images/brands/nextjs.svg", showName: true },
    { name: "Figma", logo: "/images/brands/figma.svg", showName: true },
    { name: "Google Ads", logo: "/images/brands/google-ads.svg", showName: true },
    { name: "Meta Ads", logo: "/images/brands/meta.svg", showName: true },
    { name: "Google Analytics", logo: "/images/brands/google-analytics.svg", showName: true },
  ],

  // Real people only. The Team page shows them once they are added in the admin.
  team: [],

  pages: {
    home: {
      seoTitle: "Web, Apps, Design & Marketing Agency in Pakistan | PikoNox",
      metaDescription:
        "PikoNox is a digital agency in Pakistan for websites, mobile apps, POS and business software, branding, design, SEO and digital marketing. Free quote.",
      badge: "A digital agency from Pakistan",
      marquee: "Focused on founders. Built for growth.",
      heroLines: ["We build", "founder-led", "brands"],
      heading: "We build, brand and grow founder-led businesses.",
      intro:
        "PikoNox is a digital agency in Pakistan. One team for websites, apps and software, design and digital marketing, so everything your business does online pulls in the same direction.",
      promises: [
        "Written quote before work starts",
        "You own everything we make",
        "One team, start to finish",
      ],
      statementLines: ["One team for your", "website, your brand", "and your marketing"],
      statementHighlight: "planned together",
      servicesHeading: "Everything a growing business needs online.",
      servicesIntro:
        "Hire us for a single service or the whole thing. Every service has its own page with what you get and how it works.",
      workHeading: "Every project starts from a blank page.",
      workIntro: "Design built around your customers, so it brings in enquiries and sales.",
      brandsLabel: "Platforms and tools we work with",
      whyHeading: "Built around the founder.",
      whyLead: "One team",
      whyIntro:
        "that plans your website, your brand and your marketing together, so every part of your business online pulls in the same direction.",
      // Use real figures only. Replace these with project or client counts when you have them.
      stats: [
        { value: "3", label: "Disciplines under one roof" },
        { value: "23", label: "Services, hired one by one or together" },
        { value: "4", label: "Clear stages in every project" },
        { value: "1", label: "Team that knows your whole business" },
      ],
      reasons: [
        {
          title: "You talk to the people doing the work",
          text: "No account managers passing messages along. The person who designs or builds your project is the person you speak to.",
        },
        {
          title: "A written price before we start",
          text: "You get the scope, the timeline and the cost in writing. If something changes, we agree it with you before it costs anything.",
        },
        {
          title: "Your brand, site and marketing in step",
          text: "The same team plans all three, so your ads match your website and your website matches your brand.",
        },
        {
          title: "Everything stays yours",
          text: "Domains, accounts, code and design files are in your name from day one. You can take them anywhere.",
        },
      ],
      showcaseLines: ["{Built}", "to grow"],
      showcaseText:
        "Growing a business online takes a plan. We take yours (a) seriously and (b) one clear step at a time.",
      processHeading: "How a project runs",
      processIntro:
        "Four stages, the same for a logo or a full platform. You always know where things stand and what happens next.",
      quoteHeading: "Build your quote in a minute.",
      quoteIntro:
        "Tick what you need and send it over. No sales call required to find out what something costs.",
      quoteSteps: [
        "Pick the services you need, or just describe the problem.",
        "We ask a few questions about your business and customers.",
        "You get a written scope, timeline and price. The quote is free.",
      ],
      packagesHeading: "Packages for every stage.",
      blogHeading: "Advice for founders",
      testimonialsIntro: "Based in Pakistan, working with founders wherever they are.",
      faqHeading: "Common questions",
      faqIntro: "What founders usually ask before starting a project.",
    },
    about: {
      seoTitle: "About PikoNox, a Digital Agency in Pakistan",
      metaDescription:
        "PikoNox is a digital agency in Pakistan built around founders. One team for web and software, branding and digital marketing. Learn what we believe.",
      heading: "Empowering founders. Building Pakistan's digital future.",
      lead: "PikoNox is a digital agency from Pakistan. We help people with a business idea turn it into something customers can find, trust and buy from.",
      storyHeading: "Why we exist",
      story: [
        "Pakistan has no shortage of people with good business ideas. What many of them lack is a team that can take the idea online properly: a website that works, a brand that looks serious and marketing that brings in customers.",
        "Founders usually end up hiring a developer here, a designer there and a marketer somewhere else, then spend their own time holding it all together. PikoNox puts those skills in one team so you can spend your time on the business.",
        "The crescent and star in our logo are there on purpose. We want the businesses we work with to be part of how Pakistan grows online.",
      ],
      beliefsHeading: "What we believe",
      beliefs: [
        {
          title: "Founders first",
          text: "We work with the person whose business it is. Decisions are explained in plain language, and you never need a technical background to follow along.",
        },
        {
          title: "One team, one plan",
          text: "Your website, your brand and your marketing affect each other. Having them planned by the same people saves money and avoids mixed messages.",
        },
        {
          title: "Clear prices, clear scope",
          text: "You get a written scope and price before work starts. If something changes, we talk about it before it costs you anything.",
        },
        {
          title: "You own everything",
          text: "Domains, accounts, code and design files are in your name. We earn the next project by doing good work, not by holding your assets.",
        },
      ],
    },
    services: {
      seoTitle: "Web, Software, Design & Marketing Services",
      metaDescription:
        "All PikoNox services in one place: websites, e-commerce, mobile apps, POS and ERP software, branding, UI/UX, SEO, ads, social media and more.",
      heading: "Services",
      lead: "Three disciplines under one roof, from a first website to the software that runs your shop. Pick a single service or combine them into one project with one team.",
    },
    work: {
      seoTitle: "Our Work: Web, Design & Marketing Projects",
      metaDescription:
        "Web development, branding and digital marketing projects by PikoNox. Filter by service to see work close to what your business needs.",
      heading: "Work",
      lead: "Projects across web, design and marketing. Filter by service to find work close to what you need.",
      notice: sampleNotice,
    },
    process: {
      seoTitle: "Our Process: How a Project Runs",
      metaDescription:
        "How a PikoNox project runs in four stages, from the first conversation and written quote to design, build, launch and growth.",
      heading: "How we work",
      lead: "Every project follows the same four stages, whether it's a logo or a full platform. You always know where things stand and what comes next.",
    },
    pricing: {
      seoTitle: "Website & Digital Marketing Packages in Pakistan",
      metaDescription:
        "Website, branding and digital marketing packages in Pakistan for new, growing and scaling businesses. Written scope and price before work starts.",
      heading: "Pricing and packages",
      lead: "Three starting points for three stages of business. Every package is adjusted to what you need, and you get the price in writing before any work starts.",
      note: "Need something that isn't listed, or only one service? Tell us what you have in mind and we'll quote for exactly that.",
    },
    blog: {
      seoTitle: "Blog: Website, Branding & Marketing Advice",
      metaDescription:
        "Plain-language advice for founders in Pakistan on website costs, hiring an agency, SEO, paid ads and growing a business online.",
      heading: "Blog",
      lead: "Plain-language advice for founders on websites, branding and marketing.",
    },
    contact: {
      seoTitle: "Get a Free Quote",
      metaDescription:
        "Tell PikoNox about your website, app, software, branding or marketing project and get a written plan, timeline and price. The quote is free.",
      heading: "Get a quote",
      lead: "Tell us what you're building. We'll reply with a written plan, a timeline and a price. The quote is free.",
    },
    team: {
      seoTitle: "Our Team",
      metaDescription:
        "Meet the PikoNox team: the developers, designers and marketers in Pakistan who plan, build and grow your project, and who you speak to directly.",
      heading: "Team",
      lead: "The people who plan, design, build and market your project. You speak to them directly, not to an account manager.",
      statementLines: ["You talk to", "the people", "doing the work"],
      statementText:
        "No account managers passing messages along. The person who designs or builds your project is the person you speak to.",
      points: [
        {
          title: "One plan for everything",
          text: "The same team plans your website, your brand and your marketing, so each part supports the others.",
        },
        {
          title: "A written price first",
          text: "You get the scope, the timeline and the cost in writing before any work starts.",
        },
        {
          title: "Everything stays yours",
          text: "Domains, accounts, code and design files are in your name from day one.",
        },
      ],
      groupsHeading: "One team, three disciplines",
      groupsIntro:
        "Whichever service you start with, the same people plan your website, your brand and your marketing together.",
    },
    careers: {
      seoTitle: "Careers at PikoNox",
      metaDescription:
        "Work with PikoNox. We are always glad to hear from developers, designers and digital marketers in Pakistan. Send us your portfolio.",
      heading: "Careers",
      lead: "We don't have open roles listed right now, but we're always glad to hear from good developers, designers and marketers.",
      bodyHeading: "Introduce yourself",
      body: "Send us a short note about what you do, with a link to your portfolio, GitHub or past campaigns. If there's a fit, now or later, we'll get in touch.",
    },
    faq: {
      seoTitle: "FAQ: Cost, Timelines, Ownership & Support",
      metaDescription:
        "Answers to common questions about working with PikoNox: what a project costs, how long it takes, who owns the work and what support you get.",
      heading: "Questions, answered",
      lead: "What founders usually ask before starting a project with us.",
    },
    privacy: {
      seoTitle: "Privacy Policy",
      metaDescription:
        "How PikoNox Solutions collects, uses and protects your information when you use this website or request a quote.",
      heading: "Privacy Policy",
      lead: "",
      updated: "1 December 2026",
      sections: [
        {
          heading: "What this covers",
          body: [
            "This policy explains what information PikoNox Solutions collects through this website and how we use it.",
          ],
        },
        {
          heading: "Information you give us",
          body: [
            "When you contact us or request a quote, we receive the details you send, such as your name, email address, phone number, business name and information about your project.",
            "We use this to reply to you, prepare a quote and, if you become a client, deliver the work.",
          ],
        },
        {
          heading: "Information collected automatically",
          body: [
            "Like most websites, ours may record basic technical information such as your browser type, pages visited and approximate location, to help us understand how the site is used and to improve it.",
          ],
        },
        {
          heading: "Sharing",
          body: [
            "We do not sell your information. We share it only with service providers who help us run our business, such as email and hosting providers, and only as far as they need it to do that job, or when the law requires it.",
          ],
        },
        {
          heading: "Keeping and deleting your information",
          body: [
            "We keep enquiry details for as long as needed to respond and to maintain business records. You can ask us to correct or delete your information at any time.",
          ],
        },
        {
          heading: "Contact",
          body: ["Questions about this policy can be sent to the email address on our contact page."],
        },
      ],
    },
    terms: {
      seoTitle: "Terms",
      metaDescription:
        "The terms that apply to using the PikoNox website, including our content, quotes and links to other sites.",
      heading: "Terms",
      lead: "",
      updated: "1 December 2026",
      sections: [
        {
          heading: "Using this website",
          body: [
            "This website is run by PikoNox Solutions. By using it you agree to these terms. If you don't agree, please don't use the site.",
          ],
        },
        {
          heading: "Our content",
          body: [
            "The text, designs and graphics on this site belong to us or are used with permission. You're welcome to share links to our pages. Please don't copy or republish our content without asking.",
          ],
        },
        {
          heading: "Quotes and projects",
          body: [
            "Information on this site describes our services in general terms and is not an offer. Each project is covered by its own written proposal or agreement, which sets out the scope, price, timeline and ownership of the work.",
          ],
        },
        {
          heading: "Accuracy",
          body: [
            "We try to keep this site accurate and up to date, but we can't guarantee it is free of errors. Articles on our blog are general guidance and not professional advice for your specific situation.",
          ],
        },
        {
          heading: "Links to other sites",
          body: [
            "Our site may link to websites we don't control. We aren't responsible for their content or practices.",
          ],
        },
        {
          heading: "Changes and contact",
          body: [
            "We may update these terms from time to time. The date at the top shows the latest version. Questions can be sent to the email address on our contact page.",
          ],
        },
      ],
    },
    cta: {
      title: "Tell us what you're building.",
      text: "Share a few details and we'll come back with a clear plan, a timeline and a price.",
      footerTitle: "Let's talk about your project.",
      footerText: "Send a message any time. We reply to every enquiry.",
    },
  },
};
