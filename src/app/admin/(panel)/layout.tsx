import { Sidebar } from "@/components/admin/Sidebar";
import { currentAdmin, requireAdmin } from "@/lib/auth";
import { readStored } from "@/lib/data";
import { countEnquiries, storeKind } from "@/lib/store";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const [data, { unread }, email] = await Promise.all([readStored(), countEnquiries(), currentAdmin()]);
  return (
    <>
      <Sidebar
        siteName={data.site.name}
        unread={unread}
        drafts={data.posts.filter((p) => !p.published).length}
        connected={storeKind() === "mongodb"}
        email={email ?? ""}
      />
      <div className="lg:pl-62">
        <main className="mx-auto w-full max-w-[76rem] px-4 pb-16 pt-6 sm:px-6 lg:px-10 lg:pt-9">{children}</main>
      </div>
    </>
  );
}
