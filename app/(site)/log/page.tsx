import type { Metadata } from "next";
import { LogList } from "@/components/LogList";
import { PageHead } from "@/components/PageHead";
import { getEntries } from "@/lib/entries";

export const metadata: Metadata = {
  title: "Field Log",
  description: "Notes from the floor by Daniel Ayodeji: faults traced, equipment commissioned, lessons learned.",
};

export default async function LogPage() {
  const logs = await getEntries("log");

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
      <PageHead
        label="Field log"
        title="Notes from the floor."
        intro="A running journal of the work: faults I've traced, equipment I've set up, things that surprised me, and what I'd tell the next engineer."
        count={`${logs.length} ${logs.length === 1 ? "entry" : "entries"}`}
      />
      <div className="mt-12 max-w-4xl">
        {logs.length > 0 ? (
          <LogList entries={logs} />
        ) : (
          <p className="border border-dashed border-line px-5 py-10 text-center font-mono text-xs uppercase tracking-[0.12em] text-faint">
            The first entry is being written.
          </p>
        )}
      </div>
    </main>
  );
}
