import Link from "next/link";
import type { Entry, Spec } from "@/lib/entries";

function Rivet({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`absolute h-1.5 w-1.5 rounded-full border border-faint bg-paper ${className}`}
    />
  );
}

/** A project shown the way a motor shows its ratings: on a riveted plate. */
export function Nameplate({ entry, index }: { entry: Entry; index: number }) {
  const no = `P-${String(index + 1).padStart(2, "0")}`;
  return (
    <Link
      href={`/work/${entry.slug}`}
      prefetch={true}
      className="group relative flex h-full flex-col border border-line bg-panel p-6 transition-colors hover:border-signal"
    >
      <Rivet className="left-2 top-2" />
      <Rivet className="right-2 top-2" />
      <Rivet className="bottom-2 left-2" />
      <Rivet className="bottom-2 right-2" />

      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
        <span>Project</span>
        <span className="text-signal">{no}</span>
      </div>
      <h3 className="mt-4 text-xl font-medium leading-snug tracking-tight">{entry.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{entry.summary}</p>

      {entry.specs.length > 0 && <SpecTable specs={entry.specs.slice(0, 4)} className="mt-6" />}

      <span className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors group-hover:text-signal">
        Read the build →
      </span>
    </Link>
  );
}

export function SpecTable({ specs, className = "" }: { specs: Spec[]; className?: string }) {
  return (
    <dl className={`border-t border-line font-mono text-[11px] ${className}`}>
      {specs.map((s, i) => (
        <div key={i} className="grid grid-cols-[7.5rem_1fr] gap-3 border-b border-dashed border-line py-2">
          <dt className="uppercase tracking-[0.1em] text-faint">{s.label}</dt>
          <dd className="text-ink">{s.value}</dd>
        </div>
      ))}
    </dl>
  );
}
