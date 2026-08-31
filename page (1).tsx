import { createClient } from "@/lib/supabase/server";
import AdminEditorForm from "@/components/AdminEditorForm";
import ManageList from "@/components/ManageList";

export const revalidate = 0;

// Fetched directly here (rather than through lib/data.ts) because the
// admin list wants every post's comment count for management context —
// same underlying table, same RLS-gated anon-key client either way.
async function getAllPostsWithCounts() {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*, comments(count)")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("getAllPostsWithCounts error:", error.message);
    return [];
  }
  return (data ?? []).map((p) => ({ ...p, commentCount: p.comments?.[0]?.count ?? 0 }));
}

export default async function AdminDashboardPage() {
  const posts = await getAllPostsWithCounts();

  return (
    <>
      <AdminEditorForm />
      <div className="mt-14">
        <h3 className="text-[1rem] font-semibold text-text-secondary mb-4.5">Artikel Terbit ({posts.length})</h3>
        <ManageList posts={posts} />
      </div>
    </>
  );
}
