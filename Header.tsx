"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS } from "@/lib/types";

function hrefFor(item: string) {
  return item === "Beranda" ? "/" : `/kategori/${encodeURIComponent(item)}`;
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isAdminArea = pathname?.startsWith("/admin");

  return (
    <header className="sticky top-0 z-50 border-b border-border-soft bg-bg/90 backdrop-blur">
      <div className="max-w-[1180px] mx-auto px-5 md:px-7 flex items-center justify-between h-[72px]">
        <Link href="/" className="font-serif italic font-semibold text-2xl tracking-tight">
          reminscape<span className="text-accent not-italic">.</span>
        </Link>

        <nav className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.map((item) => {
            const href = hrefFor(item);
            const active = pathname === href;
            return (
              <Link
                key={item}
                href={href}
                className={`relative px-3.5 py-2 text-[.905rem] rounded-[3px] transition-colors whitespace-nowrap ${
                  active ? "text-text" : "text-text-secondary hover:text-text hover:bg-card"
                }`}
              >
                {item}
                {active && (
                  <span className="absolute left-3.5 right-3.5 -bottom-px h-[2px] bg-accent rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center text-text"
            aria-label="Buka menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
          <Link
            href="/admin"
            title="✦"
            aria-label="Panel Editor"
            className={`w-9 h-9 rounded-full flex items-center justify-center text-lg transition-colors ${
              isAdminArea ? "text-accent" : "text-text-tertiary hover:text-accent"
            }`}
          >
            ✦
          </Link>
        </div>
      </div>

      {open && (
        <nav className="md:hidden max-w-[1180px] mx-auto px-5 pb-4 flex flex-col border-t border-border-soft">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item}
              href={hrefFor(item)}
              onClick={() => setOpen(false)}
              className="py-2.5 text-[1rem] text-text-secondary"
            >
              {item}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
