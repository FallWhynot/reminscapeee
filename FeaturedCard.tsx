import Link from "next/link";
import type { Post } from "@/lib/types";
import { Chip, MetaRow } from "@/components/PostMeta";
import { excerptOf } from "@/lib/utils";

export default function FeaturedCard({ post, commentCount = 0 }: { post: Post; commentCount?: number }) {
  return (
    <Link
      href={`/post/${post.slug}`}
      className="group block relative border border-border rounded-lg bg-card overflow-hidden mb-10"
    >
      <div
        className="w-full aspect-[16/8] bg-cover bg-center relative after:absolute after:inset-0 after:bg-gradient-to-t after:from-bg/60 after:to-transparent"
        style={{
          backgroundImage: post.image_url
            ? `url('${post.image_url}')`
            : "linear-gradient(135deg,#1d1d21,#232328)"
        }}
      />
      <div className="p-7 pt-6">
        <div className="mb-3.5">
          <Chip category={post.category} />
        </div>
        <h2 className="font-serif font-semibold text-[2rem] leading-[1.18] tracking-tight mb-3 group-hover:text-accent-bright transition-colors">
          {post.title}
        </h2>
        <p className="text-text-secondary text-[1.02rem] leading-relaxed mb-4 max-w-[62ch]">
          {excerptOf(post.content, 190)}
        </p>
        <MetaRow createdAt={post.created_at} content={post.content} commentCount={commentCount} />
      </div>
    </Link>
  );
}
