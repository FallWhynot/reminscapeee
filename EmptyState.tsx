import Link from "next/link";

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center text-center py-24 px-5 gap-6">
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[120px] h-[120px] opacity-90">
        <rect x="34" y="26" width="132" height="108" rx="6" stroke="#3a3a41" strokeWidth="2" />
        <path d="M34 46h132" stroke="#3a3a41" strokeWidth="2" />
        <circle cx="48" cy="36" r="2.4" fill="#c9a24b" />
        <circle cx="58" cy="36" r="2.4" fill="#3a3a41" />
        <circle cx="68" cy="36" r="2.4" fill="#3a3a41" />
        <path
          d="M54 64h60M54 78h92M54 92h92M54 106h72"
          stroke="#2a2a2f"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
      <h2 className="font-serif font-medium text-2xl">Belum ada artikel yang diterbitkan</h2>
      <p className="text-text-secondary text-[.98rem] max-w-[36ch] leading-relaxed">
        Ruang ini masih kosong. Masuk sebagai admin untuk menulis catatan pertama tentang berita, balap, gaya
        hidup, sastra, atau jurnalistik.
      </p>
      <Link href="/admin" className="btn btn-primary">
        Buka Panel Editor
      </Link>
    </div>
  );
}
