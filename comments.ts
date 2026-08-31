"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isValidEmail } from "@/lib/utils";

export interface CommentFormState {
  error: string | null;
  fieldErrors?: { name?: string; email?: string; content?: string };
  success?: boolean;
}

// No auth check here on purpose — reading posts and posting comments is
// the one write capability the public IS meant to have. Validation is
// duplicated from the client (server-side is what actually matters; the
// database's own CHECK constraints are the final backstop either way).
export async function addComment(
  postId: string,
  postSlug: string,
  _prevState: CommentFormState,
  formData: FormData
): Promise<CommentFormState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const content = String(formData.get("content") || "").trim();

  const fieldErrors: CommentFormState["fieldErrors"] = {};
  if (!name) fieldErrors.name = "Nama wajib diisi";
  if (!email || !isValidEmail(email)) fieldErrors.email = "Email tidak valid";
  if (!content) fieldErrors.content = "Komentar tidak boleh kosong";

  if (Object.keys(fieldErrors).length > 0) {
    return { error: "Periksa kembali isian kamu", fieldErrors };
  }

  const supabase = createClient();
  const { error } = await supabase.from("comments").insert({
    post_id: postId,
    name,
    email,
    content
  });

  if (error) {
    console.error("addComment error:", error.message);
    return { error: "Gagal mengirim komentar. Coba lagi." };
  }

  revalidatePath(`/post/${postSlug}`);
  revalidatePath("/");
  return { error: null, success: true };
}
