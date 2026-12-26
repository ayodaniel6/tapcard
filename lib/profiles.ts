import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { adminClient, hasSecretKey } from "@/lib/admin";

export type Profile = {
  token: string;
  name: string;
  role: string | null;
  company: string | null;
  bio: string | null;
  phone: string | null;
  email: string | null;
  // Optional: added by supabase/cards.sql
  website?: string | null;
  linkedin?: string | null;
  show_portfolio?: boolean | null;
};

/** Makes "example.com" or "in/name" style input into a full link. */
export function toUrl(value: string | null | undefined, base = "https://") {
  const v = value?.trim();
  if (!v) return null;
  if (/^https?:\/\//i.test(v)) return v;
  return base + v.replace(/^\/+/, "");
}

// Profiles are read on the server with the secret key, so visitors can only
// see the one card they open, never the whole table.
//
// Until supabase/lock-down.sql has been run, the secret key may lack permission;
// then this falls back to the publishable key so cards keep working. After the
// lock-down the public route is closed and only the secret key works.
const publicClient = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  { auth: { persistSession: false } }
);

/** Runs a query with the secret key, retrying with the public key if that isn't permitted yet. */
export async function withProfilesAccess<T extends { error: { message: string } | null }>(
  run: (db: SupabaseClient) => PromiseLike<T>
): Promise<T> {
  if (hasSecretKey()) {
    const res = await run(adminClient());
    if (!res.error) return res;
    console.warn("Secret-key access failed, using public key:", res.error.message);
  }
  return run(publicClient);
}

export async function getProfileByToken(token: string): Promise<Profile | null> {
  const { data, error } = await withProfilesAccess((db) =>
    db.from("profiles").select("*").eq("token", token).maybeSingle()
  );
  if (error) {
    console.error("Profile lookup failed:", error);
    return null;
  }
  return data as Profile | null;
}
