import "server-only";
import { createClient } from "@/lib/supabase/server";
import type { Category, Post, PostWithCommentCount, Comment } from "@/lib/types";

// Read-only data helpers for Server Components. Every call goes through
// the anon-key client, so results are exactly what an anonymous visitor
// is allowed to see under RLS — there is no special "admin" read path
// here, admin pages fetch through these same functions.

export async function getPosts(category?: Category): Promise<Post[]> {
  const supabase = createClient();
  let query = supabase.from("posts").select("*").order("created_at", { ascending: false });
  if (category) query = query.eq("category", category);
  const { data, error } = await query;
  if (error) {
    console.error("getPosts error:", error.message);
    return [];
  }
  return data ?? [];
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const supabase = createClient();
  const { data, error } = await supabase.from("posts").select("*").eq("slug", slug).maybeSingle();
  if (error) {
    console.error("getPostBySlug error:", error.message);
    return null;
  }
  return data;
}

export async function getRelatedPosts(category: Category, excludeId: string, limit = 3): Promise<Post[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*")
    .eq("category", category)
    .neq("id", excludeId)
    .order("created_at", { ascending: false })
    .limit(limit);
  if (error) {
    console.error("getRelatedPosts error:", error.message);
    return [];
  }
  return data ?? [];
}

export async function getPopularPosts(limit = 5): Promise<PostWithCommentCount[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("*, comments(count)")
    .order("created_at", { ascending: false })
    .limit(50); // recent pool to rank within, keeps the query cheap
  if (error) {
    console.error("getPopularPosts error:", error.message);
    return [];
  }
  const posts = (data ?? []) as PostWithCommentCount[];
  return posts
    .sort((a, b) => (b.comments?.[0]?.count ?? 0) - (a.comments?.[0]?.count ?? 0))
    .slice(0, limit);
}

export async function getComments(postId: string): Promise<Comment[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from("comments")
    .select("*")
    .eq("post_id", postId)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("getComments error:", error.message);
    return [];
  }
  return data ?? [];
}

export async function getVisitCount(): Promise<number> {
  const supabase = createClient();
  const { data, error } = await supabase.from("site_stats").select("total_visits").eq("id", 1).maybeSingle();
  if (error) {
    console.error("getVisitCount error:", error.message);
    return 0;
  }
  return data?.total_visits ?? 0;
}
