import { formatDateID, readTimeID } from "@/lib/utils";

export function Chip({ category }: { category: string }) {
  return (
    <span className="chip" data-cat={category}>
      <span className="swatch" />
      {category}
    </span>
  );
}

export function MetaRow({
  createdAt,
  content,
  commentCount
}: {
  createdAt: string;
  content: string;
  commentCount: number;
}) {
  return (
    <div className="flex items-center gap-4 text-text-tertiary text-[.84rem] flex-wrap">
      <span>{formatDateID(createdAt)}</span>
      <span className="inline-flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5 opacity-75">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 3" />
        </svg>
        {readTimeID(content)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5 opacity-75">
          <path d="M21 11.5a8.4 8.4 0 0 1-8.9 8.4A9 9 0 0 1 3 12a8.4 8.4 0 0 1 8.4-8.5 8.5 8.5 0 0 1 8.5 8" />
          <path d="M3 21l1.9-4.5" />
        </svg>
        {commentCount} komentar
      </span>
    </div>
  );
}
