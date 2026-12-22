import { Suspense } from "react";
import { Editor } from "@/components/admin/Editor";
import { requireAdmin } from "@/lib/admin";

export default function NewEntryPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <Gate />
    </Suspense>
  );
}

async function Gate() {
  await requireAdmin();
  return <Editor />;
}
