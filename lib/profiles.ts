import { createClient } from "@supabase/supabase-js";

export type Profile = {
  token: string;
  name: string;
  role: string | null;
  company: string | null;
  bio: string | null;
  phone: string | null;
  email: string | null;
};

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

export async function getProfileByToken(token: string): Promise<Profile | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("token", token)
    .maybeSingle();

  if (error) {
    console.error("Profile lookup failed:", error);
    return null;
  }
  return data as Profile | null;
}