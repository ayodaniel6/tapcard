import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

export async function POST(request: Request) {
  let body: { token?: string; name?: string; contact?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { token, name, contact } = body;

  if (!token || typeof token !== "string") {
    return Response.json({ error: "Missing token" }, { status: 400 });
  }
  if (!name || !contact) {
    return Response.json({ error: "Name and contact are required" }, { status: 400 });
  }
  if (name.length > 200 || contact.length > 200) {
    return Response.json({ error: "Field too long" }, { status: 400 });
  }

  const { error } = await supabase
    .from("leads")
    .insert({ owner_token: token, name: name.trim(), contact: contact.trim() });

  if (error) {
    console.error("Supabase insert failed:", error);
    return Response.json({ error: "Could not save lead" }, { status: 500 });
  }

  return Response.json({ ok: true });
}