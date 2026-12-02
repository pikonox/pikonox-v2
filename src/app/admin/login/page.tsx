import Image from "next/image";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { LoginForm } from "@/components/admin/LoginForm";

// Admin pages wait for the signed-in check, so they are allowed to block while loading.
export const instant = false;

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="grid min-h-dvh place-items-center bg-forest px-5 py-10">
      <div className="w-full max-w-[24rem]">
        <p className="mb-6 flex items-center justify-center gap-2.5 text-white">
          <Image src="/logo-mark.png" alt="" width={32} height={32} className="h-8 w-8 rounded-md bg-white object-contain p-0.5" />
          <span className="text-[1.15rem] font-bold tracking-[-0.01em]">PikoNox</span>
        </p>
        <div className="rounded-2xl bg-white p-7 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)]">
          <h1 className="text-[1.4rem] font-bold">Sign in to the admin</h1>
          <p className="mt-1 text-slate">Use your admin email and password to manage the website.</p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
