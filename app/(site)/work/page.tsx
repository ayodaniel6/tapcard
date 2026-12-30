import type { Metadata } from "next";
import { Nameplate } from "@/components/Nameplate";
import { PageHead } from "@/components/PageHead";
import { getEntries } from "@/lib/entries";

export const metadata: Metadata = {
  title: "Work",
  description: "Motor control, drives, instrumentation and monitoring projects by Daniel Ayodeji.",
};

export default async function WorkPage() {
  const projects = await getEntries("project");

  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
      <PageHead
        label="Work"
        title="Things I've wired, configured and built."
        intro="Each project is written up like a job sheet: what the system had to do, how I put it together, how I tested it, and what I'd do differently."
        count={`${projects.length} ${projects.length === 1 ? "project" : "projects"}`}
      />
      {projects.length > 0 ? (
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <Nameplate key={p.id} entry={p} number={projects.length - i} />
          ))}
        </div>
      ) : (
        <p className="mt-12 border border-dashed border-line px-5 py-10 text-center font-mono text-xs uppercase tracking-[0.12em] text-faint">
          Project write-ups are on the way.
        </p>
      )}
    </main>
  );
}
