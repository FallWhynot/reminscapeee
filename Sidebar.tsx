import Link from "next/link";
import VisitorCounter from "@/components/VisitorCounter";
import type { PostWithCommentCount } from "@/lib/types";

export default function Sidebar({
  visitCount,
  popularPosts
}: {
  visitCount: number;
  popularPosts: PostWithCommentCount[];
}) {
  return (
    <aside className="flex flex-col gap-5 md:sticky md:top-24 self-start">
      <VisitorCounter initialCount={visitCount} />

      <div className="border border-border rounded-md bg-card p-5">
        <div className="w-[46px] h-[46px] rounded-full bg-gradient-to-br from-accent to-[#8a6d2c] flex items-center justify-center font-serif font-semibold text-[#171512] text-lg mb-3.5">
          R
        </div>
        <div className="font-semibold text-[.95rem] mb-0.5">Penulis reminscape</div>
        <p className="text-text-secondary text-[.88rem] leading-relaxed">
          Ruang pribadi untuk merekam berita, dunia balap, gaya hidup, sastra, dan catatan jurnalistik — ditulis
          apa adanya, disimpan seutuhnya.
        </p>
      </div>

      <div className="border border-border rounded-md bg-card p-5">
        <h4 className="text-[.83rem] font-semibold text-text-secondary mb-4">Artikel Terpopuler</h4>
        {popularPosts.length === 0 ? (
          <p className="text-text-tertiary text-[.85rem]">Belum ada data popularitas.</p>
        ) : (
          <ul className="flex flex-col">
            {popularPosts.map((p, idx) => (
              <li
                key={p.id}
                className={`flex gap-3 items-start py-3 ${idx > 0 ? "border-t border-border-soft" : ""}`}
              >
                <span className="font-serif text-[1.05rem] text-text-tertiary w-[18px] pt-px flex-shrink-0">
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <Link href={`/post/${p.slug}`} className="text-[.88rem] font-medium leading-tight block mb-1 hover:text-accent">
                    {p.title}
                  </Link>
                  <span className="text-[.75rem] text-text-tertiary">
                    {p.comments?.[0]?.count ?? 0} komentar
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </aside>
  );
}
