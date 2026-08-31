import type { Comment } from "@/lib/types";
import { colorFromString, formatDateID, initialsOf } from "@/lib/utils";

export default function CommentList({ comments }: { comments: Comment[] }) {
  if (comments.length === 0) {
    return <p className="text-text-tertiary text-[.9rem] py-2.5 pb-6">Belum ada komentar. Jadilah yang pertama menanggapi tulisan ini.</p>;
  }

  return (
    <div className="flex flex-col gap-5">
      {comments.map((c) => (
        <div key={c.id} className="flex gap-3">
          <div
            className="w-[38px] h-[38px] rounded-full flex-shrink-0 flex items-center justify-center text-[.8rem] font-bold text-white"
            style={{ background: colorFromString(c.name) }}
          >
            {initialsOf(c.name)}
          </div>
          <div className="flex-1">
            <div className="flex items-baseline gap-2.5 mb-1 flex-wrap">
              <span className="font-semibold text-[.92rem]">{c.name}</span>
              <span className="text-[.76rem] text-text-tertiary">{formatDateID(c.created_at)}</span>
            </div>
            <div className="text-text-secondary text-[.92rem] leading-relaxed">{c.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
