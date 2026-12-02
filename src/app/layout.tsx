import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Gabarito, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { getData } from "@/lib/data";

const display = Gabarito({ variable: "--font-display-face", subsets: ["latin"] });
const body = Hanken_Grotesk({ variable: "--font-body", subsets: ["latin"] });
const condensed = Barlow_Condensed({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: ["300", "500", "600", "700"],
  style: ["normal", "italic"],
});

export async function generateMetadata(): Promise<Metadata> {
  const { site, pages } = await getData();
  return {
    metadataBase: new URL(site.url),
    title: { default: pages.home.seoTitle, template: `%s | ${site.name}` },
    description: site.description,
    openGraph: { type: "website", siteName: site.name, locale: "en_PK" },
    twitter: { card: "summary_large_image" },
    robots: {
      index: true,
      follow: true,
      googleBot: { "max-image-preview": "large", "max-snippet": -1 },
    },
  };
}

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${condensed.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
