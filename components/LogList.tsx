import Link from "next/link";
import { formatDate, type Entry } from "@/lib/entries";

/** Field log entries, laid out like lines in a maintenance logbook. */
export function LogList({ entries, total }: { entries: Entry[]; total?: number }) {
  const count = total ?? entries.length;
  return (
    <ol className="border-t border-line">
      {entries.map((e, i) => (
        <li key={e.id}>
          <Link
            href={`/log/${e.slug}`}
            prefetch={true}
            className="group grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-1 border-b border-line py-5 sm:grid-cols-[3.5rem_7.5rem_1fr]"
          >
            <span className="font-mono text-[11px] text-signal">
              №{String(count - i).padStart(3, "0")}
            </span>
            <time className="font-mono text-[11px] uppercase tracking-[0.08em] text-faint sm:order-none">
              {formatDate(e.published_at)}
            </time>
            <span className="col-start-2 sm:col-start-3 sm:row-start-1">
              <span className="block font-medium transition-colors group-hover:text-signal">{e.title}</span>
              {e.summary && <span className="mt-1 block text-sm leading-relaxed text-muted">{e.summary}</span>}
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
