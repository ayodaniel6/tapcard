import Link from "next/link";
import { notFound } from "next/navigation";
import { getProfileByToken, toUrl } from "@/lib/profiles";
import LeadForm from "./LeadForm";

export const instant = false;

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

function linkedinUrl(value: string | null | undefined) {
  const v = value?.trim();
  if (!v) return null;
  return toUrl(v, /linkedin\.com/i.test(v) ? "https://" : "https://www.linkedin.com/");
}

function Rivet({ className }: { className: string }) {
  return <span aria-hidden className={`absolute h-1.5 w-1.5 rounded-full border border-faint bg-paper ${className}`} />;
}

export default async function CardPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const profile = await getProfileByToken(token);
  if (!profile) notFound();

  const website = toUrl(profile.website);
  const linkedin = linkedinUrl(profile.linkedin);

  const rows = [
    profile.phone && { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}` },
    profile.email && { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    website && { label: "Website", value: website.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""), href: website },
    linkedin && { label: "LinkedIn", value: linkedin.replace(/^https?:\/\/(www\.)?linkedin\.com\//, "").replace(/\/$/, ""), href: linkedin },
  ].filter(Boolean) as { label: string; value: string; href: string }[];

  return (
    <main className="flex min-h-screen justify-center px-4 py-10 sm:py-16">
      <div className="w-full max-w-md">
        <section className="relative border border-line bg-panel px-6 pb-7 pt-8">
          <Rivet className="left-2 top-2" />
          <Rivet className="right-2 top-2" />
          <Rivet className="bottom-2 left-2" />
          <Rivet className="bottom-2 right-2" />

          <div className="flex items-center gap-4">
            <span className="grid h-16 w-16 shrink-0 place-items-center border border-ink font-mono text-lg">
              {initials(profile.name)}
            </span>
            <div className="min-w-0">
              <h1 className="text-2xl font-medium leading-tight tracking-tight">{profile.name}</h1>
              {profile.role && <p className="mt-1 text-sm text-muted">{profile.role}</p>}
              {profile.company && (
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-signal">{profile.company}</p>
              )}
            </div>
          </div>

          {profile.bio && <p className="mt-6 text-sm leading-relaxed text-muted">{profile.bio}</p>}

          {rows.length > 0 && (
            <dl className="mt-6 border-t border-line">
              {rows.map((r) => (
                <a
                  key={r.label}
                  href={r.href}
                  {...(r.href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group grid grid-cols-[5.5rem_1fr_auto] items-center gap-3 border-b border-dashed border-line py-3"
                >
                  <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">{r.label}</dt>
                  <dd className="truncate text-sm transition-colors group-hover:text-signal">{r.value}</dd>
                  <span className="text-faint transition-colors group-hover:text-signal">↗</span>
                </a>
              ))}
            </dl>
          )}
        </section>

        <div className="mt-4 grid gap-2">
          <a
            href={`/api/vcard/${token}`}
            className="block bg-ink py-4 text-center font-mono text-[12px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-signal"
          >
            Save contact
          </a>
          {profile.show_portfolio !== false && (
            <Link
              href="/"
              className="block border border-ink py-4 text-center font-mono text-[12px] uppercase tracking-[0.14em] transition-colors hover:border-signal hover:text-signal"
            >
              View portfolio →
            </Link>
          )}
        </div>

        <LeadForm token={token} ownerName={profile.name} />
      </div>
    </main>
  );
}
