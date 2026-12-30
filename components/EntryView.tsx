import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/Markdown";
import { SpecTable } from "@/components/Nameplate";
import { formatDate, getEntries, getEntry, kindPath, readingTime, type Kind } from "@/lib/entries";

// Shared by /work/[slug] and /log/[slug].

const PLACEHOLDER = "__placeholder__";
const labels: Record<Kind, { section: string; back: string }> = {
  project: { section: "Project", back: "All work" },
  log: { section: "Field log", back: "All entries" },
};

export async function entryParams(kind: Kind) {
  const entries = await getEntries(kind);
  // Cache Components needs at least one param at build time.
  return entries.length ? entries.map((e) => ({ slug: e.slug })) : [{ slug: PLACEHOLDER }];
}

export async function entryMetadata(kind: Kind, params: Promise<{ slug: string }>): Promise<Metadata> {
  const { slug } = await params;
  const entry = slug === PLACEHOLDER ? null : await getEntry(kind, slug);
  if (!entry) return { title: "Not found" };
  return {
    title: entry.title,
    description: entry.summary || undefined,
    openGraph: {
      type: "article",
      title: entry.title,
      description: entry.summary || undefined,
      images: entry.cover_url ? [entry.cover_url] : undefined,
    },
  };
}

export async function EntryView({ kind, params }: { kind: Kind; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === PLACEHOLDER) notFound();

  const [entry, all] = await Promise.all([getEntry(kind, slug), getEntries(kind)]);
  if (!entry) notFound();

  const index = all.findIndex((e) => e.id === entry.id);
  // Lists are newest-first; "next" is the following card. Numbers count up from the oldest.
  const next = all[index + 1] ?? null;
  const number =
    kind === "project"
      ? `P-${String(all.length - index).padStart(2, "0")}`
      : `№${String(all.length - index).padStart(3, "0")}`;

  return (
    <article className="mx-auto w-full max-w-6xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16">
      <Link
        href={kindPath[kind]}
        className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors hover:text-signal"
      >
        ← {labels[kind].back}
      </Link>

      <header className="mt-10 max-w-3xl">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
          <span className="text-signal">{number}</span>
          <span>{labels[kind].section}</span>
          {kind === "log" && <span className="text-faint">· {formatDate(entry.published_at)}</span>}
          <span className="text-faint">· {readingTime(entry.body)} min read</span>
        </p>
        <h1 className="mt-5 text-[clamp(2.1rem,5.5vw,3.6rem)] font-light leading-[1.04] tracking-[-0.035em]">
          {entry.title}
        </h1>
        {entry.summary && <p className="mt-5 text-lg leading-relaxed text-muted sm:text-xl">{entry.summary}</p>}
      </header>

      {entry.cover_url && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={entry.cover_url} alt="" className="mt-12 aspect-[16/8] w-full border border-line object-cover" />
      )}

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_17rem] lg:gap-16">
        <div className="min-w-0 max-w-[68ch]">
          <Markdown>{entry.body}</Markdown>
        </div>

        {entry.specs.length > 0 && (
          <aside className="lg:order-none order-first">
            <div className="lg:sticky lg:top-24">
              <p className="mb-3 font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                {kind === "project" ? "Nameplate data" : "At a glance"}
              </p>
              <SpecTable specs={entry.specs} />
            </div>
          </aside>
        )}
      </div>

      {next && (
        <Link
          href={`${kindPath[kind]}/${next.slug}`}
          prefetch={true}
          className="group mt-20 flex items-end justify-between gap-6 border-t border-line pt-6"
        >
          <span>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">Next</span>
            <span className="mt-2 block text-xl font-light tracking-tight transition-colors group-hover:text-signal sm:text-2xl">
              {next.title}
            </span>
          </span>
          <span className="font-mono text-lg text-signal transition-transform group-hover:translate-x-1">→</span>
        </Link>
      )}
    </article>
  );
}

export function EntrySkeleton() {
  return (
    <div className="mx-auto w-full max-w-6xl animate-pulse px-5 pb-24 pt-12 sm:px-8 sm:pt-16" aria-busy>
      <div className="h-3 w-24 bg-line" />
      <div className="mt-12 h-3 w-40 bg-line" />
      <div className="mt-6 h-12 w-3/4 max-w-2xl bg-line" />
      <div className="mt-6 h-5 w-2/3 max-w-xl bg-line" />
    </div>
  );
}
