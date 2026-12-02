// Search targeting for every service and category page.
// `title` is the <title> (keep under ~50 characters; " | PikoNox" is appended).
// `h1` is the visible page heading. `keyword` is the main phrase the page targets.
// Keywords were chosen from how Pakistani buyers phrase searches; they have not
// been checked against search-volume data yet (needs Search Console or a keyword tool).

type PageSeo = {
  keyword: string;
  title: string;
  h1: string;
  description: string;
  faqs: { q: string; a: string }[];
};

export const categorySeo: Record<string, Omit<PageSeo, "faqs">> = {
  web: {
    keyword: "web and software development company in Pakistan",
    title: "Web & Software Development in Pakistan",
    h1: "Web and software development services",
    description:
      "Web and software development company in Pakistan: business websites, online stores, mobile apps, POS, ERP and AI automation. Get a written quote.",
  },
  design: {
    keyword: "branding and design agency in Pakistan",
    title: "Branding & Design Agency in Pakistan",
    h1: "Branding and design services",
    description:
      "Design agency in Pakistan for logo and branding, UI/UX, graphic and social media design, packaging, pitch decks and video. One consistent brand.",
  },
  "digital-marketing": {
    keyword: "digital marketing services in Pakistan",
    title: "Digital Marketing Services in Pakistan",
    h1: "Digital marketing services",
    description:
      "Digital marketing agency in Pakistan for SEO, local SEO, Google and Meta ads, social media, WhatsApp, influencer, content and email marketing.",
  },
};

