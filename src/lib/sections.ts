import type { SectionKey } from "./types";

/** The editable areas of the site, as listed in the admin. */
export const sections: {
  key: SectionKey;
  label: string;
  description: string;
  view: string;
}[] = [
  {
    key: "site",
    label: "Business details",
    description: "Your name, tagline, email, phone, WhatsApp and social links, used across the whole website.",
    view: "/",
  },
  {
    key: "pages",
    label: "Pages and SEO",
    description:
      "The headings and text on every page, and how each page appears in Google. Pick a page on the left.",
    view: "/",
  },
  {
    key: "categories",
    label: "Services",
    description:
      "The three service groups and every service page. Pick a group or a service on the left to edit it.",
    view: "/services",
  },
  {
    key: "caseStudies",
    label: "Case studies",
    description: "Projects shown on the Work page.",
    view: "/work",
  },
  {
    key: "team",
    label: "Team",
    description:
      "The people shown on the Team page: name, role, photo and a short bio. Add real team members only.",
    view: "/team",
  },
  {
    key: "packages",
    label: "Packages",
    description: "Pricing packages, prices and what each one includes.",
    view: "/pricing",
  },
  {
    key: "faqs",
    label: "FAQs",
    description: "General questions shown on the FAQ, home and pricing pages.",
    view: "/faq",
  },
  {
    key: "brands",
    label: "Brand strip",
    description:
      "The moving row of names or logos under the About section on the home page. Only show clients who have agreed to it.",
    view: "/",
  },
  {
    key: "testimonials",
    label: "Testimonials",
    description:
      "Client quotes shown on the home page. The section stays hidden until you add one. Only use real quotes.",
    view: "/",
  },
  {
    key: "process",
    label: "Process steps",
    description: "The steps shown on the Process page and on service pages.",
    view: "/process",
  },
];

export function getSection(key: string) {
  return sections.find((s) => s.key === key);
}
