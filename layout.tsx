import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/actions/auth";
import Link from "next/link";

// Authoritative admin gate for every route under /admin except
// /admin/login (which lives outside this route group on purpose, so it is
// never wrapped by this check — see app/admin/login/page.tsx).
//
// Two things are verified, not just one:
//   1. Is there a logged-in Supabase Auth user at all?
//   2. Is that user's id present in the admin_users allow-list?
// Both middleware.ts (fast path) and RLS on every table (final backstop)
// duplicate this check, so a bug here alone can't expose write access.
export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();

  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) redirect("/admin/login");

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    redirect("/admin/login");
  }

  return (
    <div className="max-w-[1180px] mx-auto px-5 md:px-7 pt-9 pb-24">
      <div className="flex items-center justify-between mb-7 flex-wrap gap-3.5">
        <div className="flex items-center gap-3">
          <div className="w-[34px] h-[34px] rounded-full bg-accent/10 text-accent flex items-center justify-center text-[1.05rem]">
            ✦
          </div>
          <div>
            <h1 className="font-serif font-semibold text-2xl m-0">Panel Editor</h1>
            <p className="text-[.85rem] text-text-secondary m-0 mt-0.5">Tulis dan kelola artikel reminscape</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <Link href="/" className="btn btn-ghost text-[.85rem]">
            Kembali ke Situs
          </Link>
          <form action={signOut}>
            <button type="submit" className="btn btn-ghost text-[.85rem]">
              Keluar
            </button>
          </form>
        </div>
      </div>
      {children}
    </div>
  );
}
