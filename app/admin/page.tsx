import Link from "next/link";
import { Suspense } from "react";
import { logout } from "./actions";
import { SETUP_MESSAGE, adminClient, hasSecretKey, requireAdmin } from "@/lib/admin";
import { formatDate, type Entry } from "@/lib/entries";

export default function AdminHome() {
  return (
    <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  await requireAdmin();
  const { data, error } = hasSecretKey()
    ? await adminClient().from("entries").select("*").order("updated_at", { ascending: false })
    : { data: null, error: { message: SETUP_MESSAGE } };
  const entries = (data ?? []) as Entry[];

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-light tracking-tight">Your entries</h1>
          <p className="mt-1 text-sm text-muted">Projects and field log entries. Drafts are only visible here.</p>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em]">
          <form action={logout}>
            <button className="px-3 py-2.5 text-muted hover:text-signal">Sign out</button>
          </form>
          <Link href="/admin/new" className="bg-ink px-5 py-2.5 text-paper transition-colors hover:bg-signal">
            ＋ New entry
          </Link>
        </div>
      </div>

      {error && (
        <p className="mt-8 border border-signal bg-signal-soft px-4 py-3 text-sm">
          Couldn&apos;t load entries: {error.message} If the table is missing, run <code>supabase/portfolio.sql</code> in
          Supabase.
        </p>
      )}

      <ul className="mt-10 border-t border-line">
        {entries.map((e) => (
          <li key={e.id}>
            <Link
              href={`/admin/edit/${e.id}`}
              className="group grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-4 sm:grid-cols-[6rem_1fr_7rem_6rem]"
            >
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.12em] text-muted sm:block">
                {e.kind === "project" ? "Project" : "Field log"}
              </span>
              <span className="font-medium group-hover:text-signal">{e.title}</span>
              <span className="hidden font-mono text-[11px] text-faint sm:block">{formatDate(e.published_at)}</span>
              <span
                className={`justify-self-end font-mono text-[10px] uppercase tracking-[0.12em] ${
                  e.published ? "text-run" : "text-faint"
                }`}
              >
                {e.published ? "● Live" : "○ Draft"}
              </span>
            </Link>
          </li>
        ))}
        {!error && entries.length === 0 && (
          <li className="py-10 text-center text-sm text-muted">Nothing yet. Start with a new entry.</li>
        )}
      </ul>
    </>
  );
}
