import { createClient } from "@supabase/supabase-js";
import { cacheLife, cacheTag } from "next/cache";

export type Kind = "project" | "log";
export type Spec = { label: string; value: string };

export type Entry = {
  id: string;
  kind: Kind;
  slug: string;
  title: string;
  summary: string;
  body: string;
  specs: Spec[];
  cover_url: string | null;
  published: boolean;
  published_at: string;
  created_at: string;
  updated_at: string;
};

export const ENTRIES_TAG = "entries";

// Public reads use the publishable key; RLS only exposes published entries.
const publicClient = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  { auth: { persistSession: false } }
);

// If Supabase fails, keep the empty result only briefly so the site recovers on its own.
const RETRY_SOON = { stale: 300, revalidate: 60, expire: 3600 };

export async function getEntries(kind: Kind): Promise<Entry[]> {
  "use cache";
  cacheTag(ENTRIES_TAG);

  const { data, error } = await publicClient
    .from("entries")
    .select("*")
    .eq("kind", kind)
    .eq("published", true)
    // Newest first. The Date field in the editor controls the order.
    .order("published_at", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error(`Could not load ${kind} entries:`, error.message);
    cacheLife(RETRY_SOON);
    return [];
  }
  cacheLife("hours");
  return (data ?? []) as Entry[];
}

export async function getEntry(kind: Kind, slug: string): Promise<Entry | null> {
  "use cache";
  cacheTag(ENTRIES_TAG);

  const { data, error } = await publicClient
    .from("entries")
    .select("*")
    .eq("kind", kind)
    .eq("slug", slug)
    .eq("published", true)
    .maybeSingle();

  if (error) {
    console.error(`Could not load ${kind} "${slug}":`, error.message);
    cacheLife(RETRY_SOON);
    return null;
  }
  cacheLife("hours");
  return data as Entry | null;
}

export const kindPath: Record<Kind, string> = { project: "/work", log: "/log" };

export function formatDate(iso: string) {
  const [y, m, d] = iso.slice(0, 10).split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function readingTime(body: string) {
  const words = body.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
