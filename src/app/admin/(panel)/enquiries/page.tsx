import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { deleteEnquiry, setEnquiryRead } from "@/app/admin/actions";
import { ConfirmButton } from "@/components/admin/ConfirmButton";
import { Badge, EmptyState, PageHeader, button, cx, panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { readStored, serviceNames } from "@/lib/data";
import { listEnquiries } from "@/lib/store";

// Admin pages wait for the signed-in check, so they are allowed to block while loading.
export const instant = false;

export default async function EnquiriesPage({ searchParams }: { searchParams: Promise<{ show?: string }> }) {
  await requireAdmin();
  const [{ show }, all, data] = await Promise.all([searchParams, listEnquiries(200), readStored()]);
  const names = serviceNames(data.categories);
  const unreadOnly = show === "unread";
  const unread = all.filter((e) => !e.read).length;
  const enquiries = unreadOnly ? all.filter((e) => !e.read) : all;

  const when = (iso: string) =>
    new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Karachi" }).format(
      new Date(iso),
    );

  const tab = (active: boolean) =>
    cx(
      "inline-flex h-9 items-center gap-2 rounded-lg px-3.5 text-[0.9rem] font-semibold transition-colors duration-150",
      active ? "bg-white text-ink shadow-[0_1px_2px_rgba(6,43,28,0.12)]" : "text-slate hover:text-ink",
    );

  return (
    <>
      <PageHeader
        title="Enquiries"
        description="Quote requests sent through the contact form, newest first. Times are Pakistan time."
      >
        <nav aria-label="Show" className="flex rounded-[10px] bg-[#e4ebe7] p-1">
          <Link href="/admin/enquiries" aria-current={!unreadOnly ? "page" : undefined} className={tab(!unreadOnly)}>
            All <span className="tabular-nums text-slate">{all.length}</span>
          </Link>
          <Link href="/admin/enquiries?show=unread" aria-current={unreadOnly ? "page" : undefined} className={tab(unreadOnly)}>
            Unread <span className="tabular-nums text-slate">{unread}</span>
          </Link>
        </nav>
      </PageHeader>

      {enquiries.length === 0 ? (
        <EmptyState title={unreadOnly && all.length > 0 ? "You have read everything" : "No enquiries yet"}>
          {unreadOnly && all.length > 0
            ? "New quote requests will show up here as unread."
            : "When someone fills in the contact form on the website, their message appears here with their email and the services they picked."}
        </EmptyState>
      ) : (
        <ul className="space-y-3">
          {enquiries.map((e) => {
            const services = e.services
              .split(",")
              .filter(Boolean)
              .map((s) => names[s] ?? s);
            return (
              <li key={e.id} className={cx(panel, !e.read && "border-[#9fd0ae] bg-[#fbfefc]")}>
                <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-1 px-5 pt-4">
                  <h2 className="flex flex-wrap items-center gap-2.5 text-[1.08rem] font-semibold">
                    {e.name}
                    {e.company && <span className="font-normal text-slate">{e.company}</span>}
                    {!e.read && <Badge tone="green">New</Badge>}
                  </h2>
                  <time className="text-[0.86rem] tabular-nums text-slate">{when(e.createdAt)}</time>
                </div>

                {services.length > 0 && (
                  <ul className="mt-2.5 flex flex-wrap gap-1.5 px-5">
                    {services.map((s) => (
                      <li key={s} className="rounded-md bg-[#eef3f0] px-2 py-0.5 text-[0.82rem] font-medium text-[#2c3a57]">
                        {s}
                      </li>
                    ))}
                  </ul>
                )}

                <p className="mt-3 max-w-[78ch] whitespace-pre-wrap px-5 text-[0.97rem] leading-relaxed">{e.message}</p>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[#e9efeb] px-5 py-3">
                  <a href={`mailto:${e.email}`} className={button.primary}>
                    <Mail size={16} aria-hidden="true" />
                    Reply to {e.email}
                  </a>
                  {e.phone && (
                    <a href={`tel:${e.phone.replace(/[^\d+]/g, "")}`} className={button.secondary}>
                      <Phone size={16} aria-hidden="true" />
                      {e.phone}
                    </a>
                  )}
                  <span className="flex-1" />
                  <form action={setEnquiryRead.bind(null, e.id, !e.read)}>
                    <button type="submit" className={button.quiet}>
                      {e.read ? "Mark as unread" : "Mark as read"}
                    </button>
                  </form>
                  <form action={deleteEnquiry.bind(null, e.id)}>
                    <ConfirmButton message={`Delete the enquiry from ${e.name}? This cannot be undone.`} className={button.danger}>
                      Delete
                    </ConfirmButton>
                  </form>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
