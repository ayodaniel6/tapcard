import Link from "next/link";
import { cacheLife } from "next/cache";
import { links, site } from "@/lib/site";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/log", label: "Field Log" },
  { href: "/about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid h-7 w-7 place-items-center border border-ink font-mono text-[11px] font-medium tracking-tight transition-colors group-hover:border-signal group-hover:bg-signal group-hover:text-white">
            {site.initials}
          </span>
          <span className="hidden text-sm font-medium sm:inline">{site.name}</span>
        </Link>
        <nav className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.12em] text-muted sm:gap-7">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-signal">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        {/* Drawing title block */}
        <div className="grid grid-cols-2 gap-px border border-line bg-line font-mono text-[11px] uppercase tracking-[0.1em] sm:grid-cols-4">
          <TitleCell label="Drawn by" value={site.fullName} />
          <TitleCell label="Discipline" value="Electrical / I&C" />
          <TitleCell label="Location" value={site.location} />
          <TitleCell
            label="Rev."
            value={
              <>
                <Year /> · Sheet 1 of 1
              </>
            }
          />
        </div>
        <div className="mt-6 flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.fullName}. Built and written by me.{" "}
            <Link href="/admin" prefetch={false} className="ml-2 text-faint transition-colors hover:text-signal">
              Editor
            </Link>
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className="hover:text-signal">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}

function TitleCell({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="bg-paper px-3 py-2.5">
      <div className="text-faint">{label}</div>
      <div className="mt-1 truncate text-ink normal-case tracking-normal">{value}</div>
    </div>
  );
}

export function SectionLabel({
  n,
  title,
  aside,
}: {
  n: string;
  title: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
      <span className="text-signal">{n}</span>
      <span className="text-ink">{title}</span>
      <span className="h-px flex-1 bg-line" />
      {aside && <span className="text-muted">{aside}</span>}
    </div>
  );
}
