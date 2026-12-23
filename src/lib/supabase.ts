import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL || "https://placeholder.supabase.co";
const key = [import.meta.env.VITE_SUPABASE_ANON_KEY].find((k) => k?.startsWith("sb_publishable_")) ?? "sb_publishable_MxaFuewpkwMEa8aenFsrQA_C5eBpFwH";

export const supabase = createClient(url, key, {
  auth: { persistSession: true, autoRefreshToken: true, storage: typeof window !== "undefined" ? window.localStorage : undefined },
});
