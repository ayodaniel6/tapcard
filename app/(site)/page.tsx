import Link from "next/link";
import { SectionLabel } from "@/components/Chrome";
import { LogList } from "@/components/LogList";
import { Nameplate } from "@/components/Nameplate";
import { StarterRung } from "@/components/StarterRung";
import { getEntries } from "@/lib/entries";
import { competencies, links, site } from "@/lib/site";

export default async function Home() {
  const [projects, logs] = await Promise.all([getEntries("project"), getEntries("log")]);

  return (
    <main className="mx-auto w-full max-w-6xl px-5 sm:px-8">
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="grid gap-12 pb-20 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
        <div>
          <p className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <span className="pulse h-2 w-2 rounded-full bg-run" />
            {site.status}
          </p>
          <h1 className="mt-7 text-[clamp(3rem,9vw,6.5rem)] font-light leading-[0.92] tracking-[-0.045em]">
            Daniel
            <br />
            Ayodeji<span className="text-signal">.</span>
          </h1>
          <p className="mt-7 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            {site.title} · {site.location}
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed sm:text-xl">{site.tagline}</p>
          <div className="mt-9 flex flex-wrap gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
            <Link href="/work" className="bg-ink px-5 py-3 text-paper transition-colors hover:bg-signal">
              See the work →
            </Link>
            <a href={site.cv} target="_blank" className="border border-ink px-5 py-3 transition-colors hover:border-signal hover:text-signal">
              Download CV
            </a>
          </div>
        </div>
        <StarterRung />
      </section>

      {/* ── Ratings ────────────────────────────────────────── */}
      <section className="pb-24">
        <SectionLabel n="01" title="Ratings" aside="What I'm built for" />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_2fr]">
          <p className="max-w-sm text-muted leading-relaxed">
            Industrial electrical systems, automation, instrumentation and control, with my hands on the hardware: starters, drives, sensors and the panels that tie them together.
          </p>
          <ul className="grid grid-cols-1 gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {competencies.map((c, i) => (
              <li key={c} className="flex items-baseline gap-3 bg-paper px-4 py-3.5 text-sm">
                <span className="font-mono text-[10px] text-faint">{String(i + 1).padStart(2, "0")}</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Work ───────────────────────────────────────────── */}
      <section className="pb-24">
        <SectionLabel
          n="02"
          title="Selected work"
          aside={
            <Link href="/work" className="hover:text-signal">
              All projects →
            </Link>
          }
        />
        {projects.length > 0 ? (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 6).map((p, i) => (
              <Nameplate key={p.id} entry={p} number={projects.length - i} />
            ))}
          </div>
        ) : (
          <Empty>Project write-ups are on the way.</Empty>
        )}
      </section>

      {/* ── Field log ──────────────────────────────────────── */}
      <section className="pb-24">
        <SectionLabel
          n="03"
          title="Field log"
          aside={
            <Link href="/log" className="hover:text-signal">
              All entries →
            </Link>
          }
        />
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_2fr]">
          <p className="max-w-sm text-muted leading-relaxed">
            Notes from the floor: faults traced, things commissioned, and what I learned doing them.
          </p>
          {logs.length > 0 ? <LogList entries={logs.slice(0, 4)} /> : <Empty>The first entry is being written.</Empty>}
        </div>
      </section>

      {/* ── Contact ────────────────────────────────────────── */}
      <section id="contact" className="scroll-mt-20 pb-24">
        <SectionLabel n="04" title="Contact" />
        <div className="mt-10 grid gap-12 lg:grid-cols-[2fr_1fr] lg:items-end">
          <div>
            <p className="max-w-xl text-lg text-muted">
              Hiring for maintenance, automation or I&amp;C work, or have a fault worth talking through? I&apos;d like to hear about it.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-block break-all text-[clamp(1.4rem,4.2vw,3rem)] font-light tracking-tight underline decoration-signal decoration-1 underline-offset-[10px] transition-colors hover:text-signal"
            >
              {site.email}
            </a>
          </div>
          <ul className="border-t border-line font-mono text-xs">
            {links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between border-b border-line py-3 transition-colors hover:text-signal"
                >
                  <span className="uppercase tracking-[0.12em]">{l.label}</span>
                  <span className="text-muted group-hover:text-signal">{l.handle} ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

function Empty({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-8 border border-dashed border-line px-5 py-8 text-center font-mono text-xs uppercase tracking-[0.12em] text-faint">
      {children}
    </p>
  );
}
