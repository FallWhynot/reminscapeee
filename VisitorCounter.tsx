"use client";

import { useEffect, useState } from "react";

const SESSION_FLAG = "reminscape_session_seen";

export default function VisitorCounter({ initialCount }: { initialCount: number }) {
  const [count, setCount] = useState(initialCount);

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_FLAG)) return;
    sessionStorage.setItem(SESSION_FLAG, "1");

    fetch("/api/visit", { method: "POST" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.total) setCount(data.total);
      })
      .catch(() => {
        /* non-critical — counter just won't tick up this visit */
      });
  }, []);

  return (
    <div className="border border-border rounded-md bg-card p-5">
      <h4 className="text-[.83rem] font-semibold text-text-secondary mb-4">Total Kunjungan</h4>
      <div className="mb-1">
        <span className="font-serif text-[2.3rem] font-semibold tracking-tight">
          {count.toLocaleString("id-ID")}
        </span>
      </div>
      <span className="inline-flex items-center gap-1.5 text-[.76rem] font-semibold text-green">
        <span className="live-dot" />
        Langsung
      </span>
    </div>
  );
}
