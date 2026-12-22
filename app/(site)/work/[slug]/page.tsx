import { Suspense } from "react";
import { EntrySkeleton, EntryView, entryMetadata, entryParams } from "@/components/EntryView";

export function generateStaticParams() {
  return entryParams("project");
}

export function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  return entryMetadata("project", params);
}

export default function Page({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<EntrySkeleton />}>
      <EntryView kind="project" params={params} />
    </Suspense>
  );
}
