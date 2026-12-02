import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: { absolute: "Site admin" },
  robots: { index: false, follow: false },
};

// Admin pages always wait for the signed-in check, so they are never expected to appear instantly.
export const instant = false;

// Everything under /admin depends on who is signed in, so it renders per request.
export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin min-h-dvh flex-1 bg-[#f3f6f4]">
      <Suspense fallback={<p className="p-8 text-slate">Loading…</p>}>{children}</Suspense>
    </div>
  );
}
