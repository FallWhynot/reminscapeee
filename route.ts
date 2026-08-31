import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

// POST increments the counter once (called by the client only the first
// time a browser session hits the site — see VisitorCounter.tsx). This
// goes through the increment_visits() RPC, which is the only write path
// site_stats allows (no direct UPDATE policy exists for anon/authenticated).
export async function POST() {
  const supabase = createClient();
  const { data, error } = await supabase.rpc("increment_visits");
  if (error) {
    console.error("increment_visits error:", error.message);
    return NextResponse.json({ error: "Gagal memperbarui data kunjungan" }, { status: 500 });
  }
  return NextResponse.json({ total: data });
}
