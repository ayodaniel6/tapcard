import { createHmac, timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

// Server-only helpers for the private editor at /admin.
// Required env vars: ADMIN_PASSWORD, SUPABASE_SECRET_KEY.

export const SESSION_COOKIE = "portfolio_admin";
export const SESSION_DAYS = 14;

function secret() {
  const s = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD;
  if (!s) throw new Error("ADMIN_PASSWORD is not set");
  return s;
}

function sign(value: string) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  return ab.length === bb.length && timingSafeEqual(ab, bb);
}

export function passwordMatches(input: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  // Compare HMACs so lengths always match.
  return safeEqual(sign(`pw:${input}`), sign(`pw:${expected}`));
}

export function createSessionToken(now: number) {
  const expires = String(now + SESSION_DAYS * 24 * 60 * 60 * 1000);
  return `${expires}.${sign(`session:${expires}`)}`;
}

export function isValidSession(token: string | undefined, now: number) {
  if (!token) return false;
  const [expires, mac] = token.split(".");
  if (!expires || !mac) return false;
  if (!safeEqual(mac, sign(`session:${expires}`))) return false;
  return Number(expires) > now;
}

export async function isAdmin() {
  // Read the cookie first: it marks this as request-time work, so nothing
  // here is baked into a static page at build time.
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!process.env.ADMIN_PASSWORD) return false;
  return isValidSession(token, Date.now());
}

/** Call at the top of every admin page and action. */
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export const SETUP_MESSAGE =
  "SUPABASE_SECRET_KEY isn't set on the server, so the editor can't read or save entries. Add it to .env.local (and to Vercel), then restart.";

export function hasSecretKey() {
  return Boolean(process.env.SUPABASE_SECRET_KEY);
}

export function adminClient() {
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!key) throw new Error("SUPABASE_SECRET_KEY is not set");
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, {
    auth: { persistSession: false },
  });
}

export function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