export const serviceSeo: Record<string, PageSeo> = {
  "website-design-development": {
    keyword: "website design and development in Pakistan",
    title: "Website Design & Development in Pakistan",
    h1: "Website design and development",
    description:
      "Custom website design and development in Pakistan. Fast, mobile-friendly business websites you can edit yourself, with SEO basics built in. Free quote.",
    faqs: [
      {
        q: "How much does a business website cost in Pakistan?",
        a: "The price depends on whether the design is custom or template-based, how many different page layouts are needed, and what the site has to do, such as bookings or payments. We send a written quote with a fixed scope after a short call, so you know the full cost before work starts.",
      },
      {
        q: "How long does it take to build a website?",
        a: "A typical business website with five or six page types takes a few weeks from the first call to launch. The usual cause of delay is content, so we agree early who is writing the text and supplying photos.",
      },
      {
        q: "Will my website work on mobile phones?",
        a: "Yes. Most visitors in Pakistan browse on a phone, often on a slow connection, so we design for small screens first and test every page on real devices before launch.",
      },
    ],
  },
  ecommerce: {
    keyword: "e-commerce website development in Pakistan",
    title: "E-commerce Website Development in Pakistan",
    h1: "E-commerce website development",
    description:
      "E-commerce website development in Pakistan. Online stores with cash on delivery, payment and courier setup, built so your team can manage orders easily.",
    faqs: [
      {
        q: "Can my online store accept cash on delivery?",
        a: "Yes. Cash on delivery is the most common way to pay online in Pakistan, so we set it up alongside card and wallet payments and plan how orders are handed to your courier.",
      },
      {
        q: "Which platform is best for an online store in Pakistan?",
        a: "It depends on your catalogue and budget. Hosted platforms such as Shopify are quick to launch and easy to run. WooCommerce gives more control at a lower monthly cost. A custom build suits stores with unusual requirements. We recommend one after seeing your products and order volume.",
      },
      {
        q: "Can you move my shop from Instagram or Facebook to a website?",
        a: "Yes. We import your products, set up ordering and delivery, and connect the store to your social pages so existing followers can buy without sending a message.",
      },
    ],
  },
  "web-apps": {
    keyword: "custom web application development in Pakistan",
    title: "Custom Web App Development in Pakistan",
    h1: "Custom web app development",
    description:
      "Custom web application development in Pakistan. Portals, dashboards and internal tools built in small releases, with full source code ownership.",
    faqs: [
      {
        q: "What is the difference between a website and a web app?",
        a: "A website mainly presents information. A web app lets people log in and do something, such as place orders, manage records or track work. Web apps need more planning, testing and ongoing support than a website.",
      },
      {
        q: "Do I own the source code?",
        a: "Yes. Once the project is paid for, the code and the accounts it runs on are yours, and we hand over documentation so another developer could take it on.",
      },
      {
        q: "Can you build a first version to test my idea?",
        a: "Yes. We usually start with the smallest version that real users can try, then add features based on how they use it. This keeps the first cost low and avoids building things nobody needs.",
      },
    ],
  },
  "maintenance-hosting": {
    keyword: "website maintenance services in Pakistan",
    title: "Website Maintenance & Hosting in Pakistan",
    h1: "Website maintenance and hosting",
    description:
      "Website maintenance and hosting services in Pakistan. Backups, security updates, speed checks and content changes handled for you every month.",
    faqs: [
      {
        q: "What does website maintenance include?",
        a: "Maintenance covers software and security updates, regular backups, uptime and speed checks, and small content or design changes. It keeps a site secure and working after launch.",
      },
      {
        q: "Can you maintain a website another company built?",
        a: "In most cases, yes. We review the site first, tell you what condition it is in and fix any urgent problems before taking over regular maintenance.",
      },
    ],
  },
  "branding-logo": {
    keyword: "logo design and branding services in Pakistan",
    title: "Logo Design & Branding Services in Pakistan",
    h1: "Logo design and branding",
    description:
      "Logo design and branding services in Pakistan. A logo, colours, typography and brand guidelines that make your business easy to recognise everywhere.",
    faqs: [
      {
        q: "What is the difference between a logo and a brand identity?",
        a: "A logo is a single mark. A brand identity is the full system around it: colours, typefaces, tone of voice and rules for using them. The identity is what keeps your website, packaging and social posts looking like one company.",
      },
      {
        q: "Which logo files will I receive?",
        a: "You receive vector files for print, PNG and SVG files for screens, and versions for light and dark backgrounds, along with a short guide on how to use them.",
      },
    ],
  },
  "ui-ux-design": {
    keyword: "UI/UX design services in Pakistan",
    title: "UI/UX Design Services in Pakistan",
    h1: "UI/UX design services",
    description:
      "UI/UX design services in Pakistan for apps and websites. User flows, wireframes, prototypes and a design system your developers can build from.",
    faqs: [
      {
        q: "What is the difference between UI and UX design?",
        a: "UX design decides how a product works: the steps a user takes and what they see at each one. UI design decides how it looks: layout, colour, type and components. Good products need both.",
      },
      {
        q: "Do you design mobile apps as well as websites?",
        a: "Yes. We design for iOS, Android and the web, and hand over files and a design system that developers can build from directly.",
      },
    ],
  },
  "graphic-design": {
    keyword: "graphic design services in Pakistan",
    title: "Graphic Design Services in Pakistan",
    h1: "Graphic design services",
    description:
      "Graphic design services in Pakistan. Social media posts, ad creatives, brochures, company profiles and packaging, all consistent with your brand.",
    faqs: [
      {
        q: "Can you design social media posts every month?",
        a: "Yes. Many clients have us design a set number of posts and ad creatives each month, following an agreed calendar and their brand guidelines.",
      },
      {
        q: "Do you provide print-ready files?",
        a: "Yes. Brochures, packaging and other printed items are supplied in the format and colour settings your printer needs, with web versions as well.",
      },
    ],
  },
  "video-motion": {
    keyword: "video editing and motion graphics services in Pakistan",
    title: "Video Editing & Motion Graphics in Pakistan",
    h1: "Video editing and motion graphics",
    description:
      "Video editing and motion graphics services in Pakistan. Reels, explainer videos, logo animations and ad videos, captioned and sized for each platform.",
    faqs: [
      {
        q: "What kinds of video do you produce?",
        a: "Short social videos and reels, explainer videos, product videos, ad cuts and logo animations. We handle the script, editing, captions and sound.",
      },
      {
        q: "Can you edit footage we have already filmed?",
        a: "Yes. Send us your footage and we edit it, add captions and motion graphics, and export versions sized for each platform.",
      },
    ],
  },
  seo: {
    keyword: "SEO services in Pakistan",
    title: "SEO Services in Pakistan",
    h1: "SEO services",
    description:
      "SEO services in Pakistan. Technical fixes, keyword research, on-page SEO and content that bring steady enquiries from Google, with a monthly report.",
    faqs: [
      {
        q: "How long does SEO take to show results?",
        a: "SEO usually takes three to six months to show clear movement, and longer in competitive markets. Technical fixes can help within weeks, while rankings for competitive searches build up gradually as content and authority grow.",
      },
      {
        q: "What is included in an SEO service?",
        a: "An SEO service normally includes a technical audit, keyword research, improvements to existing pages, new content, and regular reporting on rankings, traffic and enquiries.",
      },
      {
        q: "Can you guarantee the first position on Google?",
        a: "No, and no honest agency can. Google decides rankings and changes its systems often. What we commit to is the work, clear reporting and steady improvement in the numbers that matter to your business.",
      },
    ],
  },
  "paid-ads": {
    keyword: "Google Ads and Meta ads management in Pakistan",
    title: "Google Ads & Meta Ads Management in Pakistan",
    h1: "Google Ads and Meta ads management",
    description:
      "Google Ads and Facebook and Instagram ads management in Pakistan. Campaigns with proper tracking, weekly optimisation and clear reports on spend and results.",
    faqs: [
      {
        q: "How much should I spend on ads to start?",
        a: "Start with an amount you can afford to test for at least a month. The first weeks show which audiences and messages work, and budget then moves to those. We suggest a starting figure after looking at your market and goals.",
      },
      {
        q: "Should I advertise on Google or on Facebook and Instagram?",
        a: "Google Ads reaches people who are already searching for what you sell. Meta ads on Facebook and Instagram reach people by interest and are strong for visual products and for building demand. Many businesses use both.",
      },
      {
        q: "Who owns the ad account?",
        a: "You do. Campaigns run in ad accounts under your name with your payment method, so you keep the data and history if you ever change agency.",
      },
    ],
  },
  "social-media-management": {
    keyword: "social media marketing services in Pakistan",
    title: "Social Media Marketing Services in Pakistan",
    h1: "Social media management",
    description:
      "Social media marketing and management services in Pakistan. Monthly content calendars, post design, captions, publishing and community replies.",
    faqs: [
      {
        q: "Which social media platforms do you manage?",
        a: "We manage the platforms your customers use, most often Facebook, Instagram, TikTok and LinkedIn. We recommend where to focus rather than posting everywhere.",
      },
      {
        q: "How many posts are included each month?",
        a: "That is agreed in your plan. We settle on a number of posts, stories and videos per month that suits your goals and budget, and you approve the calendar before anything is published.",
      },
    ],
  },
  "content-marketing": {
    keyword: "content marketing services in Pakistan",
    title: "Content Marketing Services in Pakistan",
    h1: "Content marketing services",
    description:
      "Content marketing and content writing services in Pakistan. Researched articles, guides and website copy that answer customer questions and build trust.",
    faqs: [
      {
        q: "What is content marketing?",
        a: "Content marketing means publishing useful articles, guides and videos that answer the questions your customers ask before they buy. It builds trust and brings in search traffic over time, rather than paying for each visit.",
      },
      {
        q: "Do you write in Urdu as well as English?",
        a: "Tell us which languages your customers read. We plan content around how they search, and that often includes Urdu and Roman Urdu alongside English.",
      },
    ],
  },
  "email-marketing": {
    keyword: "email marketing services in Pakistan",
    title: "Email Marketing Services in Pakistan",
    h1: "Email marketing services",
    description:
      "Email marketing services in Pakistan. List setup, branded templates, automated sequences and campaigns that bring past customers back to buy again.",
    faqs: [
      {
        q: "Does email marketing work for small businesses?",
        a: "Yes, when the emails go to people who asked for them. A small list of past customers often brings more repeat sales than a much larger social media following, at a very low cost.",
      },
      {
        q: "Which emails can be automated?",
        a: "Common automated emails are a welcome series for new subscribers, abandoned cart reminders, order follow-ups and messages to customers who have not bought for a while.",
      },
    ],
  },
};
