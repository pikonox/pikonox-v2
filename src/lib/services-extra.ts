// Starting content for the services added after the first thirteen: software and
// apps under "Web & software", plus extra design and marketing services.
// Like the rest of the seed content, this is only used until the Services
// section is edited in the admin.
import type { Service } from "./types";

/** New services for each category, keyed by category slug. */
export const extraServices: Record<string, Service[]> = {
  web: [
    {
      slug: "mobile-apps",
      name: "Mobile apps",
      h1: "Mobile app development",
      summary: "Android and iPhone apps your customers can install, built from one shared codebase.",
      detail:
        "We design the app screen by screen, build it for Android and iPhone at the same time, and connect it to your website or back office so stock, orders and accounts stay in one place. We also handle the Play Store and App Store submissions.",
      deliverables: [
        "App flow and screen designs before any code",
        "Android and iPhone apps from one codebase",
        "Admin panel to manage content, users and orders",
        "Play Store and App Store publishing",
      ],
      goodFor:
        "Businesses whose customers order or book often, and founders launching an app-based product.",
      sections: [
        {
          heading: "When an app is worth building",
          body: "An app makes sense when people use your service again and again: ordering food, booking appointments, tracking deliveries, checking an account. For a business customers visit once or twice a year, a good mobile website does the same job for less money.",
        },
        {
          heading: "Built for the phones your customers own",
          body: "Most people in Pakistan use mid-range Android phones on mobile data. We keep the app small to download, make it work on a weak signal and test it on the kind of phones your customers carry.",
        },
      ],
      faqs: [
        {
          q: "How much does it cost to build a mobile app in Pakistan?",
          a: "The cost depends on the number of screens, whether users log in and pay inside the app, and what it must connect to. A simple app with a few screens costs far less than a marketplace or delivery app. We scope the first version with you and send a fixed written quote.",
        },
        {
          q: "Do you build for both Android and iPhone?",
          a: "Yes. We usually build both from one shared codebase, which costs less than two separate apps and keeps them in step. Most phones in Pakistan run Android, so we test on low-cost Android devices as well as iPhones.",
        },
        {
          q: "Do I need an app, or is a website enough?",
          a: "A website is enough for most businesses, and it is cheaper to build and easier to find on Google. An app earns its cost when customers come back often, need notifications or use phone features such as the camera or location. We will tell you which one fits.",
        },
      ],
      keyword: "mobile app development in Pakistan",
      seoTitle: "Mobile App Development in Pakistan",
      metaDescription:
        "Mobile app development in Pakistan for Android and iPhone. App design, build, admin panel and store publishing from one team. Get a written quote.",
    },
    {
      slug: "pos-systems",
      name: "POS systems",
      h1: "POS systems for shops and restaurants",
      summary:
        "Point of sale software for shops and restaurants, with billing, stock and daily reports in one place.",
      detail:
        "We set up a point of sale that matches how your counter works: barcode scanning, receipts, discounts, returns and cash-up at the end of the day. Stock updates with every sale, and you can check sales from your phone when you are not in the shop.",
      deliverables: [
        "Billing screen set up for your products and prices",
        "Stock, purchase and supplier records",
        "Barcode scanner and receipt printer setup",
        "Daily sales and profit reports, with staff logins",
      ],
      goodFor:
        "Retail shops, pharmacies, restaurants and cafes still billing by hand or on spreadsheets, and stores with more than one branch.",
      sections: [
        {
          heading: "What a POS system does for a shop",
          body: "A point of sale system records every sale as it happens. You know what was sold, what is left on the shelf and how much cash should be in the drawer, without counting by hand. It also shows which products earn money and which only take up space.",
        },
        {
          heading: "Set up around your counter",
          body: "A grocery shop, a pharmacy and a restaurant bill in different ways. We set up the screens, product categories, receipt layout and staff permissions for the way your business sells, and train your team until they are comfortable using it.",
        },
      ],
      faqs: [
        {
          q: "Will the POS work when the internet goes down?",
          a: "It can. Internet and power cuts are common, so we plan for them: the system can be set up to keep billing offline and sync when the connection returns. Tell us how reliable your connection is and we will set it up to suit.",
        },
        {
          q: "Can it handle more than one branch?",
          a: "Yes. Each branch has its own counter and stock, and you see all of them in one report. Stock can be moved between branches and prices can be set once for every shop.",
        },
        {
          q: "Can you move my existing products and stock into the new system?",
          a: "Yes. We import your product list, prices and opening stock from a spreadsheet or your current software, then check the figures with you before the first day of billing.",
        },
      ],
      keyword: "POS software in Pakistan",
      seoTitle: "POS Software in Pakistan for Shops & Restaurants",
      metaDescription:
        "POS software in Pakistan for retail shops, pharmacies and restaurants. Billing, barcode, inventory and sales reports, set up and supported by PikoNox.",
    },
    {
      slug: "erp-business-software",
      name: "ERP & business software",
      h1: "ERP and business software",
      summary: "One system for sales, stock, accounts and staff, in place of scattered spreadsheets.",
      detail:
        "We map how work moves through your business, then set up or build a system that covers it: orders, inventory, invoices, customers and payroll. Everyone works from the same figures, and you get reports without asking three people for three files.",
      deliverables: [
        "A map of your current process and where it loses time",
        "Modules for sales, inventory, accounts, customers or HR",
        "Import of your existing data",
        "Staff training and written guides",
      ],
      goodFor:
        "Growing companies, distributors, schools and clinics that have outgrown spreadsheets and paper registers.",
      sections: [
        {
          heading: "Signs you have outgrown spreadsheets",
          body: "The same number is typed into three files. Stock on paper does not match stock on the shelf. Reports take days and nobody trusts them. When these show up, the cost of not having a proper system is already higher than the cost of setting one up.",
        },
        {
          heading: "Introduced one step at a time",
          body: "New software fails when it is forced on a whole company overnight. We start with the area causing the most trouble, get it working with the people who use it, and then add the next. Your team learns as it goes and the business never stops.",
        },
      ],
      faqs: [
        {
          q: "What is the difference between ERP and CRM?",
          a: "A CRM keeps track of customers and sales conversations. An ERP covers the whole operation: stock, purchasing, accounts, staff and often the CRM as well. Many businesses start with one part and add others later.",
        },
        {
          q: "Should we buy ready-made software or have it built?",
          a: "Ready-made software is cheaper and quicker when your process is ordinary. Custom software is worth it when your process is unusual, or when you would otherwise pay for many features you never use. We look at both and recommend the cheaper option that does the job.",
        },
        {
          q: "How long does it take to move a business onto a new system?",
          a: "It depends on the size of the business and the state of its data. We move one department at a time rather than everything in one day, so work carries on and problems are caught early.",
        },
      ],
      keyword: "ERP software development in Pakistan",
      seoTitle: "ERP & Business Software in Pakistan",
      metaDescription:
        "ERP, CRM and custom business software in Pakistan. Sales, inventory, accounts and HR in one system, built around how your company already works.",
    },
    {
      slug: "ai-automation",
      name: "AI chatbots & automation",
      h1: "AI chatbots and business automation",
      summary: "Chatbots and automations that answer common questions and take repetitive work off your team.",
      detail:
        "We find the tasks your team repeats every day, such as answering the same questions, copying orders between systems or sending reminders, and automate the ones worth automating. Chatbots are trained on your own information and hand over to a person when they cannot help.",
      deliverables: [
        "A review of which tasks are worth automating",
        "Website or WhatsApp chatbot trained on your content",
        "Automations between your forms, sheets, CRM and email",
        "Clear handover to a person, and a monthly check of answers",
      ],
      goodFor:
        "Businesses that get the same questions all day, and small teams losing hours to copying and pasting.",
      sections: [
        {
          heading: "Start with the boring work",
          body: "The best first automation is the task everyone dislikes and nobody would miss. Automating it saves time straight away and shows your team what is possible, without changing how the whole business runs.",
        },
        {
          heading: "People stay in charge",
          body: "A chatbot should make it easier to reach a person, not harder. Every system we set up has a clear way to hand over to your staff, and a record of what was said so nobody has to ask the customer twice.",
        },
      ],
      faqs: [
        {
          q: "Can a chatbot answer customers on WhatsApp?",
          a: "Yes. Through the official WhatsApp Business Platform a chatbot can answer common questions, share prices and take order details at any hour, then pass the conversation to your staff when a person is needed.",
        },
        {
          q: "Will the chatbot give wrong answers?",
          a: "It can, which is why we limit it to your own information, tell it to say when it does not know and hand over to a person. We review real conversations after launch and correct the answers that were not good enough.",
        },
        {
          q: "What kind of work can be automated?",
          a: "Work that follows the same steps every time: sending order confirmations, adding form enquiries to a sheet or CRM, reminding customers about appointments, preparing regular reports. Work that needs judgement stays with people.",
        },
      ],
      keyword: "AI chatbot development in Pakistan",
      seoTitle: "AI Chatbots & Automation in Pakistan",
      metaDescription:
        "AI chatbot development and business automation in Pakistan. WhatsApp and website chatbots, and automations that cut repetitive work for your team.",
    },
  ],

  design: [
    {
      slug: "social-media-design",
      name: "Social media design",
      h1: "Social media post design",
      summary: "Post, story and ad designs in one consistent style, ready to publish.",
      detail:
        "We design a set of templates in your brand, then produce each month's posts, stories, carousels and ad creatives from them. Your feed looks like one company, and your team can make simple posts from the templates.",
      deliverables: [
        "A template set for posts, stories and carousels",
        "A monthly batch of designs sized for each platform",
        "Ad creatives in the sizes Meta and Google need",
        "Editable source files for your team",
      ],
      goodFor:
        "Brands that post regularly and want a recognisable feed, and teams that run their own pages but need the design done.",
      sections: [
        {
          heading: "A feed people recognise",
          body: "People scroll past most posts in under a second. A consistent look, with the same colours, type and layout, makes yours recognisable before anyone reads it, and recognition is what turns followers into customers over time.",
        },
        {
          heading: "Designed for each platform",
          body: "A square post, a vertical story and a wide advert need different layouts, not one image cropped three ways. We design each format on purpose so text is readable and nothing important is cut off.",
        },
      ],
      faqs: [
        {
          q: "How many posts do I get each month?",
          a: "That is set by the package we agree, usually a fixed number of posts, stories and ad creatives a month. We plan them around your launches and sales so none are wasted.",
        },
        {
          q: "Do you also write the captions and publish the posts?",
          a: "Design only is one option. If you would like planning, captions, publishing and replies handled as well, that is our social media management service, and the two are often combined.",
        },
        {
          q: "Can my team edit the designs?",
          a: "Yes. We hand over editable templates, in Canva or Figma if you prefer, so your team can change text and photos for quick posts without breaking the style.",
        },
      ],
      keyword: "social media post design in Pakistan",
      seoTitle: "Social Media Post Design in Pakistan",
      metaDescription:
        "Social media post design in Pakistan. Branded posts, stories, carousels and ad creatives each month, sized for Instagram, Facebook, TikTok and LinkedIn.",
    },
    {
      slug: "packaging-print",
      name: "Packaging & print",
      h1: "Packaging and print design",
      summary: "Packaging, labels, menus and printed material designed to print correctly the first time.",
      detail:
        "We design boxes, labels, bags, menus, brochures and business cards in your brand, and prepare print-ready files to your printer's exact sizes. We check proofs with you so colours and cuts come out as planned.",
      deliverables: [
        "Packaging and label design on the correct die-lines",
        "Menus, brochures, flyers and business cards",
        "Print-ready files with bleed and colour set up",
        "Proof checks with your printer",
      ],
      goodFor: "Product brands, restaurants and shops whose customers hold the brand in their hands.",
      sections: [
        {
          heading: "Packaging is the first thing customers touch",
          body: "On a shelf or in a delivery bag, the packaging is the brand. Clear, well-made packaging tells the customer the product inside was made with the same care, and it is often the reason a first-time buyer picks one product over another.",
        },
        {
          heading: "Files a printer can use",
          body: "Many print jobs go wrong because the file was made for a screen. We work to the printer's die-line, add bleed and safe margins, and convert colours correctly, so there are no surprises when the boxes arrive.",
        },
      ],
      faqs: [
        {
          q: "Do you print the packaging as well?",
          a: "We design and prepare the files, and we can work directly with the printer you choose so the result matches the design. If you do not have a printer yet, we can help you brief one.",
        },
        {
          q: "What do you need from me to start?",
          a: "The product's size or the box and label dimensions from your manufacturer or printer, the text that must appear, such as ingredients or barcodes, and your logo. If you have no brand yet, we start with that.",
        },
        {
          q: "Why do printed colours look different from the screen?",
          a: "Screens make colour with light and printers make it with ink, so the same file can look different. We set files up in the printer's colour mode and check a printed proof before the full run.",
        },
      ],
      keyword: "packaging design in Pakistan",
      seoTitle: "Packaging & Print Design in Pakistan",
      metaDescription:
        "Packaging design and print design in Pakistan. Boxes, labels, menus, brochures and business cards, supplied as print-ready files your printer can use.",
    },
    {
      slug: "pitch-decks",
      name: "Pitch decks & presentations",
      h1: "Pitch deck and presentation design",
      summary: "Investor decks, sales presentations and company profiles that are clear and easy to follow.",
      detail:
        "We help you put the story in order first, then design slides that make each point quickly. You get a deck you can present, send as a PDF and keep editing yourself.",
      deliverables: [
        "Story outline, slide by slide",
        "Custom slide design in your brand",
        "Charts and diagrams redrawn for clarity",
        "An editable template in PowerPoint, Google Slides or Keynote",
      ],
      goodFor:
        "Founders raising money, sales teams pitching to companies, and businesses that need a proper company profile.",
      sections: [
        {
          heading: "One point per slide",
          body: "A slide that tries to say five things says none of them. We give each slide one message, a heading that states it, and only the numbers or visuals that support it, so the audience follows you instead of reading ahead.",
        },
        {
          heading: "A deck you can keep using",
          body: "Decks change before every meeting. We build yours on a template with set layouts, colours and chart styles, so you can add or update slides yourself and it still looks designed.",
        },
      ],
      faqs: [
        {
          q: "Can you help with the content, or only the design?",
          a: "Both. Most decks have a story problem before they have a design problem, so we start by agreeing what each slide needs to say. If your content is final, we design around it.",
        },
        {
          q: "Which format will I get?",
          a: "Whichever you present in: PowerPoint, Google Slides or Keynote, plus a PDF for sending. The file stays fully editable so you can update numbers before each meeting.",
        },
        {
          q: "How many slides should an investor deck have?",
          a: "There is no fixed number. Most investor decks cover the problem, the solution, the market, progress so far, the team and the amount being raised in roughly ten to fifteen slides. Shorter is easier to follow.",
        },
      ],
      keyword: "pitch deck design in Pakistan",
      seoTitle: "Pitch Deck & Presentation Design in Pakistan",
      metaDescription:
        "Pitch deck design in Pakistan for founders and sales teams. Investor decks, sales presentations and company profiles, with an editable template.",
    },
  ],

  "digital-marketing": [
    {
      slug: "local-seo",
      name: "Local SEO & Google Maps",
      h1: "Local SEO and Google Maps",
      summary: "Show up on Google Maps and in “near me” searches when people nearby look for what you sell.",
      detail:
        "We set up and improve your Google Business Profile, correct your name, address and phone number wherever they appear online, and help you collect genuine reviews. Customers nearby find you, see your hours and can call or get directions in one tap.",
      deliverables: [
        "Google Business Profile set up or cleaned up",
        "Consistent name, address and phone listings",
        "A simple process for collecting real reviews",
        "Monthly report of calls, direction requests and searches",
      ],
      goodFor:
        "Shops, clinics, restaurants, salons and service businesses that serve a particular city or area.",
      sections: [
        {
          heading: "Why local search matters",
          body: "Someone searching for a pharmacy near them, or the best biryani in their city, wants to visit or call today. Google answers with a map and a short list of businesses. Being on that list brings customers who are ready to buy, at no cost per click.",
        },
        {
          heading: "The profile is your second homepage",
          body: "Many people never reach your website: they read your Google profile, look at photos and reviews, and call. We keep the profile accurate and active, with current hours, photos, services and answers to common questions.",
        },
      ],
      faqs: [
        {
          q: "How do I get my business on Google Maps?",
          a: "By creating a Google Business Profile, verifying it with Google and filling it in properly: the right category, address or service area, hours, photos and services. We handle the setup and verification with you.",
        },
        {
          q: "How long does it take to rank in Google Maps?",
          a: "A new or neglected profile usually starts to show for more searches within a few weeks of being completed, and keeps improving as reviews and activity build up. In competitive areas it takes longer, and nobody can promise a position.",
        },
        {
          q: "Do reviews affect local ranking?",
          a: "Yes. The number and quality of genuine reviews, and whether you reply to them, are among the things Google looks at. We set up an easy way to ask happy customers, and we never buy or write fake reviews.",
        },
      ],
      keyword: "local SEO services in Pakistan",
      seoTitle: "Local SEO & Google Maps Ranking in Pakistan",
      metaDescription:
        "Local SEO services in Pakistan. Google Business Profile setup, Google Maps ranking, reviews and local listings so nearby customers find and call you.",
    },
    {
      slug: "whatsapp-marketing",
      name: "WhatsApp marketing",
      h1: "WhatsApp marketing",
      summary: "Reach customers on the app they already check all day, with messages they have agreed to receive.",
      detail:
        "We set up WhatsApp Business properly, with a catalogue, quick replies and labels, and plan broadcasts for offers, order updates and reminders. Messages go only to people who opted in, so your number stays trusted and unblocked.",
      deliverables: [
        "WhatsApp Business profile, catalogue and quick replies",
        "Opt-in collection on your website and at checkout",
        "Broadcast plan for offers, updates and reminders",
        "Click-to-WhatsApp ads and a monthly results report",
      ],
      goodFor:
        "Stores and service businesses whose customers already message them on WhatsApp to ask and order.",
      sections: [
        {
          heading: "Why WhatsApp works in Pakistan",
          body: "For most people here WhatsApp is the main way to talk to family, friends and businesses. Customers already ask prices and place orders on it. Running it properly, with fast replies and a catalogue, turns those chats into sales you can count.",
        },
        {
          heading: "Permission keeps your number safe",
          body: "A number that gets blocked and reported is restricted by WhatsApp. We build your list from people who asked to hear from you, make it easy to opt out and keep message frequency sensible, so the channel keeps working for years.",
        },
      ],
      faqs: [
        {
          q: "Is bulk WhatsApp messaging allowed?",
          a: "Sending messages to people who never agreed to hear from you breaks WhatsApp's rules and gets numbers banned. We only message customers who opted in, using WhatsApp Business and the official Business Platform.",
        },
        {
          q: "What is the difference between the WhatsApp Business app and the API?",
          a: "The app is free and suits a small team answering from one or two phones. The Business Platform, often called the API, suits larger volumes: several staff on one number, automated updates and chatbots. We recommend one based on how many messages you handle.",
        },
        {
          q: "What should a business send on WhatsApp?",
          a: "Things customers find useful: order and delivery updates, appointment reminders, back-in-stock alerts and the occasional offer. A few relevant messages work better than daily promotions, which lead to blocks.",
        },
      ],
      keyword: "WhatsApp marketing services in Pakistan",
      seoTitle: "WhatsApp Marketing Services in Pakistan",
      metaDescription:
        "WhatsApp marketing in Pakistan. WhatsApp Business setup, catalogue, opt-in broadcasts, click-to-WhatsApp ads and order updates that customers welcome.",
    },
    {
      slug: "influencer-marketing",
      name: "Influencer marketing",
      h1: "Influencer marketing",
      summary: "Partnerships with creators whose followers match your customers, tracked to real results.",
      detail:
        "We find creators whose audience fits your product, check that their followers and engagement are genuine, agree the brief and fee, and track what each collaboration brings in. You approve every creator before anything is agreed.",
      deliverables: [
        "A shortlist of creators with audience and engagement checks",
        "Brief, fee negotiation and written agreement",
        "Content review before it is posted",
        "Tracking links or codes and a results report",
      ],
      goodFor:
        "Consumer brands in fashion, food, beauty and lifestyle launching a product or entering a new city.",
      sections: [
        {
          heading: "Trust transfers",
          body: "People buy from people they trust. When a creator your customers already follow shows your product in their own words, it reaches an audience that adverts struggle to convince. That only works when the fit is real, which is why choosing the creator matters more than the size of their following.",
        },
        {
          heading: "Clear agreements, honest posts",
          body: "Each collaboration has a written brief covering what will be posted, when, and how the content can be reused. Paid partnerships are labelled as paid, which platforms require and audiences respect.",
        },
      ],
      faqs: [
        {
          q: "How do you choose the right influencers?",
          a: "By audience first, not follower count. We look at who follows the creator, where they live, how they engage and whether past brand posts did well. A smaller creator with the right followers often does better than a famous one.",
        },
        {
          q: "How do I know the followers are real?",
          a: "We check engagement rates, comment quality, follower growth and audience location before recommending anyone. Sudden jumps in followers and generic comments are warning signs, and we leave those accounts out.",
        },
        {
          q: "How are results measured?",
          a: "With tracking links, discount codes unique to each creator and the reach figures from their posts. You see what each collaboration cost and what it brought in, so the next campaign uses the creators who worked.",
        },
      ],
      keyword: "influencer marketing agency in Pakistan",
      seoTitle: "Influencer Marketing Agency in Pakistan",
      metaDescription:
        "Influencer marketing in Pakistan. We find creators who fit your brand, check their audience is real, manage the campaign and track sales from each one.",
    },
  ],
};

/**
 * Where the new services sit in each category's list. A service named here is
 * placed in this order; anything not named keeps its place at the end.
 */
export const serviceOrder: Record<string, string[]> = {
  web: [
    "website-design-development",
    "ecommerce",
    "web-apps",
    "mobile-apps",
    "pos-systems",
    "erp-business-software",
    "ai-automation",
    "maintenance-hosting",
  ],
};
