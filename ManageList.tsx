"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { deletePost } from "@/app/actions/posts";
import { formatDateID } from "@/lib/utils";
import type { Post } from "@/lib/types";

export default function ManageList({ posts }: { posts: (Post & { commentCount: number })[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleDelete(id: string, title: string) {
    if (!confirm(`Yakin ingin menghapus artikel "${title}"?`)) return;
    startTransition(async () => {
      await deletePost(id);
      router.refresh();
    });
  }

  if (posts.length === 0) {
    return <div className="text-center text-text-tertiary text-[.88rem] py-9 px-5">Belum ada artikel yang diterbitkan.</div>;
  }

  return (
    <div className="flex flex-col border border-border rounded-md overflow-hidden bg-card">
      {posts.map((p) => (
        <div key={p.id} className="flex items-center gap-4 px-5 py-3.5 border-b border-border-soft last:border-b-0">
          <div
            className="w-[52px] h-10 rounded-[3px] flex-shrink-0 bg-cover bg-center"
            style={{
              backgroundImage: p.image_url ? `url('${p.image_url}')` : "linear-gradient(135deg,#232328,#2c2c33)"
            }}
          />
          <div className="flex-1 min-w-0">
            <div className="text-[.94rem] font-medium mb-0.5 truncate">{p.title || "(Tanpa judul)"}</div>
            <div className="text-[.78rem] text-text-tertiary">
              {p.category} · {formatDateID(p.created_at)} · {p.commentCount} komentar
            </div>
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <a href={`/post/${p.slug}`} target="_blank" rel="noreferrer" className="btn btn-ghost text-[.82rem] px-3.5 py-1.5">
              Lihat
            </a>
            <button
              className="btn btn-danger text-[.82rem] px-3.5 py-1.5"
              disabled={isPending}
              onClick={() => handleDelete(p.id, p.title)}
            >
              Hapus
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
