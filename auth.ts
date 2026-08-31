"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export interface AuthState {
  error: string | null;
}

export async function signIn(_prevState: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    return { error: "Email dan kata sandi wajib diisi" };
  }

  const supabase = createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error || !data.user) {
    return { error: "Email atau kata sandi salah" };
  }

  // Being a valid Supabase Auth user is not enough on its own — confirm
  // the account is on the admin allow-list before granting access.
  // is_admin() reads admin_users under SECURITY DEFINER so this works
  // even though the table itself has no public read policy.
  const { data: allowed, error: adminError } = await supabase.rpc("is_admin");

  if (adminError || !allowed) {
    await supabase.auth.signOut();
    return { error: "Akun ini tidak memiliki akses admin" };
  }

  redirect("/admin");
}

export async function signOut(): Promise<void> {
  const supabase = createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
