export type Tone = "blue" | "sky" | "green";
export type QA = { q: string; a: string };
export type Section = { heading: string; body: string };

export type Service = {
  slug: string;
  name: string;
  h1: string;
  summary: string;
  detail: string;
  deliverables: string[];
  goodFor: string;
  sections: Section[];
  faqs: QA[];
  keyword: string;
  seoTitle: string;
  metaDescription: string;
};

export type Category = {
  slug: string;
  name: string;
  tone: Tone;
  h1: string;
  blurb: string;
  intro: string;
  sections: Section[];
  keyword: string;
  seoTitle: string;
  metaDescription: string;
  services: Service[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  category: string;
  /** Shape of the card on the home page: "wide" for a 16:9 video or image, "tall" for 9:16. */
  cardShape: string;
  services: string[];
  summary: string;
  challenge: string;
  approach: string[];
  outcome: string;
};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  /** Publish date, YYYY-MM-DD. */
  date: string;
  topic: string;
  /** Related service slugs. */
  services: string[];
  /** The article text. Blank lines separate paragraphs; see RichText for the simple formatting rules. */
  body: string;
  /** Drafts are saved but not shown on the site. */
  published: boolean;
  /** Optional overrides for search engines. Empty means use the title and excerpt. */
  seoTitle: string;
  metaDescription: string;
};

export type Package = {
  name: string;
  forWho: string;
  price: string;
  includes: string[];
  services: string[];
  featured: boolean;
};

export type Brand = { name: string; logo: string; showName: boolean };

export type Testimonial = { quote: string; name: string; role: string; photo: string };

export type Step = { name: string; summary: string; detail: string };

/** A person shown on the Team page. `photo` and `linkedin` are optional. */
export type TeamMember = { name: string; role: string; photo: string; bio: string; linkedin: string };

export type Site = {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  url: string;
  email: string;
  phone: string;
  whatsapp: string;
  location: string;
  year: number;
  socials: { label: string; href: string }[];
};

export type PageBasic = {
  seoTitle: string;
  metaDescription: string;
  heading: string;
  lead: string;
};

export type LegalPage = PageBasic & {
  updated: string;
  sections: { heading: string; body: string[] }[];
};

export type Pages = {
  home: {
    seoTitle: string;
    metaDescription: string;
    badge: string;
    marquee: string;
    heroLines: string[];
    heading: string;
    intro: string;
    promises: string[];
    statementLines: string[];
    statementHighlight: string;
    servicesHeading: string;
    servicesIntro: string;
    workHeading: string;
    workIntro: string;
    brandsLabel: string;
    whyHeading: string;
    whyLead: string;
    whyIntro: string;
    stats: { value: string; label: string }[];
    reasons: { title: string; text: string }[];
    showcaseLines: string[];
    showcaseText: string;
    processHeading: string;
    processIntro: string;
    quoteHeading: string;
    quoteIntro: string;
    quoteSteps: string[];
    packagesHeading: string;
    blogHeading: string;
    testimonialsIntro: string;
    faqHeading: string;
    faqIntro: string;
  };
  about: PageBasic & {
    storyHeading: string;
    story: string[];
    beliefsHeading: string;
    beliefs: { title: string; text: string }[];
  };
  services: PageBasic;
  work: PageBasic & { notice: string };
  process: PageBasic;
  pricing: PageBasic & { note: string };
  blog: PageBasic;
  contact: PageBasic;
  team: PageBasic & {
    /** The giant sentence on the green band, one short line per entry. */
    statementLines: string[];
    statementText: string;
    points: { title: string; text: string }[];
    groupsHeading: string;
    groupsIntro: string;
  };
  careers: PageBasic & { bodyHeading: string; body: string };
  faq: PageBasic;
  privacy: LegalPage;
  terms: LegalPage;
  cta: { title: string; text: string; footerTitle: string; footerText: string };
};

export type Data = {
  site: Site;
  categories: Category[];
  caseStudies: CaseStudy[];
  posts: Post[];
  packages: Package[];
  faqs: QA[];
  process: Step[];
  testimonials: Testimonial[];
  brands: Brand[];
  team: TeamMember[];
  pages: Pages;
  /** Uploaded files by the name of the spot they fill, with the address each is shown from. */
  media: Record<string, { type: "image" | "video"; url: string }>;
};

export type SectionKey = Exclude<keyof Data, "media">;

export type Enquiry = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  services: string;
  message: string;
  read: boolean;
};
