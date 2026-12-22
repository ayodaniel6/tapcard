import { randomUUID } from "node:crypto";
import { adminClient, isAdmin, slugify } from "@/lib/admin";

const MAX_BYTES = 4 * 1024 * 1024;
const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return Response.json({ error: "Not signed in" }, { status: 401 });
  }

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) {
    return Response.json({ error: "No file" }, { status: 400 });
  }
  const ext = TYPES[file.type];
  if (!ext) {
    return Response.json({ error: "Use a JPG, PNG, WebP or GIF image" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return Response.json({ error: "Image is over 4 MB" }, { status: 400 });
  }

  const base = slugify(file.name.replace(/\.[^.]+$/, "")) || "image";
  const path = `${new Date().getFullYear()}/${randomUUID().slice(0, 8)}-${base}.${ext}`;

  const db = adminClient();
  const { error } = await db.storage
    .from("media")
    .upload(path, file, { contentType: file.type, cacheControl: "31536000", upsert: false });

  if (error) {
    console.error("Upload failed:", error);
    return Response.json({ error: `Upload failed: ${error.message}` }, { status: 500 });
  }

  const { data } = db.storage.from("media").getPublicUrl(path);
  return Response.json({ url: data.publicUrl });
}
