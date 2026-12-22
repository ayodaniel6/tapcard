import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Editor } from "@/components/admin/Editor";
import { SETUP_MESSAGE, adminClient, hasSecretKey, requireAdmin } from "@/lib/admin";
import type { Entry } from "@/lib/entries";

export default function EditEntryPage(props: PageProps<"/admin/edit/[id]">) {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <Load {...props} />
    </Suspense>
  );
}

async function Load({ params, searchParams }: PageProps<"/admin/edit/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const { saved } = await searchParams;

  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  if (!hasSecretKey()) return <p className="border border-signal bg-signal-soft px-4 py-3 text-sm">{SETUP_MESSAGE}</p>;
  const { data } = await adminClient().from("entries").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();

  const notice =
    saved === "published" ? "Published. It's live." : saved === "draft" ? "Saved as a draft. Only you can see it." : undefined;

  // key resets the editor when switching between entries
  return <Editor key={id} entry={data as Entry} notice={notice} />;
}
