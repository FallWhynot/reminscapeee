import Link from "next/link";
import type { Post } from "@/lib/types";
import { Chip, MetaRow } from "@/components/PostMeta";
import { excerptOf } from "@/lib/utils";

export default function PostCard({ post, commentCount = 0 }: { post: Post; commentCount?: number }) {
  return (
    <Link
      href={`/post/${post.slug}`}
      className="flex flex-col border border-border rounded-md bg-card overflow-hidden transition-colors hover:border-[#3a3a41] hover:bg-card-hover"
    >
      <div
        className="w-full aspect-[16/9] bg-cover bg-center"
        style={{
          backgroundImage: post.image_url
            ? `url('${post.image_url}')`
            : "linear-gradient(135deg,#1d1d21,#26262c)"
        }}
      />
      <div className="p-[18px] flex flex-col gap-2.5 flex-1">
        <Chip category={post.category} />
        <h3 className="font-serif font-medium text-[1.18rem] leading-tight tracking-tight">{post.title}</h3>
        <p className="text-text-secondary text-[.89rem] leading-snug flex-1 line-clamp-2">
          {excerptOf(post.content, 110)}
        </p>
        <MetaRow createdAt={post.created_at} content={post.content} commentCount={commentCount} />
      </div>
    </Link>
  );
}
