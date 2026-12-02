export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date
  dateLabel: string;
  topic: string;
  services: string[]; // related service slugs, linked from the article
  sections: { heading?: string; paragraphs: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "what-decides-website-cost-in-pakistan",
    title: "What decides the cost of a business website in Pakistan",
    excerpt:
      "Quotes for the same website can differ by ten times. Here is what you are actually paying for, and how to compare offers fairly.",
    date: "2026-11-24",
    dateLabel: "24 November 2026",
    topic: "Web",
    services: ["website-design-development", "ecommerce", "maintenance-hosting"],
    sections: [
      {
        paragraphs: [
          "Ask five agencies to quote for a business website and you will get five very different numbers. That isn't because some of them are dishonest. It's because the word website covers everything from a one-page template to a custom store with payments and inventory.",
          "Before comparing prices, it helps to know what moves the number up or down.",
        ],
      },
      {
        heading: "Template or custom design",
        paragraphs: [
          "A template is a ready-made design with your logo and text dropped in. It is quick and cheap, and for a brand-new business it can be the right choice. A custom design is drawn around your content and your customers, which takes more time and costs more, but it won't look like a hundred other sites.",
        ],
      },
      {
        heading: "How many kinds of page",
        paragraphs: [
          "The number of pages matters less than the number of different layouts. Fifty blog posts share one layout. A home page, a service page, a pricing page and a booking page are four separate pieces of design and build work.",
        ],
      },
      {
        heading: "What the site has to do",
        paragraphs: [
          "Showing information is simple. Taking payments, booking appointments, managing stock or logging customers in is software, and software takes longer to build and test. Be clear about which features you need on day one and which can wait.",
        ],
      },
      {
        heading: "Who writes the content",
        paragraphs: [
          "Many projects stall because nobody has written the text or taken the photos. If the agency is writing your copy and arranging photography, that is real work and belongs in the quote. If you are supplying it, agree a deadline.",
        ],
      },
      {
        heading: "What happens after launch",
        paragraphs: [
          "Hosting, backups, updates and small changes cost something every month. Ask what is included and what a change will cost later. The cheapest quote often leaves this part out.",
          "When you compare offers, put them side by side on these five points. The differences in price usually explain themselves.",
        ],
      },
    ],
  },
  {
    slug: "checklist-before-hiring-a-digital-agency",
    title: "A founder's checklist before hiring a digital agency",
    excerpt:
      "Seven questions to ask before you sign, so you know exactly what you are getting, when you will get it, and who owns the work afterwards.",
    date: "2026-11-10",
    dateLabel: "10 November 2026",
    topic: "Founders",
    services: ["website-design-development", "branding-logo", "seo"],
    sections: [
      {
        paragraphs: [
          "Hiring an agency is one of the first big spending decisions a founder makes. A short conversation before you sign can save months of frustration. These are the questions worth asking.",
        ],
      },
      {
        heading: "What exactly is included?",
        paragraphs: [
          "Ask for the scope in writing: which pages, which features, how many rounds of changes. Anything not on the list should have a price or a process attached to it.",
        ],
      },
      {
        heading: "Who will I be talking to?",
        paragraphs: [
          "You should know the name of the person running your project and how to reach them. Find out how often you will get updates and in what form.",
        ],
      },
      {
        heading: "Who owns the work?",
        paragraphs: [
          "Your domain, your hosting account, your ad accounts and your design files should be in your name. If the relationship ends, you should be able to take everything with you.",
        ],
      },
      {
        heading: "How will we know it worked?",
        paragraphs: [
          "Agree what success looks like before work begins. For a website that might be enquiries per month. For ads it should be leads or sales, not likes or impressions.",
        ],
      },
      {
        heading: "What do you need from me?",
        paragraphs: [
          "Good agencies will ask you for content, access and feedback, with dates. If they ask for nothing, expect delays later.",
        ],
      },
      {
        heading: "What happens after launch?",
        paragraphs: [
          "Launch is the start. Ask about support, training and what ongoing help costs.",
          "If an agency answers these clearly, you are probably in good hands. If the answers are vague, keep looking.",
        ],
      },
    ],
  },
  {
    slug: "seo-or-paid-ads-where-to-start",
    title: "SEO or paid ads: where should a new business start?",
    excerpt:
      "Both bring customers from search. They differ in how fast they work, what they cost and how long the results last.",
    date: "2026-10-27",
    dateLabel: "27 October 2026",
    topic: "Marketing",
    services: ["seo", "paid-ads", "content-marketing"],
    sections: [
      {
        paragraphs: [
          "Founders often ask whether to spend their first marketing budget on SEO or on ads. The honest answer is that they do different jobs, and the right order depends on how soon you need customers.",
        ],
      },
      {
        heading: "Ads are fast and stop when you stop",
        paragraphs: [
          "A well-built campaign can bring enquiries within days. You pay for every click, and the moment you pause the budget the traffic ends. Ads are also the quickest way to learn which messages and offers your customers respond to.",
        ],
      },
      {
        heading: "SEO is slow and keeps paying",
        paragraphs: [
          "Ranking on Google takes months of steady work on your site and content. Once you rank, visitors arrive without a cost per click, and the pages keep working for years.",
        ],
      },
      {
        heading: "A sensible order",
        paragraphs: [
          "If you need sales now, start with a small, tightly tracked ad campaign. Use what you learn about your customers to decide which pages and topics to build for SEO.",
          "If you can wait, or your customers research carefully before buying, put SEO first and add ads when you want to speed things up.",
          "Either way, make sure your website can convert a visitor into an enquiry before paying to bring more of them in.",
        ],
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}
