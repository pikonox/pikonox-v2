"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Briefcase,
  Building2,
  CircleQuestionMark,
  ExternalLink,
  FileText,
  GalleryHorizontal,
  Image as ImageIcon,
  Inbox,
  Layers,
  LayoutDashboard,
  ListOrdered,
  LogOut,
  Menu,
  Package,
  PenLine,
  Quote,
  UserRound,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { logout } from "@/app/admin/actions";
import { cx } from "./ui";

type Item = { href: string; label: string; icon: LucideIcon; badge?: number };

/** The admin's side menu. On a phone it slides in from a bar at the top. */
export function Sidebar({
  siteName,
  unread,
  drafts,
  connected,
  email,
}: {
  siteName: string;
  /** Unread enquiries. */
  unread: number;
  /** Unpublished articles. */
  drafts: number;
  /** Whether MongoDB is in use. */
  connected: boolean;
  /** Who is signed in. */
  email: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // The drawer closes when a link is followed (see `close` on each link), and on Escape.
  const close = () => setOpen(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const groups: { title?: string; items: Item[] }[] = [
    {
      items: [
        { href: "/admin", label: "Overview", icon: LayoutDashboard },
        { href: "/admin/enquiries", label: "Enquiries", icon: Inbox, badge: unread },
      ],
    },
    {
      title: "Content",
      items: [
        { href: "/admin/blog", label: "Blog", icon: PenLine, badge: drafts },
        { href: "/admin/edit/categories", label: "Services", icon: Layers },
        { href: "/admin/edit/caseStudies", label: "Case studies", icon: Briefcase },
        { href: "/admin/edit/team", label: "Team", icon: UsersRound },
        { href: "/admin/edit/packages", label: "Packages", icon: Package },
        { href: "/admin/edit/faqs", label: "FAQs", icon: CircleQuestionMark },
        { href: "/admin/edit/testimonials", label: "Testimonials", icon: Quote },
      ],
    },
    {
      title: "Website",
      items: [
        { href: "/admin/edit/pages", label: "Pages and SEO", icon: FileText },
        { href: "/admin/media", label: "Images and videos", icon: ImageIcon },
        { href: "/admin/edit/brands", label: "Brand strip", icon: GalleryHorizontal },
        { href: "/admin/edit/process", label: "Process steps", icon: ListOrdered },
        { href: "/admin/edit/site", label: "Business details", icon: Building2 },
      ],
    },
  ];

  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`));

  const row =
    "flex h-10 items-center gap-3 rounded-lg px-3 text-[0.92rem] font-medium transition-colors duration-150";

  const menu = (
    <div className="flex h-full flex-col">
      <Link href="/admin" onClick={close} className="flex h-16 shrink-0 items-center gap-2.5 px-5">
        <Image src="/logo-mark.png" alt="" width={28} height={28} className="h-7 w-7 rounded-md bg-white object-contain p-0.5" />
        <span className="text-[1.05rem] font-bold tracking-[-0.01em] text-white">{siteName}</span>
        <span className="rounded-md bg-white/12 px-1.5 py-0.5 text-[0.7rem] font-semibold text-[#c3dccb]">Admin</span>
      </Link>

      <nav aria-label="Admin" className="flex-1 overflow-y-auto px-3 pb-4">
        {groups.map((group, g) => (
          <div key={g} className={g === 0 ? "" : "mt-6"}>
            {group.title && <p className="mb-1.5 px-3 text-[0.78rem] font-semibold text-[#8fb39c]">{group.title}</p>}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={cx(
                        row,
                        active ? "bg-white/14 text-white" : "text-[#c9ddd0] hover:bg-white/8 hover:text-white active:bg-white/12",
                      )}
                    >
                      <item.icon size={18} strokeWidth={1.9} aria-hidden="true" className={active ? "text-[#7fdc8c]" : ""} />
                      <span className="flex-1 truncate">{item.label}</span>
                      {!!item.badge && (
                        <span className="grid h-5 min-w-5 place-items-center rounded-md bg-[#7fdc8c] px-1.5 text-[0.75rem] font-bold tabular-nums text-forest">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-white/10 p-3">
        <p className="mb-2 flex items-center gap-2 px-3 text-[0.8rem] text-[#a9c7b3]">
          <span aria-hidden="true" className={cx("h-2 w-2 rounded-full", connected ? "bg-[#7fdc8c]" : "bg-[#f0c04a]")} />
          {connected ? "MongoDB connected" : "Using a local file"}
        </p>
        <Link
          href="/admin/account"
          onClick={close}
          aria-current={pathname === "/admin/account" ? "page" : undefined}
          className={cx(
            row,
            pathname === "/admin/account"
              ? "bg-white/14 text-white"
              : "text-[#c9ddd0] hover:bg-white/8 hover:text-white active:bg-white/12",
          )}
        >
          <UserRound size={18} strokeWidth={1.9} aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className="block leading-tight">Account</span>
            {email.includes("@") && <span className="block truncate text-[0.74rem] font-normal leading-tight text-[#a9c7b3]">{email}</span>}
          </span>
        </Link>
        <Link
          href="/"
          target="_blank"
          className={cx(row, "text-[#c9ddd0] hover:bg-white/8 hover:text-white active:bg-white/12")}
        >
          <ExternalLink size={18} strokeWidth={1.9} aria-hidden="true" />
          View website
        </Link>
        <form action={logout}>
          <button
            type="submit"
            className={cx(row, "w-full text-[#c9ddd0] hover:bg-white/8 hover:text-white active:bg-white/12")}
          >
            <LogOut size={18} strokeWidth={1.9} aria-hidden="true" />
            Sign out
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop: always visible */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-62 bg-forest lg:block">{menu}</aside>

      {/* Phone and tablet: a bar with a menu button */}
      <div className="sticky top-0 z-30 flex h-14 items-center justify-between bg-forest px-4 lg:hidden">
        <Link href="/admin" className="flex items-center gap-2.5">
          <Image src="/logo-mark.png" alt="" width={26} height={26} className="h-6.5 w-6.5 rounded-md bg-white object-contain p-0.5" />
          <span className="font-bold text-white">{siteName} admin</span>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
          className="relative grid h-11 w-11 place-items-center rounded-lg text-white hover:bg-white/10"
        >
          <Menu size={22} aria-hidden="true" />
          {unread > 0 && <span aria-hidden="true" className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-[#7fdc8c]" />}
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-[#04170f]/55"
          />
          <aside className="absolute inset-y-0 left-0 w-[17rem] max-w-[86vw] bg-forest shadow-[8px_0_40px_-12px_rgba(0,0,0,0.5)]">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute right-2 top-2.5 grid h-11 w-11 place-items-center rounded-lg text-white hover:bg-white/10"
            >
              <X size={20} aria-hidden="true" />
            </button>
            {menu}
          </aside>
        </div>
      )}
    </>
  );
}
