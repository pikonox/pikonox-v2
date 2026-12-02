import { PasswordForm } from "@/components/admin/PasswordForm";
import { Notice, PageHeader, cx, panel } from "@/components/admin/ui";
import { currentAdmin, requireAdmin, usesAccounts } from "@/lib/auth";

// Admin pages wait for the signed-in check, so they are allowed to block while loading.
export const instant = false;

export default async function AccountPage() {
  await requireAdmin();
  const [email, accounts] = await Promise.all([currentAdmin(), usesAccounts()]);

  return (
    <>
      <PageHeader title="Account" description="The email and password you use to sign in to this admin." />
      {accounts ? (
        <div className={cx(panel, "max-w-[34rem] p-5 sm:p-6")}>
          <p className="text-[0.875rem] font-semibold">Signed in as</p>
          <p className="mt-0.5 break-all text-slate">{email}</p>
          <h2 className="mt-6 border-t border-[#e4ebe7] pt-5 text-[1.05rem] font-semibold">Change password</h2>
          <PasswordForm />
        </div>
      ) : (
        <Notice>
          No admin account has been created yet, so sign-in is using the single password in the .env.local file. Create
          an account with “npm run seed:admin” and it will appear here.
        </Notice>
      )}
    </>
  );
}
