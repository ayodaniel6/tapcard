import { Suspense } from "react";
import { EntrySkeleton, EntryView, entryMetadata, entryParams } from "@/components/EntryView";

export function generateStaticParams() {
  return entryParams("log");
}

export function generateMetadata({ params }: PageProps<"/log/[slug]">) {
  return entryMetadata("log", params);
}

export default function Page({ params }: PageProps<"/log/[slug]">) {
  return (
    <Suspense fallback={<EntrySkeleton />}>
      <EntryView kind="log" params={params} />
    </Suspense>
  );
}
