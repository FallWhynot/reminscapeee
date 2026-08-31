import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getPostBySlug, getRelatedPosts, getComments } from "@/lib/data";
import { Chip, MetaRow } from "@/components/PostMeta";
import PostCard from "@/components/PostCard";
import CommentForm from "@/components/CommentForm";
import CommentList from "@/components/CommentList";

export const revalidate = 0;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug);
  return { title: post ? `${post.title} — reminscape` : "reminscape" };
}

function paragraphsOf(content: string) {
  return content
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  const [related, comments] = await Promise.all([
    getRelatedPosts(post.category, post.id),
    getComments(post.id)
  ]);

  return (
    <div className="max-w-[1180px] mx-auto px-5 md:px-7 pt-10 pb-24">
      <Link href="/" className="inline-flex items-center gap-1.5 text-text-secondary text-[.88rem] mb-6 hover:text-accent">
        ← Kembali ke Beranda
      </Link>

      <div className="max-w-[760px] mx-auto mb-8">
        <div className="mb-4">
          <Chip category={post.category} />
        </div>
        <h1 className="font-serif font-semibold text-[2rem] sm:text-[2.6rem] leading-[1.16] tracking-tight mb-4.5">
          {post.title}
        </h1>
        <MetaRow createdAt={post.created_at} content={post.content} commentCount={comments.length} />
      </div>

      {post.image_url && (
        <div className="max-w-[900px] mx-auto mb-9 rounded-lg overflow-hidden border border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.image_url} alt={post.title} className="w-full block" />
        </div>
      )}

      <div className="max-w-[700px] mx-auto text-[1.13rem] leading-[1.85] text-[#dedcd6]">
        {paragraphsOf(post.content).map((p, i) => (
          <p key={i} className="mb-6">
            {p}
          </p>
        ))}
      </div>

      <div className="max-w-[700px] mx-auto h-px bg-border my-12" />

      {related.length > 0 && (
        <div className="max-w-[900px] mx-auto mb-16">
          <h4 className="text-[.9rem] text-text-secondary font-semibold mb-4.5">Artikel terkait</h4>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4.5">
            {related.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        </div>
      )}

      <div className="max-w-[700px] mx-auto">
        <h4 className="text-[1.15rem] font-semibold font-serif mb-6">Komentar ({comments.length})</h4>
        <CommentForm postId={post.id} postSlug={post.slug} />
        <CommentList comments={comments} />
      </div>
    </div>
  );
}
