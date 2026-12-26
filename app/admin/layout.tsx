import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Editor",
  robots: { index: false, follow: false },
};

// The editor is private and reads the session cookie on every request.
export const instant = false;

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-paper">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 font-mono text-[11px] uppercase tracking-[0.12em] sm:px-8">
          <Link href="/admin" className="flex items-center gap-2">
            <span className="text-signal">■</span> Editor
          </Link>
          <nav className="flex items-center gap-5">
            <Link href="/admin" className="text-muted hover:text-signal">
              Entries
            </Link>
            <Link href="/admin/cards" className="text-muted hover:text-signal">
              Cards &amp; QR
            </Link>
            <Link href="/" target="_blank" className="text-muted hover:text-signal">
              View site ↗
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-10 sm:px-8">{children}</main>
    </div>
  );
}
