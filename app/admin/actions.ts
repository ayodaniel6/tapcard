"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { updateTag } from "next/cache";
import {
  SESSION_COOKIE,
  SESSION_DAYS,
  adminClient,
  SETUP_MESSAGE,
  createSessionToken,
  hasSecretKey,
  passwordMatches,
  requireAdmin,
  slugify,
} from "@/lib/admin";
import { ENTRIES_TAG, type Kind, type Spec } from "@/lib/entries";

export type FormState = { error?: string; saved?: string } | undefined;

export async function login(_: FormState, formData: FormData): Promise<FormState> {
  if (!process.env.ADMIN_PASSWORD) {
    return { error: "ADMIN_PASSWORD isn't set on the server yet." };
  }
  const password = String(formData.get("password") ?? "");
  if (!passwordMatches(password)) {
    await new Promise((r) => setTimeout(r, 600)); // slow down guessing
    return { error: "Wrong password." };
  }
  (await cookies()).set(SESSION_COOKIE, createSessionToken(Date.now()), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  });
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

function parseSpecs(raw: string): Spec[] {
  try {
    const value = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return value
      .map((s) => ({ label: String(s?.label ?? "").trim(), value: String(s?.value ?? "").trim() }))
      .filter((s) => s.label && s.value)
      .slice(0, 12);
  } catch {
    return [];
  }
}

export async function saveEntry(_: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  if (!hasSecretKey()) return { error: SETUP_MESSAGE };

  const id = String(formData.get("id") ?? "") || null;
  const kind = String(formData.get("kind")) as Kind;
  const title = String(formData.get("title") ?? "").trim();
  const slug = slugify(String(formData.get("slug") ?? "") || title);
  const intent = String(formData.get("intent") ?? "draft");

  if (kind !== "project" && kind !== "log") return { error: "Choose Project or Field log." };
  if (!title) return { error: "Give it a title." };
  if (!slug) return { error: "The URL slug can't be empty." };

  const date = String(formData.get("published_at") ?? "");
  const row = {
    kind,
    title,
    slug,
    summary: String(formData.get("summary") ?? "").trim(),
    body: String(formData.get("body") ?? ""),
    specs: parseSpecs(String(formData.get("specs") ?? "[]")),
    cover_url: String(formData.get("cover_url") ?? "").trim() || null,
    published: intent === "publish",
    ...(/^\d{4}-\d{2}-\d{2}$/.test(date) ? { published_at: date } : {}),
    updated_at: new Date().toISOString(),
  };

  const db = adminClient();
  const result = id
    ? await db.from("entries").update(row).eq("id", id).select("id").single()
    : await db.from("entries").insert(row).select("id").single();

  if (result.error) {
    if (result.error.code === "23505") return { error: `Another entry already uses the URL "${slug}".` };
    console.error("Save failed:", result.error);
    return { error: `Couldn't save: ${result.error.message}` };
  }

  updateTag(ENTRIES_TAG);

  if (!id) redirect(`/admin/edit/${result.data.id}?saved=${row.published ? "published" : "draft"}`);
  return { saved: row.published ? "Published. It's live." : "Saved as a draft. Only you can see it." };
}

export async function deleteEntry(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  if (id && hasSecretKey()) {
    const { error } = await adminClient().from("entries").delete().eq("id", id);
    if (error) console.error("Delete failed:", error);
    updateTag(ENTRIES_TAG);
  }
  redirect("/admin");
}
