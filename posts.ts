"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { CATEGORIES, type Category } from "@/lib/types";
import { slugify } from "@/lib/utils";

export interface PostFormState {
  error: string | null;
}

// Defense in depth: even though RLS is the real gate (an unauthenticated
// or non-admin request is rejected at the database no matter what this
// function does), we still check here first so we can fail fast with a
// friendly Indonesian message instead of surfacing a raw Postgres error.
async function requireAdmin() {
  const supabase = createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const { data: allowed } = await supabase.rpc("is_admin");
  if (!allowed) redirect("/admin/login");

  return supabase;
}

export async function createPost(_prevState: PostFormState, formData: FormData): Promise<PostFormState> {
  const supabase = await requireAdmin();

  const title = String(formData.get("title") || "").trim();
  const content = String(formData.get("content") || "").trim();
  const category = String(formData.get("category") || "") as Category;
  const imageUrl = String(formData.get("image_url") || "").trim();

  if (!title) return { error: "Judul wajib diisi" };
  if (!content) return { error: "Konten wajib diisi" };
  if (!CATEGORIES.includes(category)) return { error: "Kategori tidak valid" };

  const {
    data: { user }
  } = await supabase.auth.getUser();

  let slug = slugify(title) || "artikel";
  const { data: existing } = await supabase.from("posts").select("id").eq("slug", slug).maybeSingle();
  if (existing) slug = `${slug}-${Date.now().toString(36)}`;

  const { data: inserted, error } = await supabase
    .from("posts")
    .insert({
      title,
      slug,
      content,
      category,
      image_url: imageUrl || null,
      author_id: user?.id ?? null
    })
    .select("slug")
    .single();

  if (error || !inserted) {
    console.error("createPost error:", error?.message);
    return { error: "Gagal menerbitkan artikel. Coba lagi." };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  redirect(`/post/${inserted.slug}`);
}

export async function deletePost(id: string): Promise<{ error: string | null }> {
  const supabase = await requireAdmin();

  const { error } = await supabase.from("posts").delete().eq("id", id);
  if (error) {
    console.error("deletePost error:", error.message);
    return { error: "Gagal menghapus artikel." };
  }

  revalidatePath("/");
  revalidatePath("/admin");
  return { error: null };
}
