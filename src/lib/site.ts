// Company details used across the site. Edit these in one place.
// Leave `phone` or `whatsapp` empty to hide them everywhere.
export const site = {
  name: "PikoNox",
  legalName: "PikoNox Solutions",
  tagline: "Empowering founders. Building Pakistan's digital future.",
  description:
    "PikoNox is a digital agency in Pakistan. One team for websites, apps, business software, branding, design and digital marketing, built around founders.",
  url: "https://pikonox.com", // TODO: confirm the live domain
  email: "contact@pikonox.com",
  phone: "", // e.g. "+92 300 1234567"
  whatsapp: "", // digits only, with country code, e.g. "923001234567"
  location: "Pakistan",
  year: 2026,
  socials: [] as { label: string; href: string }[], // e.g. { label: "LinkedIn", href: "https://…" }
};

export const whatsappLink = site.whatsapp
  ? `https://wa.me/${site.whatsapp}`
  : "";
