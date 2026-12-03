import Script from "next/script";
import { SiteShell } from "@/components/SiteShell";

// Google Tag Manager container for the public website. The admin is not tracked.
// Set NEXT_PUBLIC_GTM_ID to use a different container, or to an empty value to switch it off.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-K6ZT64WD";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const enabled = /^GTM-[A-Z0-9]+$/.test(GTM_ID);
  return (
    <>
      {enabled && (
        <>
          <Script id="gtm" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});
(function(d,s,i){var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(document,'script','${GTM_ID}');`}
          </Script>
          {/* For visitors with JavaScript switched off */}
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      )}
      <SiteShell>{children}</SiteShell>
    </>
  );
}
