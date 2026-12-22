import type { Metadata } from "next";
import { SectionLabel } from "@/components/Chrome";
import { credentials, education, experience, site, skills } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: site.summary,
};

export default function AboutPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 pb-24 pt-14 sm:px-8 sm:pt-20">
      <header className="grid gap-10 lg:grid-cols-[1fr_17rem] lg:gap-16">
        <div className="max-w-3xl">
          <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            <span className="text-signal">■</span> About
          </p>
          <h1 className="mt-5 text-[clamp(2.2rem,5.5vw,3.75rem)] font-light leading-[1.02] tracking-[-0.035em]">
            I like knowing why a machine stopped, and making sure it doesn&apos;t again.
          </h1>
          <p className="mt-7 text-lg leading-relaxed text-muted">{site.summary}</p>
        </div>
        <dl className="self-end border-t border-line font-mono text-[11px]">
          {[
            ["Name", site.fullName],
            ["Discipline", site.title],
            ["Based in", site.location],
            ["Availability", "Immediate"],
            ["Relocation", "Nationwide"],
          ].map(([k, v]) => (
            <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-dashed border-line py-2">
              <dt className="uppercase tracking-[0.1em] text-faint">{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          <a
            href={site.cv}
            target="_blank"
            className="mt-5 block bg-ink px-4 py-3 text-center uppercase tracking-[0.12em] text-paper transition-colors hover:bg-signal"
          >
            Download CV ↓
          </a>
        </dl>
      </header>

      <section className="mt-24">
        <SectionLabel n="01" title="Experience" />
        <ol className="mt-8">
          {experience.map((job) => (
            <li key={job.org} className="grid gap-4 border-b border-line py-8 md:grid-cols-[14rem_1fr] md:gap-10">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                <p className="text-ink">{job.period}</p>
                <p className="mt-1">{job.place}</p>
              </div>
              <div>
                <h3 className="text-xl font-medium tracking-tight">
                  {job.role} <span className="font-light text-muted">· {job.org}</span>
                </h3>
                <ul className="mt-4 space-y-2 text-muted">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 leading-relaxed">
                      <span className="mt-[0.7em] h-px w-3 shrink-0 bg-signal" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-24">
        <SectionLabel n="02" title="Toolkit" />
        <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((g) => (
            <div key={g.group} className="bg-paper p-5">
              <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-signal">{g.group}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-24 grid gap-16 lg:grid-cols-2">
        <div>
          <SectionLabel n="03" title="Education" />
          <h3 className="mt-8 text-xl font-medium tracking-tight">{education.degree}</h3>
          <p className="mt-1 text-muted">
            {education.school} · {education.year}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {education.coursework.map((c) => (
              <li key={c} className="border border-line px-2.5 py-1 font-mono text-[11px] text-muted">
                {c}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionLabel n="04" title="Memberships & certifications" />
          <ul className="mt-8 border-t border-line">
            {credentials.map((c) => (
              <li key={c} className="border-b border-line py-3 text-sm">
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
