import { getProfileByToken, withProfilesAccess } from "@/lib/profiles";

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

  // Only accept leads for cards that exist.
  if (!(await getProfileByToken(token))) {
    return Response.json({ error: "Unknown card" }, { status: 404 });
  }

  const lead = { owner_token: token, name: name.trim(), contact: contact.trim() };
  const { error } = await withProfilesAccess((db) => db.from("leads").insert(lead));

  if (error) {
    console.error("Supabase insert failed:", error);
    return Response.json({ error: "Could not save lead" }, { status: 500 });
  }

  return Response.json({ ok: true });
}