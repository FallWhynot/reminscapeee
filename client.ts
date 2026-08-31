import { createBrowserClient } from "@supabase/ssr";

// Browser-side Supabase client. Uses the public anon key only — safe to
// ship to the client because every table is protected by Row Level
// Security (see supabase/schema.sql). This client can never write a post,
// only read published posts and insert comments, no matter what the UI
// code does, because the database itself enforces it.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
