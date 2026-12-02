"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { toneOf, type NavCategory } from "@/lib/util";

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Team" },
  { href: "/contact", label: "Contact Us" },
];

const menuLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

// The logo and the centre link pill sit at the top of the page and scroll away
// with it. The quote button and menu button stay fixed in the top right corner
// and turn solid once the page is scrolled.
export function Header({ name, categories }: { name: string; categories: NavCategory[] }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);
  const solid = scrolled || open;

  return (
    <>
      <header className="site-top pointer-events-none absolute inset-x-0 top-0 z-30">
        <div className="relative flex min-h-[5.5rem] items-center px-6 sm:min-h-[7.5rem] sm:px-12">
          <div className="pointer-events-auto">
            <Logo name={name} />
          </div>

          <nav
            aria-label="Main"
            className="pointer-events-auto absolute left-1/2 hidden -translate-x-1/2 rounded-full bg-white px-4 shadow-[0_10px_40px_-18px_rgba(6,43,28,0.35)] lg:block xl:px-7"
          >
            <ul className="flex">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="block whitespace-nowrap px-3.5 py-[1.05rem] text-[0.98rem] font-semibold text-ink hover:text-green xl:px-5 xl:text-[1.05rem]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <div className="fixed right-4 top-5 z-50 flex items-center gap-2.5 sm:right-10 sm:top-9">
        <Link
          href="/contact"
          onClick={close}
          className={`hidden min-h-[3.1rem] items-center gap-2 rounded-full px-6 text-[1.05rem] font-semibold transition-colors sm:inline-flex ${
            solid
              ? "bg-green text-white hover:bg-[#0a5f2a]"
              : "bg-white/70 text-ink backdrop-blur-md hover:bg-white"
          }`}
        >
          <span aria-hidden="true" className="text-xl leading-none">
            +
          </span>
          Get a quote
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={`grid h-[3.1rem] w-[3.1rem] place-items-center rounded-full transition-colors ${
            open
              ? "bg-white text-ink"
              : solid
                ? "bg-ink text-white hover:bg-forest"
                : "bg-white/55 text-ink backdrop-blur-md hover:bg-white"
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
            {open ? (
              <path d="M5 5l10 10M15 5 5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 7h14M7 13h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div
          id="site-menu"
          data-lenis-prevent
          className="menu-in fixed inset-0 z-40 overflow-y-auto overscroll-contain bg-forest text-white [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex min-h-[5.5rem] items-center px-6 sm:min-h-[7.5rem] sm:px-12">
            <Logo name={name} onClick={close} light />
          </div>
          <nav
            aria-label="Menu"
            className="wrap grid gap-10 pb-8 pt-2 lg:grid-cols-[0.7fr_1.7fr] lg:gap-16"
          >
            <ul>
              {menuLinks.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={close}
                    className="block py-[0.07em] font-cond text-[clamp(1.9rem,min(7vw,6.6svh),4.25rem)] font-semibold uppercase leading-none hover:text-leaf"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="grid content-start gap-8 sm:grid-cols-3">
              {categories.map((c) => (
                <div key={c.slug}>
                  <Link href={`/services/${c.slug}`} onClick={close} className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`h-3 w-5 -skew-x-[20deg] rounded-[3px] ${toneOf(c.tone)}`}
                    />
                    <span className="font-display text-xl font-bold hover:text-leaf">{c.name}</span>
                  </Link>
                  <ul className="mt-3 border-t border-white/15">
                    {c.services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/services/${c.slug}/${s.slug}`}
                          onClick={close}
                          className="block border-b border-white/15 py-2.5 text-white/75 hover:text-white"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <Link
                href="/contact"
                onClick={close}
                className="btn bg-leaf text-forest hover:bg-white sm:col-span-3 sm:justify-self-start"
              >
                Get a quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
