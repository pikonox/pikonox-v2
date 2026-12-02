import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="wrap pb-24 pt-36 sm:pb-36 sm:pt-44">
        <h1 className="max-w-[14ch] text-[clamp(2.4rem,6vw,4.25rem)] font-extrabold">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-5 max-w-[50ch] text-lg text-slate">
          The link may be old or mistyped. The home page and our services are a
          good place to pick things up.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="btn btn-primary">
            Go to home page
          </Link>
          <Link href="/services" className="btn btn-ghost">
            Browse services
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
